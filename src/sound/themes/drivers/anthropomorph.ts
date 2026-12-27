import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest } from '../write.ts';

// A polite little waltz, with one note at the end of each line that is far too big.
const A = 'F4*4 A4*4 C5*4 | Bb4*4 G4*4 E4*4 | F4*4 A4*4 C5*4 | F5*8! . . . .';
const B = 'D5*4 Bb4*4 D5*4 | C5*8 A4*4 | Bb4*4 G4*4 Bb4*4 | C5*8! . . . .';
const END = 'F4*4 A4*4 C5*4 | F5*12! | F4*12';
const AC = 'F C F F';
const BC = 'Bb F Gm C';
const LOW = 'F2';
const MID = 'C4';
const TONIC = 'F';
/** Steps in four bars. */
const PHRASE = 48;
const bars = (text: string, from: number, to: number): string => (text.includes('|') ? text.split(' | ').slice(from, to).join(' | ') : text.split(' ').slice(from, to).join(' '));
const M = bars(A, 0, 2);

export const theme: Theme = {
  id: 'anthropomorph',
  motif: M,
  idea: 'A dance it has watched through a window. The steps are right, and then one note comes out as loud as a scream.',
  cities: {
    normal: {
      how: 'An accordion in a tea room, keeping its elbows in, apart from once a line.',
      band: () => ({
        step: 0.15,
        bar: 12,
        beat: 4,
        open: [
            { by: 'musette', line: M, loud: 1 },
            { by: 'upright', line: comp(bars(AC, 0, 2), 'b*4 . . . . . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'brush', line: again('X . . . x . . . x . . . |', 2), loud: 0.3 },
        ],
        body: andThen(
          [
            { by: 'musette', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'clarinet', line: `${rest(PHRASE)} | ${B}`, loud: 0.7 },
            { by: 'upright', line: comp(`${AC} ${BC}`, 'b*4 . . . . . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'nylon', line: comp(`${AC} ${BC}`, '. . . . x*2 . . x*2 . . |', { mid: MID }), loud: 0.38, pan: 0.2 },
            { by: 'brush', line: again('X . . . x . . . x . . . |', 8), loud: 0.3 },
          ],
          andThen(
          [
            { by: 'musette', line: `${B} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'clarinet', line: `${rest(PHRASE)} | ${A}`, loud: 0.7 },
            { by: 'upright', line: comp(`${BC} ${AC}`, 'b*4 . . . . . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'nylon', line: comp(`${BC} ${AC}`, '. . . . x*2 . . x*2 . . |', { mid: MID }), loud: 0.38, pan: 0.2 },
            { by: 'brush', line: again('X . . . x . . . x . . . |', 8), loud: 0.3 },
          ],
          [
            { by: 'musette', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'clarinet', line: `${rest(PHRASE)} | ${B}`, loud: 0.7 },
            { by: 'upright', line: comp(`${AC} ${BC}`, 'b*4 . . . . . . . . |', { low: LOW }), loud: 0.55 },
            { by: 'nylon', line: comp(`${AC} ${BC}`, '. . . . x*2 . . x*2 . . |', { mid: MID }), loud: 0.38, pan: 0.2 },
            { by: 'brush', line: again('X . . . x . . . x . . . |', 8), loud: 0.3 },
          ],
        ),
        ),
        close: [
            { by: 'musette', line: END, loud: 1 },
            { by: 'upright', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*12 |', { low: LOW }), loud: 0.55 },
        ],
      }),
    },
    future: {
      how: 'A polite machine learning to waltz, one square at a time. It gets excited on the last one.',
      band: () => ({
        step: 0.145,
        bar: 12,
        beat: 4,
        open: [
            { by: 'blip', line: M, loud: 1 },
            { by: 'fmBass', line: comp(bars(AC, 0, 2), 'b . . . f . . . f . . . |', { low: LOW }), loud: 0.55 },
            { by: 'tick', line: again('x . . . x . . . x . . . |', 2), loud: 0.22 },
        ],
        body: andThen(
          [
            { by: 'glassy', line: `${B} | ${rest(PHRASE)}`, loud: 0.7 },
            { by: 'blip', line: `${rest(PHRASE)} | ${A}`, loud: 0.85 },
            { by: 'fmBass', line: comp(`${BC} ${AC}`, 'b . . . f . . . f . . . |', { low: LOW }), loud: 0.55 },
            { by: 'tines', line: comp(`${BC} ${AC}`, '1 . 2 . 3 . 4 . 3 . 2 . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'tick', line: again('x . . . x . . . x . . . |', 8), loud: 0.22 },
            { by: 'punch', line: again('X . . . . . . . . . . . |', 8), loud: 0.35 },
          ],
          andThen(
          [
            { by: 'glassy', line: `${A} | ${rest(PHRASE)}`, loud: 0.7 },
            { by: 'blip', line: `${rest(PHRASE)} | ${B}`, loud: 0.85 },
            { by: 'fmBass', line: comp(`${AC} ${BC}`, 'b . . . f . . . f . . . |', { low: LOW }), loud: 0.55 },
            { by: 'tines', line: comp(`${AC} ${BC}`, '1 . 2 . 3 . 4 . 3 . 2 . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'tick', line: again('x . . . x . . . x . . . |', 8), loud: 0.22 },
            { by: 'punch', line: again('X . . . . . . . . . . . |', 8), loud: 0.35 },
          ],
          [
            { by: 'glassy', line: `${B} | ${rest(PHRASE)}`, loud: 0.7 },
            { by: 'blip', line: `${rest(PHRASE)} | ${A}`, loud: 0.85 },
            { by: 'fmBass', line: comp(`${BC} ${AC}`, 'b . . . f . . . f . . . |', { low: LOW }), loud: 0.55 },
            { by: 'tines', line: comp(`${BC} ${AC}`, '1 . 2 . 3 . 4 . 3 . 2 . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'tick', line: again('x . . . x . . . x . . . |', 8), loud: 0.22 },
            { by: 'punch', line: again('X . . . . . . . . . . . |', 8), loud: 0.35 },
          ],
        ),
        ),
        close: [
            { by: 'blip', line: END, loud: 1 },
            { by: 'fmBass', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*12 |', { low: LOW }), loud: 0.55 },
        ],
      }),
    },
    fantasy: {
      how: 'A buzzy old pipe leads a court dance. Nobody at court can tell that anything’s wrong.',
      band: () => ({
        step: 0.165,
        bar: 12,
        beat: 4,
        open: [
            { by: 'crumhorn', line: M, loud: 1 },
            { by: 'bassoon', line: comp(bars(AC, 0, 2), 'b*4 . . . . f*4 |', { low: LOW }), loud: 0.55 },
            { by: 'tambourine', line: again('X . . . x . x . x . . . |', 2), loud: 0.22 },
        ],
        body: andThen(
          [
            { by: 'crumhorn', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'recorder', line: `${rest(PHRASE)} | ${B}`, loud: 0.7 },
            { by: 'bassoon', line: comp(`${AC} ${BC}`, 'b*4 . . . . f*4 |', { low: LOW }), loud: 0.55 },
            { by: 'spinet', line: comp(`${AC} ${BC}`, '. . . . x . . . x . . . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'tambourine', line: again('X . . . x . x . x . . . |', 8), loud: 0.22 },
          ],
          andThen(
          [
            { by: 'crumhorn', line: `${B} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'recorder', line: `${rest(PHRASE)} | ${A}`, loud: 0.7 },
            { by: 'bassoon', line: comp(`${BC} ${AC}`, 'b*4 . . . . f*4 |', { low: LOW }), loud: 0.55 },
            { by: 'spinet', line: comp(`${BC} ${AC}`, '. . . . x . . . x . . . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'tambourine', line: again('X . . . x . x . x . . . |', 8), loud: 0.22 },
          ],
          [
            { by: 'crumhorn', line: `${A} | ${rest(PHRASE)}`, loud: 0.85 },
            { by: 'recorder', line: `${rest(PHRASE)} | ${B}`, loud: 0.7 },
            { by: 'bassoon', line: comp(`${AC} ${BC}`, 'b*4 . . . . f*4 |', { low: LOW }), loud: 0.55 },
            { by: 'spinet', line: comp(`${AC} ${BC}`, '. . . . x . . . x . . . |', { mid: MID }), loud: 0.34, pan: 0.2 },
            { by: 'tambourine', line: again('X . . . x . x . x . . . |', 8), loud: 0.22 },
          ],
        ),
        ),
        close: [
            { by: 'crumhorn', line: END, loud: 1 },
            { by: 'bassoon', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*12 |', { low: LOW }), loud: 0.55 },
        ],
      }),
    },
    eldritch: {
      how: 'A hotel dance for two, with one of them having rather more feet than usual.',
      band: () => ({
        step: 0.175,
        bar: 12,
        beat: 4,
        open: [
            { by: 'ocarina', line: M, loud: 1 },
            { by: 'cello', line: comp(bars(AC, 0, 2), 'b*8 . . . . |', { low: LOW }), loud: 0.5 },
            { by: 'tide', line: again('X . . . . . . . . . . . |', 2), loud: 0.3 },
        ],
        body: andThen(
          [
            { by: 'saw', line: `${A} | ${rest(PHRASE)}`, loud: 0.7 },
            { by: 'ocarina', line: `${rest(PHRASE)} | ${B}`, loud: 0.85 },
            { by: 'cello', line: comp(`${AC} ${BC}`, 'b*8 . . . . |', { low: LOW }), loud: 0.5 },
            { by: 'organ', line: comp(`${AC} ${BC}`, '. . . . x*4 x*4 |', { mid: MID }), loud: 0.32, pan: 0.2 },
            { by: 'tide', line: again('X . . . . . . . . . . . |', 8), loud: 0.3 },
            { by: 'drip', line: again('. . . . . . . . . . x . |', 8), loud: 0.25 },
          ],
          andThen(
          [
            { by: 'saw', line: `${B} | ${rest(PHRASE)}`, loud: 0.7 },
            { by: 'ocarina', line: `${rest(PHRASE)} | ${A}`, loud: 0.85 },
            { by: 'cello', line: comp(`${BC} ${AC}`, 'b*8 . . . . |', { low: LOW }), loud: 0.5 },
            { by: 'organ', line: comp(`${BC} ${AC}`, '. . . . x*4 x*4 |', { mid: MID }), loud: 0.32, pan: 0.2 },
            { by: 'tide', line: again('X . . . . . . . . . . . |', 8), loud: 0.3 },
            { by: 'drip', line: again('. . . . . . . . . . x . |', 8), loud: 0.25 },
          ],
          [
            { by: 'saw', line: `${B} | ${rest(PHRASE)}`, loud: 0.7 },
            { by: 'ocarina', line: `${rest(PHRASE)} | ${A}`, loud: 0.85 },
            { by: 'cello', line: comp(`${BC} ${AC}`, 'b*8 . . . . |', { low: LOW }), loud: 0.5 },
            { by: 'organ', line: comp(`${BC} ${AC}`, '. . . . x*4 x*4 |', { mid: MID }), loud: 0.32, pan: 0.2 },
            { by: 'tide', line: again('X . . . . . . . . . . . |', 8), loud: 0.3 },
            { by: 'drip', line: again('. . . . . . . . . . x . |', 8), loud: 0.25 },
          ],
        ),
        ),
        close: [
            { by: 'ocarina', line: END, loud: 1 },
            { by: 'cello', line: comp(`${bars(AC, 0, 2)} ${TONIC}`, 'b*12 |', { low: LOW }), loud: 0.5 },
        ],
      }),
    },
  },
};
