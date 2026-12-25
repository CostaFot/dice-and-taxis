import type { Theme } from '../theme.ts';
import { comp, rest, shift, slow } from '../write.ts';

/** Ready, everybody? And pull. */
const HAUL = "G4' B4' D5' G4' E5*2! D5' . | C5' A4' B4' F#4' G4*2! . .";
/** Up a bit every time. It comes down a bit to meet them. */
const PULLS = [[0, 'G2'], [2, 'F#2'], [5, 'E2'], [7, 'D2']] as const;
/** Never mind! We'll call that a practice. */
const OOPS = "D6*2~ B5 G5 E5 D5 B4 G4 | E4' . D4' . . . . .";

export const theme: Theme = {
  id: 'tuesday',
  motif: HAUL,
  idea: 'A jolly tune for a lot of people on one rope. It goes up a step each time they pull, and something very big and very low comes down a step to meet it. They let go, and everybody claps, and there’s tea.',
  cities: {
    eldritch: {
      how: 'An accordion, a fiddle, and as many hands as there are. Whatever’s on the other end is a horn and a lot of humming. While they’re having their tea, it tries the tune by itself, slowly, and gets it right.',
      band: () => {
        const heave = (by: number) => shift(comp('G D7', "b' x' f' x' b' x' x' ."), by).replace(/^((?:\S+ ){7}\S+) /, '$1 | ');
        const all = (line: (by: number, low: string) => string, last = 4): string => PULLS.slice(0, last).map(([by, low]) => line(by, low)).join(' | ');
        const hands = 'x . . . X . . . | x . . . X . x X';
        const moon = (_: number, low: string) => `${low}*10, . . . . . .`;
        const round = `${rest(16)} | ${rest(64)}`;
        return {
          step: 0.19,
          bar: 8,
          beat: 2,
          open: [
            { by: 'musette', line: all((by) => shift(HAUL, by), 2), loud: 0.95, pan: -0.15 },
            { by: 'pub', line: all((by) => heave(by), 2), loud: 0.5, pan: 0.25 },
            { by: 'horn', line: all((_, low) => shift(`${low}*10 . . . . . .`, 12), 2), loud: 0.6, pan: 0.1 },
            { by: 'tuba', line: all(moon, 2), loud: 0.6 },
            { by: 'clap', line: hands, loud: 0.55, pan: 0.3 },
            { by: 'stomp', line: 'X . . . x . . .', loud: 0.55, pan: -0.2 },
          ],
          body: [
            { by: 'musette', line: `${all((by) => shift(HAUL, by))} | ${round} | ${all((by) => shift(HAUL, by))}`, loud: 0.72, pan: -0.15 },
            { by: 'fiddle', line: `${rest(64)} | ${OOPS} | ${rest(64)} | ${all((by) => shift("D5*4 E5*2 G5*2~ | F#5*2 D5*2 G5' . . .", by))}`, loud: 0.6, pan: -0.35 },
            { by: 'pub', line: `${all((by) => heave(by))} | ${rest(16)} | ${comp('G Em C D7 G Em Am7 D7', "b*2 . 1 2 3 2 . |", { mid: 'B3', low: 'E2', size: 3 })} ${all((by) => heave(by))}`, loud: 0.42, pan: 0.25 },
            { by: 'horn', line: `${all((_, low) => shift(`${low}*10 . . . . . .`, 12))} | ${rest(16)} | ${rest(64)} | ${all((_, low) => shift(`${low}*10 . . . . . .`, 12))}`, loud: 0.52, pan: 0.1 },
            { by: 'tuba', line: `${all(moon)} | ${rest(16)} | ${rest(64)} | ${all(moon)}`, loud: 0.55 },
            // It's having a go.
            { by: 'saw', line: `${rest(64)} | ${rest(16)} | ${slow(HAUL, 2).replace(/'/g, '')} | ${shift('G4*6 B4*2 | D5*6 B4*2 | A4*6 C5*2 | B4*3 A4 G4*3 .', 12)} | ${rest(64)}`, loud: 0.74, pan: 0.4 },
            { by: 'humming', line: `${rest(64)} | ${rest(16)} | B3+D4*8, | B3+E4*8, | C4+E4*8, | C4+D4*8, | B3+D4*8, | B3+E4*8, | C4+E4*8, | A3+D4*8, | ${rest(64)}`, loud: 0.6, pan: 0.1 },
            { by: 'clap', line: `${hands} | ${hands} | ${hands} | ${hands} | ${rest(8)} | . . . . x X x X | ${rest(64)} | ${hands} | ${hands} | ${hands} | ${hands}`, loud: 0.45, pan: 0.3 },
            // The cups.
            { by: 'coin', line: `${rest(80)} | . . . . . . x . | ${rest(8)} | . . x . . . . . | . . . . . . . x | ${rest(8)} | . . . . x . . . | ${rest(16)} | ${rest(64)}`, loud: 0.4, pan: -0.4 },
            { by: 'stomp', line: `X . . . x . . . | X . . . x . . . | X . . . x . . . | X . . . x . . . | X . . . x . . . | X . . . x . . . | X . . . x . . . | X . . . x . . . | ${rest(8)} | X . X . . . . . | ${rest(64)} | X . . . x . . . | X . . . x . . . | X . . . x . . . | X . . . x . . . | X . . . x . . . | X . . . x . . . | X . . . x . . . | X . . . x . . .`, loud: 0.45, pan: -0.2 },
          ],
          close: [
            { by: 'musette', line: "G4' B4' D5' G4' E5*2! D5' . | C5' A4' B4' F#4' G4*4!", loud: 0.95, pan: -0.15 },
            { by: 'pub', line: heave(0).replace(/ \S+ \S+ \S+ \S+$/, ' G2+B3+D4+G4*4'), loud: 0.5, pan: 0.25 },
            { by: 'tuba', line: 'D2*6, . . | D2*4, G2*4', loud: 0.62 },
            { by: 'horn', line: 'D3*6 . . | D3*4 G3*4', loud: 0.6, pan: 0.1 },
            { by: 'clap', line: 'x . . . X . . . | x . x . X x x X', loud: 0.55, pan: 0.3 },
            { by: 'stomp', line: 'X . . . x . . . | X . . . X . . .', loud: 0.55, pan: -0.2 },
          ],
        };
      },
    },
  },
};
