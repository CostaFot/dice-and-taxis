import type { Theme } from '../theme.ts';
import { rest, shift } from '../write.ts';

/** One big soft foot, the other one, and a squeeze. Then again, because you smiled. */
const HUG = 'C4*3 . A3*3 . | F4*6~ E4*2 | D4*3 . B3*3 . | G4*6~ E4*2';
const FEET = 'C2*3 . A2*3 . | F2*6 C3*2 | D3*3 . G2*3 . | C3*8';
/** Everybody gets some of it. */
const SQUEEZE = 'E3+G3+C4*3, . E3+A3+C4*3, . | {0.35>1.1} F3+A3+C4*6 {1} E3+G3+C4*2, | F3+A3+D4*3, . F3+G3+B3*3, . | {0.35>1.2} E3+G3+C4*6 {1} E3+G3+C4*2,';
const TREAD = 'X . . . X . . . | x . . . . . . .';

/** Somebody whistling while they look for something. The second one's where they drop it. */
const LOOKING = ["E5' . G5' F#5' G5*2' . .", "E5' . G5' F#5' . . . .", ". G5' E5' . D5' C5*2' ."] as const;
const DROPPED = ['. . . . . . . .', '. . . . x . . .', '. . . . . . . .'] as const;
/** He was listening. He got all of it. */
const back = (line: string): string => shift(line, -24);
const both = (say: readonly string[], do_: (line: string) => string): string => say.map((line) => `${rest(8)} | ${do_(line)}`).join(' | ');
const first = (say: readonly string[]): string => say.map((line) => `${line} | ${rest(8)}`).join(' | ');

export const theme: Theme = {
  id: 'shoggoth',
  motif: HUG,
  idea: 'A big soft step, and another one, and then a squeeze. Then all of it again, because you smiled. It does anything that anybody else does, exactly, and it’s very proud of it.',
  cities: {
    eldritch: {
      how: 'Two big soft steps and a squeeze, on the largest instruments there were. In the middle somebody’s whistling while they look for their keys. He does it all back for them, including dropping the keys.',
      band: () => ({
        step: 0.27,
        bar: 8,
        beat: 2,
        open: [
          { by: 'horn', line: HUG, loud: 1.05, pan: -0.05 },
          { by: 'humming', line: SQUEEZE, loud: 0.6 },
          { by: 'tuba', line: FEET, loud: 0.62, pan: 0.15 },
          { by: 'timpani', line: TREAD, loud: 0.5 },
          { by: 'drip', line: '. . x . . . x . | . . . . . . . x', loud: 0.35, pan: 0.35 },
        ],
        body: [
          { by: 'horn', line: `${HUG} | ${HUG} | ${rest(48)} | ${HUG}`, loud: 0.8, pan: -0.05 },
          { by: 'humming', line: `${SQUEEZE} | ${SQUEEZE} | ${rest(48)} | ${SQUEEZE}`, loud: 0.48 },
          { by: 'tuba', line: `${FEET} | ${FEET} | ${both(LOOKING, back)} | ${FEET}`, loud: 0.62, pan: 0.15 },
          { by: 'saw', line: `${rest(32)} | G5*3 . E5*3 . | A5*6~ G5*2~ | F5*3 . D5*3 . | E5*7~ . | ${rest(48)} | G5*3 . C6*3~ . | A5*6~ G5*2~ | F5*3 . G5*3~ . | E5*7~ .`, loud: 0.46, pan: -0.3 },
          { by: 'celesta', line: `${rest(64)} | ${first(LOOKING)} | ${rest(32)}`, loud: 0.85, pan: -0.35 },
          { by: 'harmonium', line: `${rest(64)} | ${'C3+G3*48,'} | ${rest(32)}`, loud: 0.26, pan: 0.3 },
          { by: 'coin', line: `${rest(64)} | ${DROPPED.map((line) => `${line} | ${line}`).join(' | ')} | ${rest(32)}`, loud: 0.5, pan: 0.1 },
          { by: 'timpani', line: `${TREAD} | ${TREAD} | ${TREAD} | ${TREAD} | ${rest(48)} | ${TREAD} | ${TREAD}`, loud: 0.38 },
          { by: 'drip', line: '. . x . . . x . | . . . . . . . x', loud: 0.27, pan: 0.35 },
        ],
        close: [
          { by: 'horn', line: 'D4*3 . B3*3 . | G4*2~ E4*2 C4*4', loud: 1.05, pan: -0.05 },
          { by: 'humming', line: 'F3+A3+D4*3, . F3+G3+B3*3, . | {0.35>1.2} E3+G3+C4*8', loud: 0.62 },
          { by: 'tuba', line: 'D3*3 . G2*3 . | C2+C3*8', loud: 0.62, pan: 0.15 },
          { by: 'timpani', line: 'X . . . X . . . | x . . . . . . .', loud: 0.5 },
          { by: 'saw', line: `${rest(8)} | . . . . E5*4~`, loud: 0.46, pan: -0.3 },
        ],
      }),
    },
  },
};
