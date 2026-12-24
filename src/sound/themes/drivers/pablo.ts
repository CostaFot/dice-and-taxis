import type { Theme } from '../theme.ts';
import { comp, rest, shift } from '../write.ts';

/** O! */
const SWOOP = 'G3 B3 D4 F4 A4 C5 E5 G5 | B5*7~ A5';
/** Middle C. */
const PLAIN = 'C4*4 . . . .';
/** Every one of them's about to change your life, and they've all got a C in them somewhere. */
const SWOOPS = {
  C: SWOOP,
  Ab: 'Ab3 C4 Eb4 G4 Bb4 C5 Eb5 G5 | Bb5*7~ Ab5',
  F: 'F3 A3 C4 E4 G4 A4 C5 E5 | G5*7~ F5',
  D: 'F#3 A3 C4 E4 F#4 A4 C5 E5 | F#5*7~ E5',
  Am: 'A3 C4 E4 G4 B4 C5 E5 G5 | C6*7~ B5',
} as const;
type Sky = keyof typeof SWOOPS;

/** Nineteen verses, and this is the good one. It still ends the same way. */
const VERSE = 'E4*3 F4 G4*4 | C5*5 B4 A4 G4 | A4*3 G4 F4*4 | E4*6 . . | A4*3 B4 C5*4 | E5*5 D5 C5 A4 | G4*3 F4 E4 D4 B3*2';

