import type { Theme } from '../theme.ts';
import { again, rest, shift } from '../write.ts';

/** Up the stairs, one at a time. It's stopped outside the door. */
const CREEP = "C4' . Eb4' . D4' . F4' . | Eb4' . G4' . F#4*2 . .";
/** Oh, it's one of those. */
const SIGH = 'G4*3 F4 Eb4*2 D4*2~ | C4*4 . . . .';
/** What she'd rather be doing. */
const EVENING = 'Eb4*3 G4 Bb4*4 | Ab4*3 G4 F4*4 | D4*3 F4 Ab4*4 | G4*3 F4 Eb4*3 .';

export const theme: Theme = {
  id: 'morrow',
  motif: CREEP,
  idea: 'Something creeps up the stairs, one step at a time, and stops outside the door. Then there’s a sigh and a rubber stamp. It’s never what you were afraid of, and it’s always another form.',
  cities: {
    eldritch: {
      how: 'Plucked strings on the stairs, and a clarinet that’s had a long day. The third thing goes up twice as many stairs, and it’s a cat. Then she gets four bars of an evening off, and four more, and there’s somebody on the stairs.',
      band: () => {
        const stairs = 'x . x . x . x . | x . x . X . . .';
        const knock = '. . . . . . . . | . . . . . . x X';
        const stamp = `${rest(8)} | . . . . X . . .`;
        const low = (line: string) => shift(line, -12);
        const under = 'C3+G3*8, | {0.5>1.3} C3+F#3+C4*6 {1} . .';
        const over = 'Eb3+G3+C4*4, F3+Ab3+B3*4, | Eb3+G3+C4*4, . . . .';
        const further = `${CREEP.replace('F#4*2 . .', "F#4' . A4' .")} | ${shift("C4' . Eb4' . D4' . F4' .", 7)} | Bb4' . D5' . C#5*2 . .`;
        return {
          step: 0.25,
          bar: 8,
          beat: 2,
          open: [
            { by: 'pizz', line: `${CREEP} | ${rest(16)}`, loud: 1, pan: 0.2 },
            { by: 'bassClarinet', line: `${low(CREEP)} | ${rest(16)}`, loud: 0.6, pan: 0.1 },
            { by: 'wood', line: `${stairs} | ${rest(16)}`, loud: 0.3, pan: 0.35 },
            { by: 'finger', line: `${knock} | ${rest(16)}`, loud: 0.8, pan: 0.35 },
            { by: 'clarinet', line: `${rest(16)} | ${SIGH}`, loud: 1.02, pan: -0.15 },
            { by: 'harmonium', line: `${under} | ${over}`, loud: 0.42, pan: -0.25 },
            { by: 'stomp', line: `${rest(16)} | ${stamp}`, loud: 0.95 },
          ],
          body: [
            { by: 'pizz', line: `${CREEP} | ${rest(16)} | ${shift(CREEP, 3)} | ${rest(16)} | ${further} | ${rest(32)} | ${rest(56)} | C4' . Eb4' . D4' . . .`, loud: 0.8, pan: 0.2 },
            { by: 'bassClarinet', line: `${rest(32)} | ${shift(low(CREEP), 3)} | ${rest(16)} | ${low(further)} | ${rest(32)} | Eb3*8, | F3*8, | Bb2*8, | Eb3*6, . . | C3*8, | F2*8, | Bb2*8, | C3*4, . . . .`, loud: 0.55, pan: 0.1 },
            { by: 'wood', line: `${stairs} | ${rest(16)} | ${stairs} | ${rest(16)} | ${again('x . x . x . x . |', 3)} x . x . X . . . | ${rest(32)} | ${rest(56)} | x . x . x . . .`, loud: 0.26, pan: 0.35 },
            { by: 'finger', line: `${knock} | ${rest(16)} | ${knock} | ${rest(16)} | ${rest(128)}`, loud: 0.65, pan: 0.35 },
            { by: 'timpani', line: `${rest(80)} | {0.2>1} C2 C2 C2 C2 C2 C2 C2 C2 | C2 C2 C2 C2 C2! . . . | {1} ${rest(96)}`, loud: 0.42 },
            // It was a cat.
            { by: 'celesta', line: `${rest(96)} | . . G5' G5' C6*2' . . | . . . . . D6' C6' . | ${rest(80)}`, loud: 0.9, pan: -0.35 },
            { by: 'clarinet', line: `${rest(16)} | ${SIGH} | ${rest(16)} | ${shift(SIGH, 3)} | ${rest(48)} | ${SIGH} | ${EVENING} | C4*3 Eb4 G4*4 | F4*3 Eb4 D4*4 | D4*3 F4 Ab4*4 | G4*2 . . . . . .`, loud: 0.8, pan: -0.15 },
            { by: 'harmonium', line: `${under} | ${over} | ${shift(under, 3)} | ${shift(over, 3)} | C3+G3*8, | C3+F#3+A3*8, | {0.5>1.3} G3+D4*8 | G3+C#4+E4*6 {1} . . | ${rest(16)} | ${over} | G3+Bb3*8, | Ab3+C4*8, | F3+Ab3*8, | G3+Bb3*6, . . | Eb3+G3*8, | F3+Ab3*8, | F3+Ab3*8, | Eb3+G3*4, . . . .`, loud: 0.34, pan: -0.25 },
            { by: 'stomp', line: `${rest(16)} | ${stamp} | ${rest(16)} | ${rest(8)} | . . . . X . X . | ${rest(48)} | ${rest(8)} | . . . . X X X . | ${rest(64)}`, loud: 0.8 },
          ],
          close: [
            { by: 'clarinet', line: 'G4*3 F4 Eb4*2 D4*2~ | C4*3 . . . . .', loud: 1.02, pan: -0.15 },
            { by: 'harmonium', line: 'Eb3+G3+C4*4, F3+Ab3+B3*4, | Eb3+G3+C4*8,', loud: 0.44, pan: -0.25 },
            { by: 'pizz', line: "C3' . G2' . Ab2' . G2' . | C2*2 . . . . . .", loud: 0.7, pan: 0.2 },
            { by: 'stomp', line: `${rest(8)} | . . . . X . . .`, loud: 1 },
          ],
        };
      },
    },
  },
};
