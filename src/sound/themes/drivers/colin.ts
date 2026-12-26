import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest, shift } from '../write.ts';

const A = 'D3*4 F3*4 A3*4 G#3*4 | D3*4 F3*4 Bb3*2 A3*6 | G3*4 Bb3*4 D4*4 C#4*4 | A3*4 G#3*4 D3*8';
const B = 'F3*6 G3*2 A3*8 | Bb3*4 A3*4 G3*4 F#3*4 | F3*6 A3*2 C4*8 | B3*4 Bb3*4 A3*8';
const C = 'D4*2 . . C#4*2 . . D4*4 A3*4 | Bb3*4 C4*4 D4*8 | D4*2 . . C#4*2 . . D4*4 F4*4 | E4*4 Eb4*4 D4*8';
const END = 'D3*4 F3*4 A3*4 G#3*4 | D3*16! | Eb3*16';
const AC = 'Dm Dm Gm A';
const BC = 'F Gm F A';
const CC = 'Dm Bb Dm A';
const LOW = 'D2';
const MID = 'A3';
const TONIC = 'Dm';
const bars = (text: string, from: number, to: number): string => (text.includes('|') ? text.split(' | ').slice(from, to).join(' | ') : text.split(' ').slice(from, to).join(' '));
const M = bars(A, 0, 2);

