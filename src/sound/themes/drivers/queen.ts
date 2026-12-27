import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest } from '../write.ts';

// Something vast and low for an empire, with a hum on top that wanders off after flowers.
const A = 'E4*8 B4*8 | C5*6 B4*2 A4*4 G4*4 | E4*8 B4*8 | E5*16';
const B = 'G5*2 F#5*2 G5*2 E5*2 D5*8 | B4*4 C5*4 D5*8 | E5*2 D5*2 E5*2 C5*2 B4*8 | B4*16';
const END = 'E4*8 B4*8 | C5*6 B4*2 A4*8 | E5*16';
const AC = 'Em Am Em Em';
const BC = 'G D Am B';
const LOW = 'E2';
const MID = 'G3';
const TONIC = 'Em';
/** Steps in four bars. */
const PHRASE = 64;
const bars = (text: string, from: number, to: number): string => (text.includes('|') ? text.split(' | ').slice(from, to).join(' | ') : text.split(' ').slice(from, to).join(' '));
const M = bars(A, 0, 2);

export const theme: Theme = {
  id: 'queen',
  motif: M,
  idea: 'It was written for conquering with. These days it gets distracted half way, by something nice in a hedge.',
  cities: {
    normal: {
      how: 'A brass section built for marching on capitals, and a violin that keeps stopping to smell things.',
      band: () => ({
        step: 0.145,
        bar: 16,
        beat: 4,
        open: [
            { by: 'horn', line: M, loud: 1 },
            { by: 'tuba', line: comp(bars(AC, 0, 2), 'b*4 . . . . b*4 . . . . |', { low: LOW }), loud: 0.6 },
            { by: 'timpani', line: again('E2 . . . . . . . E2 . . . E2 . E2 . |', 2), loud: 0.3 },
        ],
        body: andThen(
          [
            { by: 'horn', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'fiddle', line: `${rest(PHRASE)} | ${B}`, loud: 0.7 },
            { by: 'tuba', line: comp(`${AC} ${BC}`, 'b*4 . . . . b*4 . . . . |', { low: LOW }), loud: 0.6 },
            { by: 'strings', line: comp(`${AC} ${BC}`, 'x*16 |', { mid: MID }), loud: 0.4, pan: 0.2 },
            { by: 'timpani', line: again('E2 . . . . . . . E2 . . . E2 . E2 . |', 8), loud: 0.3 },
            { by: 'crash', line: again('X . . . . . . . . . . . . . . . |', 8), loud: 0.14 },
          ],
          [
            { by: 'horn', line: `${B} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'fiddle', line: `${rest(PHRASE)} | ${A}`, loud: 0.7 },
            { by: 'tuba', line: comp(`${BC} ${AC}`, 'b*4 . . . . b*4 . . . . |', { low: LOW }), loud: 0.6 },
            { by: 'strings', line: comp(`${BC} ${AC}`, 'x*16 |', { mid: MID }), loud: 0.4, pan: 0.2 },
            { by: 'timpani', line: again('E2 . . . . . . . E2 . . . E2 . E2 . |', 8), loud: 0.3 },
            { by: 'crash', line: again('X . . . . . . . . . . . . . . . |', 8), loud: 0.14 },
          ],
        ),
        close: [
            { by: 'horn', line: END, loud: 1 },
            { by: 'tuba', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.6 },
        ],
      }),
    },
    future: {
      how: 'A war fleet’s signal tune, with one tiny drone buzzing round it on its own business.',
      band: () => ({
        step: 0.14,
        bar: 16,
        beat: 4,
        open: [
            { by: 'brassy', line: M, loud: 1 },
            { by: 'reese', line: comp(bars(AC, 0, 2), 'b . . . b . . . b . . . b . b . |', { low: LOW }), loud: 0.45 },
            { by: 'boom', line: again('X . . . . . X . . . X . . . . . |', 2), loud: 0.5 },
        ],
        body: andThen(
          [
            { by: 'brassy', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'acid', line: `${rest(PHRASE)} | ${B}`, loud: 0.7 },
            { by: 'reese', line: comp(`${AC} ${BC}`, 'b . . . b . . . b . . . b . b . |', { low: LOW }), loud: 0.45 },
            { by: 'warm', line: comp(`${AC} ${BC}`, 'x*8 x*8 |', { mid: MID }), loud: 0.36, pan: 0.2 },
            { by: 'boom', line: again('X . . . . . X . . . X . . . . . |', 8), loud: 0.5 },
            { by: 'coin', line: again('. . . . . . . . . . . . . . x . |', 8), loud: 0.14 },
          ],
          [
            { by: 'brassy', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'acid', line: `${rest(PHRASE)} | ${B}`, loud: 0.7 },
            { by: 'reese', line: comp(`${AC} ${BC}`, 'b . . . b . . . b . . . b . b . |', { low: LOW }), loud: 0.45 },
            { by: 'warm', line: comp(`${AC} ${BC}`, 'x*8 x*8 |', { mid: MID }), loud: 0.36, pan: 0.2 },
            { by: 'boom', line: again('X . . . . . X . . . X . . . . . |', 8), loud: 0.5 },
            { by: 'coin', line: again('. . . . . . . . . . . . . . x . |', 8), loud: 0.14 },
          ],
        ),
        close: [
            { by: 'brassy', line: END, loud: 1 },
            { by: 'reese', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.45 },
        ],
      }),
    },
    fantasy: {
      how: 'A choir of old subjects, very solemn. A piccolo has got out and is visiting the flowers.',
      band: () => ({
        step: 0.165,
        bar: 16,
        beat: 4,
        open: [
            { by: 'men', line: M, loud: 1 },
            { by: 'viol', line: comp(bars(AC, 0, 2), 'b*8 b*8 |', { low: LOW }), loud: 0.55 },
            { by: 'war', line: again('X . . . . . . . . . . . . . . . |', 2), loud: 0.3 },
        ],
        body: andThen(
          [
            { by: 'men', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'flute', line: `${rest(PHRASE)} | ${B}`, loud: 0.7 },
            { by: 'viol', line: comp(`${AC} ${BC}`, 'b*8 b*8 |', { low: LOW }), loud: 0.55 },
            { by: 'viols', line: comp(`${AC} ${BC}`, 'x*16 |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'war', line: again('X . . . . . . . . . . . . . . . |', 8), loud: 0.3 },
            { by: 'bell', line: again('E4 . . . . . . . . . . . . . . . |', 8), loud: 0.16 },
          ],
          [
            { by: 'men', line: `${B} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'flute', line: `${rest(PHRASE)} | ${A}`, loud: 0.7 },
            { by: 'viol', line: comp(`${BC} ${AC}`, 'b*8 b*8 |', { low: LOW }), loud: 0.55 },
            { by: 'viols', line: comp(`${BC} ${AC}`, 'x*16 |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'war', line: again('X . . . . . . . . . . . . . . . |', 8), loud: 0.3 },
            { by: 'bell', line: again('E4 . . . . . . . . . . . . . . . |', 8), loud: 0.16 },
          ],
        ),
        close: [
            { by: 'men', line: END, loud: 1 },
            { by: 'viol', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
        ],
      }),
    },
    eldritch: {
      how: 'A sunken throne room, an organ with water in it, and somebody humming to the bees.',
      band: () => ({
        step: 0.17,
        bar: 16,
        beat: 4,
        open: [
            { by: 'sunk', line: M, loud: 1 },
            { by: 'cello', line: comp(bars(AC, 0, 2), 'b*12 . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'tide', line: again('X . . . . . . . . . . . . . . . |', 2), loud: 0.35 },
        ],
        body: andThen(
          [
            { by: 'sunk', line: `${B} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'hums', line: `${rest(PHRASE)} | ${A}`, loud: 0.7 },
            { by: 'cello', line: comp(`${BC} ${AC}`, 'b*12 . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'organ', line: comp(`${BC} ${AC}`, 'x*16 |', { mid: MID }), loud: 0.3, pan: 0.2 },
            { by: 'tide', line: again('X . . . . . . . . . . . . . . . |', 8), loud: 0.35 },
            { by: 'claves', line: again('. . . . . . . . . . . . x . . . |', 8), loud: 0.14 },
          ],
          [
            { by: 'sunk', line: `${B} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'hums', line: `${rest(PHRASE)} | ${A}`, loud: 0.7 },
            { by: 'cello', line: comp(`${BC} ${AC}`, 'b*12 . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'organ', line: comp(`${BC} ${AC}`, 'x*16 |', { mid: MID }), loud: 0.3, pan: 0.2 },
            { by: 'tide', line: again('X . . . . . . . . . . . . . . . |', 8), loud: 0.35 },
            { by: 'claves', line: again('. . . . . . . . . . . . x . . . |', 8), loud: 0.14 },
          ],
        ),
        close: [
            { by: 'sunk', line: END, loud: 1 },
            { by: 'cello', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.55 },
        ],
      }),
    },
  },
};
