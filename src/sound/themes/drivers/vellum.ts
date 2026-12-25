import type { Theme } from '../theme.ts';
import { comp, rest, shift } from '../write.ts';

/** Three polite steps up to the top note, and the top note's the condition. */
const CLAUSE = 'A4*3 G#4 A4 B4 | C5*2 B4*2 E5*2 | D5*3 C5 D5 F5 | A5*4 . .';
/** You may carry on. */
const PROCEED = "G#5' A5' E5*4 | D5*2 C5*2 B4*2 | A4*4 . .";
/** The small print. It goes near the top note and it doesn't touch it. */
const PRINT = "C5*3 B4 C5 D5 | E5*2 G5*2 E5*2 | F5*3 E5 D5 C5 | B4*4 . . | C5*3 B4 C5 D5 | E5*2 C5*2 A4*2 | B4*2 C5*2 D5*2 | G#4*4 . .";

export const theme: Theme = {
  id: 'vellum',
  motif: CLAUSE,
  idea: 'An elegant dance with a clause in it. Whenever she gets to the top note, the whole room has to stop. She lets them wait, she signs something, and then they may carry on.',
  cities: {
    eldritch: {
      how: 'A hotel ballroom, and an oboe that’s charging by the hour. The band stops dead on the top note, every time. Near the end they try it without her, and they stop there all by themselves, to be on the safe side.',
      band: () => {
        const waltz = (chords: string) => comp(chords, "b*2' x*2' x*2' |", { mid: 'C4', low: 'E2', size: 3 }).replace(/ \|$/, '');
        const hold = (chords: string) => comp(chords, 'x*6, |', { mid: 'B3', size: 3 }).replace(/ \|$/, '');
        // Everybody up to the top note. Nobody after it. Then everybody.
        const agreed = (play: (chords: string) => string, stop: string) => `${play('Am Am Dm')} | ${stop} | ${rest(6)} | ${play('E7 E7')} | ${stop}`;
        const brush = 'x . x . x .';
        const steps = `${brush} | ${brush} | ${brush} | X . . . . . | ${rest(6)} | ${brush} | ${brush} | x . . . . .`;
        const signed = `${rest(24)} | x . x x . X | ${rest(18)}`;
        return {
          step: 0.2,
          bar: 6,
          beat: 2,
          open: [
            { by: 'oboe', line: `${CLAUSE} | ${rest(6)} | ${PROCEED}`, loud: 1.02, pan: -0.12 },
            { by: 'viols', line: agreed(hold, "A3+C4+E4' . . . . ."), loud: 0.42, pan: -0.3 },
            { by: 'sunk', line: agreed(waltz, "A2+A3+C4+E4' . . . . ."), loud: 0.6, pan: 0.25 },
            { by: 'brush', line: steps, loud: 0.4, pan: 0.15 },
            { by: 'pen', line: signed, loud: 0.8, pan: 0.4 },
          ],
          body: [
            { by: 'oboe', line: `${CLAUSE} | ${rest(6)} | ${PROCEED} | ${PRINT} | ${shift(CLAUSE, 3)} | ${rest(6)} | ${shift(PROCEED, 3)} | ${rest(48)}`, loud: 0.76, pan: -0.12 },
            { by: 'viols', line: `${agreed(hold, "A3+C4+E4' . . . . .")} | ${hold('C C Dm G7 C Am Bm7b5 E7')} | ${shift(agreed(hold, "A3+C4+E4' . . . . ."), 3)} | ${CLAUSE.replace('A5*4 . .', rest(6)).replace(/A4/g, 'A4,')} | ${rest(6)} | ${PROCEED.replace(/5'/g, "5',")}`, loud: 0.5, pan: -0.3 },
            { by: 'sunk', line: `${agreed(waltz, "A2+A3+C4+E4' . . . . .")} | ${waltz('C C Dm G7 C Am Bm7b5 E7')} | ${shift(agreed(waltz, "A2+A3+C4+E4' . . . . ."), 3)} | ${waltz('Am Am Dm')} | ${rest(12)} | ${waltz('E7 E7')} | A2+A3+C4+E4' . . . . .`, loud: 0.5, pan: 0.25 },
            { by: 'cello', line: `${rest(48)} | C3*6, | C3*4, B2*2, | D3*6, | G2*6, | C3*6, | A2*6, | B2*6, | E3*6, | ${rest(96)}`, loud: 0.5, pan: 0.1 },
            // The nod.
            { by: 'celesta', line: `${rest(48)} | ${rest(48)} | ${rest(48)} | ${rest(18)} | . . . . . . | . . E6' . A6' . | ${rest(18)}`, loud: 0.8, pan: -0.4 },
            { by: 'brush', line: `${steps} | ${brush} | ${brush} | ${brush} | ${brush} | ${brush} | ${brush} | ${brush} | X . . . . . | ${steps} | ${brush} | ${brush} | ${brush} | ${rest(12)} | ${brush} | ${brush} | x . . . . .`, loud: 0.32, pan: 0.15 },
            { by: 'pen', line: `${signed} | ${rest(48)} | ${signed} | ${rest(48)}`, loud: 0.65, pan: 0.4 },
          ],
          close: [
            { by: 'oboe', line: `D5*3 C5 D5 F5 | A5*4 . . | ${rest(6)} | A4*6`, loud: 1.02, pan: -0.12 },
            { by: 'viols', line: `D4+F4+A4*6, | A3+C4+E4' . . . . . | ${rest(6)} | A3+C4+E4*6,`, loud: 0.46, pan: -0.3 },
            { by: 'sunk', line: `${waltz('Dm')} | A2+A3+C4+E4' . . . . . | ${rest(6)} | A2+A3+C4+E4*6`, loud: 0.62, pan: 0.25 },
            { by: 'brush', line: `${brush} | X . . . . . | ${rest(6)} | x . . . . .`, loud: 0.4, pan: 0.15 },
            { by: 'pen', line: `${rest(12)} | x . x x . . | ${rest(6)}`, loud: 0.8, pan: 0.4 },
          ],
        };
      },
    },
  },
};
