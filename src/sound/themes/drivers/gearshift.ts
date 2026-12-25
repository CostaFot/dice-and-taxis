import type { InstrumentId } from '../orchestra.ts';
import type { Part, Theme } from '../theme.ts';
import { again, rest, shift } from '../write.ts';

/** What it's all for. It stands up straight and doesn't hurry, whatever's going on underneath. */
const TUNE = 'F#4*6 A4*2 | A4*8 | B4*6 A4*2 | F#4*8';
const ANSWER = 'G4*6 F#4*2 | D4*8 | E4*6 F#4*2 | E4*8';
/** The same idea, with something to carry. */
const LOAD = 'G4*6 B4*2 | B4*8 | D5*6 B4*2 | G4*8 | F#4*6 G4*2 | A4*8 | C#4*6 E4*2 | A4*8';

/** What each one does all day. None of them's a tune, and none of them's on the same beat as another. */
const CELLS = ['X . . X . . X .', '. X . . X . . X', '. . X . . . X .', 'X . . . . X . .', '. . . X . . . .'] as const;
/** Where each one stands for each chord. They only ever move one at a time. */
const FRAMES = {
  D: ['D3', 'A3', 'D4', 'F#4', 'A4'],
  Bm: ['B2', 'B3', 'D4', 'F#4', 'B4'],
  G: ['G2', 'B3', 'D4', 'G4', 'B4'],
  Em: ['E3', 'B3', 'E4', 'G4', 'B4'],
  A: ['A2', 'A3', 'C#4', 'E4', 'A4'],
  F: ['F3', 'A3', 'C4', 'F4', 'A4'],
} as const;
type Frame = keyof typeof FRAMES;

const cell = (part: number, frame: Frame): string => (CELLS[part] as string).split(' ').map((step) => (step === 'X' ? `${FRAMES[frame][part]}'` : step)).join(' ');

/** Taken apart and put back together: there are two of them to start with, and another one's in every half a bar. Then it stands up. */
const rebuild = (part: number, order: readonly number[], frame: Frame): string => {
  const waits = Math.max(0, order.indexOf(part) - 1) * 4;
  const going = again(cell(part, frame), 3).split(' ').slice(waits).join(' ');
  return `${waits ? `${rest(waits)} ` : ''}${going} | ${FRAMES[frame][part]}*7 .`;
};
const run = (part: number, frames: readonly Frame[]): string => frames.map((frame) => cell(part, frame)).join(' | ');
/** One tap each, from the bottom, and then all of them. He does it to everything. */
const check = (part: number, frame: Frame = 'D'): string => `${part ? `${rest(part)} ` : ''}${FRAMES[frame][part]}' ${part < 4 ? `${rest(4 - part)} ` : ''}. ${FRAMES[frame][part]}*9 .`;

const REBUILD = [0, 1, 3, 4, 2];
const SHIFT: readonly Frame[] = ['D', 'D', 'Bm', 'Bm', 'G', 'G', 'A', 'A'];
const HAUL: readonly Frame[] = ['Em', 'Em', 'G', 'G', 'D', 'D', 'A', 'A'];

interface Bay {
  by: InstrumentId;
  up?: number;
  loud: number;
  pan: number;
}
const works = (bays: readonly Bay[], loud: number, section: (part: number) => string): Part[] =>
  bays.map(({ by, up = 0, loud: own, pan }, part) => ({ by, line: shift(section(part), up), loud: own * loud, pan }));

