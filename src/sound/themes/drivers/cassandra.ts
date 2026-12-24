import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

const asks = 'E4 G4 B4 D#5*3';
const wanders = 'F#5 E5 C5 A4 F#4 D4';
const answers = 'F4 A4 C5 Bb4*3';

/**
 * Each question's asked a tone lower than the last one, and each answer's the right one for another question.
 * The first question's in E, and it gets its answer four questions later.
 */
const DOWN = [0, -2, -4, -6];
const round = (bar: (down: number, i: number) => string): string => DOWN.map(bar).join(' | ');

export const theme: Theme = {
  id: 'cassandra',
  motif: `${asks} | ${wanders} | ${answers}`,
  idea: 'It goes up like a question, wanders off, and comes back very sure of itself with the answer to a different one.',
  cities: {
    normal: {
      how: 'A vibraphone in a tearoom, over somebody’s cello. The bass clarinet goes and looks for the answer, and two muted brass deliver it as though that settles it.',
      band: () => {
        const chords = (down: number) => ['Em', 'F#m7b5', 'F7', 'Bb6'].map((name) => name.replace(/^([A-G][#b]?)/, (root) => shift(`${root}4`, down).slice(0, -1)));
        const under = (rhythm: string) => comp(DOWN.flatMap(chords).join(' '), rhythm, { mid: 'G3', low: 'E2' });
        return {
          step: 0.205,
          bar: 6,
          beat: 3,
          open: [
            { by: 'vibes', line: `${asks} | ${rest(6)} | ${rest(6)} | . . Bb5*4,`, loud: 1.05, pan: -0.25 },
            { by: 'bassClarinet', line: `${rest(6)} | ${wanders} | ${rest(12)}`, loud: 0.95, pan: 0.2 },
            { by: 'muted', line: `${rest(12)} | ${answers} | -*3 . . .`, loud: 0.85, pan: 0.35 },
            { by: 'trombone', line: `${rest(12)} | A3 C4 Eb4 D4*3 | -*3 . . .`, loud: 0.62, pan: -0.35 },
            { by: 'pizz', line: "E2*5' . | F#2*3' C3*3' | F2*3' A2*3' | Bb2*3' F2*3'", loud: 0.85 },
            { by: 'triangle', line: `${rest(6)} | . x . . x . | X . . . . . | ${rest(6)}`, loud: 0.2, pan: 0.1 },
          ],
          body: [
            // Once round with everybody in their place. Then the flute asks, the vibraphone looks, and a clarinet's sure.
            { by: 'vibes', line: `${round((down) => `${shift(asks, down)} | ${rest(6)} | ${rest(6)} | . . ${shift('Bb5', down)}*4,`)} | ${round((down) => `${rest(6)} | ${shift(wanders, down + 12)} | ${rest(6)} | ${shift('. D5+F5*2, . D5+F5*2,', down)}`)}`, loud: 0.85, pan: -0.25 },
            { by: 'bassClarinet', line: `${round((down) => `${rest(6)} | ${shift(wanders, down)} | ${rest(12)}`)} | ${round((down, i) => (i % 2 ? `${rest(12)} | ${shift('F3 A3 C4 Bb3*3', down)} | ${rest(6)}` : rest(24)))}`, loud: 0.8, pan: 0.2 },
            { by: 'muted', line: `${round((down, i) => `${rest(12)} | ${shift(answers, down + (i > 1 ? 12 : 0))} | -*3 . . .`)} | ${rest(96)}`, loud: 0.68, pan: 0.35 },
            { by: 'trombone', line: `${round((down) => `${rest(12)} | ${shift('A3 C4 Eb4 D4*3', down)} | -*3 . . .`)} | ${rest(96)}`, loud: 0.5, pan: -0.35 },
            { by: 'flute', line: `${rest(96)} | ${round((down) => `${shift(asks, down + 12)} | -*3 . . . | ${rest(12)}`)}`, loud: 0.62, pan: 0.3 },
            { by: 'clarinet', line: `${rest(96)} | ${round((down, i) => `${rest(12)} | ${i % 2 ? rest(12) : `${shift(answers, down)} | -*3 . . .`}`)}`, loud: 0.72, pan: 0.1 },
            { by: 'archtop', line: `${under(". x' . . x' .")} ${under(". x' . . x' x'")}`.replaceAll('  ', ' '), loud: 0.42, pan: 0.4 },
            { by: 'pizz', line: `${under("b*3' f*3'")} ${under("b*2' . f*2' t")}`, loud: 0.8 },
            { by: 'triangle', line: `${rest(6)} | . x . . x . | X . . . . . | ${rest(6)}`, loud: 0.17, pan: 0.1 },
          ],
          close: [
            { by: 'vibes', line: `${asks} | ${rest(12)}`, loud: 1, pan: -0.25 },
            { by: 'bassClarinet', line: `${rest(12)} | ${rest(6)}`, loud: 0.8, pan: 0.2 },
            { by: 'muted', line: `${rest(6)} | ${answers} | -*6`.replace(' | -*6', ` | ${rest(6)}`), loud: 0.85, pan: 0.35 },
            { by: 'trombone', line: `${rest(6)} | A3 C4 Eb4 D4*3 | ${rest(6)}`, loud: 0.6, pan: -0.35 },
            { by: 'pizz', line: "E2*5' . | F2*3' Bb2*3 | E1*6", loud: 0.9 },
            { by: 'archtop', line: `${rest(12)} | E3+B3+E4+G#4*6`, loud: 0.6, pan: 0.4 },
          ],
        };
      },
    },
    future: {
      how: 'Somebody types a question, the machine thinks about it with lights on, and a very pleasant announcement gives the result. The result is for somebody else.',
      band: () => {
        const typed = (down: number) => shift("E5' . G5' . B5' . D#6'*3 . . .", down);
        const thinks = (down: number) => shift('F#6 . E6 . C6 . A5 . F#5 . D5 .', down);
        const says = (down: number) => shift('F4*2 A4*2 C5*2 Bb4*6', down);
        const low = (down: number) => shift('E2*5 . . . . . E2 . | C2*5 . . . . . D2 . | F2*5 . Bb1*5 . | Bb1*8 . . F2 .', down);
        const bed = (down: number) => shift('E3+G3+B3*12 | E3+F#3+C4*12 | Eb3+A3+C4*6 D3+F3+Bb3*6 | -*12', down);
        return {
          step: 0.112,
          bar: 12,
          beat: 3,
          open: [
            { by: 'blip', line: `${typed(0)} | ${rest(12)} | ${rest(12)} | ${rest(12)}`, loud: 0.75, pan: -0.3 },
            { by: 'tines', line: `${shift('E4*2 G4*2 B4*2 D#5*6', 0)} | ${rest(36)}`, loud: 0.85 },
            { by: 'seq', line: `${rest(12)} | ${thinks(0)} | ${rest(24)}`, loud: 0.7, pan: 0.3 },
            { by: 'chimes', line: `${rest(24)} | ${says(0)} | -*6 .*6`, loud: 0.95 },
            { by: 'glassy', line: bed(0), loud: 0.4 },
            { by: 'boom', line: `x ${rest(11)} | x ${rest(11)} | x ${rest(11)} | x . . . . . x . . . . .`, loud: 0.65 },
          ],
          body: [
            { by: 'tines', line: `${round((down) => `${shift('E4*2 G4*2 B4*2 D#5*6', down)} | ${rest(36)}`)} | ${round((down) => `${rest(24)} | ${shift('F4*2 A4*2 C5*2 Bb4*6', down)} | ${rest(12)}`)}`, loud: 0.68 },
            { by: 'blip', line: `${round((down) => `${typed(down)} | ${rest(36)}`)} | ${round((down) => `${typed(down)} | ${typed(down)} | ${rest(24)}`)}`, loud: 0.42, pan: -0.3 },
            { by: 'seq', line: `${round((down) => `${rest(12)} | ${thinks(down)} | ${rest(24)}`)} | ${round((down) => `${rest(12)} | ${shift('F#5 E5 C5 A4 F#4 D4 F#5 E5 C5 A4 F#4 D4', down)} | ${rest(24)}`)}`, loud: 0.5, pan: 0.3 },
            { by: 'chimes', line: `${round((down) => `${rest(24)} | ${says(down)} | -*6 .*6`)} | ${round((down, i) => (i % 2 ? `${rest(24)} | ${says(down + 12)} | ${rest(12)}` : rest(48)))}`, loud: 0.6 },
            { by: 'glassy', line: `${round(bed)} | ${round(bed)}`, loud: 0.32 },
            { by: 'sub', line: `${round(low)} | ${round(low)}`, loud: 0.68 },
            { by: 'boom', line: 'x . . . . . . . . x . . | x . . . . . . x . . . . | x . . . . . . . . x . . | x . . . . . x . . . . .', loud: 0.55 },
            { by: 'snap', line: '. . . . . . x . . . . .', loud: 0.34, pan: 0.15 },
            { by: 'chip', line: `${rest(192)} | ${'x . . x . x x . . x . . | '.repeat(16)}`.replace(/\| $/, ''), loud: 0.28, pan: 0.4 },
            { by: 'hush', line: `${rest(36)} | . . . x . . . . . x . .`, loud: 0.35, pan: -0.4 },
          ],
          close: [
            { by: 'tines', line: `E4*2 G4*2 B4*2 D#5*6 | ${rest(24)}`, loud: 0.9 },
            { by: 'blip', line: `${typed(0)} | ${rest(24)}`, loud: 0.6, pan: -0.3 },
            { by: 'chimes', line: `${rest(12)} | ${says(0)} | ${rest(12)}`, loud: 0.95 },
            { by: 'glassy', line: 'E3+G3+B3*12 | Eb3+A3+C4*6 D3+F3+Bb3*6 | E3+B3+G#4*12', loud: 0.45 },
            { by: 'sub', line: 'E2*5 .*7 | F2*5 . Bb1*5 . | E1*12', loud: 0.75 },
            { by: 'boom', line: `x ${rest(11)} | x . . . . . x . . . . . | x ${rest(11)}`, loud: 0.6 },
          ],
        };
      },
    },
    fantasy: {
      how: 'An ocarina asks down a well. Something drips down after it, one step at a time. The answer comes up from the bottom in four-part harmony, and it’s wrong.',
      band: () => {
        const drop = (down: number) => shift('F#5 E5 C5 A4 F#4 D4', down);
        const from = (down: number) => shift('F3+A3+C4 F3+C4+Eb4 A3+C4+F4 Bb3+D4+F4*3', down);
        return {
          step: 0.26,
          bar: 6,
          beat: 3,
          open: [
            { by: 'ocarina', line: `${asks} | ${rest(18)}`, loud: 1.05, pan: -0.2 },
            { by: 'kalimba', line: `${rest(6)} | ${wanders} | ${rest(12)}`, loud: 1.1, pan: 0.35 },
            { by: 'harp', line: `E3*6 | ${rest(18)}`, loud: 0.6, pan: 0.35 },
            { by: 'bassoon', line: `${rest(12)} | ${shift(answers, -12)} | -*3 . . .`, loud: 0.7 },
            { by: 'men', line: `${rest(12)} | ${from(0)} | -*3 . . .`, loud: 0.75 },
            { by: 'frame', line: `x . . . . . | ${rest(6)} | X . . x . . | X . . . x x`, loud: 0.5 },
          ],
          body: [
            { by: 'ocarina', line: `${round((down) => `${shift(asks, down)} | ${rest(18)}`)} | ${round((down, i) => (i % 2 ? `${shift(asks, down)} | -*3 . . . | ${rest(12)}` : rest(24)))}`, loud: 0.8, pan: -0.2 },
            { by: 'harp', line: `${round((down) => `${shift('E3 B3 E4 G4 E4 B3', down)} | ${rest(6)} | ${shift('F3 C4 Eb4 A4 F4 C4 | Bb3 D4 F4 Bb4 F4 D4', down)}`)} | ${round((down) => `${shift('E3 B3 E4 G4 E4 B3', down)} | ${rest(6)} | ${shift('F3 C4 Eb4 A4 F4 C4 | Bb3 D4 F4 Bb4 F4 D4', down)}`)}`, loud: 0.45, pan: -0.35 },
            { by: 'kalimba', line: `${round((down) => `${rest(6)} | ${drop(down)} | ${rest(12)}`)} | ${round((down) => `${rest(6)} | ${drop(down)} | ${rest(12)}`)}`, loud: 0.85, pan: 0.35 },
            { by: 'men', line: `${round((down) => `${rest(12)} | ${from(down)} | -*3 . . .`)} | ${round((down, i) => (i % 2 ? `${rest(12)} | ${from(down)} | -*3 . . .` : rest(24)))}`, loud: 0.52 },
            { by: 'tenor', line: `${rest(96)} | ${round((down, i) => (i % 2 ? rest(24) : `${shift(asks, down)} | -*3 . . . | ${rest(12)}`))}`, loud: 0.7, pan: 0.2 },
            { by: 'bassoon', line: `${round((down, i) => (i % 2 ? `${rest(12)} | ${shift(answers, down - 12)} | -*3 . . .` : rest(24)))} | ${round((down) => `${rest(12)} | ${shift(answers, down - 12)} | -*3 . . .`)}`, loud: 0.68 },
            { by: 'gamba', line: `${round((down) => shift('E2*6 | F#2*3 C3*3 | F2*3 Bb2*3 | Bb2*3 F2*3', down))} | ${round((down) => shift('E2*3 B2*3 | F#2*3 C3*3 | F2*3 Bb2*3 | Bb2*3 F2*3', down))}`, loud: 0.6, pan: 0.15 },
            { by: 'frame', line: `X . . x . . | . . . x . . | X . . x . . | X . . . x x`, loud: 0.4 },
            { by: 'finger', line: `${rest(96)} | ${'. . x . x x | . . x . x . | . . x . x x | . . x x x . | '.repeat(4)}`.replace(/\| $/, ''), loud: 0.28, pan: -0.35 },
          ],
          close: [
            { by: 'ocarina', line: `${asks} | ${rest(12)}`, loud: 1, pan: -0.2 },
            { by: 'men', line: `${rest(6)} | ${from(0)} | E3+B3+E4+G#4*6`, loud: 0.7 },
            { by: 'bassoon', line: `${rest(6)} | ${shift(answers, -12)} | E3*6`, loud: 0.7 },
            { by: 'harp', line: `E3*6 | ${rest(6)} | E2+B2+E3+G#3+B3+E4*6`, loud: 0.7, pan: 0.35 },
            { by: 'frame', line: `x . . . . . | X . . x . . | X . . . . .`, loud: 0.5 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A musical saw asks, a wet piano wanders off down the steps to have a look, and a harmonium answers somebody else. After a while the answers start coming first.',
      band: () => {
        const looks = (down: number) => shift(wanders, down);
        const says = (down: number) => shift('F3+A3+C4 F3+C4+Eb4 A3+C4+F4 Bb3+D4+F4*3', down);
        const low = (down: number) => shift(answers, down - 12);
        return {
          step: 0.25,
          bar: 6,
          beat: 3,
          open: [
            { by: 'saw', line: `${asks} | ${rest(18)}`, loud: 0.95, pan: -0.2 },
            { by: 'sunk', line: `${rest(6)} | ${wanders} | ${rest(12)}`, loud: 1.05, pan: 0.3 },
            { by: 'harmonium', line: `${rest(12)} | ${says(0)} | -*3 . . .`, loud: 0.75 },
            { by: 'bassClarinet', line: `${rest(12)} | ${low(0)} | -*3 . . .`, loud: 0.85, pan: 0.1 },
            { by: 'viol', line: `E2*6 | F#2*6 | F2*3 Bb2*3 | -*3 . . .`, loud: 0.5 },
            { by: 'drip', line: `${rest(21)} x . x`, loud: 0.45, pan: 0.45 },
          ],
          body: [
            { by: 'saw', line: `${round((down) => `${shift(asks, down)} | ${rest(18)}`)} | ${round((down) => `${rest(12)} | ${shift(asks, down)} | ${rest(6)}`)}`, loud: 0.68, pan: -0.2 },
            { by: 'sunk', line: `${round((down) => `${rest(6)} | ${looks(down)} | ${rest(12)}`)} | ${round((down) => `${rest(18)} | ${looks(down)}`)}`, loud: 0.82, pan: 0.3 },
            { by: 'harmonium', line: `${round((down) => `${rest(12)} | ${says(down)} | -*3 . . .`)} | ${round((down) => `${says(down)} | -*3 . . . | ${rest(12)}`)}`, loud: 0.52 },
            { by: 'bassClarinet', line: `${round((down) => `${rest(12)} | ${low(down)} | -*3 . . .`)} | ${round((down) => `${low(down)} | -*3 . . . | ${rest(12)}`)}`, loud: 0.66, pan: 0.1 },
            { by: 'viol', line: `${round((down) => shift('E2*6 | F#2*6 | F2*3 Bb2*3 | Bb2*3 . . .', down))} | ${round((down) => shift('F2*3 Bb2*3 | Bb2*3 . . . | E2*6 | F#2*6', down))}`, loud: 0.5 },
            { by: 'glassy', line: `${rest(96)} | ${round((down) => `${rest(12)} | ${shift('G4+B4*12,', down)}`)}`, loud: 0.3, pan: -0.35 },
            { by: 'drip', line: `${again(`${rest(21)} x . x |`, 4)} ${again(`${rest(9)} x . x | ${rest(12)} |`, 4)}`.replace(/ ?\|$/, ''), loud: 0.36, pan: 0.45 },
          ],
          close: [
            { by: 'saw', line: `${asks} | ${rest(12)}`, loud: 0.95, pan: -0.2 },
            { by: 'harmonium', line: `${rest(6)} | ${says(0)} | E3+B3+E4+G#4*6`, loud: 0.75 },
            { by: 'bassClarinet', line: `${rest(6)} | ${low(0)} | E3*6`, loud: 0.8, pan: 0.1 },
            { by: 'sunk', line: `${rest(12)} | E2+B2+E3+G#3+B3*6`, loud: 0.8, pan: 0.3 },
          ],
        };
      },
    },
  },
};
