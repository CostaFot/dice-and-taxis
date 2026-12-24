import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** Somebody small, on a spring. */
const BOUNCE = "E4*2' C4' E4' G4*2 E4' . | F4*2' D4' F4' A4*2 F4' .";
/** Thank you so much. It always goes up. */
const THANKS = "C5' E5' G5*2";

const A = `${BOUNCE} | G4*2' E4' G4' C5*2 G4' . | A4 G4 F4 E4 D4*2 . .`;
const HOME = `${BOUNCE} | B4' A4' G4' . A4' G4' F4' . | E4*2' C4*2' . . . .`;
/** Everybody who's watching, by name. */
const NAMES = "A4*3 C5 A4*2 F4*2' | G4*3 C5 G4*2 E4*2' | F4*3 A4 F4*2 D4*2' | E4*2 D4*2 C4*2 . . | A4*3 C5 D5*2 C5*2' | B4*2 A4 G4 E4*2 . . | F4 A4 D5 C5 B4 A4 G4 F4 | E4' . G4' . B4' . D5' .";
const CHORDS_A = 'C F C G7';
const CHORDS_HOME = 'C F G7 C';
const CHORDS_NAMES = 'F C Dm C F Em7 Dm7 G7';
const ALL = `${CHORDS_A} ${CHORDS_HOME} ${CHORDS_NAMES} ${CHORDS_A} ${CHORDS_HOME}`;

/** Where the thank-yous go: at the end of a tune, and once for every name. */
const thanks = (line: string): string => `${rest(28)} ${line} | ${rest(28)} ${line}`;
const each = (line: string): string => again(`${rest(12)} ${line}`, 4);
const allThanks = (line: string): string => `${thanks(line)} | ${each(line)} | ${thanks(line)}`;

const tune = (a = A, home = HOME, names = NAMES): string => `${a} | ${home} | ${names} | ${a} | ${home}`;
const open = (line: string): string => `${rest(20)} ${line} | ${rest(4)} ${line}`;

