import type { InstrumentId } from '../orchestra.ts';
import type { Part, Theme } from '../theme.ts';
import { comp, rest, shift } from '../write.ts';

/** The three notes, on every rung there is. */
const RUNGS = ["G4' G4' C5*2", "A4' A4' D5*2", "B4' B4' E5*2", "C5' C5' F5*2", "D5' D5' G5*2", "E5' E5' A5*2", "F5' F5' Bb5*2"] as const;
const TOP = "G5' G5' C6*6!";
const CHORDS = ['C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bb'] as const;
/** He's hungry. */
const PECKISH = "G4' G4' C5*2 . . . .";

const climb = (rungs: number): string => `${RUNGS.slice(0, rungs).join(' ')} ${rungs === 7 ? TOP : ''}`.trim();
/** Whoever turns up on this rung stays for the rest of it. */
const from = (first: number, { rungs, since = 0 }: Go, line: (rung: number) => string, top = ''): string =>
  [...Array.from({ length: rungs - since }, (_, i) => (i + since < first ? rest(4) : line(i + since))), ...(rungs === 7 ? [top || rest(8)] : [])].join(' ');

interface Go {
  /** How far up it gets, and where it starts, if it isn't the bottom. */
  rungs: number;
  since?: number;
  /** Lunch, in bars of 8. */
  after: number;
}
/** All the way, then only half of it, then all the way. */
const GOES: readonly Go[] = [{ rungs: 7, after: 1.5 }, { rungs: 4, after: 7 }, { rungs: 7, after: 1.5 }, { rungs: 5, after: 7.5 }];
const all = (part: (go: Go, i: number) => string): string => GOES.map(part).join(' ');
const wait = ({ after }: Go): string => rest(after * 8);
const steps = ({ rungs, after }: Go): number => rungs * 4 + (rungs === 7 ? 8 : 0) + after * 8;

/** What he hums while he's looking in the bag. It's the same three notes, if you listen. */
const LUNCH = "G4' G4' C5*2' . B4' A4' . | G4*2' E4' . G4*2' . . | A4' A4' D5*2' . C5' B4' . | A4*2' F4' . A4*2' . . | G4' G4' C5*2' . E5' D5' . | C5*2' . . . . . .";
const eats = ({ after }: Go): string => (after < 4 ? `. . . . ${PECKISH.replace(/ \. \. \. \.$/, '')} ${rest(after * 8 - 8)}` : `. . . . ${PECKISH.replace(/ \. \. \. \.$/, '')} ${LUNCH} ${rest(after * 8 - 56)}`);
const belly = ({ after }: Go): string => (after < 4 ? wait({ rungs: 0, after }) : `${rest(8)} ${comp('C G Dm F C', "b' . x' . f' . x' .", { mid: 'E4', low: 'C2', size: 2 })} C3+G3' . . . . . . . ${rest(after * 8 - 56)}`);

interface Seat {
  by: InstrumentId;
  /** Which rung they turn up on. */
  on: number;
  up: number;
  loud: number;
  pan: number;
}
const crew = (seats: readonly Seat[], loud: number, section: (part: (go: Go) => string) => string): Part[] =>
  seats.map(({ by, on, up, loud: own, pan }) => ({
    by,
    line: section((go) => `${shift(from(on, go, (rung) => RUNGS[rung] as string, TOP), up)} ${wait(go)}`),
    loud: own * loud,
    pan,
  }));

const FIRST: Go = { rungs: 7, after: 1.5 };
/** You're nearly there, so he skips the small ones. */
const LAST: Go = { rungs: 7, since: 3, after: 1.5 };
const once = (go: Go) => (part: (it: Go) => string) => part(go);
/** Under all that, louder every time. */
const swell = (go: Go, line: (chord: string) => string, top: string): string => `{0.45>1} ${from(0, go, (rung) => line(CHORDS[rung] as string), top)} {1} ${wait(go)}`;

