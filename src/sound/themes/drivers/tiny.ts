import type { Theme } from '../theme.ts';
import { comp, rest, shift } from '../write.ts';

/** Down. And down again, over there. Gently. */
const steps = 'G2*3, . . . . . | D3*3, . . . . . | B2*3, . . . . . | C3*4, . . . .';

export const theme: Theme = {
  id: 'tiny',
  motif: steps,
  idea: 'Very low and very soft, because it’s something enormous being careful. A few notes a long way apart, and each one’s put down as if it might break. Something small always checks that it hasn’t.',
  cities: {
    normal: {
      how: 'A tuba, played by somebody who’s holding their breath, and a glockenspiel the size of a biscuit. Some strings come and stand nearby.',
      band: () => {
        const check = '. . . . D6, . . . | . . . . A5, . . . | . . . . G5, . . . | . . . . E5, . G5, .';
        return {
          step: 0.262,
          bar: 8,
          beat: 2,
          open: [
            { by: 'tuba', line: steps, loud: 1.05 },
            { by: 'horn', line: shift(steps, 12), loud: 0.5, pan: 0.1 },
            { by: 'felt', line: 'G2+G3*6, . . | D3+D4*6, . . | B2+B3*6, . . | C3+C4*6, . .', loud: 0.6, pan: -0.1 },
            { by: 'glock', line: check, loud: 0.3, pan: 0.35 },
          ],
          body: [
            { by: 'tuba', line: `${steps} | G2*3, . . . . . | E2*3, . . . . . | A2*3, . . . . . | D3*4, . . . . | ${rest(32)} | ${steps} | G2*3, . . . . . | E2*3, . . . A2, . | D2*4, . . . .`, loud: 0.85 },
            { by: 'horn', line: `${shift(steps, 12)} | G3*3, . . . . . | E3*3, . . . . . | A3*3, . . . . . | D4*4, . . . . | ${rest(32)} | ${shift(steps, 12)} | G3*3, . . . . . | E3*3, . . . A3, . | D3*4, . . . .`, loud: 0.42, pan: 0.1 },
            { by: 'felt', line: `G2+G3*6, . . | D3+D4*6, . . | B2+B3*6, . . | C3+C4*6, . . | G2+B3*6, . . | E2+G3*6, . . | A2+C4*6, . . | D3+A3*6, . . | C3+G3+E4*7, . | B2+G3+D4*7, . | A2+G3+C4*7, . | D3+A3+C4*7, . | G2+G3*6, . . | D3+D4*6, . . | B2+B3*6, . . | C3+C4*6, . . | G2+B3*6, . . | E2+G3*6, . . | D3+A3*6, . .`, loud: 0.52, pan: -0.1 },
            { by: 'glock', line: `${check} | . . . . D6, . . . | . . . . B5, . . . | . . . . A5, . . . | . . . . F#5, . A5, . | ${rest(32)} | ${check} | . . . . D6, . B5, . | . . . . G5, . . . | . . . . . . F#5, .`, loud: 0.24, pan: 0.35 },
            // They'd like to help, and they know better than to touch anything.
            { by: 'strings', line: `${rest(32)} | B3+D4+G4*8, | B3+D4+G4*8, | C4+E4+A4*8, | C4+D4+A4*8, | C4+E4+G4*8, | G3+B3+D4*8, | G3+C4+E4*8, | A3+C4+F#4*8, | ${rest(56)}`, loud: 0.38, wet: 0.5 },
            { by: 'cello', line: `${rest(64)} | {0.7} E4*4, G4*4, | D4*6, B3*2, | E4*4, G4*4, | F#4*6, . . | {1} ${rest(56)}`, loud: 0.55, pan: 0.2 },
          ],
          close: [
            { by: 'tuba', line: 'C3*3, . . . . . | D3*3, . . . . . | G2*8,', loud: 1 },
            { by: 'horn', line: 'C4*3, . . . . . | D4*3, . . . . . | G3*8,', loud: 0.45, pan: 0.1 },
            { by: 'felt', line: 'C3+C4*6, . . | D3+C4*6, . . | G2+G3+B3*8,', loud: 0.42, pan: -0.1 },
            { by: 'glock', line: '. . . . E5, . . . | . . . . F#5, . . . | . . . . . . . .', loud: 0.3, pan: 0.35 },
            { by: 'strings', line: 'E3+G3+C4*8, | F#3+A3+C4*8, | G3+B3+D4*8,', loud: 0.36 },
          ],
        };
      },
    },
    future: {
      how: 'A cargo lift with a very good heart. It sets each thing down, and a little light comes on to say that it’s in one piece.',
      band: () => ({
        step: 0.27,
        bar: 8,
        beat: 2,
        open: [
          { by: 'reese', line: steps, loud: 0.8 },
          { by: 'brassy', line: shift(steps, 12), loud: 0.42 },
          { by: 'sub', line: 'G1*5, . . . | D2*5, . . . | B1*5, . . . | C2*6, . .', loud: 0.5 },
          { by: 'chimes', line: '. . . . G5, . . . | . . . . D5, . . . | . . . . B5, . . . | . . . . C6, . . .', loud: 0.4, pan: 0.35 },
        ],
        body: [
          { by: 'reese', line: `${steps} | G2*3, . . . . . | E2*3, . . . . . | C3*3, . . . . . | D3*4, . . . . | ${rest(32)} | ${steps} | A2*3, . . . . . | D2*4, . . . .`, loud: 0.66 },
          { by: 'brassy', line: `${shift(steps, 12)} | G3*3, . . . . . | E3*3, . . . . . | C4*3, . . . . . | D4*4, . . . . | ${rest(32)} | ${shift(steps, 12)} | A3*3, . . . . . | D3*4, . . . .`, loud: 0.34 },
          { by: 'sub', line: `G1*5, . . . | D2*5, . . . | B1*5, . . . | C2*6, . . | G1*5, . . . | E1*5, . . . | C2*5, . . . | D2*6, . . | E1*7, . | D2*7, . | C2*7, . | D2*7, . | G1*5, . . . | D2*5, . . . | B1*5, . . . | C2*6, . . | A1*5, . . . | D2*6, . .`, loud: 0.42 },
          { by: 'chimes', line: `. . . . G5, . . . | . . . . D5, . . . | . . . . B5, . . . | . . . . C6, . . . | . . . . D6, . . . | . . . . B5, . . . | . . . . G5, . . . | . . . . A5, . . . | ${rest(32)} | . . . . G5, . . . | . . . . D5, . . . | . . . . B5, . . . | . . . . C6, . . . | . . . . E5, . . . | . . . . F#5, . . .`, loud: 0.32, pan: 0.35 },
          { by: 'haze', line: `${rest(32)} | G3+B3+D4*16, | G3+C4+E4*8, | F#3+A3+D4*8, | G3+B3+E4*8, | F#3+A3+D4*8, | E3+G3+C4*8, | F#3+A3+D4*8, | G3+B3+D4*24, | G3+C4+E4*8, | G3+A3+C4*8, | F#3+A3+C4*8,`, loud: 0.4 },
          { by: 'oohs', line: `${rest(64)} | B4*5, A4 G4*2, | A4*7, . | G4*5, F#4 E4*2, | F#4*7, . | ${rest(48)}`, loud: 0.48, pan: -0.15 },
          { by: 'hush', line: `${rest(32)} | x . . . . . x . | x . . . . . . . | x . . . . . x . | x . . . . . . . | x . . . . . x . | x . . . . . . . | x . . . . . x . | x . . . . . . . | ${rest(48)}`, loud: 0.3, pan: -0.3 },
        ],
        close: [
          { by: 'reese', line: 'C3*3, . . . . . | D3*3, . . . . . | G2*8,', loud: 0.8 },
          { by: 'brassy', line: 'C4*3, . . . . . | D4*3, . . . . . | G3*8,', loud: 0.38 },
          { by: 'sub', line: 'C2*5, . . . | D2*5, . . . | G1*8,', loud: 0.5 },
          { by: 'chimes', line: '. . . . E5, . . . | . . . . F#5, . . . | . . . . . . . .', loud: 0.36, pan: 0.35 },
          { by: 'haze', line: 'E3+G3+C4*8, | F#3+A3+C4*8, | G3+B3+D4*8,', loud: 0.4 },
        ],
      }),
    },
    fantasy: {
      how: 'A giant carrying somebody’s chapel to a better view, with everybody still in it. The men sing the steps, and a harp makes sure of the windows.',
      band: () => ({
        step: 0.285,
        bar: 8,
        beat: 2,
        open: [
          { by: 'men', line: 'G2*5, . . . | D3*5, . . . | B2*5, . . . | C3*6, . .', loud: 1.05 },
          { by: 'gamba', line: steps, loud: 0.72, pan: -0.15 },
          { by: 'harp', line: '. . . . D5, G5, . . | . . . . A4, D5, . . | . . . . G4, B4, . . | . . . . E4, G4, C5, .', loud: 0.45, pan: 0.35 },
          { by: 'war', line: '{0.4} x . . . . . . .', loud: 0.7 },
        ],
        body: [
          { by: 'men', line: `G2*5, . . . | D3*5, . . . | B2*5, . . . | C3*6, . . | G2*5, . . . | E3*5, . . . | A2*5, . . . | D3*6, . . | ${rest(32)} | G2*5, . . . | D3*5, . . . | B2*5, . . . | C3*6, . . | A2*5, . . . | D3*6, . .`, loud: 0.85 },
          { by: 'gamba', line: `${steps} | G2*3, . . . . . | E3*3, . . . . . | A2*3, . . . . . | D3*4, . . . . | E2*6, . . | G2*6, . . | C3*6, . . | D3*6, . . | ${steps} | A2*3, . . . . . | D3*4, . . . .`, loud: 0.55, pan: -0.15 },
          { by: 'harp', line: `. . . . D5, G5, . . | . . . . A4, D5, . . | . . . . G4, B4, . . | . . . . E4, G4, C5, . | . . . . D5, G5, . . | . . . . B4, E5, . . | . . . . C5, E5, . . | . . . . A4, D5, F#5, . | ${comp('Em G C D', '. 1, 2, 3, . . . . |', { mid: 'B4', low: 'E3' })} . . . . D5, G5, . . | . . . . A4, D5, . . | . . . . G4, B4, . . | . . . . E4, G4, C5, . | . . . . C5, E5, . . | . . . . A4, D5, F#5, .`, loud: 0.38, pan: 0.35 },
          { by: 'women', line: `${rest(64)} | G4*4, A4*2, B4*2, | D5*4, B4*4, | C5*4, B4*2, G4*2, | A4*7, . | ${rest(48)}`, loud: 0.5 },
          { by: 'war', line: `{0.4} x . . . . . . .`, loud: 0.52 },
          { by: 'triangle', line: `${rest(64)} | . . . . x . . . | ${rest(8)} | . . . . x . . . | ${rest(8)} | ${rest(48)}`, loud: 0.16, pan: -0.4 },
        ],
        close: [
          { by: 'men', line: 'C3*5, . . . | D3*5, . . . | G2*8,', loud: 1 },
          { by: 'women', line: 'E4*5, . . . | F#4*5, . . . | G4*8,', loud: 0.45 },
          { by: 'gamba', line: 'C3*3, . . . . . | D3*3, . . . . . | G2*8,', loud: 0.6, pan: -0.15 },
          { by: 'harp', line: `. . . . C5, E5, . . | . . . . A4, D5, . . | ${shift('G3+D4+B4*8,', 0)}`, loud: 0.45, pan: 0.35 },
        ],
      }),
    },
    eldritch: {
      how: 'Something enormous crossing the harbour on tiptoe. There’s a bell under the water for every step, and a glass on the bar that hasn’t spilled yet.',
      band: () => {
        const ring = (...notes: string[]) => notes.map((note) => `. . . ${note}*5,`).join(' | ');
        const glass = (...notes: string[]) => notes.map((note) => `. . . . . ${note}, ${note}, .`).join(' | ');
        return {
          step: 0.288,
          bar: 8,
          beat: 2,
          open: [
            { by: 'organ', line: 'G2*5, . . . | D3*5, . . . | B2*5, . . . | C3*6, . .', loud: 1.05 },
            { by: 'bassClarinet', line: steps, loud: 0.7, pan: -0.15 },
            { by: 'buoy', line: ring('G4', 'D4', 'B3', 'C4'), loud: 0.42, pan: 0.35 },
            { by: 'celesta', line: glass('B5', 'A5', 'G5', 'G5'), loud: 0.35, pan: -0.4 },
            { by: 'tide', line: `x ${rest(15)}`, loud: 0.4 },
          ],
          body: [
            { by: 'organ', line: `G2*5, . . . | D3*5, . . . | B2*5, . . . | C3*6, . . | G2*5, . . . | E3*5, . . . | A2*5, . . . | D3*6, . . | ${rest(32)} | G2*5, . . . | D3*5, . . . | B2*5, . . . | C3*6, . . | A2*5, . . . | D3*6, . .`, loud: 0.82 },
            { by: 'bassClarinet', line: `${steps} | G2*3, . . . . . | E3*3, . . . . . | A2*3, . . . . . | D3*4, . . . . | E2*7, . | C3*7, . | A2*7, . | D3*7, . | ${steps} | A2*3, . . . . . | D3*4, . . . .`, loud: 0.55, pan: -0.15 },
            { by: 'buoy', line: `${ring('G4', 'D4', 'B3', 'C4', 'G4', 'E4', 'A3', 'D4')} | ${rest(32)} | ${ring('G4', 'D4', 'B3', 'C4', 'A3', 'D4')}`, loud: 0.34, pan: 0.35 },
            { by: 'humming', line: `${rest(64)} | B3*4, D4*2, E4*2, | E4*4, C4*4, | C4*4, B3*2, A3*2, | A3*7, . | ${rest(48)}`, loud: 0.62 },
            { by: 'celesta', line: `${glass('B5', 'A5', 'G5', 'G5', 'B5', 'B5', 'C6', 'A5')} | . B4, E5, G5, . B4, E5, G5, | . C5, E5, G5, . C5, E5, G5, | . C5, E5, A5, . C5, E5, A5, | . D5, F#5, A5, F#5, D5, . . | ${glass('B5', 'A5', 'G5', 'G5', 'C6', 'A5')}`, loud: 0.3, pan: -0.4 },
            { by: 'tide', line: `x ${rest(23)}`, loud: 0.32 },
          ],
          close: [
            { by: 'organ', line: 'C3*5, . . . | D3*5, . . . | G2*8,', loud: 1 },
            { by: 'bassClarinet', line: 'C3*3, . . . . . | D3*3, . . . . . | G2*8,', loud: 0.6, pan: -0.15 },
            { by: 'buoy', line: `${ring('C4', 'D4')} | G4*8,`, loud: 0.42, pan: 0.35 },
            { by: 'celesta', line: `${glass('G5', 'A5')} | B5*8,`, loud: 0.35, pan: -0.4 },
          ],
        };
      },
    },
  },
};
