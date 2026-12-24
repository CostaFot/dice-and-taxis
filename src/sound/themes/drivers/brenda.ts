import type { Theme } from '../theme.ts';
import { rest } from '../write.ts';

/** Four seconds of ticks, and a tune that thinks it's got longer than that. */
const LAPS = [
  ["C5*4 B4*4 A4*5 G4*5 F4*5 E4' F4' G4' A4' B4' C5' D5' C5' B4'", 'C5'],
  ["E5*5 D5*5 C5*6 . A4*6 B4' A4' G4' A4' B4' C5' D5' E5' F5'", 'G5'],
  ["G4*4 A4*4 G4*6 E4*7 . F4' E4' D4' E4' F4' G4' A4' B4' C5' D5'", 'E5'],
  ["C5*6 D5*6 E5*6 . C5*3 . D5' C5' B4' A4' G4' A4' B4' C5' D5'", 'C5'],
] as const;
/** On the last tick. Then it gets its breath back. */
const lap = (which: number): string => {
  const [tune, lands] = LAPS[which] as (typeof LAPS)[number];
  return `${tune} ${lands}*3! . {0.45} E4' . E4' . {1}`;
};
const TICKS = `${"x . ".repeat(16)}X . . . . . . .`;
/** Everybody else has allowed for this. */
const under = (chords: readonly string[]): string => `${chords.map((chord) => `${chord}*2' . . ${chord}' . . .`).join(' ')} ${chords[0]}*3' . . . . .`;

export const theme: Theme = {
  id: 'brenda',
  motif: `${LAPS[0][0]} C5*3`,
  idea: 'A tune running against a stopwatch. It drops behind, hurries, and lands on the last tick exactly, every time, a little out of breath.',
  cities: {
    normal: {
      how: 'A clarinet, a stopwatch and a plucked bass. In the middle the watch stops, everybody’s early, and they have a lovely time.',
      band: () => {
        const C = ['C3', 'A2', 'F2', 'G2'] as const;
        const A = ['A2', 'D3', 'F2', 'G2'] as const;
        const E = ['C3', 'E2', 'F2', 'G2'] as const;
        const early = 'E4*6 G4*2 C5*8 | B4*6 A4*2 G4*8 | A4*6 C5*2 F5*8 | E5*4 D5*4 C5*8 | . . . . . . . . . . . . . . . .';
        return {
          step: 0.126,
          bar: 1,
          beat: 2,
          open: [
            { by: 'clock', line: TICKS, loud: 0.95, pan: 0.2 },
            { by: 'clarinet', line: lap(0), loud: 0.95, pan: -0.1 },
            { by: 'upright', line: under(C), loud: 0.72 },
          ],
          body: [
            { by: 'clock', line: `${TICKS} ${TICKS} ${TICKS} ${rest(80)} ${TICKS} ${TICKS} ${TICKS}`, loud: 0.7, pan: 0.2 },
            { by: 'clarinet', line: `${lap(1)} ${lap(2)} ${lap(3)} ${rest(80)} ${lap(0)} ${lap(2)} ${lap(1)}`, loud: 0.72, pan: -0.1 },
            { by: 'upright', line: `${under(A)} ${under(E)} ${under(C)} C3*14, . . E2*14, . . F2*14, . . C3*14, . . G2*14, . . ${under(C)} ${under(E)} ${under(A)}`, loud: 0.6 },
            // Her mother and her sister.
            { by: 'cello', line: `${rest(120)} ${early.replace(/ \|/g, '')} ${rest(120)}`, loud: 0.66, pan: -0.25 },
            { by: 'strings', line: `${rest(120)} G3+C4*16, G3+B3*16, A3+C4*16, G3+C4*16, B3+D4+F4*14, . . ${rest(120)}`, loud: 0.42 },
            { by: 'wurli', line: `${rest(200)} ${['E4+G4+C5', 'E4+A4+C5', 'F4+A4+C5', 'F4+G4+B4'].map((it) => `. . . . ${it}' . . .`).join(' ')} ${rest(8)} ${['E4+G4+C5', 'E4+G4+B4', 'F4+A4+C5', 'F4+G4+B4'].map((it) => `. . . . ${it}' . . .`).join(' ')} ${rest(8)} ${rest(40)}`, loud: 0.42, pan: 0.35 },
          ],
          close: [
            { by: 'clock', line: `${"x . ".repeat(16)}X ${rest(7)}`, loud: 0.95, pan: 0.2 },
            { by: 'clarinet', line: `${LAPS[0][0]} C5*8!`, loud: 0.95, pan: -0.1 },
            { by: 'upright', line: `${C.map((note) => `${note}*2' . . ${note}' . . .`).join(' ')} C2+C3*8`, loud: 0.75 },
          ],
        };
      },
    },
  },
};