export const theme: Theme = {
  id: 'tattie',
  motif: `${BOUNCE} | ${THANKS} . . . .`,
  idea: 'A tin box with a spring in it, and three little notes that go up whenever somebody’s been kind. They always have been. In the middle she goes round everybody by name.',
  cities: {
    normal: {
      how: 'A toy piano, a ukulele and a very small tuba, in a biscuit tin. The thank-yous are on a glockenspiel, and she’s never missed one.',
      band: () => ({
        step: 0.186,
        swing: 0.16,
        bar: 8,
        beat: 2,
        open: [
          { by: 'toy', line: `${BOUNCE} | ${THANKS} . . . . | C4*2' . . . . . .`, loud: 1 },
          { by: 'uke', line: comp('C F C C', ". . x' . . . x' ."), loud: 0.6, pan: -0.25 },
          { by: 'tuba', line: "C3*2' . . G2*2' . . | F2*2' . . C3*2' . . | C3*2' . . . . . . | C3*2' . . . . . .", loud: 0.6 },
          { by: 'glock', line: `${rest(16)} | ${rest(4)} ${THANKS} | ${rest(4)} ${THANKS}`, loud: 0.42, pan: 0.35 },
        ],
        body: [
          { by: 'toy', line: tune(), loud: 0.86 },
          { by: 'uke', line: comp(ALL, ". . x' . . x x' ."), loud: 0.48, pan: -0.25 },
          { by: 'tuba', line: comp(ALL, "b*2' . . f*2' . .", { low: 'E2' }), loud: 0.52 },
          { by: 'glock', line: allThanks(THANKS), loud: 0.4, pan: 0.35 },
          // Somebody's nan, with a pair of spoons.
          { by: 'spoons', line: again('x . x x . x x .', 24), loud: 0.3, pan: 0.2 },
          { by: 'clarinet', line: `${rest(64)} | F4*6, . . | E4*6, . . | D4*6, . . | C4*4, . . . . | F4*6, . . | G4*6, . . | F4*6, . . | D4*6, . . | ${rest(64)}`, loud: 0.4, pan: -0.1 },
        ],
        close: [
          { by: 'toy', line: `${BOUNCE} | ${THANKS} . C6*3`, loud: 1 },
          { by: 'uke', line: `${comp('C F', ". . x' . . . x' .")} | ${rest(5)} C4+E4+G4+C5*3`, loud: 0.62, pan: -0.25 },
          { by: 'tuba', line: "C3*2' . . G2*2' . . | F2*2' . . G2*2' . . | . . . . . C3*3", loud: 0.62 },
          { by: 'glock', line: `${rest(16)} | ${rest(5)} C5+E5+G5*3`, loud: 0.42, pan: 0.35 },
        ],
      }),
    },
    future: {
      how: 'It’s live, so there’s a noise for everything. Each thank-you’s got a coin in it, and she reads all of them out.',
      band: () => {
        const bounce = again("C3' . C3' C4' . C3' G2' .", 1);
        const under = ALL.split(' ').map((chord) => ({ C: 0, F: 5, G7: 7, Dm: 2, Dm7: 2, Em7: 4 })[chord] ?? 0).map((up) => shift(bounce, up > 6 ? up - 12 : up)).join(' | ');
        return {
          step: 0.176,
          bar: 8,
          beat: 2,
          open: [
            { by: 'bits', line: `${BOUNCE} | ${THANKS} . . . . | C4*2' . . . . . .`, loud: 1 },
            { by: 'rubber', line: `${bounce} | ${shift(bounce, 5)} | ${bounce} | C3*2' . . . . . .`, loud: 0.6 },
            { by: 'chimes', line: `${rest(16)} | ${rest(4)} ${THANKS} | ${rest(4)} ${THANKS}`, loud: 0.4, pan: 0.35 },
            { by: 'coin', line: `${rest(16)} | ${rest(6)} X . | ${rest(6)} X .`, loud: 0.4, pan: 0.35 },
            { by: 'punch', line: 'X . . . X . . . | X . . . X . . . | X . . . . . . . | X . . . . . . .', loud: 0.62 },
          ],
          body: [
            { by: 'bits', line: tune(), loud: 0.78 },
            { by: 'rubber', line: under, loud: 0.5 },
            { by: 'pulse', line: comp(ALL, ". . x' . . x' . .", { mid: 'G4' }), loud: 0.34, pan: -0.3 },
            { by: 'chimes', line: allThanks(THANKS), loud: 0.38, pan: 0.35 },
            { by: 'coin', line: allThanks('. . X .'), loud: 0.34, pan: 0.35 },
            { by: 'punch', line: again('X . . . X . . .', 24), loud: 0.5 },
            { by: 'snap', line: again('. . X . . . X .', 24), loud: 0.4, pan: -0.1 },
            { by: 'chip', line: again('x x . x x . x x', 24), loud: 0.24, pan: 0.2 },
          ],
          close: [
            { by: 'bits', line: `${BOUNCE} | ${THANKS} . C6*3`, loud: 1 },
            { by: 'rubber', line: `${bounce} | ${shift(bounce, 5)} | . . . . . C3*3`, loud: 0.6 },
            { by: 'chimes', line: `${rest(16)} | ${rest(5)} C5+E5+G5*3`, loud: 0.42, pan: 0.35 },
            { by: 'coin', line: `${rest(16)} | ${rest(5)} X . .`, loud: 0.42, pan: 0.35 },
            { by: 'punch', line: 'X . . . X . . . | X . . . X . . . | . . . . . X . .', loud: 0.62 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Harvest supper. An ocarina’s been round the tables twice, to say thank you for the soup, and then the bowl, and then the spoon.',
      band: () => ({
        step: 0.196,
        swing: 0.1,
        bar: 8,
        beat: 2,
        open: [
          { by: 'ocarina', line: `${BOUNCE} | ${THANKS} . . . . | C4*2' . . . . . .`, loud: 1 },
          { by: 'lute', line: comp('C F C C', "b . x' . f . x' ."), loud: 0.7, pan: -0.25 },
          { by: 'handbell', line: `${rest(16)} | ${rest(4)} ${THANKS} | ${rest(4)} ${THANKS}`, loud: 0.36, pan: 0.35 },
          { by: 'tabor', line: "X . . x . . x . | X . . x . . x . | X . . . . . . . | X . . . . . . .", loud: 0.42 },
        ],
        body: [
          { by: 'ocarina', line: tune(), loud: 0.8 },
          { by: 'lute', line: comp(ALL, "b . x' . f x x' ."), loud: 0.55, pan: -0.25 },
          { by: 'viol', line: comp(ALL, "b*3' . f*2' . .", { low: 'E2' }), loud: 0.5 },
          { by: 'handbell', line: allThanks(THANKS), loud: 0.32, pan: 0.35 },
          { by: 'recorder', line: `${rest(64)} | C5*6, . . | C5*6, . . | A4*6, . . | G4*4, . . . . | C5*6, . . | E5*6, . . | D5*6, . . | B4*6, . . | ${rest(64)}`, loud: 0.42, pan: 0.15 },
          { by: 'tabor', line: again('X . . x . . x . | X . . x . x x .', 12), loud: 0.34 },
          { by: 'tambourine', line: again('. . x . . . x .', 24), loud: 0.26, pan: 0.25 },
        ],
        close: [
          { by: 'ocarina', line: `${BOUNCE} | ${THANKS} . C6*3`, loud: 1 },
          { by: 'lute', line: `${comp('C F', "b . x' . f . x' .")} | ${rest(5)} C3+G3+C4+E4+G4*3`, loud: 0.72, pan: -0.25 },
          { by: 'handbell', line: `${rest(16)} | ${rest(5)} C5+E5+G5*3`, loud: 0.38, pan: 0.35 },
          { by: 'tabor', line: 'X . . x . . x . | X . . x . . x . | . . . . . X . .', loud: 0.44 },
        ],
      }),
    },
    eldritch: {
      how: 'A musical box on the harbour wall. She says thank you to the sea, and after a bit there’s a bell, a long way out, and it’s saying it back.',
      band: () => {
        const back = "C4 E4 G4*2";
        return {
          step: 0.2,
          bar: 8,
          beat: 2,
          open: [
            { by: 'musicBox', line: `${BOUNCE} | ${THANKS} . . . . | C4*2' . . . . . .`, loud: 1 },
            { by: 'harmonium', line: 'C3+G3+E4*8, | C3+A3+F4*8, | C3+G3+E4*8, | C3+G3+E4*6, . .', loud: 0.4, pan: -0.25 },
            { by: 'buoy', line: open(back), loud: 0.42, pan: 0.45 },
            { by: 'drip', line: '. . x . . . x . | . . x . . x x . | . . . . . . . . | . . x . . . . .', loud: 0.36, pan: -0.4 },
          ],
          body: [
            { by: 'musicBox', line: tune(), loud: 0.84 },
            { by: 'musicBox', line: allThanks(THANKS), loud: 0.5, pan: 0.15 },
            { by: 'harmonium', line: comp(ALL, 'bx*7, .', { mid: 'C4', low: 'E2' }), loud: 0.32, pan: -0.25 },
            { by: 'pizz', line: comp(ALL, "b' . . . f' . . .", { low: 'E2' }), loud: 0.5 },
            // It takes a while to get there, and a while to get back.
            { by: 'buoy', line: `${rest(32)} | ${back} . . . . | ${rest(24)} | ${again(`${rest(16)} | ${back} . . . . | ${rest(8)}`, 2)} | ${back} . . . . | ${rest(24)} | ${back} . . . . | ${rest(24)}`, loud: 0.34, pan: 0.45 },
            { by: 'drip', line: again('. . x . . . x . | . . x . . x x .', 12), loud: 0.3, pan: -0.4 },
            { by: 'tide', line: again(`x ${rest(63)}`, 3), loud: 0.4 },
          ],
          close: [
            { by: 'musicBox', line: `${BOUNCE} | ${THANKS} . . . . | C6*6 . .`, loud: 1 },
            { by: 'harmonium', line: 'C3+G3+E4*8, | C3+A3+F4*8, | B2+G3+D4*8, | C3+G3+E4*6, . .', loud: 0.4, pan: -0.25 },
            { by: 'buoy', line: `${rest(24)} | C4+G4*6 . .`, loud: 0.46, pan: 0.45 },
            { by: 'drip', line: `. . x . . . x . | . . x . . x x . | ${rest(16)}`, loud: 0.36, pan: -0.4 },
          ],
        };
      },
    },
  },
};
