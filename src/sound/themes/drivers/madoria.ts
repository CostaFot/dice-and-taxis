import type { InstrumentId } from '../orchestra.ts';
import type { Part, Theme } from '../theme.ts';
import { comp, rest, shift } from '../write.ts';

/** Any child could sing it. */
const WISH = 'G4*2 E4 G4 C5*3 A4 | G4*2 F4 E4 D4*3 .';
const THANKS = 'G4*2 E4 G4 C5*3 D5 | E5*2 D5 B4 C5*3 .';
/** The one that goes up. She holds the last note for as long as she can. */
const STARS = 'E5*3 D5 C5*2 A4*2 | D5*3 C5 B4*2 G4*2 | C5*2 A4 C5 F5*3 E5 | D5*7 .';
const PROMISE = 'E5*3 D5 C5*2 A4*2 | G4*2 A4 B4 C5*2 E5*2 | D5*2 B4 D5 G4*4 | C5*7 .';

/** The same thing, a moment behind, and not quite in tune with it. */
const shadow = (by: InstrumentId, line: string, loud: number, up = 0): Part => ({ by, line: shift(line.replace(/\| /g, ''), up), loud, pan: -0.55, off: -32, wet: 0.6 });
/** The whole ride from its side. In the middle it does one by itself. */
const BEHIND = `${rest(3)} ${THANKS} ${WISH} ${STARS} ${rest(13)} ${WISH} ${rest(4)} ${WISH} ${THANKS} ${PROMISE} ${rest(12)}`;

