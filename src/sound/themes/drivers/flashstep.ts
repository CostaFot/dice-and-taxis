import type { Theme } from '../theme.ts';
import { rest, shift } from '../write.ts';

/** Quick, even and very quiet. It was there before you were. */
const STEPS = "D4' A4' E4' A4' F4' A4' E4' C4'";

/** What everybody's listening to instead: a slow tune, and what's under it. */
interface Scene {
  tune: string;
  low: string;
  /** In bars. */
  long: number;
  /** How many steps it goes on for once it thinks nobody's there, and how long before anybody says anything. */
  alone: number;
  nothing: number;
}
const FIRST: Scene = { tune: 'A4*8, | C5*6, Bb4*2, | A4*8, | F4*6, . .', low: 'D3*8, | F3*8, | Bb2*8, | D3*6, . .', long: 4, alone: 11, nothing: 13 };
const SCENES: readonly Scene[] = [
  { tune: 'D5*8, | C5*4, A4*4, | Bb4*6, G4*2, | A4*8, | G4*4, F4*4, | E4*7, .', low: 'Bb2*8, | F3*8, | G2*8, | D3*8, | G2*8, | A2*7, .', long: 6, alone: 13, nothing: 11 },
  { tune: 'F4*4, G4*4, | A4*8, | D5*6, C5*2, | A4*7, .', low: 'D3*8, | F3*8, | Bb2*8, | D3*7, .', long: 4, alone: 5, nothing: 11 },
  { tune: 'A4*8, | D5*8, | E5*6, D5*2, | C5*8, | Bb4*6, A4*2, | G4*8, | A4*4, E4*4, | F4*7, .', low: 'D3*8, | Bb2*8, | C3*8, | F3*8, | G2*8, | G2*8, | A2*8, | D3*7, .', long: 8, alone: 14, nothing: 10 },
  { tune: 'A4*8, | F4*8, | G4*4, A4*4, | D4*7, .', low: 'F2*8, | Bb2*8, | C3*8, | D3*7, .', long: 4, alone: 3, nothing: 13 },
  { tune: 'D5*8, | A4*8, | Bb4*4, C5*4, | A4*8, | G4*4, E4*4, | D4*7, .', low: 'D3*8, | F3*8, | G2*8, | F2*8, | A2*8, | D3*7, .', long: 6, alone: 10, nothing: 14 },
];

const after = ({ alone, nothing }: Scene): string => rest(alone + nothing);
const quietly = ({ long, alone, nothing }: Scene): string => `${Array.from({ length: long }, () => STEPS).join(' | ')} | ${Array.from({ length: alone }, (_, i) => STEPS.split(' ')[i % 8]).join(' ')} ${rest(nothing)}`;
const all = (part: (scene: Scene, i: number) => string): string => SCENES.map(part).join(' | ');
const only = (which: readonly number[], part: (scene: Scene) => string) => all((scene, i) => (which.includes(i) ? part(scene) : rest(scene.long * 8 + scene.alone + scene.nothing)));
const tune = (scene: Scene): string => `${scene.tune} | ${after(scene)}`;
const low = (scene: Scene): string => `${scene.low} | ${after(scene)}`;