export const theme: Theme = {
  id: 'burst',
  motif: `${climb(4)}`,
  idea: 'The same three notes, a step higher and a size bigger each time, until it’s ridiculous. Then the same three notes, small, because he’s hungry.',
  cities: {
    normal: {
      how: 'One trombone, then two, then everybody in the building and a cymbal. Afterwards there’s a ukulele looking for a sandwich.',
      band: () => {
        const seats: Seat[] = [
          { by: 'trombone', on: 0, up: -12, loud: 0.85, pan: -0.25 },
          { by: 'sax', on: 1, up: -12, loud: 0.5, pan: 0.35 },
          { by: 'trumpet', on: 2, up: 0, loud: 0.62, pan: 0.15 },
          { by: 'xylo', on: 4, up: 0, loud: 0.5, pan: -0.45 },
          { by: 'strings', on: 5, up: 0, loud: 0.5, pan: 0 },
        ];
        const oom = (chord: string) => comp(chord, "b*2' x' x'", { mid: 'C4', low: 'C2', size: 3 });
        const roll = (go: Go) => `${from(1, go, (rung) => (rung > 3 ? 'X x X x' : 'X . x .'), 'X . . . . . . .')} ${wait(go)}`;
        return {
          step: 0.156,
          bar: 4,
          beat: 2,
          open: [
            ...crew(seats, 1.05, once(FIRST)),
            { by: 'pub', line: swell(FIRST, oom, 'C2+C3+G3+C4+E4*4! . . . .'), loud: 0.62, pan: -0.1 },
            { by: 'snare', line: roll(FIRST), loud: 0.4 },
            { by: 'crash', line: `${rest(28)} X ${rest(7)} ${wait(FIRST)}`, loud: 0.42 },
            { by: 'uke', line: `${rest(36)} . . . . ${PECKISH}`, loud: 1.1, pan: 0.1 },
          ],
          body: [
            ...crew(seats, 0.82, all),
            { by: 'pub', line: all((go) => swell(go, oom, 'C2+C3+G3+C4+E4*4! . . . .')), loud: 0.5, pan: -0.1 },
            { by: 'snare', line: all(roll), loud: 0.32 },
            { by: 'crash', line: all((go) => `${go.rungs === 7 ? `${rest(28)} X ${rest(7)}` : rest(go.rungs * 4)} ${wait(go)}`), loud: 0.3 },
            { by: 'uke', line: all((go) => `${rest(steps(go) - go.after * 8)} ${eats(go)}`), loud: 0.95, pan: 0.1 },
            { by: 'pizz', line: all((go) => `${rest(steps(go) - go.after * 8)} ${belly(go)}`), loud: 0.62, pan: -0.2 },
          ],
          close: [
            ...crew(seats, 1.05, once(LAST)),
            { by: 'pub', line: swell(LAST, oom, 'C2+C3+G3+C4+E4*4! . . . .'), loud: 0.62, pan: -0.1 },
            { by: 'snare', line: roll(LAST), loud: 0.4 },
            { by: 'crash', line: `${rest(16)} X ${rest(7)} ${wait(LAST)}`, loud: 0.42 },
            { by: 'uke', line: `${rest(24)} . . . . . . G4' G4' C5*4'`, loud: 1.1, pan: 0.1 },
          ],
        };
      },
    },
    future: {
      how: 'The readout goes up a colour each time, past red and into ones that haven’t got names. Then the fridge light comes on, and that’s the three notes as well.',
      band: () => {
        const seats: Seat[] = [
          { by: 'fmBass', on: 0, up: -12, loud: 0.85, pan: 0 },
          { by: 'pulse', on: 1, up: 0, loud: 0.42, pan: -0.35 },
          { by: 'brassy', on: 2, up: 0, loud: 0.56, pan: 0.2 },
          { by: 'lead', on: 4, up: 0, loud: 0.5, pan: -0.1 },
          { by: 'blip', on: 5, up: 12, loud: 0.42, pan: 0.45 },
        ];
        const oom = (chord: string) => comp(chord, "b' b' o' b'", { low: 'C1' });
        const roll = (go: Go) => `${from(1, go, (rung) => (rung > 4 ? 'X X X X' : rung > 2 ? 'X . X .' : 'X . . .'), 'X . . . . . . .')} ${wait(go)}`;
        return {
          step: 0.147,
          bar: 4,
          beat: 2,
          open: [
            ...crew(seats, 1.05, once(FIRST)),
            { by: 'reese', line: swell(FIRST, oom, 'C1*6! . .'), loud: 0.5 },
            { by: 'punch', line: roll(FIRST), loud: 0.5 },
            { by: 'boom', line: `${rest(28)} X ${rest(7)} ${wait(FIRST)}`, loud: 0.9 },
            { by: 'chip', line: `${from(3, FIRST, () => 'x x X x', 'X . . . . . . .')} ${wait(FIRST)}`, loud: 0.42, pan: 0.3 },
            { by: 'bits', line: `${rest(36)} . . . . ${PECKISH}`, loud: 0.95, pan: 0.1 },
          ],
          body: [
            ...crew(seats, 0.8, all),
            { by: 'reese', line: all((go) => swell(go, oom, 'C1*6! . .')), loud: 0.4 },
            { by: 'punch', line: all(roll), loud: 0.4 },
            { by: 'boom', line: all((go) => `${go.rungs === 7 ? `${rest(28)} X ${rest(7)}` : rest(go.rungs * 4)} ${wait(go)}`), loud: 0.7 },
            { by: 'chip', line: all((go) => `${from(3, go, () => 'x x X x', 'X . . . . . . .')} ${wait(go)}`), loud: 0.32, pan: 0.3 },
            { by: 'bits', line: all((go) => `${rest(steps(go) - go.after * 8)} ${eats(go)}`), loud: 0.8, pan: 0.1 },
            { by: 'rubber', line: all((go) => `${rest(steps(go) - go.after * 8)} ${shift(belly(go), -12)}`), loud: 0.6 },
          ],
          close: [
            ...crew(seats, 1.05, once(LAST)),
            { by: 'reese', line: swell(LAST, oom, 'C1*6! . .'), loud: 0.5 },
            { by: 'punch', line: roll(LAST), loud: 0.5 },
            { by: 'boom', line: `${rest(16)} X ${rest(7)} ${wait(LAST)}`, loud: 0.9 },
            { by: 'bits', line: `${rest(24)} . . . . . . G4' G4' C5*4'`, loud: 0.95, pan: 0.1 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A bassoon starts it. By the seventh go there’s a choir, a bell and the roof. When the dust’s settled somebody’s playing it on a lute, and asking whose the pie is.',
      band: () => {
        const seats: Seat[] = [
          { by: 'bassoon', on: 0, up: -12, loud: 1, pan: -0.25 },
          { by: 'crumhorn', on: 1, up: -12, loud: 0.62, pan: 0.35 },
          { by: 'shawm', on: 2, up: 0, loud: 0.56, pan: 0.1 },
          { by: 'women', on: 4, up: 0, loud: 0.62, pan: -0.1 },
          { by: 'handbell', on: 5, up: 0, loud: 0.45, pan: 0.45 },
        ];
        const oom = (chord: string) => comp(chord, 'x*4', { mid: 'G3', size: 3 });
        const roll = (go: Go) => `${from(1, go, (rung) => (rung > 4 ? 'X X X X' : rung > 2 ? 'X . x x' : 'X . . .'), 'X . . . . . . .')} ${wait(go)}`;
        const by = -2;
        return {
          step: 0.167,
          bar: 4,
          beat: 2,
          open: [
            ...crew(seats.map((seat) => ({ ...seat, up: seat.up + by })), 1.05, once(FIRST)),
            { by: 'men', line: shift(swell(FIRST, oom, 'C3+G3+E4*7! .'), by), loud: 0.62 },
            { by: 'war', line: roll(FIRST), loud: 0.62 },
            { by: 'lute', line: shift(`${rest(36)} . . . . ${PECKISH}`, by), loud: 1.1, pan: 0.1 },
          ],
          body: [
            ...crew(seats.map((seat) => ({ ...seat, up: seat.up + by })), 0.8, all),
            { by: 'men', line: shift(all((go) => swell(go, oom, 'C3+G3+E4*7! .')), by), loud: 0.46 },
            { by: 'war', line: all(roll), loud: 0.45 },
            { by: 'lute', line: shift(all((go) => `${rest(steps(go) - go.after * 8)} ${eats(go)}`), by), loud: 0.95, pan: 0.1 },
            { by: 'viol', line: shift(all((go) => `${rest(steps(go) - go.after * 8)} ${belly(go)}`), by + 12), loud: 0.5, pan: -0.2 },
          ],
          close: [
            ...crew(seats.map((seat) => ({ ...seat, up: seat.up + by })), 1.05, once(LAST)),
            { by: 'men', line: shift(swell(LAST, oom, 'C3+G3+E4*7! .'), by), loud: 0.62 },
            { by: 'war', line: roll(LAST), loud: 0.62 },
            { by: 'lute', line: shift(`${rest(24)} . . . . . . G4' G4' C5*4'`, by), loud: 1.1, pan: 0.1 },
          ],
        };
      },
    },
    eldritch: {
      how: 'By the seventh go the whole harbour’s on its feet, and so’s the water. Then it’s dinner time, and he plays it again on a wet piano, with a sandwich in the other hand.',
      band: () => {
        const by = -4;
        const seats: Seat[] = [
          { by: 'bassClarinet', on: 0, up: by - 12, loud: 1, pan: -0.25 },
          { by: 'trombone', on: 1, up: by - 12, loud: 0.76, pan: 0.35 },
          { by: 'horn', on: 2, up: by, loud: 0.68, pan: 0.1 },
          { by: 'flugel', on: 4, up: by, loud: 0.62, pan: -0.1 },
          { by: 'buoy', on: 5, up: by, loud: 0.42, pan: 0.45 },
        ];
        const oom = (chord: string) => comp(chord, 'x*4', { mid: 'G3', size: 3 });
        const roll = (go: Go) => `${from(1, go, (rung) => (rung > 4 ? 'X X X X' : rung > 2 ? 'X . x x' : 'X . . .'), 'X . . . . . . .')} ${wait(go)}`;
        const wave = (go: Go) => `${rest(steps(go) - (go.since ?? 0) * 4 - go.after * 8 - (go.rungs === 7 ? 12 : 4))} X ${rest(go.after * 8 + (go.rungs === 7 ? 11 : 3))}`;
        const lunch = (go: Go, line: (go: Go) => string) => `${rest(steps(go) - go.after * 8)} ${line(go)}`;
        return {
          step: 0.17,
          bar: 4,
          beat: 2,
          open: [
            ...crew(seats, 1.05, once(FIRST)),
            { by: 'organ', line: shift(swell(FIRST, oom, 'C3+G3+E4*7! .'), by), loud: 0.62 },
            { by: 'timpani', line: roll(FIRST), loud: 0.5 },
            { by: 'tide', line: wave(FIRST), loud: 0.7 },
            { by: 'sunk', line: shift(`${rest(36)} . . . . ${PECKISH}`, by), loud: 1.05, pan: 0.1 },
          ],
          body: [
            ...crew(seats, 0.8, all),
            { by: 'organ', line: shift(all((go) => swell(go, oom, 'C3+G3+E4*7! .')), by), loud: 0.46 },
            { by: 'timpani', line: all(roll), loud: 0.38 },
            { by: 'tide', line: all(wave), loud: 0.52 },
            { by: 'sunk', line: shift(all((go) => lunch(go, eats)), by), loud: 0.95, pan: 0.1 },
            { by: 'tuba', line: shift(all((go) => lunch(go, belly)), by), loud: 0.45, pan: -0.2 },
          ],
          close: [
            ...crew(seats, 1.05, once(LAST)),
            { by: 'organ', line: shift(swell(LAST, oom, 'C3+G3+E4*7! .'), by), loud: 0.62 },
            { by: 'timpani', line: roll(LAST), loud: 0.5 },
            { by: 'tide', line: wave(LAST), loud: 0.7 },
            { by: 'sunk', line: shift(`${rest(24)} . . . . . . G4' G4' C5*4'`, by), loud: 1.05, pan: 0.1 },
          ],
        };
      },
    },
  },
};
