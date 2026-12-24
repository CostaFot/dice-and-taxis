import type { InstrumentId } from '../orchestra.ts';
import type { Part, Theme } from '../theme.ts';
import { again, rest, shift } from '../write.ts';

/** Every part, tapped once, from the bottom. All of it's there. */
const CHECK = "D3' A3' D4' F#4' A4' . D3+A3+D4+F#4+A4*6 . . . .";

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

/** Assembly: the first one's by itself, and the others click in, a bar apart. Then it stands up. */
const assemble = (part: number, order: readonly number[], frame: Frame = 'D'): string => {
  const turn = order.indexOf(part);
  return [...order.map((_, bar) => (bar < turn ? rest(8) : cell(part, frame))), `${FRAMES[frame][part]}*7 .`].join(' | ');
};
/** Click. */
const clicks = (order: readonly number[], hit: string): string => [...order.map(() => `${hit} ${rest(7)}`), `${hit} ${rest(7)}`].join(' | ');
const run = (part: number, frames: readonly Frame[]): string => frames.map((frame) => cell(part, frame)).join(' | ');
/** One tap each, from the bottom, and then all of them. */
const check = (part: number, frame: Frame = 'D'): string => `${part ? `${rest(part)} ` : ''}${FRAMES[frame][part]}' ${part < 4 ? `${rest(4 - part)} ` : ''}. ${FRAMES[frame][part]}*6 . . . .`;

const ORDER = [0, 2, 1, 4, 3];
const REBUILD = [3, 1, 4, 0, 2];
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

const FIRST = [0, 2, 1];
/** Three bars of not going together, and then it does. */
const OPEN = (part: number) => `${part < 3 ? `${FIRST.map((_, bar) => (bar < FIRST.indexOf(part) ? rest(8) : cell(part, 'D'))).join(' | ')}` : rest(24)} | ${check(part)}`;
const BODY = (part: number) => `${assemble(part, ORDER)} | ${check(part)} | ${run(part, SHIFT)} | ${check(part, 'G')} | ${assemble(part, REBUILD, 'F')} | ${run(part, HAUL)} | ${check(part)}`;
const CLOSE = (part: number) => `${cell(part, 'G')} | ${cell(part, 'A')} | ${part ? `${rest(part)} ` : ''}${FRAMES.D[part]}' ${part < 4 ? `${rest(4 - part)} ` : ''}. ${FRAMES.D[part]}*10`;

