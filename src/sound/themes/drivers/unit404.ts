import type { Part, Theme } from '../theme.ts';
import { rest, shift } from '../write.ts';

/** Four bars, very smart. Nobody's ever heard the last one. */
const MARCH = ["C5' . G4' C5' E5*2 C5' G4'", "A4' . F4' A4' D5*2' . .", "B4' . G4' B4' D5*2 B4' G4'", "C5' . E5' D5' C5*2' . ."] as const;
/** How far it gets each time, and how long whatever it is takes to go past. */
const GOES: readonly (readonly [bars: number, wait: number])[] = [[3, 2], [2, 2], [4, 3], [3, 2], [1, 2], [4, 3]];
const all = (line: (bars: number, wait: number) => string): string => GOES.map(([bars, wait]) => line(bars, wait)).join(' | ');
const march = (bars: number, wait: number): string => `${MARCH.slice(0, bars).join(' | ')} | ${rest(wait * 8)}`;
const each = (bar: string) => (bars: number, wait: number): string => `${Array.from({ length: bars }, () => bar).join(' | ')} | X . . . . . . . ${rest(wait * 8 - 8)}`;
const LOW = ["C2' . G1' . C2' . G1' .", "F1' . C2' . D2' . A1' .", "G1' . D2' . G1' . B1' .", "C2' . G1' . E2' . G1' ."] as const;
const HIGH = ["C4+E4' . G4' . C4+E4' . G4' .", "C4+F4' . A4' . D4+F4' . A4' .", "B3+D4' . G4' . B3+D4' . G4' .", "C4+E4' . G4' . C4+E4' . G4' ."] as const;
const feet = (bars: number, wait: number): string => `${LOW.slice(0, bars).join(' | ')} | ${rest(wait * 8)}`;

/** Something wide, quiet and in no hurry, from one side to the other. It's got right of way. It might be a sheep. */
const past = (line: (part: number) => string, loud: number): Part[] => [0, 1, 2].map((third) => ({ by: 'haze', line: line(third), loud, pan: (third - 1) * 0.85 }));
const passing = (third: number) => (bars: number, wait: number): string => {
  const long = wait * 8 - 4;
  const share = Math.floor(long / 3);
  const chord = ['A3+C4+E4', 'A3+D4+F4', 'G3+B3+E4'][third];
  return `${rest(bars * 8)} | ${rest(4 + third * share)} ${chord}*${share + (third === 2 ? long - share * 3 : 0)}${third < 2 ? ` ${rest(long - share * (third + 1))}` : ''}`;
};

export const theme: Theme = {
  id: 'unit404',
  motif: `${MARCH[0]} | ${MARCH[1]}`,
  idea: 'A march for one, very smart and exactly in time. Halfway through it stops to let something past, and then it goes back to the beginning, because those are the rules.',
  cities: {
    future: {
      how: 'One small, polished square wave with a snare drum the size of a coin. When it stops, you can hear how big the road is.',
      band: () => {
        const drum = 'X . x x X . x .';
        return {
          step: 0.243,
          bar: 8,
          beat: 2,
          open: [
            { by: 'pulse', line: `${MARCH[0]} | ${MARCH[1]} | ${rest(16)}`, loud: 0.95 },
            { by: 'bits', line: shift(`${MARCH[0]} | ${MARCH[1]} | ${rest(16)}`, -12), loud: 0.42, pan: 0.15 },
            { by: 'rubber', line: `${LOW[0]} | ${LOW[1]} | ${rest(16)}`, loud: 0.72 },
            { by: 'chip', line: `${drum} | ${drum} | X . . . . . . . | ${rest(8)}`, loud: 0.62, pan: -0.2 },
            ...past((third) => passing(third)(2, 2), 0.55),
          ],
          body: [
            { by: 'pulse', line: all(march), loud: 0.76 },
            { by: 'bits', line: shift(all(march), -12), loud: 0.36, pan: 0.15 },
            { by: 'tines', line: all((bars, wait) => `${HIGH.slice(0, bars).join(' | ')} | ${rest(wait * 8)}`), loud: 0.42, pan: 0.35 },
            { by: 'rubber', line: all(feet), loud: 0.6 },
            { by: 'chip', line: all(each(drum)), loud: 0.5, pan: -0.2 },
            { by: 'clap', line: all((bars, wait) => `${Array.from({ length: bars }, () => '. . x . . . x .').join(' | ')} | ${rest(wait * 8)}`), loud: 0.24 },
            ...past((third) => all(passing(third)), 0.5),
            { by: 'servo', line: all((bars, wait) => `${rest(bars * 8)} | . . x . . . . . ${rest(wait * 8 - 16)} . . . . . x . .`), loud: 0.36, pan: 0.2 },
          ],
          close: [
            // Nothing's coming. It's checked. It's allowed to finish.
            { by: 'pulse', line: `${MARCH[2]} | C5' . E5' D5' C5*4'`, loud: 0.95 },
            { by: 'bits', line: shift(`${MARCH[2]} | C5' . E5' D5' C5*4'`, -12), loud: 0.42, pan: 0.15 },
            { by: 'rubber', line: `${LOW[2]} | C2' . G1' . C2*4'`, loud: 0.72 },
            { by: 'chip', line: `${drum} | X . x x X . . .`, loud: 0.62, pan: -0.2 },
          ],
        };
      },
    },
  },
};
