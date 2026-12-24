import type { Theme } from '../theme.ts';
import { again, rest, shift } from '../write.ts';

/** The flash, from three places. Each is a major third round from the last, so the third one gets you home. */
const FLASHES = ['E4+G#4+B4+D#5', 'G#4+C5+D#5+G5', 'C5+E5+G5+B5'] as const;
const flash = (from: number): string => FLASHES[from % 3] as string;
/** Over the bins. It gets there a semitone short, and the next flash is what it was reaching for. */
const scramble = (from: number): string =>
  from % 3 === 2 ? "G5' F#5' G5' E5' F5' D5' E5' D5'" : shift("B4' C5' B4' D5' C#5' D#5' F5' F#5'", 4 * from);

const FROM = [2, 0, 1] as const;
/** Something in E, moved to wherever she's standing now. */
const round = (line: string): string => FROM.map((from) => shift(line, from === 2 ? -4 : 4 * from)).join(' | ');

export const theme: Theme = {
  id: 'gloria',
  motif: `${flash(0)} ${rest(7)} ${scramble(0)} | ${flash(1)}`,
  idea: 'One bright chord that stops everything dead, like a flash. Then a scramble over the bins to get the next one from a better angle, and a better angle’s always a third further up.',
  cities: {
    normal: {
      how: 'A small brass section jumps out from behind a hedge. In between it’s all plucked strings on tiptoe, and a muted trumpet that’s only asking.',
      band: () => {
        const pop = (line: (from: number) => string) => FROM.map((from) => `${line(from)} ${rest(48)}`).join(' | ');
        const run = FROM.map((from) => `${rest(56)} ${scramble(from)}`).join(' | ');
        const creep = "E2' . . B2' . . E2' . G#2' . . B2' . . A2' . | C#3' . . B2' . . A2' . G#2' . . F#2' . . E2' . | E2' . . B2' . . . . . . . . . . . .";
        return {
          step: 0.112,
          bar: 16,
          beat: 4,
          open: [
            { by: 'trumpet', line: `${flash(0)}*2! ${rest(14)} | ${flash(1)}*2! ${rest(14)}`, loud: 0.62, pan: -0.2 },
            { by: 'sax', line: `${shift(flash(0), -12)}*2! ${rest(14)} | ${shift(flash(1), -12)}*2! ${rest(14)}`, loud: 0.42, pan: 0.2 },
            { by: 'crash', line: `X ${rest(15)}`, loud: 0.5 },
            { by: 'xylo', line: `${rest(8)} ${scramble(0)} | ${rest(8)} ${scramble(1)}`, loud: 0.9, pan: 0.3 },
            { by: 'piano', line: `${rest(8)} ${shift(scramble(0), -12)} | ${rest(8)} ${shift(scramble(1), -12)}`, loud: 0.62, pan: -0.1 },
          ],
          body: [
            { by: 'trumpet', line: again(`${pop((from) => `${flash(from)}*2! ${rest(14)}`)} |`, 2), loud: 0.5, pan: -0.2 },
            { by: 'sax', line: again(`${pop((from) => `${shift(flash(from), -12)}*2! ${rest(14)}`)} |`, 2), loud: 0.34, pan: 0.2 },
            { by: 'crash', line: `X ${rest(63)}`, loud: 0.36 },
            { by: 'xylo', line: again(`${run} |`, 2), loud: 0.72, pan: 0.3 },
            { by: 'piano', line: `${FROM.map((from) => `${rest(56)} ${shift(scramble(from), -12)}`).join(' | ')} | ${round(`${rest(16)} | . . G#3+D#4' . . . G#3+D#4' . . . . . G#3+C#4' . . . | . . A3+C#4' . . . A3+C#4' . . . . . F#3+A3' . . . | . . G#3+D#4' . . . . . ${rest(8)}`)}`, loud: 0.5, pan: -0.1 },
            { by: 'pizz', line: `${round(`${rest(10)} B3' . D#4' . . . | . . G#3' . . B3' . D#4' . . C#4' . . B3' . . | . . A3' . . C#4' . E4' . . D#4' . . C#4' . . | B3' . . G#3' . . . . ${rest(8)}`)} | ${round(`${rest(16)} | ${rest(16)} | ${rest(16)} | ${rest(16)}`)}`, loud: 0.8, pan: 0.25 },
            // Only asking.
            { by: 'muted', line: `${rest(192)} | ${round(`${rest(10)} F#4 G#4 A4 A#4 . . | B4*3, . D#5*2, C#5 B4 . G#4*3, . . . . | F#4*3, . A4*2, G#4 F#4 . E4*2 F#4*2 G#4*2 . | B4*4, . . . . ${rest(8)}`)}`, loud: 0.6, pan: 0.05 },
            { by: 'upright', line: again(`${round(`${rest(16)} | ${creep}`)} |`, 2), loud: 0.85 },
            { by: 'brush', line: `${rest(16)} | ${again("x . x x X' . x . x . x x X' . x x |", 2)} x . x x X' . x . . . . . . . . .`, loud: 0.34, pan: 0.1 },
          ],
          close: [
            { by: 'upright', line: `E2' . . B2' . . . . ${rest(8)} | E2*12`.replace('E2*12', 'E2*2! .*14'), loud: 0.9 },
            { by: 'xylo', line: `${rest(8)} ${scramble(2)} | ${rest(16)}`, loud: 0.9, pan: 0.3 },
            { by: 'piano', line: `${rest(8)} ${shift(scramble(2), -12)} | E3+B3+G#4+B4+D#5*16`, loud: 0.62, pan: -0.1 },
            { by: 'trumpet', line: `${rest(16)} | ${flash(0)}*2! .*14`, loud: 0.62, pan: -0.2 },
            { by: 'sax', line: `${rest(16)} | ${shift(flash(0), -12)}*2! .*14`, loud: 0.42, pan: 0.2 },
            { by: 'crash', line: `${rest(16)} | X .*15`, loud: 0.45 },
          ],
        };
      },
    },
    future: {
      how: 'It goes off in bursts of three now. In between there’s a small machine feeling its way along a wall, and it’s got your best side already.',
      band: () => {
        const burst = (from: number, gone: number) => `${flash(from)}' . {0.62} ${flash(from)}' . {0.36} ${flash(from)}' . {1} ${rest(gone)}`;
        const feel = (line: string) => `${rest(16)} | ${line}`;
        return {
          step: 0.106,
          bar: 16,
          beat: 4,
          open: [
            { by: 'stab', line: `${burst(0, 10)} | ${burst(1, 10)}`, loud: 0.85 },
            { by: 'chimes', line: `${shift('B4+D#5', 12)}! ${rest(15)} | ${shift('D#5+G5', 12)}! ${rest(15)}`, loud: 0.34, pan: 0.3 },
            { by: 'spark', line: `X . x . x . ${rest(10)}`, loud: 0.5 },
            { by: 'blip', line: `${rest(8)} ${scramble(0)} | ${rest(8)} ${scramble(1)}`, loud: 0.95, pan: 0.2 },
            { by: 'seq', line: `${rest(8)} ${shift(scramble(0), -12)} | ${rest(8)} ${shift(scramble(1), -12)}`, loud: 0.5, pan: -0.3 },
          ],
          body: [
            { by: 'stab', line: again(`${FROM.map((from) => `${burst(from, 10)} ${rest(48)}`).join(' | ')} |`, 2), loud: 0.68 },
            { by: 'spark', line: `X . x . x . ${rest(58)}`, loud: 0.4 },
            { by: 'blip', line: again(`${FROM.map((from) => `${rest(56)} ${scramble(from)}`).join(' | ')} |`, 2), loud: 0.75, pan: 0.2 },
            { by: 'seq', line: `${round(feel(`E3' . B3' . . E3' . D#4' . . B3' . . G#3' . . | E3' . B3' . . E3' . C#4' . . B3' . . A3' . . | E3' . B3' . . E3' . D#4' ${rest(8)}`))} | ${round(feel(`E3' . B3' . . E3' . D#4' . . B3' . . G#3' . . | A3' . E3' . . A3' . C#4' . . E4' . . C#4' . . | F#3' . B3' . . F#3' . A3' ${rest(8)}`))}`, loud: 0.5, pan: -0.3 },
            { by: 'pulse', line: `${rest(192)} | ${round(feel(`D#5*3~ B4*3~ G#4*2 . . B4*2 C#5*2 D#5*2 | E5*3~ C#5*3~ A4*2 . . G#4*2 F#4*2 A4*2 | G#4*6~ . . ${rest(8)}`))}`, loud: 0.42, pan: 0.1 },
            { by: 'rubber', line: `${round(feel(`E1*3' . . . B1' . E2*2' . . . . B1' . | C#2*3' . . . G#1' . C#2*2' . . . . B1' . | E1*3' . . . . . ${rest(8)}`))} | ${round(feel(`E1*3' . . . B1' . E2*2' . . . . B1' . | A1*3' . . . E1' . A1*2' . . . . B1' . | B1*3' . . . . . ${rest(8)}`))}`, loud: 0.72 },
            { by: 'boom', line: `${rest(16)} | x . . . . . . x . . x . . . . . | x . . . . . . x . . x . . . . . | x . . . . . . . ${rest(8)}`, loud: 0.5 },
            { by: 'hush', line: `${rest(16)} | . . x . . . x . . . x . . x x . | . . x . . . x . . . x . . x x . | . . x . . . x . ${rest(8)}`, loud: 0.42, pan: 0.3 },
            { by: 'servo', line: `${rest(16)} | . . . . x . . . . . . . X . . . | . . . . x . . . . . . . X . . . | . . . . x . . . ${rest(8)}`, loud: 0.34, pan: -0.2 },
          ],
          close: [
            { by: 'rubber', line: `E1*3' . . . . . ${rest(8)} | E1*2! .*14`, loud: 0.75 },
            { by: 'blip', line: `${rest(8)} ${scramble(2)} | ${rest(16)}`, loud: 0.95, pan: 0.2 },
            { by: 'seq', line: `${rest(8)} ${shift(scramble(2), -12)} | ${rest(16)}`, loud: 0.5, pan: -0.3 },
            { by: 'stab', line: `${rest(16)} | ${flash(0)}*3! .*13`, loud: 0.85 },
            { by: 'chimes', line: `${rest(16)} | B5+D#6! .*15`, loud: 0.34, pan: 0.3 },
          ],
        };
      },
    },
    fantasy: {
      how: 'She’s got a man with a harp and two with bells, and they all have to be carried over the hedge as well. A bassoon keeps lookout.',
      band: () => {
        const spot = (line: string, down = -2) => shift(line, down);
        const all = (from: number) => spot(flash(from));
        const round2 = (line: string) => spot(round(line));
        return {
          step: 0.118,
          bar: 16,
          beat: 4,
          open: [
            { by: 'psaltery', line: `${all(0)}! ${rest(15)} | ${all(1)}! ${rest(15)}`, loud: 0.85, pan: -0.2 },
            { by: 'chorus', line: `${all(0)}*3! ${rest(13)} | ${all(1)}*3! ${rest(13)}`, loud: 0.55 },
            { by: 'handbell', line: `${spot('B5+D#6')}! ${rest(15)} | ${spot('D#6+G6')}! ${rest(15)}`, loud: 0.4, pan: 0.3 },
            { by: 'lute', line: `${rest(8)} ${spot(scramble(0))} | ${rest(8)} ${spot(scramble(1))}`, loud: 0.95, pan: 0.25 },
            { by: 'zills', line: `X ${rest(15)}`, loud: 0.4 },
          ],
          body: [
            { by: 'psaltery', line: again(`${FROM.map((from) => `${all(from)}! ${rest(63)}`).join(' | ')} |`, 2), loud: 0.7, pan: -0.2 },
            { by: 'chorus', line: again(`${FROM.map((from) => `${all(from)}*3! ${rest(61)}`).join(' | ')} |`, 2), loud: 0.42 },
            { by: 'zills', line: `X ${rest(63)}`, loud: 0.3 },
            { by: 'lute', line: `${FROM.map((from) => `${rest(56)} ${spot(scramble(from))}`).join(' | ')} | ${rest(192)}`, loud: 0.78, pan: 0.25 },
            // The second time round, somebody quicker's got the bag.
            { by: 'recorder', line: `${round2(`${rest(16)} | ${rest(16)} | ${rest(16)} | ${rest(16)}`)} | ${FROM.map((from) => `${rest(16)} | ${shift(spot("B4*2 . G#4 . . B4*2 . D#5*2 . C#5*2 . ."), from === 2 ? -4 : 4 * from)} | ${shift(spot("A4*2 . F#4 . . A4*2 . C#5*2 . B4*2 . ."), from === 2 ? -4 : 4 * from)} | ${shift(spot('G#4*4 . . . .'), from === 2 ? -4 : 4 * from)} ${spot(scramble(from))}`).join(' | ')}`, loud: 0.68, pan: 0.15 },
            { by: 'bassoon', line: round2(`${rest(10)} B2' . D#3' . . . | E3' . . G#3' . . E3' . B2' . . . C#3' . D#3' . | E3' . . C#3' . . A2' . B2' . . . F#2' . B2' . | E2*3' . . . . . ${rest(8)}`), loud: 0.7, pan: -0.25 },
            { by: 'viol', line: round2(`${rest(16)} | E2' . . B2' . . E2' . G#2' . . B2' . . E2' . | A2' . . E2' . . A2' . B2' . . F#2' . . B1' . | E2' . . B2' . . . . ${rest(8)}`), loud: 0.72 },
            { by: 'harp', line: round2(`${rest(16)} | . . G#3+B3+D#4 . . . . . . . . . . . . . | . . A3+C#4+E4 . . . . . . . A3+B3+D#4 . . . . . | . . G#3+B3+E4 . . . . . ${rest(8)}`), loud: 0.42, pan: 0.4 },
            { by: 'finger', line: `${rest(16)} | x . . x . . x . x . . x . x x . | x . . x . . x . x . . x . x x . | x . . x . . x . ${rest(8)}`, loud: 0.42, pan: 0.1 },
          ],
          close: [
            { by: 'viol', line: `${spot("E2' . . B2' . . . .")} ${rest(8)} | ${spot('E2')}*2! .*14`, loud: 0.8 },
            { by: 'lute', line: `${rest(8)} ${spot(scramble(2))} | ${rest(16)}`, loud: 0.95, pan: 0.25 },
            { by: 'psaltery', line: `${rest(16)} | ${all(0)}! .*15`, loud: 0.85, pan: -0.2 },
            { by: 'chorus', line: `${rest(16)} | ${all(0)}*5! .*11`, loud: 0.55 },
            { by: 'handbell', line: `${rest(16)} | ${spot('B5+D#6')}! .*15`, loud: 0.4, pan: 0.3 },
          ],
        };
      },
    },
    eldritch: {
      how: 'It goes off underwater, so it’s slow and green and everything holds still for it. In between she’s wading after it with her shoes in her hand.',
      band: () => {
        const glow = (from: number) => flash(from);
        const wade = `${rest(8)} E3*2, . . G#3*2, . . | B3*2, . . A3*2, . . G#3*2, . . E3*2, . . | C#3*2, . . E3*2, . . A3*2, . . F#3*2, . . | E3*4, ${rest(12)}`;
        const lit = `${rest(16)} | G#3+B3+E4*14, . . | A3+C#4+E4*8, A3+B3+D#4*6, . . | G#3+B3+E4*8, ${rest(8)}`;
        return {
          step: 0.134,
          bar: 16,
          beat: 4,
          open: [
            { by: 'celesta', line: `${glow(0)} ${rest(15)} | ${glow(1)} ${rest(15)}`, loud: 0.95, pan: -0.2 },
            { by: 'glassy', line: `${glow(0)}*8, ${rest(8)} | ${glow(1)}*10, ${rest(6)}`, loud: 0.55 },
            { by: 'kalimba', line: `${rest(8)} ${scramble(0)} | ${rest(8)} ${scramble(1)}`, loud: 1.05, pan: 0.25 },
            { by: 'drip', line: `. . . . x . . . . . . . . . . x`, loud: 0.4, pan: 0.4 },
          ],
          body: [
            { by: 'celesta', line: again(`${FROM.map((from) => `${glow(from)} ${rest(63)}`).join(' | ')} |`, 2).replace(/ ?\|$/, ''), loud: 0.78, pan: -0.2 },
            { by: 'glassy', line: again(`${FROM.map((from) => `${glow(from)}*12, ${rest(52)}`).join(' | ')} |`, 2).replace(/ ?\|$/, ''), loud: 0.42 },
            { by: 'kalimba', line: again(`${FROM.map((from) => `${rest(56)} ${scramble(from)}`).join(' | ')} |`, 2).replace(/ ?\|$/, ''), loud: 0.88, pan: 0.25 },
            { by: 'bassClarinet', line: round(wade), loud: 0.62, pan: -0.25 },
            { by: 'harmonium', line: round(lit), loud: 0.32, pan: 0.3 },
            // The second time round there's somebody on the bank with a better one.
            { by: 'saw', line: `${rest(192)} | ${round(`${rest(16)} | . . . . B4*8 G#4*4~ | A4*8 F#4*8~ | G#4*8~ ${rest(8)}`)}`, loud: 0.42, pan: 0.15 },
            { by: 'drip', line: '. . . . x . . . . . x . . . . . | . . x . . . . . . . . . x . . x', loud: 0.3, pan: 0.4 },
          ],
          close: [
            { by: 'bassClarinet', line: `E3*2, . . B2*2, . . ${rest(8)} | E2*14, . .`, loud: 0.7, pan: -0.25 },
            { by: 'kalimba', line: `${rest(8)} ${scramble(2)} | ${rest(16)}`, loud: 1.05, pan: 0.25 },
            { by: 'celesta', line: `${rest(16)} | ${glow(0)} ${rest(15)}`, loud: 0.95, pan: -0.2 },
            { by: 'glassy', line: `${rest(16)} | ${glow(0)}*14, . .`, loud: 0.55 },
          ],
        };
      },
    },
  },
};
