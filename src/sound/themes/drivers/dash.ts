import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest } from '../write.ts';

const A = 'D5*3 F#5*3 A5*2 B5*4 A5*4 | F#5*3 A5*3 D6*2 C#6*8 | B5*3 A5*3 G5*2 A5*4 F#5*4 | E5*4 F#5*4 A5*8';
const B = 'G5*6 B5*2 D6*8 | C#6*4 A5*4 F#5*8 | G5*6 B5*2 E6*8 | C#6*4 E6*4 A5*8';
const C = 'D6*4! A5*4 B5*4 F#5*4 | G5*4 B5*4 A5*8 | D6*4! A5*4 B5*4 D6*4 | E6*8 C#6*8';
const END = 'D5*3 F#5*3 A5*2 B5*4 A5*4 | D6*16! | D6*16';
const AC = 'D D G A';
const BC = 'G F#m Em A';
const CC = 'Bm G Bm A';
const LOW = 'D2';
const MID = 'D4';
const TONIC = 'D';
const bars = (text: string, from: number, to: number): string => (text.includes('|') ? text.split(' | ').slice(from, to).join(' | ') : text.split(' ').slice(from, to).join(' '));
const M = bars(A, 0, 2);

export const theme: Theme = {
  id: 'dash',
  motif: M,
  idea: 'Driving into a sunset with the roof down, and drums that never stop running. Bright, breezy and very pleased to be late.',
  cities: {
    normal: {
      how: 'A sunset drive with the roof down. The drummer started running in the first bar and hasn’t stopped.',
      band: () => ({
        step: 0.11,
        bar: 16,
        beat: 4,
        open: [
          { by: 'trumpet', line: M, loud: 1 },
          { by: 'fingers', line: comp(bars(AC, 0, 2), 'b*2 b*2 f*2 b*2 o*2 b*2 f*2 b*2 |', { low: LOW }), loud: 0.65 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 2), loud: 0.6 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 2), loud: 0.4, pan: 0.1 },
          { by: 'shaker', line: again('x x x x x x x x x x x x x x x x |', 2), loud: 0.3, pan: -0.25 },
        ],
        body: andThen(
          [
          { by: 'trumpet', line: `${A} | ${B}`, loud: 0.85 },
          { by: 'fingers', line: comp(`${AC} ${BC}`, 'b*2 b*2 f*2 b*2 o*2 b*2 f*2 b*2 |', { low: LOW }), loud: 0.6 },
          { by: 'steel', line: comp(`${AC} ${BC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.4, pan: 0.25 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 8), loud: 0.6 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 8), loud: 0.4, pan: 0.1 },
          { by: 'shaker', line: again('x x x x x x x x x x x x x x x x |', 8), loud: 0.3, pan: -0.25 },
          ],
          [
          { by: 'sax', line: `${C} | ${rest(64)} | ${C}`, loud: 0.7, pan: -0.2 },
          { by: 'trumpet', line: `${rest(64)} | ${A} | ${rest(64)}`, loud: 0.85 },
          { by: 'fingers', line: comp(`${CC} ${AC} ${CC}`, 'b*2 b*2 f*2 b*2 o*2 b*2 f*2 b*2 |', { low: LOW }), loud: 0.6 },
          { by: 'steel', line: comp(`${CC} ${AC} ${CC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.4, pan: 0.25 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 12), loud: 0.6 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 12), loud: 0.4, pan: 0.1 },
          { by: 'shaker', line: again('x x x x x x x x x x x x x x x x |', 12), loud: 0.3, pan: -0.25 },
          ],
        ),
        close: [
          { by: 'trumpet', line: END, loud: 1 },
          { by: 'fingers', line: comp(bars(AC, 0, 2), 'b*2 b*2 f*2 b*2 o*2 b*2 f*2 b*2 |', { low: LOW }) + ' ' + comp(TONIC, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'crash', line: `${rest(16)} | X .*15 | ${rest(16)}`, loud: 0.45 },
        ],
      }),
    },
    future: {
      how: 'Bright synths chase a pink sunset. The drum machine never takes a breath.',
      band: () => ({
        step: 0.108,
        bar: 16,
        beat: 4,
        open: [
          { by: 'lead', line: M, loud: 1 },
          { by: 'seq', line: comp(bars(AC, 0, 2), 'b o b o b o b o b o b o b o b o |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 2), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 2), loud: 0.35, pan: 0.15 },
          { by: 'tss', line: again('. . x . . . x . . . x . . . x . |', 2), loud: 0.3, pan: -0.2 },
        ],
        body: andThen(
          [
          { by: 'lead', line: `${B} | ${A}`, loud: 0.8 },
          { by: 'seq', line: comp(`${BC} ${AC}`, 'b o b o b o b o b o b o b o b o |', { low: LOW }), loud: 0.45, pan: -0.15 },
          { by: 'chip', line: comp(`${BC} ${AC}`, '1 2 3 2 1 2 3 2 1 2 3 2 1 2 3 2 |', { mid: MID }), loud: 0.38, pan: 0.25 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 8), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 8), loud: 0.35, pan: 0.15 },
          { by: 'tss', line: again('. . x . . . x . . . x . . . x . |', 8), loud: 0.3, pan: -0.2 },
          ],
          [
          { by: 'brassy', line: `${rest(64)} | ${C} | ${rest(64)}`, loud: 0.55, pan: 0.2 },
          { by: 'lead', line: `${A} | ${rest(64)} | ${C}`, loud: 0.8 },
          { by: 'reese', line: comp(`${AC} ${CC} ${CC}`, 'b*14 . . |', { low: LOW }), loud: 0.38 },
          { by: 'seq', line: comp(`${AC} ${CC} ${CC}`, 'b o b o b o b o b o b o b o b o |', { low: LOW }), loud: 0.42, pan: -0.15 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 12), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 12), loud: 0.35, pan: 0.15 },
          { by: 'tss', line: again('. . x . . . x . . . x . . . x . |', 12), loud: 0.3, pan: -0.2 },
          ],
        ),
        close: [
          { by: 'lead', line: END, loud: 1 },
          { by: 'reese', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
          { by: 'boom', line: 'X . . . x . . . X . x . x . x . | X .*15 | X*16', loud: 0.75 },
        ],
      }),
    },
    fantasy: {
      how: 'The pit gallops into the sunset. Both drummers are running on the spot.',
      band: () => ({
        step: 0.114,
        bar: 16,
        beat: 4,
        open: [
          { by: 'horn', line: M, loud: 1 },
          { by: 'viol', line: comp(bars(AC, 0, 2), 'b*3 b*3 o*2 b*3 b*3 o*2 |', { low: LOW }), loud: 0.65, pan: -0.15 },
          { by: 'war', line: again('X . . x . . x . X . . x . . x . |', 2), loud: 0.45 },
          { by: 'tabor', line: again('. . x x . . x x . . x x . . x x |', 2), loud: 0.35, pan: 0.2 },
        ],
        body: andThen(
          [
          { by: 'horn', line: `${A} | ${C}`, loud: 0.85 },
          { by: 'viol', line: comp(`${AC} ${CC}`, 'b*3 b*3 o*2 b*3 b*3 o*2 |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'cittern', line: comp(`${AC} ${CC}`, 'x . x x x . x . x . x x x . x . |', { mid: MID }), loud: 0.4, pan: 0.1 },
          { by: 'war', line: again('X . . x . . x . X . . x . . x . |', 8), loud: 0.45 },
          { by: 'tabor', line: again('. . x x . . x x . . x x . . x x |', 8), loud: 0.35, pan: 0.2 },
          ],
          [
          { by: 'trumpet', line: `${B} | ${rest(64)} | ${B}`, loud: 0.65, pan: 0.2 },
          { by: 'horn', line: `${rest(64)} | ${A} | ${rest(64)}`, loud: 0.85 },
          { by: 'viol', line: comp(`${BC} ${AC} ${BC}`, 'b*3 b*3 o*2 b*3 b*3 o*2 |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'strings', line: comp(`${BC} ${AC} ${BC}`, 'x*16 |', { mid: MID }), loud: 0.34 },
          { by: 'war', line: again('X . . x . . x . X . . x . . x . |', 12), loud: 0.45 },
          { by: 'tabor', line: again('. . x x . . x x . . x x . . x x |', 12), loud: 0.35, pan: 0.2 },
          ],
        ),
        close: [
          { by: 'horn', line: END, loud: 1 },
          { by: 'viol', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'timpani', line: `${rest(16)} | ${LOW}*16! | ${LOW}*16`, loud: 0.6 },
        ],
      }),
    },
    eldritch: {
      how: 'The hotel band drives into the sunset on a ukulele. The sunset is under water.',
      band: () => ({
        step: 0.119,
        bar: 16,
        beat: 4,
        open: [
          { by: 'uke', line: M, loud: 1, pan: 0.2 },
          { by: 'tuba', line: comp(bars(AC, 0, 2), 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.65 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 2), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 2), loud: 0.3, pan: -0.3 },
        ],
        body: andThen(
          [
          { by: 'uke', line: `${A} | ${B}`, loud: 0.85, pan: 0.2 },
          { by: 'tuba', line: comp(`${AC} ${BC}`, 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.55 },
          { by: 'banjo', line: comp(`${AC} ${BC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.38, pan: -0.1 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 8), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 8), loud: 0.3, pan: -0.3 },
          ],
          [
          { by: 'slide', line: `${A} | ${rest(64)} | ${C}`, loud: 0.7, pan: -0.2 },
          { by: 'uke', line: `${rest(64)} | ${C} | ${rest(64)}`, loud: 0.85, pan: 0.2 },
          { by: 'tuba', line: comp(`${AC} ${CC} ${CC}`, 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.55 },
          { by: 'banjo', line: comp(`${AC} ${CC} ${CC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.38, pan: -0.1 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 12), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 12), loud: 0.3, pan: -0.3 },
          ],
        ),
        close: [
          { by: 'uke', line: END, loud: 1, pan: 0.2 },
          { by: 'tuba', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'tide', line: `${rest(32)} | X*16`, loud: 0.45 },
        ],
      }),
    },
  },
};
