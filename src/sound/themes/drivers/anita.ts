import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest, shift } from '../write.ts';

// A slow walk down an empty street, with a whistle that keeps looking over its shoulder.
const A = 'D5*6 A4*2 . . F5*6 | E5*4 D5*4 C#5*8 | D5*6 A4*2 . . G5*6 | F5*4 E5*4 A4*8';
const B = 'F5*4 G5*4 A5*8 | G5*4 F5*4 E5*8 | Bb4*4 D5*4 F5*4 E5*4 | C#5*12 . . . .';
const END = 'D5*6 A4*2 . . F5*6 | E5*4 C#5*4 A4*8 | D5*16';
const AC = 'Dm A Gm Dm';
const BC = 'Dm C Bb A';
const LOW = 'D2';
const MID = 'A3';
const TONIC = 'Dm';
/** Steps in four bars. */
const PHRASE = 64;
const bars = (text: string, from: number, to: number): string => (text.includes('|') ? text.split(' | ').slice(from, to).join(' | ') : text.split(' ').slice(from, to).join(' '));
const M = bars(A, 0, 2);

export const theme: Theme = {
  id: 'anita',
  motif: M,
  idea: 'Somebody whistling, stopping, and looking round. The tune asks who goes there, and waits to see your face.',
  cities: {
    normal: {
      how: 'A whistle and a twangy guitar in a dusty street, at a quarter to shop closing.',
      band: () => ({
        step: 0.15,
        bar: 16,
        beat: 4,
        open: [
            { by: 'whistle', line: M, loud: 1 },
            { by: 'upright', line: comp(bars(AC, 0, 2), 'b*6 . . . . f*2 b*2 . . |', { low: LOW }), loud: 0.55 },
            { by: 'rim', line: again('. . . . . . . . X . . . . . . . |', 2), loud: 0.3 },
        ],
        body: andThen(
          [
            { by: 'whistle', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'twang', line: `${rest(PHRASE)} | ${shift(B, -12)}`, loud: 0.7 },
            { by: 'upright', line: comp(`${AC} ${BC}`, 'b*6 . . . . f*2 b*2 . . |', { low: LOW }), loud: 0.55 },
            { by: 'steel', line: comp(`${AC} ${BC}`, '. . . . x . . . . . . . x . x . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'rim', line: again('. . . . . . . . X . . . . . . . |', 8), loud: 0.3 },
            { by: 'snap', line: again('. . . . x . . . . . . . x . . . |', 8), loud: 0.2 },
          ],
          [
            { by: 'whistle', line: `${B} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'twang', line: `${rest(PHRASE)} | ${shift(A, -12)}`, loud: 0.7 },
            { by: 'upright', line: comp(`${BC} ${AC}`, 'b*6 . . . . f*2 b*2 . . |', { low: LOW }), loud: 0.55 },
            { by: 'steel', line: comp(`${BC} ${AC}`, '. . . . x . . . . . . . x . x . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'rim', line: again('. . . . . . . . X . . . . . . . |', 8), loud: 0.3 },
            { by: 'snap', line: again('. . . . x . . . . . . . x . . . |', 8), loud: 0.2 },
          ],
        ),
        close: [
            { by: 'whistle', line: END, loud: 1 },
            { by: 'upright', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
        ],
      }),
    },
    future: {
      how: 'A scanner sweeping a dark street. It beeps at every passer-by, and isn’t satisfied.',
      band: () => ({
        step: 0.155,
        bar: 16,
        beat: 4,
        open: [
            { by: 'sine', line: M, loud: 1 },
            { by: 'sub', line: comp(bars(AC, 0, 2), 'b*16 |', { low: LOW }), loud: 0.55 },
            { by: 'knock', line: again('X . . . . . . . x . . . . . . . |', 2), loud: 0.3 },
        ],
        body: andThen(
          [
            { by: 'sine', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'pulse', line: `${rest(PHRASE)} | ${B}`, loud: 0.7 },
            { by: 'sub', line: comp(`${AC} ${BC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
            { by: 'seq', line: comp(`${AC} ${BC}`, '1 . 1 . 2 . 1 . 3 . 1 . 2 . 1 . |', { mid: MID }), loud: 0.28, pan: 0.2 },
            { by: 'knock', line: again('X . . . . . . . x . . . . . . . |', 8), loud: 0.3 },
            { by: 'hush', line: again('. . x . . . x . . . x . . . x . |', 8), loud: 0.3 },
          ],
          [
            { by: 'sine', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'pulse', line: `${rest(PHRASE)} | ${B}`, loud: 0.7 },
            { by: 'sub', line: comp(`${AC} ${BC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
            { by: 'seq', line: comp(`${AC} ${BC}`, '1 . 1 . 2 . 1 . 3 . 1 . 2 . 1 . |', { mid: MID }), loud: 0.28, pan: 0.2 },
            { by: 'knock', line: again('X . . . . . . . x . . . . . . . |', 8), loud: 0.3 },
            { by: 'hush', line: again('. . x . . . x . . . x . . . x . |', 8), loud: 0.3 },
          ],
        ),
        close: [
            { by: 'sine', line: END, loud: 1 },
            { by: 'sub', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
        ],
      }),
    },
    fantasy: {
      how: 'A minstrel on the town wall with a wanted poster. The last verse is about a chin.',
      band: () => ({
        step: 0.165,
        bar: 16,
        beat: 4,
        open: [
            { by: 'oboe', line: M, loud: 1 },
            { by: 'gamba', line: comp(bars(AC, 0, 2), 'b*8 f*8 |', { low: LOW }), loud: 0.5 },
            { by: 'tabor', line: again('X . . x . . x . X . . . x . . . |', 2), loud: 0.28 },
        ],
        body: andThen(
          [
            { by: 'flute', line: `${A} | ${rest(PHRASE)}`, loud: 0.7 },
            { by: 'oboe', line: `${rest(PHRASE)} | ${B}`, loud: 0.85 },
            { by: 'gamba', line: comp(`${AC} ${BC}`, 'b*8 f*8 |', { low: LOW }), loud: 0.5 },
            { by: 'lute', line: comp(`${AC} ${BC}`, '1 . . 2 . . 3 . . . 2 . . 1 . . |', { mid: MID }), loud: 0.38, pan: 0.2 },
            { by: 'tabor', line: again('X . . x . . x . X . . . x . . . |', 8), loud: 0.28 },
          ],
          [
            { by: 'flute', line: `${B} | ${rest(PHRASE)}`, loud: 0.7 },
            { by: 'oboe', line: `${rest(PHRASE)} | ${A}`, loud: 0.85 },
            { by: 'gamba', line: comp(`${BC} ${AC}`, 'b*8 f*8 |', { low: LOW }), loud: 0.5 },
            { by: 'lute', line: comp(`${BC} ${AC}`, '1 . . 2 . . 3 . . . 2 . . 1 . . |', { mid: MID }), loud: 0.38, pan: 0.2 },
            { by: 'tabor', line: again('X . . x . . x . X . . . x . . . |', 8), loud: 0.28 },
          ],
        ),
        close: [
            { by: 'oboe', line: END, loud: 1 },
            { by: 'gamba', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.5 },
        ],
      }),
    },
    eldritch: {
      how: 'A foghorn, a buoy and a woman with a lamp, checking every face that comes off the pier.',
      band: () => ({
        step: 0.175,
        bar: 16,
        beat: 4,
        open: [
            { by: 'saw', line: M, loud: 1 },
            { by: 'tuba', line: comp(bars(AC, 0, 2), 'b*4 . . . . . . . . . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'buoy', line: again('X . . . . . . . . . . . . . . . |', 2), loud: 0.22 },
        ],
        body: andThen(
          [
            { by: 'saw', line: `${B} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'bassClarinet', line: `${rest(PHRASE)} | ${shift(A, -12)}`, loud: 0.7 },
            { by: 'tuba', line: comp(`${BC} ${AC}`, 'b*4 . . . . . . . . . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'harmonium', line: comp(`${BC} ${AC}`, 'x*8 x*8 |', { mid: MID }), loud: 0.3, pan: 0.2 },
            { by: 'buoy', line: again('X . . . . . . . . . . . . . . . |', 8), loud: 0.22 },
            { by: 'drip', line: again('. . . . . . . . . . x . . . . . |', 8), loud: 0.25 },
          ],
          [
            { by: 'saw', line: `${B} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'bassClarinet', line: `${rest(PHRASE)} | ${shift(A, -12)}`, loud: 0.7 },
            { by: 'tuba', line: comp(`${BC} ${AC}`, 'b*4 . . . . . . . . . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'harmonium', line: comp(`${BC} ${AC}`, 'x*8 x*8 |', { mid: MID }), loud: 0.3, pan: 0.2 },
            { by: 'buoy', line: again('X . . . . . . . . . . . . . . . |', 8), loud: 0.22 },
            { by: 'drip', line: again('. . . . . . . . . . x . . . . . |', 8), loud: 0.25 },
          ],
        ),
        close: [
            { by: 'saw', line: END, loud: 1 },
            { by: 'tuba', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
        ],
      }),
    },
  },
};