export const theme: Theme = {
  id: 'pablo',
  motif: `${SWOOP} | ${PLAIN}`,
  idea: 'A great swoop, as if it’s about to change your life, that comes down on the plainest note there is. It doesn’t see anything odd in that.',
  cities: {
    normal: {
      how: 'A string section and a harp giving it everything, and then one finger on a piano. The piano’s got the good part.',
      band: () => {
        const skies: Sky[] = ['Ab', 'F', 'Am'];
        const under: Record<Sky, string> = { C: 'G2+F3*8, | G2+F3+B3*8,', Ab: 'Ab2+Eb3*8, | Ab2+Eb3+C4*8,', F: 'F2+C3*8, | F2+C3+A3*8,', D: 'D3+A3*8, | D3+A3+F#4*8,', Am: 'A2+E3*8, | A2+E3+C4*8,' };
        const each = (line: (sky: Sky) => string) => skies.map(line).join(' | ');
        const arp = (chords: string) => comp(chords, 'b 1 2 3 4 3 2 1 |', { mid: 'E4', low: 'C2', size: 4 });
        return {
          step: 0.168,
          bar: 8,
          beat: 4,
          open: [
            { by: 'fiddle', line: `${SWOOP} | ${rest(8)}`, loud: 0.9, pan: -0.1 },
            { by: 'strings', line: `${rest(4)} A3 C4 E4 G4 | B4+D5+F5*8 | ${rest(8)}`, loud: 0.62, pan: 0.1 },
            { by: 'harp', line: `${SWOOP.replace(' | B5*7~ A5', '')} | B5 D6 F6 A6 ${rest(4)} | ${rest(8)}`, loud: 0.6, pan: 0.35 },
            { by: 'cello', line: `${under.C} | ${rest(8)}`, loud: 0.55, pan: -0.3 },
            { by: 'timpani', line: 'x x x x x x X X | X . . . . . . . | . . . . . . . .', loud: 0.4 },
            { by: 'piano', line: `${rest(16)} | ${PLAIN}`, loud: 1 },
          ],
          body: [
            { by: 'fiddle', line: `${each((sky) => `${SWOOPS[sky]} | ${rest(8)}`)} | ${rest(64)} | ${VERSE} | ${rest(8)} | ${SWOOPS.D} | ${rest(8)} | ${SWOOPS.C} | ${rest(8)}`, loud: 0.66, pan: -0.1 },
            { by: 'strings', line: `${rest(72)} | ${rest(64)} | ${['C4+E4+G4', 'E4+A4', 'C4+F4', 'C4+E4', 'C4+F4+A4', 'C4+E4+A4', 'B3+D4+F4'].map((it) => `${it}*8`).join(' | ')} | ${rest(8)} | C4+E4+A4*8, | D4+F#4+C5*8, | ${rest(8)} | B3+D4+F4*8, | B4+D5+F5*8 | ${rest(8)}`, loud: 0.42, pan: 0.1 },
            { by: 'cello', line: `${each((sky) => `${under[sky]} | ${rest(8)}`)} | ${VERSE} | ${rest(8)} | C3*8, | A2*8, | F2*8, | C3*8, | F2*8, | A2*8, | G2*8, | ${rest(8)} | ${under.D} | ${rest(8)} | ${under.C} | ${rest(8)}`, loud: 0.58, pan: -0.3 },
            { by: 'harp', line: `${rest(72)} | ${arp('C Am F C F Am G7')} ${rest(8)} | ${arp('C Am F C F Am G7')} ${rest(8)} | ${rest(48)}`, loud: 0.45, pan: 0.35 },
            { by: 'timpani', line: `${each(() => `x x x x x x X X | X . . . . . . . | ${rest(8)}`)} | ${rest(128)} | x x x x x x X X | X . . . . . . . | ${rest(8)} | x x x x X X X X | X . . . . . . . | ${rest(8)}`, loud: 0.3 },
            { by: 'piano', line: `${each(() => `${rest(16)} | ${PLAIN}`)} | ${rest(56)} | ${PLAIN} | ${rest(56)} | ${PLAIN} | ${rest(16)} | ${PLAIN} | ${rest(16)} | ${PLAIN}`, loud: 0.85 },
          ],
          close: [
            { by: 'fiddle', line: `${SWOOPS.Am} | ${rest(8)}`, loud: 0.9, pan: -0.1 },
            { by: 'strings', line: `${rest(4)} A3 C4 E4 G4 | A4+C5+E5*8 | ${rest(8)}`, loud: 0.62, pan: 0.1 },
            { by: 'cello', line: `${under.Am} | ${rest(8)}`, loud: 0.55, pan: -0.3 },
            { by: 'timpani', line: 'x x x x x x X X | X . . . . . . . | . . . . . . . .', loud: 0.4 },
            { by: 'piano', line: `${rest(16)} | C4*8`, loud: 1 },
          ],
        };
      },
    },
    future: {
      how: 'The whole skyline lights up from the bottom, floor by floor, to announce something. It’s a beep.',
      band: () => {
        const skies: Sky[] = ['F', 'Ab', 'D', 'Am'];
        const roots: Record<Sky, string> = { C: 'G1', Ab: 'Ab1', F: 'F1', D: 'D2', Am: 'A1' };
        const tops: Record<Sky, string> = { C: 'F4+B4+D5', Ab: 'Eb4+G4+C5', F: 'E4+A4+C5', D: 'F#4+A4+C5', Am: 'E4+G4+C5' };
        const each = (line: (sky: Sky) => string) => skies.map(line).join(' | ');
        const drift = (chords: string) => comp(chords, "1' . 2' . 3' . 2' . |", { mid: 'E4', size: 3 });
        const up = (line: string) => shift(line, 12);
        return {
          step: 0.158,
          bar: 8,
          beat: 4,
          open: [
            { by: 'lead', line: `${SWOOP} | ${rest(8)}`, loud: 0.8 },
            { by: 'crystal', line: `${SWOOP} | ${rest(8)}`, loud: 0.6, pan: 0.25 },
            { by: 'brassy', line: `${rest(8)} | ${tops.C}*8 | ${rest(8)}`, loud: 0.5, pan: -0.2 },
            { by: 'sub', line: `${roots.C}*16 | ${rest(8)}`, loud: 0.7 },
            { by: 'chip', line: `x x x x x x X X | X ${rest(15)}`, loud: 0.4 },
            { by: 'pulse', line: `${rest(16)} | ${PLAIN}`, loud: 1.2 },
          ],
          body: [
            { by: 'lead', line: `${each((sky) => `${SWOOPS[sky]} | ${rest(8)}`)} | ${VERSE} | ${rest(8)} | ${rest(64)} | ${SWOOPS.C} | ${rest(8)}`, loud: 0.55 },
            { by: 'crystal', line: `${each((sky) => `${SWOOPS[sky]} | ${rest(8)}`)} | ${rest(64)} | ${up(VERSE)} | ${rest(8)} | ${SWOOPS.C} | ${rest(8)}`, loud: 0.46, pan: 0.25 },
            { by: 'brassy', line: `${each((sky) => `${rest(8)} | ${tops[sky]}*8 | ${rest(8)}`)} | ${rest(128)} | ${rest(8)} | ${tops.C}*8 | ${rest(8)}`, loud: 0.38, pan: -0.2 },
            { by: 'sub', line: `${each((sky) => `${roots[sky]}*16 | ${rest(8)}`)} | C2*8 | A1*8 | F1*8 | C2*8 | F1*8 | A1*8 | G1*8 | ${rest(8)} | C2*8 | A1*8 | F1*8 | C2*8 | F1*8 | A1*8 | G1*8 | ${rest(8)} | ${roots.C}*16 | ${rest(8)}`, loud: 0.56 },
            { by: 'seq', line: `${rest(96)} | ${drift('C Am F C F Am G7')} ${rest(8)} | ${drift('C Am F C F Am G7')} ${rest(8)} | ${rest(24)}`, loud: 0.4, pan: -0.3 },
            { by: 'warm', line: `${rest(160)} | ${['C4+E4+G4', 'C4+E4+A4', 'C4+F4+A4', 'C4+E4+G4', 'C4+F4+A4', 'C4+E4+A4', 'B3+D4+F4'].map((it) => `${it}*8`).join(' | ')} | ${rest(8)} | ${rest(24)}`, loud: 0.4 },
            { by: 'chip', line: `${each(() => `x x x x x x X X | X ${rest(15)}`)} | ${rest(128)} | x x x x x x X X | X ${rest(15)}`, loud: 0.3 },
            { by: 'pulse', line: `${each(() => `${rest(16)} | ${PLAIN}`)} | ${rest(56)} | ${PLAIN} | ${rest(56)} | ${PLAIN} | ${rest(16)} | ${PLAIN}`, loud: 1.05 },
          ],
          close: [
            { by: 'lead', line: `${SWOOPS.Am} | ${rest(8)}`, loud: 0.8 },
            { by: 'crystal', line: `${SWOOPS.Am} | ${rest(8)}`, loud: 0.6, pan: 0.25 },
            { by: 'brassy', line: `${rest(8)} | ${tops.Am}*8 | ${rest(8)}`, loud: 0.5, pan: -0.2 },
            { by: 'sub', line: `${roots.Am}*16 | ${rest(8)}`, loud: 0.7 },
            { by: 'pulse', line: `${rest(16)} | C4*8`, loud: 1.2 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A recorder leaps off a balcony with a choir behind it. A bassoon’s waiting at the bottom, and says what it always says.',
      band: () => {
        const skies: Sky[] = ['F', 'Am', 'D'];
        const airs: Record<Sky, string> = { C: 'F4+B4*8,', Ab: 'Eb4+C5*8,', F: 'F4+C5*8,', D: 'F#4+C5*8,', Am: 'E4+C5*8,' };
        const feet: Record<Sky, string> = { C: 'G2*8, | G2*8,', Ab: 'Ab2*8, | Ab2*8,', F: 'F2*8, | F2*8,', D: 'D3*8, | D3*8,', Am: 'A2*8, | A2*8,' };
        const each = (line: (sky: Sky) => string) => skies.map(line).join(' | ');
        const pluck = (chords: string) => comp(chords, 'b 1 2 3 2 1 2 3 |', { mid: 'E4', low: 'C3', size: 3 });
        return {
          step: 0.176,
          bar: 8,
          beat: 4,
          open: [
            { by: 'recorder', line: `${SWOOP.replace('G3 B3 D4 F4', '. . D4 F4')} | ${rest(8)}`, loud: 0.95, pan: -0.1 },
            { by: 'harp', line: `${SWOOP.replace(' | B5*7~ A5', '')} | B5 D6 ${rest(6)} | ${rest(8)}`, loud: 0.72, pan: 0.35 },
            { by: 'women', line: `${rest(8)} | ${airs.C} | ${rest(8)}`, loud: 0.62, pan: 0.15 },
            { by: 'gamba', line: `${feet.C} | ${rest(8)}`, loud: 0.5, pan: -0.25 },
            { by: 'bassoon', line: `${rest(16)} | ${PLAIN}`, loud: 1.1 },
          ],
          body: [
            { by: 'recorder', line: `${each((sky) => `${SWOOPS[sky].replace(/^\S+ \S+ /, '. . ')} | ${rest(8)}`)} | ${shift(VERSE, 12)} | ${rest(8)} | ${rest(64)} | ${SWOOPS.Ab.replace(/^\S+ \S+ /, '. . ')} | ${rest(8)} | ${SWOOPS.C.replace(/^\S+ \S+ /, '. . ')} | ${rest(8)}`, loud: 0.66, pan: -0.1 },
            { by: 'harp', line: `${each((sky) => `${SWOOPS[sky].replace(/ \|.*$/, '')} | ${rest(16)}`)} | ${rest(128)} | ${SWOOPS.Ab.replace(/ \|.*$/, '')} | ${rest(16)} | ${SWOOPS.C.replace(/ \|.*$/, '')} | ${rest(16)}`, loud: 0.55, pan: 0.35 },
            { by: 'women', line: `${each((sky) => `${rest(8)} | ${airs[sky]} | ${rest(8)}`)} | ${rest(128)} | ${rest(8)} | ${airs.Ab} | ${rest(8)} | ${rest(8)} | ${airs.C} | ${rest(8)}`, loud: 0.5, pan: 0.15 },
            { by: 'gamba', line: `${each((sky) => `${feet[sky]} | ${rest(8)}`)} | C3*8, | A2*8, | F2*8, | C3*8, | F2*8, | A2*8, | G2*8, | ${rest(8)} | ${VERSE} | ${rest(8)} | ${feet.Ab} | ${rest(8)} | ${feet.C} | ${rest(8)}`, loud: 0.56, pan: -0.25 },
            { by: 'lute', line: `${rest(72)} | ${pluck('C Am F C F Am G7')} ${rest(8)} | ${pluck('C Am F C F Am G7')} ${rest(8)} | ${rest(48)}`, loud: 0.55, pan: 0.25 },
            { by: 'bassoon', line: `${each(() => `${rest(16)} | ${PLAIN}`)} | ${rest(56)} | ${PLAIN} | ${rest(56)} | ${PLAIN} | ${rest(16)} | ${PLAIN} | ${rest(16)} | ${PLAIN}`, loud: 0.95 },
          ],
          close: [
            { by: 'recorder', line: `${SWOOPS.Am.replace(/^\S+ \S+ /, '. . ')} | ${rest(8)}`, loud: 0.95, pan: -0.1 },
            { by: 'harp', line: `${SWOOPS.Am.replace(/ \|.*$/, '')} | ${rest(16)}`, loud: 0.72, pan: 0.35 },
            { by: 'women', line: `${rest(8)} | ${airs.Am} | ${rest(8)}`, loud: 0.62, pan: 0.15 },
            { by: 'gamba', line: `${feet.Am} | ${rest(8)}`, loud: 0.5, pan: -0.25 },
            { by: 'bassoon', line: `${rest(16)} | C4*8`, loud: 1.1 },
          ],
        };
      },
    },
    eldritch: {
      how: 'It goes off the end of the pier with its arms out. The sea’s a foot deep there, and it’s a tuba.',
      band: () => {
        const skies: Sky[] = ['F', 'Am', 'D'];
        const airs: Record<Sky, string> = { C: 'G3+D4+F4*8,', Ab: 'G3+C4+Eb4*8,', F: 'A3+C4+E4*8,', D: 'A3+C4+F#4*8,', Am: 'G3+C4+E4*8,' };
        const feet: Record<Sky, string> = { C: 'G2*16,', Ab: 'Ab2*16,', F: 'F2*16,', D: 'D3*16,', Am: 'A2*16,' };
        const each = (line: (sky: Sky) => string) => [...skies.map(line), 'VERSES', line('Ab'), line('C')];
        const plain = shift(PLAIN, -12);
        const verses = (parts: string[], middle: string) => parts.map((part) => (part === 'VERSES' ? middle : part)).join(' | ');
        const pluck = comp('C Am F C F Am G7', 'b 1 2 3 2 1 2 3 |', { mid: 'E4', low: 'C3', size: 3 }).replace(/ \|$/, '');
        return {
          step: 0.176,
          bar: 8,
          beat: 4,
          open: [
            { by: 'clarinet', line: `${SWOOP} | ${rest(8)}`, loud: 1, pan: -0.1 },
            { by: 'celesta', line: `${shift(SWOOP, 12).replace(' | B6*7~ A6', '')} | ${rest(16)}`, loud: 0.45, pan: 0.35 },
            { by: 'harmonium', line: `${rest(8)} | ${airs.C} | ${rest(8)}`, loud: 0.5, pan: 0.15 },
            { by: 'viol', line: `${feet.C} | ${rest(8)}`, loud: 0.5, pan: -0.25 },
            { by: 'tuba', line: `${rest(16)} | ${plain}`, loud: 1.1 },
            { by: 'drip', line: `${rest(20)} x . . .`, loud: 0.5, pan: 0.3 },
          ],
          body: [
            { by: 'clarinet', line: verses(each((sky) => `${SWOOPS[sky]} | ${rest(8)}`), `${VERSE} | ${rest(72)}`), loud: 0.76, pan: -0.1 },
            { by: 'saw', line: verses(each(() => rest(24)), `${rest(64)} | ${shift(VERSE, 12)} | ${rest(8)}`), loud: 0.55, pan: 0.2 },
            { by: 'celesta', line: verses(each((sky) => `${shift(SWOOPS[sky], 12).replace(/ \|.*$/, '')} | ${rest(16)}`), rest(128)), loud: 0.34, pan: 0.35 },
            { by: 'harmonium', line: verses(each((sky) => `${rest(8)} | ${airs[sky]} | ${rest(8)}`), rest(128)), loud: 0.42, pan: 0.15 },
            { by: 'sunk', line: verses(each(() => rest(24)), `${pluck} | ${rest(8)} | ${pluck} | ${rest(8)}`), loud: 0.52, pan: 0.25 },
            { by: 'viol', line: verses(each((sky) => `${feet[sky]} | ${rest(8)}`), `C3*8, | A2*8, | F2*8, | C3*8, | F2*8, | A2*8, | G2*8, | ${rest(8)} | C3*8, | A2*8, | F2*8, | C3*8, | F2*8, | A2*8, | G2*8, | ${rest(8)}`), loud: 0.5, pan: -0.25 },
            { by: 'tuba', line: verses(each(() => `${rest(16)} | ${plain}`), `${rest(56)} | ${plain} | ${rest(56)} | ${plain}`), loud: 0.95 },
            { by: 'drip', line: verses(each(() => `${rest(20)} x . . .`), `${rest(60)} x . . . | ${rest(60)} x . . .`), loud: 0.4, pan: 0.3 },
          ],
          close: [
            { by: 'clarinet', line: `${SWOOPS.Am} | ${rest(8)}`, loud: 1, pan: -0.1 },
            { by: 'celesta', line: `${shift(SWOOPS.Am, 12).replace(/ \|.*$/, '')} | ${rest(16)}`, loud: 0.45, pan: 0.35 },
            { by: 'harmonium', line: `${rest(8)} | ${airs.Am} | ${rest(8)}`, loud: 0.5, pan: 0.15 },
            { by: 'viol', line: `${feet.Am} | ${rest(8)}`, loud: 0.5, pan: -0.25 },
            { by: 'tuba', line: `${rest(16)} | C3*8`, loud: 1.1 },
          ],
        };
      },
    },
  },
};
