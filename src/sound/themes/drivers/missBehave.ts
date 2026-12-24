import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** Everything up to it: twelve steps, and the last of them's one semitone short. */
const nearly = "G4*2 F#4 G4 Bb4*2 A4 Bb4 B4*4";
const NEARLY = 12;
/** And then it. */
const it = 'C5*6!';

/** How long she makes them wait for it, in steps. Never the same twice. */
const WAITS = [9, 15, 11, 21] as const;
/** One line for the whole show: the run-up, the wait, the note and the strut, four times. The strut's four bars. */
const show = (up: string | ((i: number) => string), wait: (long: number, i: number) => string, after: (i: number) => string): string =>
  WAITS.map((long, i) => `${typeof up === 'string' ? up : up(i)} | ${wait(long, i)} | ${after(i)}`).join(' | ');
const quiet = (long: number): string => rest(long);

export const theme: Theme = {
  id: 'missBehave',
  motif: `${nearly} ${rest(WAITS[0])} ${it}`,
  idea: 'It’s all in the wait before the last note. The wait’s longer than anybody else would dare, it’s never the same twice, and the note’s worth it.',
  cities: {
    normal: {
      how: 'The band at a club with one spotlight. A trumpet goes up on its toes, everybody holds their breath, and then the whole lot of them come down the stairs at once.',
      band: () => {
        const strut = "C2*2' . Eb2 G2*2' . F#2 | F2*2' . Ab2 G2*2' . B1 | C2*2' . Eb2 G2*2' . F#2 | F2*2' . F#2 G2*2' G1*2'";
        const last = strut.replace(/F2\*2' \. F#2 G2\*2' G1\*2'$/, "G2' . . . . . . .");
        const vamp = '. . Eb4+G4+C5\' . . Eb4+G4+C5\' . . | . . Eb4+Ab4+C5\' . . F4+G4+B4\' . .';
        return {
          step: 0.196,
          swing: 0.26,
          bar: 1,
          beat: 2,
          open: [
            { by: 'trumpet', line: `${nearly} ${rest(9)} ${it} . .`, loud: 1.05, pan: -0.05 },
            { by: 'trombone', line: `${rest(21)} E4*6! . .`, loud: 0.62, pan: 0.3 },
            { by: 'sax', line: `${rest(21)} G4*6! . .`, loud: 0.6, pan: -0.3 },
            { by: 'piano', line: `C3+Eb3+G3*2' ${rest(19)} C2+C3+G3+E4+A4+D5*6! . .`, loud: 0.62, pan: 0.15 },
            { by: 'crash', line: `${rest(21)} X ${rest(7)}`, loud: 0.5 },
            { by: 'thump', line: `X ${rest(20)} X ${rest(7)}`, loud: 0.75 },
          ],
          body: [
            { by: 'trumpet', line: show(nearly, quiet, (i) => `${it} . . | ${['Eb5*2 D5 C5 . G4 . . | C5 . B4 C5 D5 Eb5*2 . | F5*2 Eb5 D5 C5 . G4 .', 'G5*3 F#5 G5 Eb5 . . | . . F5 Eb5 D5 C5 . . | Eb5 D5 C5 . B4 . D5 .', '. . . . G4 Bb4 B4 C5 | Eb5*3 C5 . G4 . . | Ab4*2 G4 F4 G4*2 . .', 'C6*4 Bb5 G5 F5 Eb5 | C5*2 . Eb5 D5*2 B4*2 | C5*2 G4*2 . . . .'][i]}`), loud: 0.8, pan: -0.05 },
            { by: 'trombone', line: show(rest(NEARLY), quiet, () => `E4*6! . . | . . . . G3*2~ Bb3*2~ | B3*3~ . . . . . | C4*2 . . G3*2~ . .`), loud: 0.5, pan: 0.3 },
            { by: 'sax', line: show(rest(NEARLY), quiet, (i) => `G4*6! . . | ${i % 2 ? "Eb4*2, D4*2, C4*2, . . | Ab3*2, C4*2, D4*2, . . | Eb4*2, G4*2, F4*2, . ." : ". . . . . . Eb4 F4 | F#4*3~ F4 Eb4 C4 . . | . . Eb4*2, D4*3, ."}`), loud: 0.46, pan: -0.3 },
            { by: 'piano', line: show(`C3+Eb3+G3*2' ${rest(NEARLY - 2)}`, quiet, () => `C2+C3+G3+E4+A4+D5*6! . . | ${vamp} | . . Eb4+G4+C5' . . F4+B4+D5' . .`), loud: 0.46, pan: 0.15 },
            { by: 'upright', line: show(`C2*2' ${rest(NEARLY - 2)}`, quiet, (i) => (i === 3 ? last : strut)), loud: 0.85 },
            { by: 'crash', line: show(rest(NEARLY), quiet, () => `X ${rest(31)}`), loud: 0.36 },
            // Somebody at the back can't stand it.
            { by: 'snare', line: show(rest(NEARLY), (long, i) => (i === 3 ? `${rest(long - 7)} {0.2>0.5} x x x x x {1} . .` : rest(long)), () => `X . . . . . . . | ${again('. . X x . . X .', 3)}`), loud: 0.42, pan: 0.05 },
            { by: 'ride', line: show(rest(NEARLY), quiet, () => again('x . x x x . x x', 4)), loud: 0.34, pan: 0.25 },
            { by: 'thump', line: show(`X ${rest(NEARLY - 1)}`, quiet, () => `X . . . x . . . | ${again('x . . . x . . .', 3)}`), loud: 0.6 },
          ],
          close: [
            { by: 'trumpet', line: `${nearly} ${rest(12)} C6*8!`, loud: 1, pan: -0.05 },
            { by: 'trombone', line: `${rest(24)} E4*8!`, loud: 0.62, pan: 0.3 },
            { by: 'sax', line: `${rest(24)} G4*8!`, loud: 0.6, pan: -0.3 },
            { by: 'piano', line: `C3+Eb3+G3*2' ${rest(22)} C2+C3+G3+E4+A4+D5*8!`, loud: 0.62, pan: 0.15 },
            { by: 'crash', line: `${rest(24)} X ${rest(7)}`, loud: 0.5 },
            { by: 'thump', line: `X ${rest(23)} X ${rest(7)}`, loud: 0.75 },
          ],
        };
      },
    },
    future: {
      how: 'The whole building holds its breath, and it’s got a very large ventilation system. When the note comes, so do the lights.',
      band: () => {
        const grind = (note: string) => `${note}*3' . . ${note}' . ${shift(note, 12)}' | ${note}' . ${shift(note, 3)}*2' . ${note}' ${shift(note, 7)}' .`;
        const lights = 'C5 E5 G5 A5 D6 E6 G6 A6';
        return {
          step: 0.184,
          bar: 1,
          beat: 2,
          open: [
            { by: 'lead', line: `G4*2 F#4 G4 Bb4*2~ A4 Bb4 B4*4~ ${rest(9)} C5*7!`, loud: 1.05 },
            { by: 'sub', line: `C2*3 ${rest(18)} C2*7`, loud: 0.75 },
            { by: 'stab', line: `${rest(21)} C4+E4+G4+D5*7!`, loud: 0.72 },
            { by: 'crystal', line: `${rest(21)} ${lights.split(' ').slice(0, 7).join(' ')}`, loud: 0.42, pan: 0.35 },
            { by: 'punch', line: `X ${rest(20)} X ${rest(6)}`, loud: 0.75 },
          ],
          body: [
            { by: 'lead', line: show('G4*2 F#4 G4 Bb4*2~ A4 Bb4 B4*4~', quiet, (i) => `C5*7! . | ${['. . . . Eb5*2~ D5 C5 | G4*3~ . . Bb4 C5 . | Eb5*4~ D5*2~ . .', 'G5*4~ F5 Eb5 C5 . | . . Eb5 F5 F#5*2~ F5 Eb5 | C5*4 . . . .', '. . G4 Bb4 C5*3~ . | Eb5*2 C5 . G4 . . . | F4*2~ F#4*2 G4*3 .', 'C6*6~ . . | Bb5 G5 F5 Eb5 C5*3 . | Eb5*2 D5*2 C5*2 . .'][i]}`), loud: 0.66 },
            { by: 'sub', line: show(`C2*3 ${rest(NEARLY - 3)}`, quiet, () => `C2*7 . | ${rest(24)}`), loud: 0.62 },
            { by: 'reese', line: show(rest(NEARLY), quiet, (i) => `${rest(8)} | ${grind('C2')} | ${i % 2 ? "Ab1*3' . . Ab1' . Ab2'" : "G1*3' . . G1' . B1'"}`), loud: 0.6 },
            { by: 'stab', line: show(rest(NEARLY), quiet, () => `C4+E4+G4+D5*7! . | . . . Eb4+G4+Bb4' . . Eb4+G4+Bb4' . | . . . Eb4+G4+C5' . . . . | . . . F4+Ab4+C5' . . D4+F4+B4' .`), loud: 0.5 },
            { by: 'crystal', line: show(rest(NEARLY), quiet, (i) => `${i % 2 ? lights.split(' ').reverse().join(' ') : lights} | ${rest(24)}`), loud: 0.3, pan: 0.35 },
            // The ventilation.
            { by: 'haze', line: show(rest(NEARLY), (long) => `{0.15>1} F4+B4*${long - 1} {1} .`, () => `C4+G4*7 . | ${rest(24)}`), loud: 0.4 },
            { by: 'punch', line: show(`X ${rest(NEARLY - 1)}`, quiet, () => `X . . . . . . . | X . . . . x . . | X . . . . x . . | X . . . . x . .`), loud: 0.6 },
            { by: 'snap', line: show(rest(NEARLY), quiet, () => `${rest(8)} | ${again('. . . . X . . .', 3)}`), loud: 0.55, pan: -0.1 },
            { by: 'chip', line: show(rest(NEARLY), quiet, () => `${rest(8)} | ${again('x . x x . x x .', 3)}`), loud: 0.3, pan: 0.3 },
          ],
          close: [
            { by: 'lead', line: `G4*2 F#4 G4 Bb4*2~ A4 Bb4 B4*4~ ${rest(12)} C6*8!`, loud: 1 },
            { by: 'sub', line: `C2*3 ${rest(21)} C2*8`, loud: 0.75 },
            { by: 'haze', line: `${rest(12)} {0.15>1} F4+B4*11 {1} . C4+G4*8`, loud: 0.42 },
            { by: 'stab', line: `${rest(24)} C4+E4+G4+D5*8!`, loud: 0.72 },
            { by: 'crystal', line: `${rest(24)} ${lights}`, loud: 0.42, pan: 0.35 },
            { by: 'punch', line: `X ${rest(23)} X ${rest(7)}`, loud: 0.75 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A royal command performance. She stops just before the end and looks at the king. He’s been leaning forward for a while now.',
      band: () => {
        const down = (line: string) => shift(line, -2);
        const step = "C2+C3*2 . . G2 . G2 . | F2*2 . . G2 . B2 .";
        return {
          step: 0.214,
          bar: 1,
          beat: 2,
          open: [
            { by: 'oohs', line: down(`${nearly} ${rest(9)} ${it} . .`), loud: 1.05 },
            { by: 'harp', line: down(`C3+G3+Eb4*4 ${rest(17)} C3+G3+C4+E4+G4+C5+E5*6 . .`), loud: 0.75, pan: 0.25 },
            { by: 'chorus', line: down(`${rest(21)} E4+G4+C5*7! .`), loud: 0.7 },
            { by: 'timpani', line: down(`C3 ${rest(20)} C3! ${rest(7)}`), loud: 0.7 },
            { by: 'zills', line: `${rest(21)} X ${rest(7)}`, loud: 0.42 },
          ],
          body: [
            { by: 'oohs', line: down(show(nearly, quiet, (i) => `${it} . . | ${['Eb5*3, D5 C5*2, G4*2, | Ab4*2, C5*2, B4*3, . | C5*4, . . . .', 'G5*4, F5*2, Eb5*2, | D5*2, Eb5 F5 D5*2, B4*2, | C5*2, G4*2, . . . .', '. . Eb5 D5 C5*3, . | F5*2, Eb5*2, D5*3, . | G5*2, F5 Eb5 D5*2, . .', 'C6*5, Bb5 Ab5 G5 | F5*2, Ab5*2, G5*2, B4*2, | C5*5, . . .'][i]}`)), loud: 0.78 },
            { by: 'harp', line: down(show(`C3+G3+Eb4*4 ${rest(NEARLY - 4)}`, quiet, () => `C3+G3+C4+E4+G4+C5+E5*6 . . | C3 G3 C4 Eb4 G4 Eb4 C4 G3 | F2 C3 Ab3 C4 G2 D3 B3 D4 | C3 G3 C4 Eb4 G2 D3 G3 B3`)), loud: 0.5, pan: 0.25 },
            { by: 'chorus', line: down(show(rest(NEARLY), quiet, () => `E4+G4+C5*7! . | ${rest(24)}`)), loud: 0.52 },
            { by: 'viols', line: down(show(rest(NEARLY), quiet, () => `${rest(8)} | Eb4+G4+C5*7, . | F4+Ab4+C5*4, D4+G4+B4*3, . | Eb4+G4+C5*4, D4+F4+B4*3, .`)), loud: 0.36, pan: -0.2 },
            { by: 'viol', line: down(show(rest(NEARLY), quiet, () => `${rest(8)} | ${step} | C2+C3*2 . . G2 . G2 .`)), loud: 0.65 },
            { by: 'timpani', line: down(show(`C3 ${rest(NEARLY - 1)}`, (long, i) => (i === 1 || i === 3 ? `${rest(long - 8)} {0.15>0.6} G2 G2 G2 G2 G2 G2 {1} . .` : rest(long)), () => `C3! ${rest(31)}`)), loud: 0.52 },
            { by: 'zills', line: show(rest(NEARLY), quiet, () => `X ${rest(7)} | ${again('. . . . x . . .', 3)}`), loud: 0.27, pan: 0.4 },
            { by: 'frame', line: show(rest(NEARLY), quiet, () => `${rest(8)} | ${again('X . . x . x . .', 3)}`), loud: 0.4 },
          ],
          close: [
            { by: 'oohs', line: down(`${nearly} ${rest(12)} C6*8`), loud: 1 },
            { by: 'harp', line: down(`C3+G3+Eb4*4 ${rest(20)} C3+G3+C4+E4+G4+C5+E5*8`), loud: 0.75, pan: 0.25 },
            { by: 'chorus', line: down(`${rest(24)} E4+G4+C5*8!`), loud: 0.7 },
            { by: 'timpani', line: down(`C3 ${rest(23)} C3! ${rest(7)}`), loud: 0.7 },
            { by: 'zills', line: `${rest(24)} X ${rest(7)}`, loud: 0.42 },
          ],
        };
      },
    },
    eldritch: {
      how: 'She waits so long that the sea goes out to see what’s happening. Then there’s the note, and it all comes back in.',
      band: () => {
        const strut = (rhythm = "b' . x' . f' . x' .") => `${comp('Cm', rhythm, { mid: 'E4', low: 'C3' })} | ${comp('Fm G7', "b' . x' .", { mid: 'E4', low: 'C3' })} | ${comp('Cm', "b' . x' . b' . . .", { mid: 'E4', low: 'C3' })}`;
        const SAID = [
          'Eb5*3, D5 C5*2, G4*2, | Ab4*2, C5*2, B4*3, . | C5*4, . . . .',
          '. . Eb5 D5 C5*3, . | F5*2, Eb5*2, D5*3, . | C5*2, G4*2, C5*3, .',
          'G5*4, F5*2, Eb5*2, | D5*2, Eb5 F5 D5*2, B4*2, | C5*4, . . . .',
          'C5 . Eb5 . G5*3, . | Ab5*3, F5 D5*2, B4*2, | C5*5, . . .',
        ];
        return {
          step: 0.21,
          bar: 1,
          beat: 2,
          open: [
            { by: 'muted', line: `${nearly} ${rest(9)} ${it} . .`, loud: 1.05 },
            { by: 'sunk', line: `C3+G3+Eb4*4 ${rest(17)} C3+G3+C4+E4+G4*6 . .`, loud: 0.7, pan: 0.25 },
            { by: 'viols', line: `${rest(21)} E4+G4+C5*7 .`, loud: 0.62, pan: -0.2 },
            { by: 'tide', line: `${rest(12)} x ${rest(7)} X ${rest(8)}`, loud: 0.62 },
            { by: 'timpani', line: `${rest(21)} C3 ${rest(7)}`, loud: 0.5 },
          ],
          body: [
            { by: 'muted', line: show(nearly, quiet, (i) => `${it} . . | ${SAID[i]}`), loud: 0.78 },
            { by: 'sunk', line: show(`C3+G3+Eb4*4 ${rest(NEARLY - 4)}`, quiet, () => `C3+G3+C4+E4+G4*6 . . | ${strut()}`), loud: 0.5, pan: 0.25 },
            { by: 'viols', line: show(rest(NEARLY), quiet, () => `E4+G4+C5*7 . | ${rest(24)}`), loud: 0.46, pan: -0.2 },
            { by: 'harmonium', line: show(rest(NEARLY), quiet, () => `${rest(8)} | Eb3+G3+C4*7, . | F3+Ab3+C4*4, D3+G3+B3*3, . | Eb3+G3+C4*6, . .`), loud: 0.32, pan: 0.4 },
            // Out, and in again.
            { by: 'tide', line: show(rest(NEARLY), (long) => `x ${rest(long - 2)} X`, () => rest(32)), loud: 0.5 },
            { by: 'timpani', line: show(rest(NEARLY), quiet, () => `C3 ${rest(31)}`), loud: 0.36 },
            { by: 'frame', line: show(rest(NEARLY), quiet, () => `${rest(8)} | ${again('X . . x . x . .', 3)}`), loud: 0.36 },
          ],
          close: [
            { by: 'muted', line: `${nearly} ${rest(11)} C5*8`, loud: 1 },
            { by: 'sunk', line: `C3+G3+Eb4*4 ${rest(19)} C3+G3+C4+E4+G4*8`, loud: 0.7, pan: 0.25 },
            { by: 'viols', line: `${rest(23)} E4+G4+C5*8`, loud: 0.62, pan: -0.2 },
            { by: 'tide', line: `${rest(12)} x ${rest(9)} X ${rest(8)}`, loud: 0.62 },
            { by: 'timpani', line: `${rest(23)} C3 ${rest(7)}`, loud: 0.5 },
          ],
        };
      },
    },
  },
};