export const theme: Theme = {
  id: 'colin',
  motif: M,
  idea: 'The bass line for a villain’s lair, on a tuba, with one note wrong every time. He’s doing his best.',
  cities: {
    normal: {
      how: 'The music from a villain’s lair, on a tuba. One note’s wrong, and it’s the same one every time.',
      band: () => ({
        step: 0.14,
        bar: 16,
        beat: 4,
        open: [
          { by: 'tuba', line: M, loud: 1 },
          { by: 'upright', line: comp(bars(AC, 0, 2), 'b*4 f*4 t*4 f*4 |', { low: LOW }), loud: 0.65 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 2), loud: 0.6 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 2), loud: 0.4, pan: 0.1 },
        ],
        body: andThen(
          [
          { by: 'tuba', line: `${A} | ${B}`, loud: 0.85 },
          { by: 'upright', line: comp(`${AC} ${BC}`, 'b*4 f*4 t*4 f*4 |', { low: LOW }), loud: 0.6 },
          { by: 'wurli', line: comp(`${AC} ${BC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.4, pan: 0.25 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 8), loud: 0.6 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 8), loud: 0.4, pan: 0.1 },
          ],
          [
          { by: 'clarinet', line: `${C} | ${rest(64)} | ${C}`, loud: 0.7, pan: -0.2 },
          { by: 'tuba', line: `${rest(64)} | ${A} | ${rest(64)}`, loud: 0.85 },
          { by: 'upright', line: comp(`${CC} ${AC} ${CC}`, 'b*4 f*4 t*4 f*4 |', { low: LOW }), loud: 0.6 },
          { by: 'wurli', line: comp(`${CC} ${AC} ${CC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.4, pan: 0.25 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 12), loud: 0.6 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 12), loud: 0.4, pan: 0.1 },
          ],
        ),
        close: [
          { by: 'tuba', line: END, loud: 1 },
          { by: 'upright', line: comp(bars(AC, 0, 2), 'b*4 f*4 t*4 f*4 |', { low: LOW }) + ' ' + comp(TONIC, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'crash', line: `${rest(16)} | X .*15 | ${rest(16)}`, loud: 0.45 },
        ],
      }),
    },
    future: {
      how: 'A lair’s bass line on machines that are trying. Somebody’s plugged one of them in wrong.',
      band: () => ({
        step: 0.137,
        bar: 16,
        beat: 4,
        open: [
          { by: 'rubber', line: shift(M, 12), loud: 1 },
          { by: 'acid', line: comp(bars(AC, 0, 2), 'b . b o . b . o b . b o . b . o |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 2), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 2), loud: 0.35, pan: 0.15 },
        ],
        body: andThen(
          [
          { by: 'rubber', line: shift(`${B} | ${A}`, 12), loud: 0.8 },
          { by: 'acid', line: comp(`${BC} ${AC}`, 'b . b o . b . o b . b o . b . o |', { low: LOW }), loud: 0.45, pan: -0.15 },
          { by: 'blip', line: comp(`${BC} ${AC}`, 'x*3 . . . x*3 . . . x*2 . . |', { mid: MID }), loud: 0.38, pan: 0.25 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 8), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 8), loud: 0.35, pan: 0.15 },
          ],
          [
          { by: 'brassy', line: `${rest(64)} | ${C} | ${rest(64)}`, loud: 0.55, pan: 0.2 },
          { by: 'rubber', line: shift(`${A} | ${rest(64)} | ${C}`, 12), loud: 0.8 },
          { by: 'reese', line: comp(`${AC} ${CC} ${CC}`, 'b*14 . . |', { low: LOW }), loud: 0.38 },
          { by: 'acid', line: comp(`${AC} ${CC} ${CC}`, 'b . b o . b . o b . b o . b . o |', { low: LOW }), loud: 0.42, pan: -0.15 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 12), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 12), loud: 0.35, pan: 0.15 },
          ],
        ),
        close: [
          { by: 'rubber', line: shift(END, 12), loud: 1 },
          { by: 'reese', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
          { by: 'boom', line: 'X . . . x . . . X . x . x . x . | X .*15 | X*16', loud: 0.75 },
        ],
      }),
    },
    fantasy: {
      how: 'The pit plays something evil on the wrong end of the tuba. The villain has walked out.',
      band: () => ({
        step: 0.146,
        bar: 16,
        beat: 4,
        open: [
          { by: 'bassoon', line: M, loud: 1 },
          { by: 'tuba', line: comp(bars(AC, 0, 2), 'b*4 . . . . f*4 . . . . |', { low: LOW }), loud: 0.65, pan: -0.15 },
          { by: 'war', line: again('X . . . . . x . . . . . . . . . |', 2), loud: 0.45 },
        ],
        body: andThen(
          [
          { by: 'bassoon', line: `${A} | ${C}`, loud: 0.85 },
          { by: 'tuba', line: comp(`${AC} ${CC}`, 'b*4 . . . . f*4 . . . . |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'spinet', line: comp(`${AC} ${CC}`, 'x*4 . . . . x*4 . . . . |', { mid: MID }), loud: 0.4, pan: 0.1 },
          { by: 'war', line: again('X . . . . . x . . . . . . . . . |', 8), loud: 0.45 },
          ],
          [
          { by: 'crumhorn', line: `${B} | ${rest(64)} | ${B}`, loud: 0.65, pan: 0.2 },
          { by: 'bassoon', line: `${rest(64)} | ${A} | ${rest(64)}`, loud: 0.85 },
          { by: 'tuba', line: comp(`${BC} ${AC} ${BC}`, 'b*4 . . . . f*4 . . . . |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'strings', line: comp(`${BC} ${AC} ${BC}`, 'x*16 |', { mid: MID }), loud: 0.34 },
          { by: 'war', line: again('X . . . . . x . . . . . . . . . |', 12), loud: 0.45 },
          ],
        ),
        close: [
          { by: 'bassoon', line: END, loud: 1 },
          { by: 'tuba', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'timpani', line: `${rest(16)} | ${LOW}*16! | ${LOW}*16`, loud: 0.6 },
        ],
      }),
    },
    eldritch: {
      how: 'The hotel band’s doing a lair. The tuba’s sure of it, and nobody else is.',
      band: () => ({
        step: 0.151,
        bar: 16,
        beat: 4,
        open: [
          { by: 'bassClarinet', line: M, loud: 1, pan: 0.2 },
          { by: 'tuba', line: comp(bars(AC, 0, 2), 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.65 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 2), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 2), loud: 0.16, pan: -0.3 },
        ],
        body: andThen(
          [
          { by: 'bassClarinet', line: `${A} | ${B}`, loud: 0.85, pan: 0.2 },
          { by: 'tuba', line: comp(`${AC} ${BC}`, 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.55 },
          { by: 'harmonium', line: comp(`${AC} ${BC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.38, pan: -0.1 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 8), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 8), loud: 0.16, pan: -0.3 },
          ],
          [
          { by: 'harmonica', line: `${A} | ${rest(64)} | ${C}`, loud: 0.7, pan: -0.2 },
          { by: 'bassClarinet', line: `${rest(64)} | ${C} | ${rest(64)}`, loud: 0.85, pan: 0.2 },
          { by: 'tuba', line: comp(`${AC} ${CC} ${CC}`, 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.55 },
          { by: 'harmonium', line: comp(`${AC} ${CC} ${CC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.38, pan: -0.1 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 12), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 12), loud: 0.16, pan: -0.3 },
          ],
        ),
        close: [
          { by: 'bassClarinet', line: END, loud: 1, pan: 0.2 },
          { by: 'tuba', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'tide', line: `${rest(32)} | X*16`, loud: 0.45 },
        ],
      }),
    },
  },
};
