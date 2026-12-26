import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest } from '../write.ts';

const A = 'C5*6 F5*2 A5*8 | G5*4 F5*4 D5*8 | C5*6 F5*2 Bb5*8 | A5*4 G5*4 E5*8';
const B = 'D5*4 F5*4 A5*8 | A#5*4 A5*4 F5*8 | D5*4 G5*4 Bb5*8 | C6*8 G5*8';
const C = 'A5*8! C6*8 | D6*4 C6*4 A5*8 | Bb5*8! D6*8 | C6*4 Bb5*4 G5*8';
const END = 'C5*6 F5*2 A5*8 | G5*8 C6*8 | F5*16!';
const AC = 'F Bb F C';
const BC = 'Dm Bb Gm C';
const CC = 'F Dm Bb C';
const LOW = 'F2';
const MID = 'C4';
const TONIC = 'F';
const bars = (text: string, from: number, to: number): string => (text.includes('|') ? text.split(' | ').slice(from, to).join(' | ') : text.split(' ').slice(from, to).join(' '));
const M = bars(A, 0, 2);

export const theme: Theme = {
  id: 'ruby',
  motif: M,
  idea: 'A big swelling piano pop song that keeps being interrupted by camera flashes. She’d hate you to notice.',
  cities: {
    normal: {
      how: 'A great big piano ballad, and somebody keeps taking photos of it.',
      band: () => ({
        step: 0.135,
        bar: 16,
        beat: 4,
        open: [
          { by: 'piano', line: M, loud: 1 },
          { by: 'fingers', line: comp(bars(AC, 0, 2), 'b*4 f*4 t*4 f*4 |', { low: LOW }), loud: 0.65 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 2), loud: 0.6 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 2), loud: 0.4, pan: 0.1 },
          { by: 'tick', line: again('. . . . . . . . . . . . . . X x |', 2), loud: 0.5, pan: 0.35 },
        ],
        body: andThen(
          [
          { by: 'piano', line: `${A} | ${B}`, loud: 0.85 },
          { by: 'fingers', line: comp(`${AC} ${BC}`, 'b*4 f*4 t*4 f*4 |', { low: LOW }), loud: 0.6 },
          { by: 'felt', line: comp(`${AC} ${BC}`, 'x*2 3*2 2*2 3*2 x*2 3*2 2*2 3*2 |', { mid: MID }), loud: 0.4, pan: 0.25 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 8), loud: 0.6 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 8), loud: 0.4, pan: 0.1 },
          { by: 'tick', line: again('. . . . . . . . . . . . . . X x |', 8), loud: 0.5, pan: 0.35 },
          ],
          [
          { by: 'strings', line: `${C} | ${rest(64)} | ${C}`, loud: 0.7, pan: -0.2 },
          { by: 'piano', line: `${rest(64)} | ${A} | ${rest(64)}`, loud: 0.85 },
          { by: 'fingers', line: comp(`${CC} ${AC} ${CC}`, 'b*4 f*4 t*4 f*4 |', { low: LOW }), loud: 0.6 },
          { by: 'felt', line: comp(`${CC} ${AC} ${CC}`, 'x*2 3*2 2*2 3*2 x*2 3*2 2*2 3*2 |', { mid: MID }), loud: 0.4, pan: 0.25 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 12), loud: 0.6 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 12), loud: 0.4, pan: 0.1 },
          { by: 'tick', line: again('. . . . . . . . . . . . . . X x |', 12), loud: 0.5, pan: 0.35 },
          ],
        ),
        close: [
          { by: 'piano', line: END, loud: 1 },
          { by: 'fingers', line: comp(bars(AC, 0, 2), 'b*4 f*4 t*4 f*4 |', { low: LOW }) + ' ' + comp(TONIC, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'crash', line: `${rest(16)} | X .*15 | ${rest(16)}`, loud: 0.45 },
        ],
      }),
    },
    future: {
      how: 'A pop song with a huge chorus. The cameras go off on every other bar.',
      band: () => ({
        step: 0.132,
        bar: 16,
        beat: 4,
        open: [
          { by: 'pulse', line: M, loud: 1 },
          { by: 'seq', line: comp(bars(AC, 0, 2), 'b o b o b o b o b o b o b o b o |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 2), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 2), loud: 0.35, pan: 0.15 },
          { by: 'snap', line: again('. . . . . . . . . . . . . . X X |', 2), loud: 0.45, pan: 0.35 },
        ],
        body: andThen(
          [
          { by: 'pulse', line: `${B} | ${A}`, loud: 0.8 },
          { by: 'seq', line: comp(`${BC} ${AC}`, 'b o b o b o b o b o b o b o b o |', { low: LOW }), loud: 0.45, pan: -0.15 },
          { by: 'brassy', line: comp(`${BC} ${AC}`, 'x*3 . . . x*3 . . . x*2 . . |', { mid: MID }), loud: 0.38, pan: 0.25 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 8), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 8), loud: 0.35, pan: 0.15 },
          { by: 'snap', line: again('. . . . . . . . . . . . . . X X |', 8), loud: 0.45, pan: 0.35 },
          ],
          [
          { by: 'stab', line: `${rest(64)} | ${C} | ${rest(64)}`, loud: 0.55, pan: 0.2 },
          { by: 'pulse', line: `${A} | ${rest(64)} | ${C}`, loud: 0.8 },
          { by: 'reese', line: comp(`${AC} ${CC} ${CC}`, 'b*14 . . |', { low: LOW }), loud: 0.38 },
          { by: 'seq', line: comp(`${AC} ${CC} ${CC}`, 'b o b o b o b o b o b o b o b o |', { low: LOW }), loud: 0.42, pan: -0.15 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 12), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 12), loud: 0.35, pan: 0.15 },
          { by: 'snap', line: again('. . . . . . . . . . . . . . X X |', 12), loud: 0.45, pan: 0.35 },
          ],
        ),
        close: [
          { by: 'pulse', line: END, loud: 1 },
          { by: 'reese', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
          { by: 'boom', line: 'X . . . x . . . X . x . x . x . | X .*15 | X*16', loud: 0.75 },
        ],
      }),
    },
    fantasy: {
      how: 'The pit swells like the end of a romance. Somebody’s at the door with a flash powder.',
      band: () => ({
        step: 0.14,
        bar: 16,
        beat: 4,
        open: [
          { by: 'fiddle', line: M, loud: 1 },
          { by: 'viol', line: comp(bars(AC, 0, 2), 'b*4 t*4 f*4 o*4 |', { low: LOW }), loud: 0.65, pan: -0.15 },
          { by: 'war', line: again('X . . . . . x . . . . . . . . . |', 2), loud: 0.45 },
          { by: 'triangle', line: again('. . . . . . . . . . . . X . X . |', 2), loud: 0.4, pan: 0.35 },
        ],
        body: andThen(
          [
          { by: 'fiddle', line: `${A} | ${C}`, loud: 0.85 },
          { by: 'viol', line: comp(`${AC} ${CC}`, 'b*4 t*4 f*4 o*4 |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'harp', line: comp(`${AC} ${CC}`, '1*2 2*2 3*2 4*2 5*2 4*2 3*2 2*2 |', { mid: MID }), loud: 0.4, pan: 0.1 },
          { by: 'war', line: again('X . . . . . x . . . . . . . . . |', 8), loud: 0.45 },
          { by: 'triangle', line: again('. . . . . . . . . . . . X . X . |', 8), loud: 0.4, pan: 0.35 },
          ],
          [
          { by: 'flute', line: `${B} | ${rest(64)} | ${B}`, loud: 0.65, pan: 0.2 },
          { by: 'fiddle', line: `${rest(64)} | ${A} | ${rest(64)}`, loud: 0.85 },
          { by: 'viol', line: comp(`${BC} ${AC} ${BC}`, 'b*4 t*4 f*4 o*4 |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'strings', line: comp(`${BC} ${AC} ${BC}`, 'x*16 |', { mid: MID }), loud: 0.34 },
          { by: 'war', line: again('X . . . . . x . . . . . . . . . |', 12), loud: 0.45 },
          { by: 'triangle', line: again('. . . . . . . . . . . . X . X . |', 12), loud: 0.4, pan: 0.35 },
          ],
        ),
        close: [
          { by: 'fiddle', line: END, loud: 1 },
          { by: 'viol', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'timpani', line: `${rest(16)} | ${LOW}*16! | ${LOW}*16`, loud: 0.6 },
        ],
      }),
    },
    eldritch: {
      how: 'The hotel band does a love song on a piano that’s been damp since summer. A camera clicks.',
      band: () => ({
        step: 0.146,
        bar: 16,
        beat: 4,
        open: [
          { by: 'pub', line: M, loud: 1, pan: 0.2 },
          { by: 'tuba', line: comp(bars(AC, 0, 2), 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.65 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 2), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 2), loud: 0.16, pan: -0.3 },
          { by: 'claves', line: again('. . . . . . . . . . . . . . X . |', 2), loud: 0.4, pan: 0.35 },
        ],
        body: andThen(
          [
          { by: 'pub', line: `${A} | ${B}`, loud: 0.85, pan: 0.2 },
          { by: 'tuba', line: comp(`${AC} ${BC}`, 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.55 },
          { by: 'harmonium', line: comp(`${AC} ${BC}`, '. . . . x*3 . x*3 . x*2 . . |', { mid: MID }), loud: 0.38, pan: -0.1 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 8), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 8), loud: 0.16, pan: -0.3 },
          { by: 'claves', line: again('. . . . . . . . . . . . . . X . |', 8), loud: 0.4, pan: 0.35 },
          ],
          [
          { by: 'slide', line: `${A} | ${rest(64)} | ${C}`, loud: 0.7, pan: -0.2 },
          { by: 'pub', line: `${rest(64)} | ${C} | ${rest(64)}`, loud: 0.85, pan: 0.2 },
          { by: 'tuba', line: comp(`${AC} ${CC} ${CC}`, 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.55 },
          { by: 'harmonium', line: comp(`${AC} ${CC} ${CC}`, '. . . . x*3 . x*3 . x*2 . . |', { mid: MID }), loud: 0.38, pan: -0.1 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 12), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 12), loud: 0.16, pan: -0.3 },
          { by: 'claves', line: again('. . . . . . . . . . . . . . X . |', 12), loud: 0.4, pan: 0.35 },
          ],
        ),
        close: [
          { by: 'pub', line: END, loud: 1, pan: 0.2 },
          { by: 'tuba', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'tide', line: `${rest(32)} | X*16`, loud: 0.45 },
        ],
      }),
    },
  },
};