export const theme: Theme = {
  id: 'flashstep',
  motif: STEPS,
  idea: 'It’s been playing for a while before you notice, quietly, behind something else. You only find out that it was there when it stops.',
  cities: {
    normal: {
      how: 'A piano being thoughtful over a cello, with nothing at all the matter. There’s a nylon guitar behind the curtain. There was.',
      band: () => ({
        step: 0.127,
        bar: 8,
        beat: 4,
        open: [
          { by: 'nylon', line: quietly(FIRST), loud: 0.46, pan: 0.45 },
          { by: 'piano', line: tune(FIRST), loud: 0.95, pan: -0.1 },
          { by: 'cello', line: low(FIRST), loud: 0.5, pan: -0.3 },
        ],
        body: [
          { by: 'nylon', line: all(quietly), loud: 0.42, pan: 0.45 },
          { by: 'piano', line: only([0, 3], tune), loud: 0.75, pan: -0.1 },
          { by: 'clarinet', line: only([1, 4], tune), loud: 0.5, pan: -0.2 },
          { by: 'strings', line: only([2], tune), loud: 0.5 },
          { by: 'cello', line: all(low), loud: 0.42, pan: -0.3 },
        ],
        close: [
          // Everybody's gone, and here he is.
          { by: 'cello', line: `D3*14, ${rest(18)}`, loud: 0.42, pan: -0.3 },
          { by: 'nylon', line: `${STEPS} | ${STEPS} | D4' A4' E4' . . . . . | D4*8,`, loud: 0.5, pan: 0.2 },
        ],
      }),
    },
    future: {
      how: 'A long, clean tone, like a lobby. The building’s had something running underneath since before it was built, and nobody’s found the off switch, because it’s got one.',
      band: () => ({
        step: 0.119,
        bar: 8,
        beat: 4,
        open: [
          { by: 'seq', line: quietly(FIRST), loud: 0.5, pan: 0.45 },
          { by: 'glassy', line: tune(FIRST), loud: 0.72, pan: -0.1 },
          { by: 'sub', line: shift(low(FIRST), -12).replace(/,/g, ''), loud: 0.6 },
        ],
        body: [
          { by: 'seq', line: all(quietly), loud: 0.46, pan: 0.45 },
          { by: 'glassy', line: only([0, 2, 4], tune), loud: 0.56, pan: -0.1 },
          { by: 'oohs', line: only([1, 3], tune), loud: 0.56, pan: -0.2 },
          { by: 'sub', line: shift(all(low), -12).replace(/,/g, ''), loud: 0.52 },
          { by: 'haze', line: only([2], (scene) => `${scene.tune.split(' | ').map((_, i) => ['F4+A4', 'F4+Bb4', 'E4+G4', 'F4+A4', 'D4+G4', 'D4+Bb4', 'E4+G4', 'D4+A4'][i]).map((chord) => `${chord}*8`).join(' | ')} | ${after(scene)}`), loud: 0.27 },
        ],
        close: [
          { by: 'sub', line: `D2*14 ${rest(18)}`, loud: 0.5 },
          { by: 'seq', line: `${STEPS} | ${STEPS} | D4' A4' E4' . . . . . | D4*8`, loud: 0.62, pan: 0.2 },
        ],
      }),
    },
    fantasy: {
      how: 'Viols, at a banquet, playing something about a swan. The lute isn’t on the list of musicians. It isn’t on any list.',
      band: () => {
        const by = (line: string) => shift(line, 2);
        return {
          step: 0.136,
          bar: 8,
          beat: 4,
          open: [
            { by: 'lute', line: by(quietly(FIRST)), loud: 0.42, pan: 0.45 },
            { by: 'viols', line: by(tune(FIRST)), loud: 0.95, pan: -0.1 },
            { by: 'gamba', line: by(low(FIRST)), loud: 0.6, pan: -0.3 },
          ],
          body: [
            { by: 'lute', line: by(all(quietly)), loud: 0.37, pan: 0.45 },
            { by: 'viols', line: by(only([0, 3], tune)), loud: 0.72, pan: -0.1 },
            { by: 'tenor', line: by(only([1, 4], tune)), loud: 0.62, pan: -0.2 },
            { by: 'women', line: by(only([2], tune)), loud: 0.56 },
            { by: 'gamba', line: by(all(low)), loud: 0.5, pan: -0.3 },
          ],
          close: [
            { by: 'gamba', line: by(`D3*14, ${rest(18)}`), loud: 0.5, pan: -0.3 },
            { by: 'lute', line: by(`${STEPS} | ${STEPS} | D4' A4' E4' . . . . . | D4*8,`), loud: 0.5, pan: 0.2 },
          ],
        };
      },
    },
    eldritch: {
      how: 'There’s a band on the pier, playing something slow about the sea. There’s somebody under the boards, keeping up with it. The band think that’s the sea.',
      band: () => {
        const by = (line: string) => shift(line, -1);
        return {
          step: 0.138,
          bar: 8,
          beat: 4,
          open: [
            { by: 'pizz', line: by(quietly(FIRST)), loud: 0.5, pan: 0.45 },
            { by: 'flugel', line: by(tune(FIRST)), loud: 1, pan: -0.1 },
            { by: 'harmonium', line: by(low(FIRST)), loud: 0.5, pan: -0.3 },
          ],
          body: [
            { by: 'pizz', line: by(all(quietly)), loud: 0.43, pan: 0.45 },
            { by: 'flugel', line: by(only([0, 3], tune)), loud: 0.78, pan: -0.1 },
            { by: 'saw', line: by(only([1, 4], tune)), loud: 0.58, pan: -0.2 },
            { by: 'horn', line: by(only([2], tune)), loud: 0.7 },
            { by: 'harmonium', line: by(all(low)), loud: 0.42, pan: -0.3 },
            { by: 'viol', line: by(all(low)), loud: 0.42, pan: 0.1 },
          ],
          close: [
            { by: 'harmonium', line: by(`D3*14, ${rest(18)}`), loud: 0.42, pan: -0.3 },
            { by: 'pizz', line: by(`${STEPS} | ${STEPS} | D4' A4' E4' . . . . . | D4*8,`), loud: 0.6, pan: 0.2 },
          ],
        };
      },
    },
  },
};
