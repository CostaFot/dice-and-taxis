import type { InstrumentId } from '../orchestra.ts';
import type { Part, Theme } from '../theme.ts';
import { comp, rest, shift } from '../write.ts';

/** Seven steps, in a world that's built out of eights. */
const LEVEL = ['A4', 'A4', 'B4', 'A4', 'A4', 'G4', 'A4'] as const;
/** So many of them, from wherever it had got to. It's the same the whole way: nothing here has a loudness on it. */
const onward = (steps: number, from: number, mark = "'"): string => Array.from({ length: steps }, (_, i) => `${LEVEL[(from + i) % 7]}${mark}`).join(' ');

/** Somebody else's tune, going the other way: in on one side, out on the other. */
const passing = (by: InstrumentId, tune: string, at: number, steps: number, loud: number): Part[] => {
  const notes = tune.split(' ');
  const long = (some: readonly string[]) => some.reduce((sum, note) => sum + Number(/\*(\d+)/.exec(note)?.[1] ?? 1), 0);
  const cut = [0, Math.round(notes.length / 3), Math.round((notes.length * 2) / 3), notes.length];
  let now = at;
  return [0, 1, 2].map((third) => {
    const some = notes.slice(cut[third], cut[third + 1]);
    const line = `${rest(now)} ${['{0.35>1}', '{1}', '{1>0.25}'][third]} ${some.join(' ')} {1} ${rest(steps - now - long(some))}`;
    now += long(some);
    return { by, line, loud, pan: (third - 1) * 0.75 };
  });
};

/** Doris's, Mr Normal's, CABBY's and Barry's. They're all going somewhere as well. */
const DORIS = 'E4*2 G4 A4 G4*2 . E4 G4 F4 E4 D4 A4*3';
const STEVE = 'E4*2 F4*2 G4*2 E4*2 D4*2 E4*2 F4*4';
const CABBY = 'C5 E5 D5 G5 E5 A5 G5 B5';
const BARRY = 'D4 G4 A4 B4*2 G4 E5*2 D5*5';

const OPEN = 40;
const BODY = 280;
const CLOSE = 32;

