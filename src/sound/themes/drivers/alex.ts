import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** The whole thing. It's lovely, and they get it over with before anybody can look at them. */
const all = 'A4 C5 B4*2 G4*2 E5*2 | D5*3 B4 C5*4 | A4 C5 B4*2 G4*2 A4*2 | G4*7 .';
/** The same, for somebody a bit further up. */
const over = 'C5 E5 D5*2 B4*2 G5*2 | F5*3 D5 E5*4 | C5 E5 D5*2 B4*2 C5*2 | B4*7 .';
/** Went to put the kettle on. */
const most = 'A4 C5 B4*2 G4*2, {0.8} E4*2, {1}';
const some = 'A4 C5 B4*2 {0.8} G4*3, {1} .';
const hardly = 'A4 C5 {0.8} B4*5, {1} .';
/** What was meant to come next. Somebody always knows it. */
const REST_OF_IT = 'D5*3 B4 C5*4';
const AND_THAT = '. . . . G4*2 A4*2 | G4*7 .';

/** Stuck on the first two. It might be on purpose. */
const fiddling = again('A4, C5, A4, C5, A4, C5, A4, C5, |', 4);
const elsewhere = 'D4*3 F4 E4*4 | C4*7 . | C4*3 E4 D4*4 | G4*7 .';

/** What's under it, when it's going well, and when they've gone to look for a jumper. */
const TUNE = 'Fmaj7 Am7 Fmaj7 C';
const WANDERS = 'Fmaj7 Am7 Fmaj7 G6';
const ELSEWHERE = 'Dm7 Am7 Fmaj7 G6';
const LOVELY = 'Am7 Fmaj7 Dm7 C';