export const theme: Theme = {
  id: 'gearshift',
  motif: CHECK,
  idea: 'Separate parts that don’t seem to go together. One after another they click into place, until there’s one upright, honest chord. Then he checks them all again.',
  cities: {
    normal: {
      how: 'Five things off a workbench: a bassoon, a plucked cello, a marimba, an electric piano and a vibraphone. Somebody’s tapping each one with a spanner and nodding.',
      band: () => {
        const bays: Bay[] = [
          { by: 'bassoon', up: 0, loud: 1.05, pan: -0.2 },
          { by: 'pizz', up: 0, loud: 1, pan: 0.45 },
          { by: 'marimba', up: 0, loud: 1, pan: -0.5 },
          { by: 'wurli', up: 0, loud: 0.85, pan: 0.15 },
          { by: 'vibes', up: 0, loud: 0.8, pan: 0.6 },
        ];
        return {
          step: 0.178,
          bar: 8,
          beat: 2,
          open: [
            ...works(bays, 1, OPEN),
            { by: 'wood', line: `X ${rest(7)} | X ${rest(7)} | X ${rest(7)} | x x x x x . X ${rest(9)}`, loud: 0.3, pan: 0.3 },
          ],
          body: [
            ...works(bays, 0.85, BODY),
            { by: 'wood', line: `${clicks(ORDER, 'X')} | x x x x x . X ${rest(9)} | ${rest(64)} | x x x x x . X ${rest(9)} | ${clicks(REBUILD, 'X')} | ${rest(64)} | x x x x x . X ${rest(9)}`, loud: 0.27, pan: 0.3 },
            // The outside of him. It's very well finished.
            { by: 'horn', line: `${rest(64)} | F#4*6, A4*2, | A4*8, | B4*6, A4*2, | F#4*8, | G4*6, F#4*2, | D4*8, | E4*6, F#4*2, | E4*8, | ${rest(64)} | G4*6, B4*2, | B4*8, | D5*6, B4*2, | G4*8, | F#4*6, G4*2, | A4*8, | C#4*6, E4*2, | A4*8, | ${rest(16)}`, loud: 0.5, pan: -0.05 },
            { by: 'brush', line: `${rest(64)} | ${Array.from({ length: 8 }, () => "x . X' x x . X' .").join(' | ')} | ${rest(64)} | ${Array.from({ length: 8 }, () => "x . X' x x . X' .").join(' | ')} | ${rest(16)}`, loud: 0.3, pan: 0.1 },
          ],
          close: [
            ...works(bays, 1, CLOSE),
            { by: 'wood', line: `${rest(16)} | x x x x x . X ${rest(9)}`, loud: 0.3, pan: 0.3 },
          ],
        };
      },
    },
    future: {
      how: 'A thing the height of a building, folding itself up small enough for the airport. Everything on it locks, and says so. It’s very proud of the seat belts.',
      band: () => {
        const bays: Bay[] = [
          { by: 'fmBass', up: -12, loud: 1.05, pan: 0 },
          { by: 'knock', up: 0, loud: 0.85, pan: 0.45 },
          { by: 'seq', up: 0, loud: 1.05, pan: -0.5 },
          { by: 'brassy', up: 0, loud: 0.62, pan: 0.2 },
          { by: 'chimes', up: 0, loud: 0.8, pan: -0.25 },
        ];
        return {
          step: 0.168,
          bar: 8,
          beat: 2,
          open: [
            ...works(bays, 1, OPEN),
            { by: 'servo', line: `X ${rest(7)} | X ${rest(7)} | X ${rest(7)} | x . x . x . X ${rest(9)}`, loud: 0.42, pan: 0.35 },
          ],
          body: [
            ...works(bays, 0.82, BODY),
            { by: 'servo', line: `${clicks(ORDER, 'X')} | x . x . x . X ${rest(9)} | ${rest(64)} | x . x . x . X ${rest(9)} | ${clicks(REBUILD, 'X')} | ${rest(64)} | x . x . x . X ${rest(9)}`, loud: 0.36, pan: 0.35 },
            { by: 'robots', line: `${rest(64)} | F#4*6 A4*2 | A4*8 | B4*6 A4*2 | F#4*8 | G4*6 F#4*2 | D4*8 | E4*6 F#4*2 | E4*8 | ${rest(64)} | G4*6 B4*2 | B4*8 | D5*6 B4*2 | G4*8 | F#4*6 G4*2 | A4*8 | C#4*6 E4*2 | A4*8 | ${rest(16)}`, loud: 0.62, pan: -0.05 },
            { by: 'punch', line: `${rest(64)} | ${Array.from({ length: 8 }, () => 'X . . x X . . .').join(' | ')} | ${rest(64)} | ${Array.from({ length: 8 }, () => 'X . . x X . . .').join(' | ')} | ${rest(16)}`, loud: 0.42 },
            { by: 'hush', line: `${rest(64)} | ${Array.from({ length: 8 }, () => '. . x . . . x .').join(' | ')} | ${rest(64)} | ${Array.from({ length: 8 }, () => '. . x . . . x x').join(' | ')} | ${rest(16)}`, loud: 0.36, pan: 0.3 },
          ],
          close: [
            ...works(bays, 1, CLOSE),
            { by: 'servo', line: `${rest(16)} | x . x . x . X ${rest(9)}`, loud: 0.42, pan: 0.35 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A suit of armour getting dressed by itself. Greaves, breastplate, gauntlets, visor, and a small bell on top that it’s been asked about.',
      band: () => {
        const bays: Bay[] = [
          { by: 'gamba', up: -2, loud: 1, pan: -0.2 },
          { by: 'lute', up: -2, loud: 1.05, pan: 0.45 },
          { by: 'crumhorn', up: -2, loud: 0.62, pan: -0.5 },
          { by: 'portative', up: -2, loud: 0.72, pan: 0.15 },
          { by: 'handbell', up: -2, loud: 0.62, pan: 0.6 },
        ];
        return {
          step: 0.19,
          bar: 8,
          beat: 2,
          open: [
            ...works(bays, 1, OPEN),
            { by: 'wood', line: `X ${rest(7)} | X ${rest(7)} | X ${rest(7)} | x x x x x . X ${rest(9)}`, loud: 0.34, pan: 0.3 },
          ],
          body: [
            ...works(bays, 0.85, BODY),
            { by: 'wood', line: `${clicks(ORDER, 'X')} | x x x x x . X ${rest(9)} | ${rest(64)} | x x x x x . X ${rest(9)} | ${clicks(REBUILD, 'X')} | ${rest(64)} | x x x x x . X ${rest(9)}`, loud: 0.3, pan: 0.3 },
            { by: 'tenor', line: shift(`${rest(64)} | F#4*6 A4*2 | A4*8 | B4*6 A4*2 | F#4*8 | G4*6 F#4*2 | D4*8 | E4*6 F#4*2 | E4*8 | ${rest(64)} | G4*6 B4*2 | B4*8 | D5*6 B4*2 | G4*8 | F#4*6 G4*2 | A4*8 | C#4*6 E4*2 | A4*8 | ${rest(16)}`, -2), loud: 0.62, pan: -0.05 },
            { by: 'frame', line: `${rest(64)} | ${Array.from({ length: 8 }, () => 'X . . x X . x .').join(' | ')} | ${rest(64)} | ${Array.from({ length: 8 }, () => 'X . . x X . x .').join(' | ')} | ${rest(16)}`, loud: 0.42 },
          ],
          close: [
            ...works(bays, 1, CLOSE),
            { by: 'wood', line: `${rest(16)} | x x x x x . X ${rest(9)}`, loud: 0.34, pan: 0.3 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A pump house, starting up. Pedal, bellows, valve, wheel and a whistle, and one at a time they fall in. There’s a drip as well. He hasn’t found the drip.',
      band: () => {
        const by = -4;
        const bays: Bay[] = [
          { by: 'bassClarinet', up: by, loud: 1, pan: -0.2 },
          { by: 'harmonium', up: by, loud: 0.7, pan: 0.45 },
          { by: 'sunk', up: by, loud: 0.95, pan: -0.5 },
          { by: 'clarinet', up: by, loud: 0.62, pan: 0.15 },
          { by: 'xylo', up: by, loud: 0.62, pan: 0.6 },
        ];
        const tapped = `x x x x x . X ${rest(9)}`;
        const steady = again('X . . x X . x . |', 8).replace(/ \|$/, '');
        return {
          step: 0.194,
          bar: 8,
          beat: 2,
          open: [
            ...works(bays, 1, OPEN),
            { by: 'rim', line: `X ${rest(7)} | X ${rest(7)} | X ${rest(7)} | ${tapped}`, loud: 0.3, pan: 0.3 },
            { by: 'drip', line: `. . . . . x ${rest(14)}`, loud: 0.5, pan: -0.6 },
          ],
          body: [
            ...works(bays, 0.85, BODY),
            { by: 'rim', line: `${clicks(ORDER, 'X')} | ${tapped} | ${rest(64)} | ${tapped} | ${clicks(REBUILD, 'X')} | ${rest(64)} | ${tapped}`, loud: 0.27, pan: 0.3 },
            { by: 'horn', line: shift(`${rest(64)} | F#4*6 A4*2 | A4*8 | B4*6 A4*2 | F#4*8 | G4*6 F#4*2 | D4*8 | E4*6 F#4*2 | E4*8 | ${rest(64)} | G4*6 B4*2 | B4*8 | D5*6 B4*2 | G4*8 | F#4*6 G4*2 | A4*8 | C#4*6 E4*2 | A4*8 | ${rest(16)}`, by), loud: 0.7, pan: -0.05 },
            { by: 'frame', line: `${rest(64)} | ${steady} | ${rest(64)} | ${steady} | ${rest(16)}`, loud: 0.4 },
            // It isn't on any of the beats. It never will be.
            { by: 'drip', line: `. . . . . x ${rest(11)}`, loud: 0.42, pan: -0.6 },
          ],
          close: [
            ...works(bays, 1, CLOSE),
            { by: 'rim', line: `${rest(16)} | ${tapped}`, loud: 0.3, pan: 0.3 },
            { by: 'drip', line: `${rest(29)} x . .`, loud: 0.7, pan: -0.6 },
          ],
        };
      },
    },
  },
};
