import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest, shift } from '../write.ts';

const A = 'E4*6 G4*2 F#4*4 E4*4 | B3*8 C4*4 B3*4 | E4*6 G4*2 A4*4 G4*4 | F#4*8 D#4*8';
const B = 'G4*8 B4*8 | A4*4 G4*4 E4*8 | G4*8 C5*8 | B4*8 F#4*8';
const C = 'E5*4! . . . . D5*4 B4*4 | C5*8 B4*8 | E5*4! . . . . G5*4 E5*4 | D#5*16';
const END = 'E4*6 G4*2 F#4*4 E4*4 | B3*16 | E3*16!';
const AC = 'Em C Em B';
const BC = 'G C Am B';
const CC = 'Em Am C B';
const LOW = 'E2';
const MID = 'B3';
const TONIC = 'Em';
const bars = (text: string, from: number, to: number): string => (text.includes('|') ? text.split(' | ').slice(from, to).join(' | ') : text.split(' ').slice(from, to).join(' '));
const M = bars(A, 0, 2);

export const theme: Theme = {
  id: 'hush',
  motif: M,
  idea: 'A slow, heavy night-club beat that waits, then drops. It’s in no hurry until something’s been moved.',
  cities: {
    normal: {
      how: 'A slow club beat in the back room. It waits, politely, and then it isn’t polite.',
      band: () => ({
        step: 0.155,
        bar: 16,
        beat: 4,
        open: [
          { by: 'muted', line: M, loud: 1 },
          { by: 'upright', line: comp(bars(AC, 0, 2), 'b*6 . . f*4 . . t*2 |', { low: LOW }), loud: 0.65 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 2), loud: 0.6 },
          { by: 'rim', line: again('. . . . X . . . . . . . X . . . |', 2), loud: 0.4, pan: 0.1 },
        ],
        body: andThen(
          [
          { by: 'muted', line: `${A} | ${B}`, loud: 0.85 },
          { by: 'upright', line: comp(`${AC} ${BC}`, 'b*6 . . f*4 . . t*2 |', { low: LOW }), loud: 0.6 },
          { by: 'rhodes', line: comp(`${AC} ${BC}`, '. . . . x*6 . . . . . . |', { mid: MID }), loud: 0.4, pan: 0.25 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 8), loud: 0.6 },
          { by: 'rim', line: again('. . . . X . . . . . . . X . . . |', 8), loud: 0.4, pan: 0.1 },
          ],
          [
          { by: 'sax', line: `${C} | ${rest(64)} | ${C}`, loud: 0.7, pan: -0.2 },
          { by: 'muted', line: `${rest(64)} | ${A} | ${rest(64)}`, loud: 0.85 },
          { by: 'upright', line: comp(`${CC} ${AC} ${CC}`, 'b*6 . . f*4 . . t*2 |', { low: LOW }), loud: 0.6 },
          { by: 'rhodes', line: comp(`${CC} ${AC} ${CC}`, '. . . . x*6 . . . . . . |', { mid: MID }), loud: 0.4, pan: 0.25 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 12), loud: 0.6 },
          { by: 'rim', line: again('. . . . X . . . . . . . X . . . |', 12), loud: 0.4, pan: 0.1 },
          ],
        ),
        close: [
          { by: 'muted', line: END, loud: 1 },
          { by: 'upright', line: comp(bars(AC, 0, 2), 'b*6 . . f*4 . . t*2 |', { low: LOW }) + ' ' + comp(TONIC, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'crash', line: `${rest(16)} | X .*15 | ${rest(16)}`, loud: 0.45 },
        ],
      }),
    },
    future: {
      how: 'A heavy, patient pulse. When it drops, somebody has touched the mug.',
      band: () => ({
        step: 0.152,
        bar: 16,
        beat: 4,
        open: [
          { by: 'sine', line: shift(M, 12), loud: 1 },
          { by: 'sub', line: comp(bars(AC, 0, 2), 'b*10 . . . . . . |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'boom', line: again('X . . . . . . . . . X . . . . . |', 2), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 2), loud: 0.35, pan: 0.15 },
        ],
        body: andThen(
          [
          { by: 'sine', line: shift(`${B} | ${A}`, 12), loud: 0.8 },
          { by: 'sub', line: comp(`${BC} ${AC}`, 'b*10 . . . . . . |', { low: LOW }), loud: 0.45, pan: -0.15 },
          { by: 'haze', line: comp(`${BC} ${AC}`, 'x*16 |', { mid: MID }), loud: 0.38, pan: 0.25 },
          { by: 'boom', line: again('X . . . . . . . . . X . . . . . |', 8), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 8), loud: 0.35, pan: 0.15 },
          ],
          [
          { by: 'brassy', line: `${rest(64)} | ${C} | ${rest(64)}`, loud: 0.55, pan: 0.2 },
          { by: 'sine', line: shift(`${A} | ${rest(64)} | ${C}`, 12), loud: 0.8 },
          { by: 'reese', line: comp(`${AC} ${CC} ${CC}`, 'b*14 . . |', { low: LOW }), loud: 0.38 },
          { by: 'sub', line: comp(`${AC} ${CC} ${CC}`, 'b*10 . . . . . . |', { low: LOW }), loud: 0.42, pan: -0.15 },
          { by: 'boom', line: again('X . . . . . . . . . X . . . . . |', 12), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 12), loud: 0.35, pan: 0.15 },
          ],
        ),
        close: [
          { by: 'sine', line: shift(END, 12), loud: 1 },
          { by: 'reese', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
          { by: 'boom', line: 'X . . . x . . . X . x . x . x . | X .*15 | X*16', loud: 0.75 },
        ],
      }),
    },
    fantasy: {
      how: 'Low viols and one great drum, waiting. Somebody is about to be sorry.',
      band: () => ({
        step: 0.161,
        bar: 16,
        beat: 4,
        open: [
          { by: 'gamba', line: M, loud: 1 },
          { by: 'cello', line: comp(bars(AC, 0, 2), 'b*8 . . . . f*4 |', { low: LOW }), loud: 0.65, pan: -0.15 },
          { by: 'war', line: again('X . . . . . . . . . . . . . . . |', 2), loud: 0.45 },
        ],
        body: andThen(
          [
          { by: 'gamba', line: `${A} | ${C}`, loud: 0.85 },
          { by: 'cello', line: comp(`${AC} ${CC}`, 'b*8 . . . . f*4 |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'viols', line: comp(`${AC} ${CC}`, 'x*14 . . |', { mid: MID }), loud: 0.4, pan: 0.1 },
          { by: 'war', line: again('X . . . . . . . . . . . . . . . |', 8), loud: 0.45 },
          ],
          [
          { by: 'men', line: `${B} | ${rest(64)} | ${B}`, loud: 0.65, pan: 0.2 },
          { by: 'gamba', line: `${rest(64)} | ${A} | ${rest(64)}`, loud: 0.85 },
          { by: 'cello', line: comp(`${BC} ${AC} ${BC}`, 'b*8 . . . . f*4 |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'strings', line: comp(`${BC} ${AC} ${BC}`, 'x*16 |', { mid: MID }), loud: 0.34 },
          { by: 'war', line: again('X . . . . . . . . . . . . . . . |', 12), loud: 0.45 },
          ],
        ),
        close: [
          { by: 'gamba', line: END, loud: 1 },
          { by: 'cello', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'timpani', line: `${rest(16)} | ${LOW}*16! | ${LOW}*16`, loud: 0.6 },
        ],
      }),
    },
    eldritch: {
      how: 'The hotel band keeps very quiet, and then the whole cellar comes in at once.',
      band: () => ({
        step: 0.167,
        bar: 16,
        beat: 4,
        open: [
          { by: 'bassClarinet', line: M, loud: 1, pan: 0.2 },
          { by: 'upright', line: comp(bars(AC, 0, 2), 'b*4 . . . . . . . . b*4 |', { low: LOW }), loud: 0.65 },
          { by: 'frame', line: again('X . . . . . . . X . . . . . . . |', 2), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 2), loud: 0.16, pan: -0.3 },
        ],
        body: andThen(
          [
          { by: 'bassClarinet', line: `${A} | ${B}`, loud: 0.85, pan: 0.2 },
          { by: 'upright', line: comp(`${AC} ${BC}`, 'b*4 . . . . . . . . b*4 |', { low: LOW }), loud: 0.55 },
          { by: 'harmonium', line: comp(`${AC} ${BC}`, '. . . . . . . . x*6 . . |', { mid: MID }), loud: 0.38, pan: -0.1 },
          { by: 'frame', line: again('X . . . . . . . X . . . . . . . |', 8), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 8), loud: 0.16, pan: -0.3 },
          ],
          [
          { by: 'tubular', line: `${A} | ${rest(64)} | ${C}`, loud: 0.7, pan: -0.2 },
          { by: 'bassClarinet', line: `${rest(64)} | ${C} | ${rest(64)}`, loud: 0.85, pan: 0.2 },
          { by: 'upright', line: comp(`${AC} ${CC} ${CC}`, 'b*4 . . . . . . . . b*4 |', { low: LOW }), loud: 0.55 },
          { by: 'harmonium', line: comp(`${AC} ${CC} ${CC}`, '. . . . . . . . x*6 . . |', { mid: MID }), loud: 0.38, pan: -0.1 },
          { by: 'frame', line: again('X . . . . . . . X . . . . . . . |', 12), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 12), loud: 0.16, pan: -0.3 },
          ],
        ),
        close: [
          { by: 'bassClarinet', line: END, loud: 1, pan: 0.2 },
          { by: 'upright', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'tide', line: `${rest(32)} | X*16`, loud: 0.45 },
        ],
      }),
    },
  },
};