export const theme: Theme = {
  id: 'alex',
  motif: 'A4 C5 B4*2 G4*2',
  idea: 'It’s a lovely tune, and they play all of it straight away, before they’ve had time to be embarrassed. After that they keep wandering off in the middle. The band knows how it goes, and finishes it for them.',
  cities: {
    normal: {
      how: 'An electric guitar, in a bedroom with the door shut. Whenever it loses interest, a cello next door finishes the tune.',
      band: () => {
        const strums = (chords: string) => comp(chords, "x*2, . x' . x' x*2, |", { mid: 'C4' });
        const walks = (chords: string) => comp(chords, 'b*3 b f*2 b*2 |', { low: 'E2' });
        const brush = 'x . X x . x X .';
        return {
          step: 0.23,
          bar: 8,
          beat: 2,
          open: [
            { by: 'twang', line: all, loud: 1.25, pan: -0.15 },
            { by: 'felt', line: strums(TUNE), loud: 0.62, pan: 0.3 },
            { by: 'fingers', line: walks(TUNE), loud: 0.76 },
            { by: 'brush', line: brush, loud: 0.42, pan: 0.1 },
          ],
          body: [
            { by: 'twang', line: `${most} | ${rest(8)} | ${hardly} | ${rest(8)} | ${fiddling} ${all} | ${some} | ${rest(8)} | ${all.split('|').slice(2).join('|')} | ${all}`, loud: 1.08, pan: -0.15 },
            // The bit that nobody mentions.
            { by: 'cello', line: `${rest(8)} | ${REST_OF_IT} | ${AND_THAT} | ${elsewhere} | {0.7} C4*4, E4*4, | A3*4, E4*4, | C4*4, E4*4, | E4*7, . | {1} ${rest(8)} | ${REST_OF_IT} | ${rest(16)} | {0.75} ${over} {1}`, loud: 0.8, pan: 0.2 },
            { by: 'felt', line: `${strums(WANDERS)} ${strums(ELSEWHERE)} ${strums(TUNE)} ${strums(TUNE)} ${strums(LOVELY)}`, loud: 0.6, pan: 0.3 },
            { by: 'fingers', line: walks(`${WANDERS} ${ELSEWHERE} ${TUNE} ${TUNE} ${LOVELY}`), loud: 0.72 },
            { by: 'brush', line: brush, loud: 0.36, pan: 0.1 },
            { by: 'glock', line: `${rest(64)} | . . . . . . E6, G6, | D6*2, . . E6*4, | . . . . . . C6, D6, | E6*7, . | ${rest(64)}`, loud: 0.28, pan: 0.45 },
          ],
          close: [
            { by: 'twang', line: 'A4 C5 B4*2 G4*2 E5*2 | D5*3, B4, C5*4,', loud: 1, pan: -0.15 },
            { by: 'felt', line: 'F3+C4+E4*8, | G3+B3+F4*4, C3+G3+E4*4,', loud: 0.55, pan: 0.3 },
            { by: 'fingers', line: 'F2*7 . | G2*4 C2*4', loud: 0.6 },
            { by: 'cello', line: 'C4*4, A3*4, | B3*4, G3*4,', loud: 0.5, pan: 0.2 },
          ],
        };
      },
    },
    future: {
      how: 'An electric piano, on half a battery. It drifts off in the middle, and another one finishes the tune, backwards.',
      band: () => {
        const wash = (chords: string) => comp(chords, 'x*7, . |', { mid: 'C4', size: 4 });
        const kick = 'x . . x . . x . | . x . . x . . .';
        const snap = '. . x . . . x .';
        const under = (chords: string) => comp(chords, 'b*3 . b . f*2 |', { low: 'E1' });
        return {
          step: 0.24,
          bar: 8,
          beat: 2,
          open: [
            { by: 'rhodes', line: all, loud: 1.12 },
            { by: 'warm', line: wash(TUNE), loud: 0.55 },
            { by: 'sub', line: under(TUNE), loud: 0.62 },
            { by: 'boom', line: kick, loud: 0.5 },
            { by: 'tape', line: snap, loud: 0.42, pan: -0.2 },
            { by: 'backwards', line: `. . . . . . A4, . | ${rest(8)} | . . . . . . C5, . | ${rest(8)}`, loud: 0.45, pan: 0.4 },
          ],
          body: [
            { by: 'rhodes', line: `${some} | ${rest(8)} | ${most} | ${rest(8)} | ${all} | ${fiddling} ${hardly} | ${rest(8)} | ${all.split('|').slice(2).join('|')} | ${all}`, loud: 0.98 },
            // It's the right notes in the right order. It's only each one that's backwards.
            { by: 'backwards', line: `. . . . . . G4, . | ${REST_OF_IT} | ${rest(8)} | D5*3 B4 G4*4 | ${rest(32)} | ${rest(32)} | . . . . . . G4, . | ${REST_OF_IT} | ${rest(16)} | ${rest(32)}`, loud: 1.05, pan: 0.35 },
            { by: 'oohs', line: `${rest(32)} | {0.7} E4*4 D4*4 | C4*4 E4*4 | E4*4 D4*4 | E4*7 . | {1} ${elsewhere} | ${rest(32)} | {0.8} ${over} {1}`, loud: 0.72, pan: 0.1 },
            { by: 'warm', line: `${wash(WANDERS)} ${wash(TUNE)} ${wash(ELSEWHERE)} ${wash(TUNE)} ${wash(LOVELY)}`, loud: 0.58 },
            { by: 'sub', line: under(`${WANDERS} ${TUNE} ${ELSEWHERE} ${TUNE} ${LOVELY}`), loud: 0.6 },
            { by: 'boom', line: kick, loud: 0.44 },
            { by: 'tape', line: snap, loud: 0.36, pan: -0.2 },
            { by: 'chip', line: `${rest(64)} | ${again('x . x x x . x . |', 12)}`.replace(/ \|$/, ''), loud: 0.26, pan: -0.4 },
          ],
          close: [
            { by: 'rhodes', line: 'A4 C5 B4*2 G4*2 E5*2 | D5*3, B4, C5*4,', loud: 1 },
            { by: 'warm', line: 'E3+A3+C4*8 | F3+B3+D4*4 E3+G3+C4*4', loud: 0.5 },
            { by: 'sub', line: 'F1*7 . | G1*4 C2*4', loud: 0.6 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A lute, played by somebody who’s meant to be guarding a wall. If they stop, the next wall along finishes it on a viol.',
      band: () => {
        const roll = (chords: string) => comp(chords, 'b 1 2 3 2 3 1 2 |', { mid: 'A4', low: 'F2' });
        const march = 'x . x x . x x .';
        const ground = (chords: string) => comp(chords, 'b*4, f*4, |', { low: 'E2' });
        return {
          step: 0.236,
          bar: 8,
          beat: 2,
          open: [
            { by: 'lute', line: all, loud: 1.15, pan: -0.1 },
            { by: 'harp', line: roll('F Am F C'), loud: 0.52, pan: 0.4 },
            { by: 'gamba', line: ground(TUNE), loud: 0.68, pan: 0.15 },
            { by: 'finger', line: march, loud: 0.42, pan: -0.35 },
          ],
          body: [
            { by: 'lute', line: `${hardly} | ${rest(8)} | ${some} | ${rest(8)} | ${all} | ${most} | ${rest(8)} | ${all.split('|').slice(2).join('|')} | ${fiddling} ${all}`, loud: 1, pan: -0.1 },
            { by: 'viol', line: `. . . . G4*2 E5*2 | ${REST_OF_IT} | ${AND_THAT} | ${rest(32)} | . . . . . . E5*2 | ${REST_OF_IT} | ${rest(16)} | ${elsewhere} | ${rest(32)}`, loud: 0.88, pan: 0.3 },
            { by: 'harp', line: `${roll('F Am F G')} ${roll('F Am F C')} ${roll('F Am F C')} ${roll('Dm Am F G')} ${roll('Am F Dm C')}`, loud: 0.5, pan: 0.4 },
            { by: 'viols', line: `${rest(32)} | F3+A3+C4*8, | A3+C4+E4*8, | F3+A3+C4*8, | G3+C4+E4*7, . | ${rest(64)} | A3+C4+E4*8, | A3+C4+F4*8, | A3+D4+F4*8, | G3+C4+E4*7, .`, loud: 0.5, pan: 0.05 },
            { by: 'gamba', line: ground(`${WANDERS} ${TUNE} ${TUNE} ${ELSEWHERE} ${LOVELY}`), loud: 0.64, pan: 0.15 },
            { by: 'finger', line: march, loud: 0.36, pan: -0.35 },
          ],
          close: [
            { by: 'lute', line: 'A4 C5 B4*2 G4*2 E5*2 | D5*3 B4 C5*4', loud: 1.05, pan: -0.1 },
            { by: 'gamba', line: 'F2*8, | G2*4, C2*4,', loud: 0.55, pan: 0.15 },
            { by: 'viols', line: 'A3+C4+E4*8, | G3+B3+F4*4, G3+C4+E4*4,', loud: 0.5 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A guitar keeps losing interest. Something under the floorboards knows how the tune goes, and it’s been practising.',
      band: () => {
        const lower = (line: string) => shift(line, -2);
        const picks = (chords: string) => comp(chords, "1' . 2' 3' . 2' 3' . |", { mid: 'E4' });
        const bows = (chords: string) => comp(chords, 'b*5, f*3, |', { low: 'E2' });
        const clock = 'x . x . X . x .';
        const below = (line: string) => shift(line, -12);
        return {
          step: 0.244,
          bar: 8,
          beat: 2,
          open: [
            { by: 'nylon', line: lower(all), loud: 1.15, pan: -0.1 },
            { by: 'harmonium', line: lower(picks(TUNE)), loud: 0.42, pan: 0.35 },
            { by: 'cello', line: lower(bows(TUNE)), loud: 0.7, pan: 0.15 },
            { by: 'clock', line: clock, loud: 0.46, pan: 0.45 },
            { by: 'frame', line: 'x . . x . . x .', loud: 0.42 },
          ],
          body: [
            { by: 'nylon', line: lower(`${some} | ${rest(8)} | ${hardly} | ${rest(8)} | ${all} | ${most} | ${rest(8)} | ${hardly} | ${rest(8)} | ${fiddling} ${all}`), loud: 1, pan: -0.1 },
            // It's got to the end by itself, so everybody very quietly comes and stands behind it.
            { by: 'sunk', line: lower(`${rest(8)} | ${below(REST_OF_IT)} | ${below(AND_THAT)} | ${rest(32)} | . . . . . . E4*2 | ${below(REST_OF_IT)} | ${below(AND_THAT)} | ${elsewhere} | ${below(all)}`), loud: 1.2, pan: 0.3 },
            { by: 'harmonium', line: lower(`${picks(WANDERS)} ${picks(TUNE)} ${picks(TUNE)} ${picks(ELSEWHERE)} ${picks(LOVELY)}`), loud: 0.5, pan: 0.35 },
            { by: 'cello', line: lower(bows(`${WANDERS} ${TUNE} ${TUNE} ${ELSEWHERE} ${LOVELY}`)), loud: 0.68, pan: 0.15 },
            { by: 'glassy', line: lower(`${rest(32)} | E5*8, | D5*4, E5*4, | E5*8, | E5*7, . | ${rest(64)} | ${over}`), loud: 0.42, pan: -0.4 },
            { by: 'clock', line: clock, loud: 0.36, pan: 0.45 },
            { by: 'frame', line: 'x . . x . . x .', loud: 0.36 },
          ],
          close: [
            { by: 'nylon', line: lower('A4 C5 B4*2 G4*2 E5*2 | D5*3 B4 C5*4'), loud: 1.05, pan: -0.1 },
            { by: 'cello', line: lower('F2*8, | G2*4, C3*4,'), loud: 0.5, pan: 0.15 },
            { by: 'sunk', line: lower(`${rest(8)} | . . . . C3+E3*4`), loud: 0.7, pan: 0.3 },
          ],
        };
      },
    },
  },
};
