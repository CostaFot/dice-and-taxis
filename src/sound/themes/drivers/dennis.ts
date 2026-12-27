import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest } from '../write.ts';

// A small phrase that stops to see if anybody's listening, and then tries again a bit higher.
const A = 'G4*2 A4*2 B4*4 . . . . G4*2 A4*2 | C5*4 B4*4 . . . . . . . . | A4*2 B4*2 C5*4 . . . . A4*2 B4*2 | D5*6 . . C5*4 B4*4';
const B = 'E5*4 D5*2 C5*2 B4*4 A4*4 | G4*6 A4*2 B4*8 | C5*4 B4*2 A4*2 G4*4 F#4*4 | A4*12 . . . .';
const END = 'G4*2 A4*2 B4*4 . . . . D5*4 | G5*16 | G4*16';
const AC = 'G C Am D';
const BC = 'C Em Am D';
const LOW = 'G2';
const MID = 'B3';
const TONIC = 'G';
const bars = (text: string, from: number, to: number): string => (text.includes('|') ? text.split(' | ').slice(from, to).join(' | ') : text.split(' ').slice(from, to).join(' '));
const M = bars(A, 0, 2);

export const theme: Theme = {
  id: 'dennis',
  motif: M,
  idea: 'A polite little phrase with a long wait after it, in case anybody was going to answer.',
  cities: {
    normal: {
      how: 'A café trio. The clarinet plays a bit, waits for somebody to notice, and tries again.',
      band: () => ({
        step: 0.135,
        swing: 0.18,
        bar: 16,
        beat: 4,
        open: [
          { by: 'clarinet', line: M, loud: 1 },
          { by: 'upright', line: comp(bars(AC, 0, 2), 'b*4 . . . . f*4 . . . . |', { low: LOW }), loud: 0.6 },
          { by: 'thump', line: again('X . . . . . . . x . . . . . . . |', 2), loud: 0.45 },
          { by: 'snare', line: again('. . . . x . . . . . . . x . . . |', 2), loud: 0.25, pan: -0.25 },
        ],
        body: andThen(
          [
            { by: 'clarinet', line: `${A} | ${B}`, loud: 0.85 },
            { by: 'upright', line: comp(`${AC} ${BC}`, 'b*4 . . . . f*4 . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'wurli', line: comp(`${AC} ${BC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.38, pan: 0.2 },
            { by: 'thump', line: again('X . . . . . . . x . . . . . . . |', 8), loud: 0.45 },
            { by: 'snare', line: again('. . . . x . . . . . . . x . . . |', 8), loud: 0.25, pan: -0.25 },
          ],
          [
            { by: 'harmonica', line: `${B} | ${rest(64)}`, loud: 0.7, pan: -0.2 },
            { by: 'clarinet', line: `${rest(64)} | ${A}`, loud: 0.85 },
            { by: 'upright', line: comp(`${BC} ${AC}`, 'b*4 . . . . f*4 . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'wurli', line: comp(`${BC} ${AC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.38, pan: 0.2 },
            { by: 'thump', line: again('X . . . . . . . x . . . . . . . |', 8), loud: 0.45 },
            { by: 'snare', line: again('. . . . x . . . . . . . x . . . |', 8), loud: 0.25, pan: -0.25 },
          ],
        ),
        close: [
          { by: 'clarinet', line: END, loud: 1 },
          { by: 'upright', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.6 },
        ],
      }),
    },
    future: {
      how: 'A polite machine says its bit, waits for a reply, and says it again.',
      band: () => ({
        step: 0.131,
        bar: 16,
        beat: 4,
        open: [
          { by: 'blip', line: M, loud: 1 },
          { by: 'rubber', line: comp(bars(AC, 0, 2), 'b . . b . . b . f . . f . . . . |', { low: LOW }), loud: 0.6 },
          { by: 'boom', line: again('X . . . . . . . X . . . . . . . |', 2), loud: 0.55 },
          { by: 'clap', line: again('. . . . . . . . . . . . X . . . |', 2), loud: 0.25, pan: -0.25 },
        ],
        body: andThen(
          [
            { by: 'blip', line: `${A} | ${B}`, loud: 0.85 },
            { by: 'rubber', line: comp(`${AC} ${BC}`, 'b . . b . . b . f . . f . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'warm', line: comp(`${AC} ${BC}`, 'x*16 |', { mid: MID }), loud: 0.38, pan: 0.2 },
            { by: 'boom', line: again('X . . . . . . . X . . . . . . . |', 8), loud: 0.55 },
            { by: 'clap', line: again('. . . . . . . . . . . . X . . . |', 8), loud: 0.25, pan: -0.25 },
          ],
          [
            { by: 'glassy', line: `${B} | ${rest(64)}`, loud: 0.7, pan: -0.2 },
            { by: 'blip', line: `${rest(64)} | ${A}`, loud: 0.85 },
            { by: 'rubber', line: comp(`${BC} ${AC}`, 'b . . b . . b . f . . f . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'warm', line: comp(`${BC} ${AC}`, 'x*16 |', { mid: MID }), loud: 0.38, pan: 0.2 },
            { by: 'boom', line: again('X . . . . . . . X . . . . . . . |', 8), loud: 0.55 },
            { by: 'clap', line: again('. . . . . . . . . . . . X . . . |', 8), loud: 0.25, pan: -0.25 },
          ],
        ),
        close: [
          { by: 'blip', line: END, loud: 1 },
          { by: 'rubber', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.6 },
        ],
      }),
    },
    fantasy: {
      how: 'One small recorder at the back of the pit. It stops to see whether anybody heard.',
      band: () => ({
        step: 0.146,
        bar: 16,
        beat: 4,
        open: [
          { by: 'recorder', line: M, loud: 1 },
          { by: 'bassoon', line: comp(bars(AC, 0, 2), 'b*4 . . . . f*4 . . . . |', { low: LOW }), loud: 0.6 },
          { by: 'timpani', line: again('D2 . . . . . . . . . . . . . . . |', 2), loud: 0.28 },
          { by: 'tambourine', line: again('. . . . . . . . x . . . . . . . |', 2), loud: 0.2, pan: -0.25 },
        ],
        body: andThen(
          [
            { by: 'recorder', line: `${A} | ${B}`, loud: 0.85 },
            { by: 'bassoon', line: comp(`${AC} ${BC}`, 'b*4 . . . . f*4 . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'harp', line: comp(`${AC} ${BC}`, 'x*2 . . x*2 . . x*2 . . x*2 . . |', { mid: MID }), loud: 0.38, pan: 0.2 },
            { by: 'timpani', line: again('D2 . . . . . . . . . . . . . . . |', 8), loud: 0.28 },
            { by: 'tambourine', line: again('. . . . . . . . x . . . . . . . |', 8), loud: 0.2, pan: -0.25 },
          ],
          [
            { by: 'oboe', line: `${B} | ${rest(64)}`, loud: 0.7, pan: -0.2 },
            { by: 'recorder', line: `${rest(64)} | ${A}`, loud: 0.85 },
            { by: 'bassoon', line: comp(`${BC} ${AC}`, 'b*4 . . . . f*4 . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'harp', line: comp(`${BC} ${AC}`, 'x*2 . . x*2 . . x*2 . . x*2 . . |', { mid: MID }), loud: 0.38, pan: 0.2 },
            { by: 'timpani', line: again('D2 . . . . . . . . . . . . . . . |', 8), loud: 0.28 },
            { by: 'tambourine', line: again('. . . . . . . . x . . . . . . . |', 8), loud: 0.2, pan: -0.25 },
          ],
        ),
        close: [
          { by: 'recorder', line: END, loud: 1 },
          { by: 'bassoon', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.6 },
        ],
      }),
    },
    eldritch: {
      how: 'A seaside tea dance, for a guest the waiter keeps walking past.',
      band: () => ({
        step: 0.152,
        bar: 16,
        beat: 4,
        open: [
          { by: 'saw', line: M, loud: 1 },
          { by: 'tuba', line: comp(bars(AC, 0, 2), 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.6 },
          { by: 'frame', line: again('X . . . . . . . x . . . . . . . |', 2), loud: 0.35 },
          { by: 'spoons', line: again('x . . . x . . . x . . . x . x . |', 2), loud: 0.15, pan: -0.25 },
        ],
        body: andThen(
          [
            { by: 'saw', line: `${A} | ${B}`, loud: 0.85 },
            { by: 'tuba', line: comp(`${AC} ${BC}`, 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'harmonium', line: comp(`${AC} ${BC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.38, pan: 0.2 },
            { by: 'frame', line: again('X . . . . . . . x . . . . . . . |', 8), loud: 0.35 },
            { by: 'spoons', line: again('x . . . x . . . x . . . x . x . |', 8), loud: 0.15, pan: -0.25 },
          ],
          [
            { by: 'bassClarinet', line: `${B} | ${rest(64)}`, loud: 0.7, pan: -0.2 },
            { by: 'saw', line: `${rest(64)} | ${A}`, loud: 0.85 },
            { by: 'tuba', line: comp(`${BC} ${AC}`, 'b*2 . . . . . . f*2 . . . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'harmonium', line: comp(`${BC} ${AC}`, '. . . . x*2 . . . . . . x*2 . . |', { mid: MID }), loud: 0.38, pan: 0.2 },
            { by: 'frame', line: again('X . . . . . . . x . . . . . . . |', 8), loud: 0.35 },
            { by: 'spoons', line: again('x . . . x . . . x . . . x . x . |', 8), loud: 0.15, pan: -0.25 },
          ],
        ),
        close: [
          { by: 'saw', line: END, loud: 1 },
          { by: 'tuba', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*16 |', { low: LOW }), loud: 0.6 },
        ],
      }),
    },
  },
};