export const theme: Theme = {
  id: 'madoria',
  motif: WISH,
  idea: 'A bright phrase that a child could sing, and its shadow: the same phrase, very quiet, a moment behind and not quite in tune with it. When she stops, the shadow’s got a little left to go.',
  cities: {
    normal: {
      how: 'A celesta and a guitar being as nice as they can. There’s a cello on the landing, doing what she does, a moment after she’s done it.',
      band: () => {
        const pick = (chords: string) => comp(chords, "b' 1 2 3 4 3 2 1 |", { mid: 'E4', low: 'C3', size: 4 });
        const slow = (notes: string) => notes.split(' ').map((note) => `${note}*7, .`).join(' | ');
        return {
          step: 0.212,
          bar: 8,
          beat: 2,
          open: [
            { by: 'celesta', line: `${WISH} | ${rest(8)}`, loud: 1.05, pan: -0.05 },
            { by: 'nylon', line: `${pick('C G7')} C3 E4 G4 C5*5,`, loud: 0.5, pan: 0.3 },
            shadow('cello', `${rest(3)} ${WISH} ${rest(5)}`, 0.36),
          ],
          body: [
            { by: 'celesta', line: `${THANKS} | ${WISH} | ${STARS} | ${rest(32)} | ${WISH} | ${THANKS} | ${PROMISE} | ${rest(16)}`, loud: 0.8, pan: -0.05 },
            { by: 'nylon', line: `${pick('C F C G7 Am G F G')} C3 E4 G4 C5*5, | ${rest(24)} | ${pick('C G7 C F Am F G C')} C3 E4 G4 C5*5, | ${rest(8)}`, loud: 0.42, pan: 0.3 },
            { by: 'glock', line: `${rest(32)} | . . . . E6' . C6' . | . . . . D6' . B5' . | . . . . F6' . C6' . | ${rest(40)} | ${rest(32)} | . . . . E6' . C6' . | . . . . C6' . E6' . | . . . . D6' . B5' . | ${rest(24)}`, loud: 0.27, pan: 0.4 },
            { by: 'viols', line: `${rest(96)} | ${['E4+G4', 'D4+F4', 'E4+G4', 'D4+F4', 'E4+A4', 'C4+F4', 'D4+F4', 'C4+E4'].map((it) => `${it}*7, .`).join(' | ')} | ${rest(16)}`, loud: 0.34, pan: -0.2 },
            // It gets a little further behind each time, so there's a little more of it left.
            shadow('cello', BEHIND, 0.42),
            { by: 'upright', line: `${slow('C3 F2 C3 G2 A2 G2 F2 G2 C3 A2 F2 G2 C3 G2 C3 F2 A2 F2 G2 C3 C3')} | ${rest(8)}`, loud: 0.45 },
          ],
          close: [
            { by: 'celesta', line: `G4*2 A4 B4 C5*4 | ${rest(8)}`, loud: 1.05, pan: -0.05 },
            { by: 'nylon', line: `G3 B3 D4 F4 C3 E4 G4 C5 | ${rest(8)}`, loud: 0.5, pan: 0.3 },
            shadow('cello', `${rest(4)} G4*2 A4 B4 C5*8,`, 0.46),
          ],
        };
      },
    },
    future: {
      how: 'A greeting, in every language, from something with a very nice voice. If you stand near the wall you can hear the recording it was made from, and it’s running slow.',
      band: () => {
        const lights = (chords: string) => comp(chords, "1' . 3' 2' 4' . 3' 2' |", { mid: 'G4', size: 4 });
        const air = (chords: string) => comp(chords, 'x*8 |', { mid: 'E4', size: 3 });
        const low = (notes: string) => notes.split(' ').map((note) => `${note}*7 .`).join(' | ');
        return {
          step: 0.2,
          bar: 8,
          beat: 2,
          open: [
            { by: 'tines', line: `${WISH} | ${rest(8)}`, loud: 1.1, pan: -0.05 },
            { by: 'sine', line: `${shift(WISH, 12)} | ${rest(8)}`, loud: 0.36, pan: 0.1 },
            { by: 'seq', line: `${lights('C G7')} ${rest(8)}`, loud: 0.36, pan: 0.35 },
            { by: 'sub', line: `${low('C2 G1')} | C2*4 . . . .`, loud: 0.6 },
            shadow('robots', `${rest(3)} ${WISH} ${rest(5)}`, 0.4, -12),
          ],
          body: [
            { by: 'tines', line: `${THANKS} | ${WISH} | ${STARS} | ${rest(32)} | ${WISH} | ${THANKS} | ${PROMISE} | ${rest(16)}`, loud: 0.8, pan: -0.05 },
            { by: 'sine', line: shift(`${rest(32)} | ${STARS} | ${rest(32)} | ${rest(32)} | ${PROMISE} | ${rest(16)}`, 12), loud: 0.3, pan: 0.1 },
            { by: 'seq', line: `${lights('C F C G7 Am G F G')} ${rest(32)} | ${lights('C G7 C F Am F G C')} ${rest(16)}`, loud: 0.3, pan: 0.35 },
            { by: 'warm', line: `${air('C F C G7 Am G F G C Am F G7 C G7 C F Am F G C C')} ${rest(8)}`, loud: 0.36 },
            { by: 'sub', line: `${low('C2 F1 C2 G1 A1 G1 F1 G1 C2 A1 F1 G1 C2 G1 C2 F1 A1 F1 G1 C2 C2')} | ${rest(8)}`, loud: 0.5 },
            shadow('robots', BEHIND, 0.45, -12),
          ],
          close: [
            { by: 'tines', line: `G4*2 A4 B4 C5*4 | ${rest(8)}`, loud: 1.1, pan: -0.05 },
            { by: 'warm', line: `${air('G7')} ${rest(8)}`.replace('*8', '*4').replace(' | ', ' C4+E4+G4*4 | '), loud: 0.4 },
            { by: 'sub', line: `G1*4 C2*4 | ${rest(8)}`, loud: 0.6 },
            shadow('robots', `${rest(4)} G4*2 A4 B4 C5*8`, 0.5, -12),
          ],
        };
      },
    },
    fantasy: {
      how: 'A recorder and a harp, at the bright end of a corridor. At the other end there’s somebody humming the same tune, and nobody’s ever met them.',
      band: () => {
        const by = (line: string) => shift(line, 2);
        const harp = (chords: string) => by(comp(chords, "b 1 2 3 4 3 2 1 |", { mid: 'E4', low: 'C2', size: 4 }));
        const slow = (notes: string) => by(notes.split(' ').map((note) => `${note}*7, .`).join(' | '));
        return {
          step: 0.222,
          bar: 8,
          beat: 2,
          open: [
            { by: 'recorder', line: by(`${WISH} | ${rest(8)}`), loud: 1, pan: -0.05 },
            { by: 'harp', line: `${harp('C G7')} ${by('C2 E3 G3 C4*5,')}`, loud: 0.56, pan: 0.3 },
            shadow('humming', `${rest(3)} ${WISH} ${rest(5)}`, 0.42, 2),
          ],
          body: [
            { by: 'recorder', line: by(`${THANKS} | ${WISH} | ${STARS} | ${rest(32)} | ${WISH} | ${THANKS} | ${PROMISE} | ${rest(16)}`), loud: 0.72, pan: -0.05 },
            { by: 'harp', line: `${harp('C F C G7 Am G F G')} ${by('C2 E3 G3 C4*5,')} | ${rest(24)} | ${harp('C G7 C F Am F G C')} ${by('C2 E3 G3 C4*5,')} | ${rest(8)}`, loud: 0.46, pan: 0.3 },
            { by: 'lute', line: by(`${rest(96)} | ${['E4+G4', 'D4+F4', 'E4+G4', 'C4+F4', 'C4+A4', 'C4+F4', 'B3+F4', 'C4+E4'].map((it) => `${it}' . ${it}' . . . ${it}' .`).join(' | ')} | ${rest(16)}`), loud: 0.4, pan: 0.15 },
            { by: 'gamba', line: `${slow('C3 F2 C3 G2 A2 G2 F2 G2 C3 A2 F2 G2 C3 G2 C3 F2 A2 F2 G2 C3 C3')} | ${rest(8)}`, loud: 0.42 },
            { by: 'handbell', line: by(`${rest(56)} | D5*8, | C5*8, | ${rest(80)} | C5*8, | ${rest(16)}`), loud: 0.24, pan: 0.45 },
            shadow('humming', BEHIND, 0.48, 2),
          ],
          close: [
            { by: 'recorder', line: by(`G4*2 A4 B4 C5*4 | ${rest(8)}`), loud: 1, pan: -0.05 },
            { by: 'harp', line: by(`G2 B3 D4 F4 C2 E3 G3 C4 | ${rest(8)}`), loud: 0.56, pan: 0.3 },
            shadow('humming', `${rest(4)} G4*2 A4 B4 C5*8`, 0.54, 2),
          ],
        };
      },
    },
    eldritch: {
      how: 'She sings it on the bandstand. Her shadow’s under the bandstand, with a musical saw, and it’s the first time it’s ever had the better room.',
      band: () => {
        const by = (line: string) => shift(line, -2);
        const rolled = (chords: string) => by(comp(chords, 'b 1 2 3 4 3 2 1 |', { mid: 'E4', low: 'C2', size: 4 }));
        const long = (notes: string) => by(notes.split(' ').map((note) => `${note}*7, .`).join(' | '));
        const under = (line: string, loud: number): Part => ({ ...shadow('saw', line, loud, -2), wet: 0.9 });
        return {
          step: 0.226,
          bar: 8,
          beat: 2,
          open: [
            { by: 'flute', line: by(`${WISH} | ${rest(8)}`), loud: 1, pan: -0.05 },
            { by: 'sunk', line: `${rolled('C G7')} ${by('C2 E3 G3 C4*5,')}`, loud: 0.55, pan: 0.3 },
            under(`${rest(3)} ${WISH} ${rest(5)}`, 0.46),
          ],
          body: [
            { by: 'flute', line: by(`${THANKS} | ${WISH} | ${STARS} | ${rest(32)} | ${WISH} | ${THANKS} | ${PROMISE} | ${rest(16)}`), loud: 0.74, pan: -0.05 },
            { by: 'sunk', line: `${rolled('C F C G7 Am G F G')} ${by('C2 E3 G3 C4*5,')} | ${rest(24)} | ${rolled('C G7 C F Am F G C')} ${by('C2 E3 G3 C4*5,')} | ${rest(8)}`, loud: 0.46, pan: 0.3 },
            { by: 'harmonium', line: `${rest(96)} | ${by(comp('C G7 C F Am F G C', 'x*7, . |', { mid: 'E4', size: 3 }))} ${rest(16)}`, loud: 0.3, pan: 0.15 },
            { by: 'viol', line: `${long('C3 F2 C3 G2 A2 G2 F2 G2 C3 A2 F2 G2 C3 G2 C3 F2 A2 F2 G2 C3 C3')} | ${rest(8)}`, loud: 0.42 },
            { by: 'tide', line: `x ${rest(87)}`, loud: 0.32, pan: -0.4 },
            under(BEHIND, 0.5),
          ],
          close: [
            { by: 'flute', line: by(`G4*2 A4 B4 C5*4 | ${rest(8)}`), loud: 1, pan: -0.05 },
            { by: 'sunk', line: by(`G2 B3 D4 F4 C2 E3 G3 C4 | ${rest(8)}`), loud: 0.55, pan: 0.3 },
            under(`${rest(4)} G4*2 A4 B4 C5*8`, 0.56),
          ],
        };
      },
    },
  },
};
