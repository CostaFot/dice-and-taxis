import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest, shift } from '../write.ts';

// A great big fanfare that gets to the top, and then has to do it all again.
const A = 'G4*2 G4*2 C5*4 E5*4 G5*4 | A5*8 G5*8 | G4*2 G4*2 C5*4 E5*4 G5*4 | C6*12 . . . .';
const B = 'E5*4 D5*4 C5*4 D5*4 | E5*8 G4*8 | F5*4 E5*4 D5*4 E5*4 | D5*12 . . . .';
const END = 'G4*2 G4*2 C5*4 E5*4 G5*4 | C6*16 | C5*16';
const AC = 'C F C C';
const BC = 'C G F G';
const LOW = 'C2';
const MID = 'E4';
const TONIC = 'C';
/** Steps in four bars. */
const PHRASE = 64;
const bars = (text: string, from: number, to: number): string => (text.includes('|') ? text.split(' | ').slice(from, to).join(' | ') : text.split(' ').slice(from, to).join(' '));
const M = bars(A, 0, 2);

export const theme: Theme = {
  id: 'wally',
  motif: M,
  idea: 'A hero’s fanfare that arrives, looks pleased with itself, and goes straight back to the start to tell it again.',
  cities: {
    normal: {
      how: 'A small brass band outside a village hall. It reaches the end and starts again, in case you missed it.',
      band: () => ({
        step: 0.125,
        bar: 16,
        beat: 4,
        open: [
            { by: 'trumpet', line: M, loud: 1 },
            { by: 'tuba', line: comp(bars(AC, 0, 2), 'b*2 . . f*2 . . b*2 . . f*2 . . |', { low: LOW }), loud: 0.6 },
            { by: 'thump', line: again('X . . . . . . . x . . . . . . . |', 2), loud: 0.45 },
        ],
        body: andThen(
          [
            { by: 'trumpet', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'trombone', line: `${rest(PHRASE)} | ${shift(B, -12)}`, loud: 0.7 },
            { by: 'tuba', line: comp(`${AC} ${BC}`, 'b*2 . . f*2 . . b*2 . . f*2 . . |', { low: LOW }), loud: 0.6 },
            { by: 'archtop', line: comp(`${AC} ${BC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.35, pan: 0.2 },
            { by: 'thump', line: again('X . . . . . . . x . . . . . . . |', 8), loud: 0.45 },
            { by: 'snare', line: again('. . . . x . x x . . . . x . . . |', 8), loud: 0.26 },
          ],
          andThen(
          [
            { by: 'trumpet', line: `${B} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'trombone', line: `${rest(PHRASE)} | ${shift(A, -12)}`, loud: 0.7 },
            { by: 'tuba', line: comp(`${BC} ${AC}`, 'b*2 . . f*2 . . b*2 . . f*2 . . |', { low: LOW }), loud: 0.6 },
            { by: 'archtop', line: comp(`${BC} ${AC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.35, pan: 0.2 },
            { by: 'thump', line: again('X . . . . . . . x . . . . . . . |', 8), loud: 0.45 },
            { by: 'snare', line: again('. . . . x . x x . . . . x . . . |', 8), loud: 0.26 },
          ],
          [
            { by: 'trumpet', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'trombone', line: `${rest(PHRASE)} | ${shift(B, -12)}`, loud: 0.7 },
            { by: 'tuba', line: comp(`${AC} ${BC}`, 'b*2 . . f*2 . . b*2 . . f*2 . . |', { low: LOW }), loud: 0.6 },
            { by: 'archtop', line: comp(`${AC} ${BC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.35, pan: 0.2 },
            { by: 'thump', line: again('X . . . . . . . x . . . . . . . |', 8), loud: 0.45 },
            { by: 'snare', line: again('. . . . x . x x . . . . x . . . |', 8), loud: 0.26 },
          ],
        ),
        ),
        close: [
            { by: 'trumpet', line: END, loud: 1 },
            { by: 'tuba', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.6 },
        ],
      }),
    },
    future: {
      how: 'A fanfare from a machine that has only got the one, and is very proud of it.',
      band: () => ({
        step: 0.118,
        bar: 16,
        beat: 4,
        open: [
            { by: 'lead', line: M, loud: 1 },
            { by: 'rubber', line: comp(bars(AC, 0, 2), 'b . b . . . b . f . f . . . f . |', { low: LOW }), loud: 0.55 },
            { by: 'boom', line: again('X . . . X . . . X . . . X . . . |', 2), loud: 0.55 },
        ],
        body: andThen(
          [
            { by: 'chimes', line: `${B} | ${rest(PHRASE)}`, loud: 0.7 },
            { by: 'lead', line: `${rest(PHRASE)} | ${A}`, loud: 0.85 },
            { by: 'rubber', line: comp(`${BC} ${AC}`, 'b . b . . . b . f . f . . . f . |', { low: LOW }), loud: 0.55 },
            { by: 'stab', line: comp(`${BC} ${AC}`, 'x . . x . . x . . . . . . . . . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'boom', line: again('X . . . X . . . X . . . X . . . |', 8), loud: 0.55 },
            { by: 'clap', line: again('. . . . . . . . . . . . X . . . |', 8), loud: 0.25 },
          ],
          andThen(
          [
            { by: 'chimes', line: `${A} | ${rest(PHRASE)}`, loud: 0.7 },
            { by: 'lead', line: `${rest(PHRASE)} | ${B}`, loud: 0.85 },
            { by: 'rubber', line: comp(`${AC} ${BC}`, 'b . b . . . b . f . f . . . f . |', { low: LOW }), loud: 0.55 },
            { by: 'stab', line: comp(`${AC} ${BC}`, 'x . . x . . x . . . . . . . . . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'boom', line: again('X . . . X . . . X . . . X . . . |', 8), loud: 0.55 },
            { by: 'clap', line: again('. . . . . . . . . . . . X . . . |', 8), loud: 0.25 },
          ],
          [
            { by: 'chimes', line: `${B} | ${rest(PHRASE)}`, loud: 0.7 },
            { by: 'lead', line: `${rest(PHRASE)} | ${A}`, loud: 0.85 },
            { by: 'rubber', line: comp(`${BC} ${AC}`, 'b . b . . . b . f . f . . . f . |', { low: LOW }), loud: 0.55 },
            { by: 'stab', line: comp(`${BC} ${AC}`, 'x . . x . . x . . . . . . . . . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'boom', line: again('X . . . X . . . X . . . X . . . |', 8), loud: 0.55 },
            { by: 'clap', line: again('. . . . . . . . . . . . X . . . |', 8), loud: 0.25 },
          ],
        ),
        ),
        close: [
            { by: 'lead', line: END, loud: 1 },
            { by: 'rubber', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
        ],
      }),
    },
    fantasy: {
      how: 'A herald with a long trumpet, announcing himself. Again. The drummer is being patient.',
      band: () => ({
        step: 0.14,
        bar: 16,
        beat: 4,
        open: [
            { by: 'horn', line: M, loud: 1 },
            { by: 'bassoon', line: comp(bars(AC, 0, 2), 'b*4 . . . . b*2 f*4 . . |', { low: LOW }), loud: 0.55 },
            { by: 'war', line: again('X . . . . . . . . . . . x . x . |', 2), loud: 0.3 },
        ],
        body: andThen(
          [
            { by: 'horn', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'shawm', line: `${rest(PHRASE)} | ${B}`, loud: 0.7 },
            { by: 'bassoon', line: comp(`${AC} ${BC}`, 'b*4 . . . . b*2 f*4 . . |', { low: LOW }), loud: 0.55 },
            { by: 'harp', line: comp(`${AC} ${BC}`, '1 3 5 3 . . . . 1 3 5 3 . . . . |', { mid: MID }), loud: 0.36, pan: 0.2 },
            { by: 'war', line: again('X . . . . . . . . . . . x . x . |', 8), loud: 0.3 },
            { by: 'triangle', line: again('. . . . . . . . . . . . x . . . |', 8), loud: 0.18 },
          ],
          andThen(
          [
            { by: 'horn', line: `${B} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'shawm', line: `${rest(PHRASE)} | ${A}`, loud: 0.7 },
            { by: 'bassoon', line: comp(`${BC} ${AC}`, 'b*4 . . . . b*2 f*4 . . |', { low: LOW }), loud: 0.55 },
            { by: 'harp', line: comp(`${BC} ${AC}`, '1 3 5 3 . . . . 1 3 5 3 . . . . |', { mid: MID }), loud: 0.36, pan: 0.2 },
            { by: 'war', line: again('X . . . . . . . . . . . x . x . |', 8), loud: 0.3 },
            { by: 'triangle', line: again('. . . . . . . . . . . . x . . . |', 8), loud: 0.18 },
          ],
          [
            { by: 'horn', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'shawm', line: `${rest(PHRASE)} | ${B}`, loud: 0.7 },
            { by: 'bassoon', line: comp(`${AC} ${BC}`, 'b*4 . . . . b*2 f*4 . . |', { low: LOW }), loud: 0.55 },
            { by: 'harp', line: comp(`${AC} ${BC}`, '1 3 5 3 . . . . 1 3 5 3 . . . . |', { mid: MID }), loud: 0.36, pan: 0.2 },
            { by: 'war', line: again('X . . . . . . . . . . . x . x . |', 8), loud: 0.3 },
            { by: 'triangle', line: again('. . . . . . . . . . . . x . . . |', 8), loud: 0.18 },
          ],
        ),
        ),
        close: [
            { by: 'horn', line: END, loud: 1 },
            { by: 'bassoon', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
        ],
      }),
    },
    eldritch: {
      how: 'A lifeboat station’s band, playing him home from something that nobody else saw.',
      band: () => ({
        step: 0.15,
        bar: 16,
        beat: 4,
        open: [
            { by: 'muted', line: M, loud: 1 },
            { by: 'cello', line: comp(bars(AC, 0, 2), 'b*6 . . f*6 . . |', { low: LOW }), loud: 0.55 },
            { by: 'frame', line: again('X . . . . . x . . . x . . . . . |', 2), loud: 0.35 },
        ],
        body: andThen(
          [
            { by: 'muted', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'bassClarinet', line: `${rest(PHRASE)} | ${shift(B, -12)}`, loud: 0.7 },
            { by: 'cello', line: comp(`${AC} ${BC}`, 'b*6 . . f*6 . . |', { low: LOW }), loud: 0.55 },
            { by: 'harmonium', line: comp(`${AC} ${BC}`, 'x*4 . . . . x*4 . . . . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'frame', line: again('X . . . . . x . . . x . . . . . |', 8), loud: 0.35 },
            { by: 'spoons', line: again('. . x . . . x . . . x . . . x x |', 8), loud: 0.14 },
          ],
          andThen(
          [
            { by: 'muted', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'bassClarinet', line: `${rest(PHRASE)} | ${shift(B, -12)}`, loud: 0.7 },
            { by: 'cello', line: comp(`${AC} ${BC}`, 'b*6 . . f*6 . . |', { low: LOW }), loud: 0.55 },
            { by: 'harmonium', line: comp(`${AC} ${BC}`, 'x*4 . . . . x*4 . . . . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'frame', line: again('X . . . . . x . . . x . . . . . |', 8), loud: 0.35 },
            { by: 'spoons', line: again('. . x . . . x . . . x . . . x x |', 8), loud: 0.14 },
          ],
          [
            { by: 'muted', line: `${B} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'bassClarinet', line: `${rest(PHRASE)} | ${shift(A, -12)}`, loud: 0.7 },
            { by: 'cello', line: comp(`${BC} ${AC}`, 'b*6 . . f*6 . . |', { low: LOW }), loud: 0.55 },
            { by: 'harmonium', line: comp(`${BC} ${AC}`, 'x*4 . . . . x*4 . . . . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'frame', line: again('X . . . . . x . . . x . . . . . |', 8), loud: 0.35 },
            { by: 'spoons', line: again('. . x . . . x . . . x . . . x x |', 8), loud: 0.14 },
          ],
        ),
        ),
        close: [
            { by: 'muted', line: END, loud: 1 },
            { by: 'cello', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
        ],
      }),
    },
  },
};