export const theme: Theme = {
  id: 'momentum',
  motif: LEVEL.join(' '),
  idea: 'One level line that doesn’t stop for breath. Bar lines and other people’s tunes go past it. It never gets louder or quicker, because it isn’t angry and it isn’t racing. It just isn’t stopping.',
  cities: {
    normal: {
      how: 'One guitar, one bass and a drummer who’s been told there’s only one thing to do. Doris’s tune goes by the window, and Mr Normal’s, and Barry’s.',
      band: () => {
        const road = (chords: string) => comp(chords, "b' . b' . b' . b' . |", { low: 'E2' }).replace(/ \|$/, '');
        const chords = 'Am Am F F C C G G Dm Dm Am Am F F G G Am Am C C F F Dm Dm Em Em Am Am F F C C G G Am';
        const beat = { stomp: 'X . . . X . X .', snare: '. . X . . . X .', tick: 'x x x x x x x x' };
        return {
          step: 0.151,
          bar: 8,
          beat: 2,
          open: [
            { by: 'archtop', line: onward(OPEN, 0), loud: 0.95 },
            { by: 'fingers', line: road('Am Am F F G'), loud: 0.62 },
            { by: 'stomp', line: beat.stomp, loud: 0.45 },
            { by: 'snare', line: beat.snare, loud: 0.3, pan: 0.1 },
            { by: 'tick', line: beat.tick, loud: 0.36, pan: 0.25 },
          ],
          body: [
            { by: 'archtop', line: onward(BODY, OPEN), loud: 0.8 },
            { by: 'fingers', line: road(chords), loud: 0.52 },
            { by: 'hammond', line: comp(chords.split(' ').filter((_, i) => i % 2 === 0).join(' '), 'x*16, |', { mid: 'E4', size: 3 }).replace(/ \|$/, '').split(' | ').slice(0, 17).join(' | ') + ' | A3+C4+E4*8,', loud: 0.27, pan: -0.3 },
            ...passing('clarinet', DORIS, 34, BODY, 0.75),
            ...passing('piano', STEVE, 98, BODY, 0.8),
            ...passing('harmonica', BARRY, 164, BODY, 0.6),
            ...passing('pizz', CABBY, 232, BODY, 1),
            { by: 'stomp', line: beat.stomp, loud: 0.38 },
            { by: 'snare', line: beat.snare, loud: 0.25, pan: 0.1 },
            { by: 'tick', line: beat.tick, loud: 0.3, pan: 0.25 },
          ],
          close: [
            // Everybody else has arrived. It's still going when you shut the door.
            { by: 'archtop', line: onward(CLOSE, OPEN + BODY), loud: 0.95 },
            { by: 'fingers', line: `${road('F G')} | A2*16`, loud: 0.62 },
            { by: 'stomp', line: `${beat.stomp} | ${beat.stomp} | X ${rest(15)}`, loud: 0.45 },
            { by: 'snare', line: `${beat.snare} | ${beat.snare} | ${rest(16)}`, loud: 0.3, pan: 0.1 },
            { by: 'tick', line: `${beat.tick} | ${beat.tick} | x ${rest(15)}`, loud: 0.36, pan: 0.25 },
          ],
        };
      },
    },
    future: {
      how: 'A line on a monitor that ought to have gone up or down by now. It’s been checked. The city slides by behind it in both directions.',
      band: () => {
        const hum = (chords: string) => comp(chords, 'x*16 |', { mid: 'A3', size: 4 });
        const chords = 'Am9 Fmaj9 Cmaj9 G6 Dm9 Am9 Fmaj9 G6 Am9 Cmaj9 Fmaj9 Dm9 Em7 Am9 Fmaj9 Cmaj9 G6';
        const road = (notes: string) => notes.split(' ').map((note) => `${note}' . ${note}' ${note}' . ${note}' ${note}' .`).join(' | ');
        const kick = 'x . . . x . . .';
        const bass = 'A1 A1 F1 F1 C2 C2 G1 G1 D2 D2 A1 A1 F1 F1 G1 G1 A1 A1 C2 C2 F1 F1 D2 D2 E1 E1 A1 A1 F1 F1 C2 C2 G1 G1 A1';
        return {
          step: 0.142,
          bar: 8,
          beat: 2,
          open: [
            { by: 'sine', line: onward(OPEN, 0), loud: 0.95 },
            { by: 'knock', line: onward(OPEN, 0), loud: 0.42 },
            { by: 'seq', line: shift(onward(OPEN, 0), -12), loud: 0.62, pan: -0.2 },
            { by: 'rubber', line: road('A1 A1 F1 F1 G1'), loud: 0.62 },
            { by: 'thump', line: kick, loud: 0.5 },
            { by: 'chip', line: '. . x . . . x .', loud: 0.36, pan: 0.3 },
          ],
          body: [
            { by: 'sine', line: onward(BODY, OPEN), loud: 0.8 },
            { by: 'knock', line: onward(BODY, OPEN), loud: 0.34 },
            { by: 'seq', line: shift(onward(BODY, OPEN), -12), loud: 0.5, pan: -0.2 },
            { by: 'haze', line: `${hum(chords)} A3+B3+C4+E4*8`, loud: 0.26 },
            { by: 'rubber', line: road(bass), loud: 0.5 },
            ...passing('robots', DORIS, 34, BODY, 0.85),
            ...passing('tines', STEVE, 98, BODY, 0.9),
            ...passing('bits', BARRY, 164, BODY, 0.8),
            ...passing('crystal', CABBY, 232, BODY, 0.8),
            { by: 'thump', line: kick, loud: 0.42 },
            { by: 'chip', line: '. . x . . . x .', loud: 0.3, pan: 0.3 },
          ],
          close: [
            { by: 'sine', line: onward(CLOSE, OPEN + BODY), loud: 0.95 },
            { by: 'knock', line: onward(CLOSE, OPEN + BODY), loud: 0.42 },
            { by: 'seq', line: shift(onward(CLOSE, OPEN + BODY), -12), loud: 0.62, pan: -0.2 },
            { by: 'rubber', line: `${road('F1 G1')} | A1*16`, loud: 0.62 },
            { by: 'thump', line: `${kick} | ${kick} | x ${rest(15)}`, loud: 0.5 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A hurdy-gurdy, which has a wheel, so it never needed to breathe. Village after village goes past with its own band out, and it doesn’t learn any of the names.',
      band: () => {
        const by = -2;
        const walk = (chords: string) => shift(comp(chords, "b*2' . f' b*2' . f' |", { low: 'E2' }), by).replace(/ \|$/, '');
        const chords = 'Am Am F F C C G G Dm Dm Am Am F F G G Am Am C C F F Dm Dm Em Em Am Am F F C C G G Am';
        const drum = 'X . x . X . x x';
        return {
          step: 0.161,
          bar: 8,
          beat: 2,
          open: [
            { by: 'hurdy', line: shift(onward(OPEN, 0, ''), by), loud: 0.9 },
            { by: 'gamba', line: walk('Am Am F F G'), loud: 0.55, pan: 0.15 },
            { by: 'frame', line: drum, loud: 0.5 },
          ],
          body: [
            { by: 'hurdy', line: shift(onward(BODY, OPEN, ''), by), loud: 0.76 },
            { by: 'gamba', line: walk(chords), loud: 0.46, pan: 0.15 },
            { by: 'lute', line: shift(comp(chords, ". . x' . . . x' . |", { mid: 'E4', size: 3 }), by).replace(/ \|$/, ''), loud: 0.42, pan: -0.3 },
            ...passing('tenor', shift(DORIS, by), 34, BODY, 0.85),
            ...passing('fiddle', shift(STEVE, by), 98, BODY, 0.7),
            ...passing('recorder', shift(BARRY, by + 12), 164, BODY, 0.62),
            ...passing('musicBox', shift(CABBY, by), 232, BODY, 0.9),
            { by: 'frame', line: drum, loud: 0.4 },
          ],
          close: [
            { by: 'hurdy', line: shift(onward(CLOSE, OPEN + BODY, ''), by), loud: 0.9 },
            { by: 'gamba', line: `${walk('F G')} | ${shift('A2*16,', by)}`, loud: 0.55, pan: 0.15 },
            { by: 'frame', line: `${drum} | ${drum} | X ${rest(15)}`, loud: 0.5 },
          ],
        };
      },
    },
    eldritch: {
      how: 'It’s going straight across the harbour, along the bottom. Other people’s tunes go over the top of it, and one of them looks down.',
      band: () => {
        const by = -4;
        const walk = (chords: string) => shift(comp(chords, "b*2' . f' b*2' . f' |", { low: 'E2' }), by).replace(/ \|$/, '');
        const chords = 'Am Am F F C C G G Dm Dm Am Am F F G G Am Am C C F F Dm Dm Em Em Am Am F F C C G G Am';
        const tread = 'X . x . X . x x';
        return {
          step: 0.164,
          bar: 8,
          beat: 2,
          open: [
            { by: 'cello', line: shift(onward(OPEN, 0, ''), by), loud: 1 },
            { by: 'tuba', line: walk('Am Am F F G'), loud: 0.55, pan: 0.15 },
            { by: 'frame', line: tread, loud: 0.45 },
            { by: 'tide', line: `x ${rest(39)}`, loud: 0.35, pan: -0.3 },
          ],
          body: [
            { by: 'cello', line: shift(onward(BODY, OPEN, ''), by), loud: 0.84 },
            { by: 'tuba', line: walk(chords), loud: 0.46, pan: 0.15 },
            { by: 'harmonium', line: shift(comp(chords, ". . x' . . . x' . |", { mid: 'E4', size: 3 }), by).replace(/ \|$/, ''), loud: 0.36, pan: -0.3 },
            ...passing('sunk', shift(DORIS, by), 34, BODY, 0.95),
            ...passing('clarinet', shift(STEVE, by), 98, BODY, 0.75),
            ...passing('saw', shift(BARRY, by + 12), 164, BODY, 0.55),
            ...passing('kalimba', shift(CABBY, by), 232, BODY, 0.95),
            { by: 'frame', line: tread, loud: 0.36 },
            { by: 'tide', line: `x ${rest(69)}`, loud: 0.3, pan: -0.3 },
          ],
          close: [
            { by: 'cello', line: shift(onward(CLOSE, OPEN + BODY, ''), by), loud: 1 },
            { by: 'tuba', line: `${walk('F G')} | ${shift('A2*16,', by)}`, loud: 0.55, pan: 0.15 },
            { by: 'frame', line: `${tread} | ${tread} | X ${rest(15)}`, loud: 0.45 },
          ],
        };
      },
    },
  },
};