/** All of it at once, from the first beat, with the tune on top. Nobody's in the car long enough to watch it being put together. */
const OPEN = (part: number) => run(part, SHIFT.slice(0, 4));
const BODY = (part: number) => `${run(part, SHIFT.slice(4))} | ${check(part)} | ${run(part, HAUL)} | ${rebuild(part, REBUILD, 'F')} | ${run(part, SHIFT)} | ${check(part, 'G')}`;
/** The spanner. */
const CLICKS = 'X . . . X . . .';
/** The same shape for whoever has the tune, and for whoever's keeping time. */
const SINGS = `${ANSWER} | ${rest(16)} | ${LOAD} | ${rest(32)} | ${TUNE} | ${ANSWER} | ${rest(16)}`;
const keeps = (busy: string, taps = rest(16), clicks = busy): string =>
  `${again(`${busy} |`, 4)} ${taps} | ${again(`${busy} |`, 8)} ${again(`${clicks} |`, 3)} ${rest(8)} | ${again(`${busy} |`, 8)} ${taps}`;
const CLOSE = (part: number) => `${cell(part, 'G')} | ${cell(part, 'A')} | ${part ? `${rest(part)} ` : ''}${FRAMES.D[part]}' ${part < 4 ? `${rest(4 - part)} ` : ''}. ${FRAMES.D[part]}*10`;

