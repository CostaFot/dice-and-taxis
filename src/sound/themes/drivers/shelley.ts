import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest } from '../write.ts';

const A = 'A5*2! A5*2! Bb5*4! . . . . . . . . | E5*4 D5*4 C5*4 E5*4 | A5*2! A5*2! C6*4! . . . . . . . . | D5*4 C5*4 B4*8';
const B = 'C5*6 D5*2 E5*8 | G5*4 E5*4 D5*8 | F5*6 E5*2 D5*8 | E5*4 G#4*4 B4*8';
const C = 'E5*2! F5*2! E5*4 . . . . C5*4 | D5*8 F5*8 | E5*2! F5*2! E5*4 . . . . G5*4 | F5*4 D5*4 G#4*8';
const END = 'A5*2! A5*2! Bb5*4! . . . . . . . . | E5*4 D5*4 C5*4 B4*4 | A4*16';
const AC = 'Am Am F E';
const BC = 'C G Dm E';
const CC = 'Am Dm Am E';
const LOW = 'A2';
const MID = 'C4';
const TONIC = 'Am';
const bars = (text: string, from: number, to: number): string => (text.includes('|') ? text.split(' | ').slice(from, to).join(' | ') : text.split(' ').slice(from, to).join(' '));
const M = bars(A, 0, 2);
/** The hard notes are the fright, and the rest is her humming it off. Either way, the other one's quiet. */
const only = (line: string, hard: boolean): string =>
  line.replace(/([A-G][#b]?\d(?:\+[A-G][#b]?\d)*)(!?)\*(\d+)/g, (note, _, mark, steps) => ((mark === '!') === hard ? note : `.*${steps}`));

export const theme: Theme = {
  id: 'shelley',
  motif: M,
  idea: 'Shrieking strings, a sudden stop, and then somebody humming to show that they’re fine. It’s her own tune, and nobody’s film.',
  cities: {
    normal: {
      how: 'Somebody shrieks on the fiddle, stops dead, and hums as if nothing happened. The drummer stays quiet.',
      band: () => ({
        step: 0.125,
        bar: 16,
        beat: 4,
        open: [
          { by: 'strings', line: only(M, true), loud: 0.9 },
          { by: 'humming', line: only(M, false), loud: 1 },
          { by: 'fingers', line: comp(bars(AC, 0, 2), 'b*4 f*4 t*4 f*4 |', { low: LOW }), loud: 0.65 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 2), loud: 0.6 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 2), loud: 0.4, pan: 0.1 },
        ],
        body: andThen(
          [
          { by: 'strings', line: only(`${A} | ${B}`, true), loud: 0.765 },
          { by: 'humming', line: only(`${A} | ${B}`, false), loud: 0.85 },
          { by: 'fingers', line: comp(`${AC} ${BC}`, 'b*4 f*4 t*4 f*4 |', { low: LOW }), loud: 0.6 },
          { by: 'archtop', line: comp(`${AC} ${BC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.4, pan: 0.25 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 8), loud: 0.6 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 8), loud: 0.4, pan: 0.1 },
          ],
          [
          { by: 'clarinet', line: `${C} | ${rest(64)} | ${C}`, loud: 0.7, pan: -0.2 },
          { by: 'strings', line: only(`${rest(64)} | ${A} | ${rest(64)}`, true), loud: 0.765 },
          { by: 'humming', line: only(`${rest(64)} | ${A} | ${rest(64)}`, false), loud: 0.85 },
          { by: 'fingers', line: comp(`${CC} ${AC} ${CC}`, 'b*4 f*4 t*4 f*4 |', { low: LOW }), loud: 0.6 },
          { by: 'archtop', line: comp(`${CC} ${AC} ${CC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.4, pan: 0.25 },
          { by: 'thump', line: again('X . . . . . . . x . x . . . . . |', 12), loud: 0.6 },
          { by: 'snare', line: again('. . . . X . . . . . . . X . . . |', 12), loud: 0.4, pan: 0.1 },
          ],
        ),
        close: [
          { by: 'strings', line: only(END, true), loud: 0.9 },
          { by: 'humming', line: only(END, false), loud: 1 },
          { by: 'fingers', line: comp(bars(AC, 0, 2), 'b*4 f*4 t*4 f*4 |', { low: LOW }) + ' ' + comp(TONIC, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'crash', line: `${rest(16)} | X .*15 | ${rest(16)}`, loud: 0.45 },
        ],
      }),
    },
    future: {
      how: 'A machine screams, cuts out and hums to itself. The beat carries on as if it hadn’t noticed.',
      band: () => ({
        step: 0.122,
        bar: 16,
        beat: 4,
        open: [
          { by: 'brassy', line: only(M, true), loud: 0.9 },
          { by: 'sine', line: only(M, false), loud: 1 },
          { by: 'seq', line: comp(bars(AC, 0, 2), 'b o b o b o b o b o b o b o b o |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 2), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 2), loud: 0.35, pan: 0.15 },
        ],
        body: andThen(
          [
          { by: 'brassy', line: only(`${B} | ${A}`, true), loud: 0.7200000000000001 },
          { by: 'sine', line: only(`${B} | ${A}`, false), loud: 0.8 },
          { by: 'seq', line: comp(`${BC} ${AC}`, 'b o b o b o b o b o b o b o b o |', { low: LOW }), loud: 0.45, pan: -0.15 },
          { by: 'glassy', line: comp(`${BC} ${AC}`, 'x*3 . . . x*3 . . . x*2 . . |', { mid: MID }), loud: 0.38, pan: 0.25 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 8), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 8), loud: 0.35, pan: 0.15 },
          ],
          [
          { by: 'brassy', line: `${rest(64)} | ${C} | ${rest(64)}`, loud: 0.55, pan: 0.2 },
          { by: 'brassy', line: only(`${A} | ${rest(64)} | ${C}`, true), loud: 0.7200000000000001 },
          { by: 'sine', line: only(`${A} | ${rest(64)} | ${C}`, false), loud: 0.8 },
          { by: 'reese', line: comp(`${AC} ${CC} ${CC}`, 'b*14 . . |', { low: LOW }), loud: 0.38 },
          { by: 'seq', line: comp(`${AC} ${CC} ${CC}`, 'b o b o b o b o b o b o b o b o |', { low: LOW }), loud: 0.42, pan: -0.15 },
          { by: 'boom', line: again('X . . . x . . . X . . . x . . . |', 12), loud: 0.7 },
          { by: 'clap', line: again('. . . . X . . . . . . . X . . . |', 12), loud: 0.35, pan: 0.15 },
          ],
        ),
        close: [
          { by: 'brassy', line: only(END, true), loud: 0.9 },
          { by: 'sine', line: only(END, false), loud: 1 },
          { by: 'reese', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
          { by: 'boom', line: 'X . . . x . . . X . x . x . x . | X .*15 | X*16', loud: 0.75 },
        ],
      }),
    },
    fantasy: {
      how: 'The pit’s strings have a fright, and then the choir hums a little tune to calm everybody down.',
      band: () => ({
        step: 0.13,
        bar: 16,
        beat: 4,
        open: [
          { by: 'strings', line: only(M, true), loud: 0.9 },
          { by: 'women', line: only(M, false), loud: 1 },
          { by: 'viol', line: comp(bars(AC, 0, 2), 'b*4 . . . . f*4 . . . . |', { low: LOW }), loud: 0.65, pan: -0.15 },
          { by: 'war', line: again('X . . . . . x . . . . . . . . . |', 2), loud: 0.45 },
        ],
        body: andThen(
          [
          { by: 'strings', line: only(`${A} | ${C}`, true), loud: 0.765 },
          { by: 'women', line: only(`${A} | ${C}`, false), loud: 0.85 },
          { by: 'viol', line: comp(`${AC} ${CC}`, 'b*4 . . . . f*4 . . . . |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'harp', line: comp(`${AC} ${CC}`, 'x*4 . . . . x*4 . . . . |', { mid: MID }), loud: 0.4, pan: 0.1 },
          { by: 'war', line: again('X . . . . . x . . . . . . . . . |', 8), loud: 0.45 },
          ],
          [
          { by: 'recorder', line: `${B} | ${rest(64)} | ${B}`, loud: 0.65, pan: 0.2 },
          { by: 'strings', line: only(`${rest(64)} | ${A} | ${rest(64)}`, true), loud: 0.765 },
          { by: 'women', line: only(`${rest(64)} | ${A} | ${rest(64)}`, false), loud: 0.85 },
          { by: 'viol', line: comp(`${BC} ${AC} ${BC}`, 'b*4 . . . . f*4 . . . . |', { low: LOW }), loud: 0.55, pan: -0.15 },
          { by: 'strings', line: comp(`${BC} ${AC} ${BC}`, 'x*16 |', { mid: MID }), loud: 0.34 },
          { by: 'war', line: again('X . . . . . x . . . . . . . . . |', 12), loud: 0.45 },
          ],
        ),
        close: [
          { by: 'strings', line: only(END, true), loud: 0.9 },
          { by: 'women', line: only(END, false), loud: 1 },
          { by: 'viol', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'timpani', line: `${rest(16)} | ${LOW}*16! | ${LOW}*16`, loud: 0.6 },
        ],
      }),
    },
    eldritch: {
      how: 'The hotel band’s saw screams in the dark, and then somebody in the bath starts humming.',
      band: () => ({
        step: 0.135,
        bar: 16,
        beat: 4,
        open: [
          { by: 'saw', line: only(M, true), loud: 0.9, pan: 0.2 },
          { by: 'hums', line: only(M, false), loud: 1, pan: 0.2 },
          { by: 'tuba', line: comp(bars(AC, 0, 2), 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.65 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 2), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 2), loud: 0.16, pan: -0.3 },
        ],
        body: andThen(
          [
          { by: 'saw', line: only(`${A} | ${B}`, true), loud: 0.765, pan: 0.2 },
          { by: 'hums', line: only(`${A} | ${B}`, false), loud: 0.85, pan: 0.2 },
          { by: 'tuba', line: comp(`${AC} ${BC}`, 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.55 },
          { by: 'musette', line: comp(`${AC} ${BC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.38, pan: -0.1 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 8), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 8), loud: 0.16, pan: -0.3 },
          ],
          [
          { by: 'clarinet', line: `${A} | ${rest(64)} | ${C}`, loud: 0.7, pan: -0.2 },
          { by: 'saw', line: only(`${rest(64)} | ${C} | ${rest(64)}`, true), loud: 0.765, pan: 0.2 },
          { by: 'hums', line: only(`${rest(64)} | ${C} | ${rest(64)}`, false), loud: 0.85, pan: 0.2 },
          { by: 'tuba', line: comp(`${AC} ${CC} ${CC}`, 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.55 },
          { by: 'musette', line: comp(`${AC} ${CC} ${CC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.38, pan: -0.1 },
          { by: 'frame', line: again('X . . . x . . . X . . . x . x . |', 12), loud: 0.45 },
          { by: 'spoons', line: again('x . x x x . x x x . x x x . x x |', 12), loud: 0.16, pan: -0.3 },
          ],
        ),
        close: [
          { by: 'saw', line: only(END, true), loud: 0.9, pan: 0.2 },
          { by: 'hums', line: only(END, false), loud: 1, pan: 0.2 },
          { by: 'tuba', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.65 },
          { by: 'tide', line: `${rest(32)} | X*16`, loud: 0.45 },
        ],
      }),
    },
  },
};