export const theme: Theme = {
  id: 'gearshift',
  motif: TUNE,
  idea: 'Five parts that don’t look as if they go together, all going at once, and an upright, honest tune standing on top of them. Every so often he stops, checks each one from the bottom, and carries on.',
  cities: {
    normal: {
      how: 'A bassoon, a marimba and an electric piano, on a workbench. Somebody taps each one with a spanner, and nods.',
      band: () => {
        const bays: Bay[] = [
          { by: 'bassoon', up: 0, loud: 1.05, pan: -0.2 },
          { by: 'pizz', up: 0, loud: 1, pan: 0.45 },
          { by: 'marimba', up: 0, loud: 1, pan: -0.5 },
          { by: 'wurli', up: 0, loud: 0.85, pan: 0.15 },
          { by: 'vibes', up: 0, loud: 0.8, pan: 0.6 },
        ];
        const brush = "x . X' x x . X' .";
        return {
          step: 0.172,
          bar: 8,
          beat: 2,
          open: [
            ...works(bays, 0.92, OPEN),
            // The outside of him. It's very well finished.
            { by: 'horn', line: TUNE, loud: 0.85, pan: -0.05 },
            { by: 'brush', line: brush, loud: 0.42, pan: 0.1 },
          ],
          body: [
            ...works(bays, 0.85, BODY),
            { by: 'horn', line: SINGS, loud: 0.66, pan: -0.05 },
            { by: 'brush', line: keeps(brush), loud: 0.34, pan: 0.1 },
            { by: 'wood', line: keeps(rest(8), `x x x x x . X ${rest(9)}`, CLICKS), loud: 0.3, pan: 0.3 },
          ],
          close: [
            ...works(bays, 1, CLOSE),
            { by: 'wood', line: `${rest(16)} | x x x x x . X ${rest(9)}`, loud: 0.3, pan: 0.3 },
          ],
        };
      },
    },
    future: {
      how: 'Something as tall as a building folds itself up for the airport. Every part locks, and says that it has.',
      band: () => {
        const bays: Bay[] = [
          { by: 'fmBass', up: -12, loud: 1.05, pan: 0 },
          { by: 'knock', up: 0, loud: 0.85, pan: 0.45 },
          { by: 'seq', up: 0, loud: 1.05, pan: -0.5 },
          { by: 'brassy', up: 0, loud: 0.62, pan: 0.2 },
          { by: 'chimes', up: 0, loud: 0.8, pan: -0.25 },
        ];
        const punch = 'X . . x X . . .';
        const hush = '. . x . . . x x';
        return {
          step: 0.162,
          bar: 8,
          beat: 2,
          open: [
            ...works(bays, 0.92, OPEN),
            { by: 'robots', line: TUNE, loud: 0.95, pan: -0.05 },
            { by: 'punch', line: punch, loud: 0.55 },
            { by: 'hush', line: hush, loud: 0.42, pan: 0.3 },
          ],
          body: [
            ...works(bays, 0.82, BODY),
            { by: 'robots', line: SINGS, loud: 0.76, pan: -0.05 },
            { by: 'punch', line: keeps(punch), loud: 0.46 },
            { by: 'hush', line: keeps(hush), loud: 0.38, pan: 0.3 },
            { by: 'servo', line: keeps(rest(8), `x . x . x . X ${rest(9)}`, CLICKS), loud: 0.38, pan: 0.35 },
          ],
          close: [
            ...works(bays, 1, CLOSE),
            { by: 'servo', line: `${rest(16)} | x . x . x . X ${rest(9)}`, loud: 0.42, pan: 0.35 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A suit of armour, getting dressed by itself. There’s a small bell on top, and it’s been asked about the bell.',
      band: () => {
        const by = -2;
        const bays: Bay[] = [
          { by: 'gamba', up: by, loud: 1, pan: -0.2 },
          { by: 'lute', up: by, loud: 1.05, pan: 0.45 },
          { by: 'crumhorn', up: by, loud: 0.62, pan: -0.5 },
          { by: 'portative', up: by, loud: 0.72, pan: 0.15 },
          { by: 'handbell', up: by, loud: 0.62, pan: 0.6 },
        ];
        const frame = 'X . . x X . x .';
        return {
          step: 0.182,
          bar: 8,
          beat: 2,
          open: [
            ...works(bays, 0.92, OPEN),
            { by: 'tenor', line: shift(TUNE, by), loud: 0.95, pan: -0.05 },
            { by: 'frame', line: frame, loud: 0.55 },
          ],
          body: [
            ...works(bays, 0.85, BODY),
            { by: 'tenor', line: shift(SINGS, by), loud: 0.76, pan: -0.05 },
            { by: 'frame', line: keeps(frame), loud: 0.45 },
            { by: 'wood', line: keeps(rest(8), `x x x x x . X ${rest(9)}`, CLICKS), loud: 0.32, pan: 0.3 },
          ],
          close: [
            ...works(bays, 1, CLOSE),
            { by: 'wood', line: `${rest(16)} | x x x x x . X ${rest(9)}`, loud: 0.34, pan: 0.3 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A pump house, with every pump going. There’s a drip as well. He hasn’t found the drip.',
      band: () => {
        const by = -4;
        const bays: Bay[] = [
          { by: 'bassClarinet', up: by, loud: 1, pan: -0.2 },
          { by: 'harmonium', up: by, loud: 0.7, pan: 0.45 },
          { by: 'sunk', up: by, loud: 0.95, pan: -0.5 },
          { by: 'clarinet', up: by, loud: 0.62, pan: 0.15 },
          { by: 'xylo', up: by, loud: 0.62, pan: 0.6 },
        ];
        const frame = 'X . . x X . x .';
        return {
          step: 0.186,
          bar: 8,
          beat: 2,
          open: [
            ...works(bays, 0.92, OPEN),
            { by: 'horn', line: shift(TUNE, by), loud: 1, pan: -0.05 },
            { by: 'frame', line: frame, loud: 0.55 },
            { by: 'drip', line: `. . . . . x ${rest(10)}`, loud: 0.5, pan: -0.6 },
          ],
          body: [
            ...works(bays, 0.85, BODY),
            { by: 'horn', line: shift(SINGS, by), loud: 0.82, pan: -0.05 },
            { by: 'frame', line: keeps(frame), loud: 0.44 },
            { by: 'rim', line: keeps(rest(8), `x x x x x . X ${rest(9)}`, CLICKS), loud: 0.29, pan: 0.3 },
            // It isn't on any of the beats. It never will be.
            { by: 'drip', line: `. . . . . x ${rest(22)}`, loud: 0.42, pan: -0.6 },
          ],
          close: [
            ...works(bays, 1, CLOSE),
            { by: 'rim', line: `${rest(16)} | x x x x x . X ${rest(9)}`, loud: 0.3, pan: 0.3 },
            { by: 'drip', line: `${rest(29)} x . .`, loud: 0.7, pan: -0.6 },
          ],
        };
      },
    },
  },
};
