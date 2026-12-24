import type { Theme } from '../theme.ts';
import { rest, shift } from '../write.ts';

/** The top line. It's the least of it. */
const TOP = 'C5*2 C5*2 | Db5*2 C5 Bb4 | B4*3 . | C5*4';
/** Older than the sun. Each one's a chord, and how long it goes on. */
const OLD = 'C4+Eb4+G4+C5*2 C4+Eb4+Ab4+C5*2 | F4+Ab4+Db5*2 F4+Ab4+C5 F4+Bb4 | D4+G4+B4*3 . | C4+E4+G4+C5*4';
/** Further away than that. */
const FAR = 'E4+G#4+B4+E5*2 E4+G#4+C#5*2 | C4+E4+A4+C5*2 B3+E4+G4+B4*2 | F4+Ab4+C5+F5*2 F4+Ab4+Db5*2 | Eb4+G4+Bb4+Eb5*3 . | D4+F#4+A4+D5*2 C4+F#4+A4+C5*2 | Bb3+D4+G4+Bb4*2 A3+C4+F#4+A4*2 | G3+C4+Eb4+G4*2 G3+D4+F4+B4*2 | C4+E4+G4+C5*4';
const HOME = 'C4+E4+G4+C5*2 C4+F4+A4+C5*2 | C4+E4+G4+C5*2 B3+E4+G#4+B4*2 | A3+E4+A4+C5*2 Ab3+Eb4+Ab4+C5*2 | F4+Ab4+Db5*2 D4+G4+B4*2 | C4+E4+G4+C5*4';

const FEET = 'C3*2 Ab2*2 | Db3*2 F2 Bb2 | G2*4 | C2+C3*4';
const FAR_FEET = 'E2*2 C#3*2 | A2*2 E2*2 | F2*2 Db3*2 | Eb2*4 | D3*2 D2*2 | G2*2 D2*2 | Eb2*2 G2*2 | C2+C3*4';
const HOME_FEET = 'C3*2 F2*2 | C3*2 E2*2 | A2*2 Ab2*2 | Db3*2 G2*2 | C2+C3*4';

/** What it's like with the ears being rubbed: the same chords, one note at a time, going round. */
const rubbed = (chords: string): string =>
  chords
    .split(' | ')
    .map((bar) =>
      bar
        .split(' ')
        .map((token) => {
          const [notes = '', long = '1'] = token.split('*');
          const all = notes.split('+');
          const count = Number(long) * 2;
          return notes === '.' ? '. .' : Array.from({ length: count }, (_, i) => all[[0, 2, 1, 3][i % 4] ?? 0] ?? all[all.length - 1]).join(' ');
        })
        .join(' '),
    )
    .join(' | ');
/** Everything twice as many steps long, for whatever has to go round twice as quickly. */
const long2 = (line: string): string => line.split(' ').map((it) => (it === '|' ? it : it === '.' ? '. .' : /\*/.test(it) ? it.replace(/\*(\d+)/, (_, n) => `*${Number(n) * 2}`) : `${it}*2`)).join(' ');

const O = long2(OLD);
const F = long2(FAR);
const H = long2(HOME);
const T = long2(TOP);

export const theme: Theme = {
  id: 'hexa',
  motif: TOP,
  idea: 'Harmony the size of a cathedral, played by something the size of a teapot. It’s always both at once, so it’s never only grand and never only sweet.',
  cities: {
    normal: {
      how: 'A toy piano with one leg missing, playing something that predates the sun. Behind it, exactly as serious, there’s the organ it thinks it is.',
      band: () => ({
        step: 0.19,
        bar: 8,
        beat: 2,
        open: [
          { by: 'toy', line: O, loud: 1.15, wet: 0.55 },
          { by: 'organ', line: O, loud: 0.42, wet: 1 },
          { by: 'tuba', line: long2(FEET), loud: 0.36, wet: 0.8 },
        ],
        body: [
          { by: 'toy', line: `${F} | ${rest(40)} | ${O} | ${F}`, loud: 0.95, wet: 0.5 },
          // Left a bit.
          { by: 'celesta', line: `${rest(64)} | ${rubbed(HOME)} | ${rest(96)}`, loud: 0.85, wet: 0.4, pan: 0.1 },
          { by: 'pizz', line: `${rest(64)} | ${long2(HOME_FEET).replace(/\*4/g, "*2' . .").replace(/C2\+C3\*8/, "C3*2' . . . . . .")} | ${rest(96)}`, loud: 0.62, pan: -0.25 },
          { by: 'organ', line: `${F} | ${H} | ${O} | ${F}`, loud: 0.34, wet: 1 },
          { by: 'chorus', line: `${rest(136)} | ${F}`, loud: 0.34, wet: 1 },
          { by: 'tuba', line: `${long2(FAR_FEET)} | ${rest(40)} | ${long2(FEET)} | ${long2(FAR_FEET)}`, loud: 0.34, wet: 0.8 },
          { by: 'tubular', line: `${rest(104)} | C4*8, | ${rest(88)}`, loud: 0.24, wet: 0.8, pan: 0.35 },
        ],
        close: [
          { by: 'toy', line: 'F4+Ab4+Db5*4 F4+Ab4+C5*2 F4+Bb4*2 | D4+G4+B4*6 . . | C4+E4+G4+C5*8', loud: 1.15, wet: 0.55 },
          { by: 'organ', line: 'F4+Ab4+Db5*4 F4+Ab4+C5*2 F4+Bb4*2 | D4+G4+B4*6 . . | C4+E4+G4+C5*8', loud: 0.45, wet: 1 },
          { by: 'tuba', line: 'Db3*4 F2*2 Bb2*2 | G2*6 . . | C2+C3*8', loud: 0.4, wet: 0.8 },
        ],
      }),
    },
    future: {
      how: 'A musical birthday card with the whole of space in it. The battery’s nearly flat, and it’s talking about eternity.',
      band: () => ({
        step: 0.18,
        bar: 8,
        beat: 2,
        open: [
          { by: 'bits', line: T, loud: 0.8, wet: 0.4 },
          { by: 'blip', line: O, loud: 0.8, wet: 0.5 },
          { by: 'glassy', line: O, loud: 0.5, wet: 1 },
          { by: 'sub', line: shift(long2(FEET), -12).replace('C1+C2', 'C2'), loud: 0.6 },
        ],
        body: [
          { by: 'blip', line: `${F} | ${rest(40)} | ${O} | ${F}`, loud: 0.62, wet: 0.45 },
          { by: 'bitLute', line: `${rest(64)} | ${rubbed(HOME)} | ${rest(32)} | ${rubbed(FAR)}`, loud: 0.8, pan: 0.15 },
          { by: 'bits', line: `${rest(104)} | ${T} | ${rest(64)}`, loud: 0.56, wet: 0.4 },
          { by: 'glassy', line: `${F} | ${rest(40)} | ${O} | ${F}`, loud: 0.42, wet: 1 },
          { by: 'haze', line: `${rest(64)} | ${H} | ${rest(32)} | ${F}`, loud: 0.27, wet: 1 },
          { by: 'sub', line: shift(`${long2(FAR_FEET)} | ${long2(HOME_FEET)} | ${long2(FEET)} | ${long2(FAR_FEET)}`, -12).replace(/C1\+C2/g, 'C2'), loud: 0.5 },
          { by: 'chip', line: `${rest(64)} | ${Array.from({ length: 5 }, () => 'x . x x . x x .').join(' | ')} | ${rest(96)}`, loud: 0.27, pan: -0.35 },
        ],
        close: [
          { by: 'blip', line: 'F4+Ab4+Db5*4 F4+Ab4+C5*2 F4+Bb4*2 | D4+G4+B4*6 . . | C4+E4+G4+C5*8', loud: 0.85, wet: 0.5 },
          { by: 'bits', line: 'Db5*4 C5*2 Bb4*2 | B4*6 . . | C5*8', loud: 0.72, wet: 0.4 },
          { by: 'glassy', line: 'F4+Ab4+Db5*4 F4+Ab4+C5*2 F4+Bb4*2 | D4+G4+B4*6 . . | C4+E4+G4+C5*8', loud: 0.5, wet: 1 },
          { by: 'sub', line: 'Db2*4 F1*2 Bb1*2 | G1*6 . . | C2*8', loud: 0.6 },
        ],
      }),
    },
    fantasy: {
      how: 'A choir that only sings at the end of the world, and a musical box that’s got the same part. They’ve agreed to share it. The box is louder.',
      band: () => {
        const by = -3;
        return {
          step: 0.2,
          bar: 8,
          beat: 2,
          open: [
            { by: 'musicBox', line: shift(O, by + 12), loud: 0.95, wet: 0.5 },
            { by: 'chorus', line: shift(O, by), loud: 0.5, wet: 1 },
            { by: 'men', line: shift(long2(FEET).replace('C2+C3', 'C3'), by), loud: 0.4, wet: 0.9 },
          ],
          body: [
            { by: 'musicBox', line: shift(`${F} | ${rubbed(HOME)} | ${O} | ${F}`, by + 12), loud: 0.76, wet: 0.45 },
            { by: 'chorus', line: shift(`${F} | ${rest(40)} | ${O} | ${F}`, by), loud: 0.42, wet: 1 },
            { by: 'portative', line: shift(`${rest(64)} | ${H} | ${rest(96)}`, by), loud: 0.42, wet: 0.6 },
            { by: 'gamba', line: shift(`${rest(64)} | ${long2(HOME_FEET).replace('C2+C3', 'C3')} | ${rest(96)}`, by), loud: 0.45 },
            { by: 'men', line: shift(`${long2(FAR_FEET).replace('C2+C3', 'C3')} | ${rest(40)} | ${long2(FEET).replace('C2+C3', 'C3')} | ${long2(FAR_FEET).replace('C2+C3', 'C3')}`, by), loud: 0.34, wet: 0.9 },
            { by: 'bell', line: shift(`${rest(104)} | C4*8, | ${rest(24)} | ${rest(64)}`, by), loud: 0.2, pan: 0.35 },
          ],
          close: [
            { by: 'musicBox', line: shift('F4+Ab4+Db5*4 F4+Ab4+C5*2 F4+Bb4*2 | D4+G4+B4*6 . . | C4+E4+G4+C5*8', by + 12), loud: 0.95, wet: 0.5 },
            { by: 'chorus', line: shift('F4+Ab4+Db5*4 F4+Ab4+C5*2 F4+Bb4*2 | D4+G4+B4*6 . . | C4+E4+G4+C5*8', by), loud: 0.5, wet: 1 },
            { by: 'men', line: shift('Db3*4 F2*2 Bb2*2 | G2*6 . . | C3*8', by), loud: 0.42, wet: 0.9 },
          ],
        };
      },
    },
    eldritch: {
      how: 'The organ in the chapel at low water, and something tiny sitting on the top key. Then the tide comes in and the organ has to stop, and you find out which of them was playing it.',
      band: () => {
        const by = -1;
        const feet = (line: string) => long2(line).replace('C2+C3', 'C3');
        return {
          step: 0.205,
          bar: 8,
          beat: 2,
          open: [
            { by: 'celesta', line: shift(O, by + 12), loud: 0.85, wet: 0.5 },
            { by: 'organ', line: shift(O, by), loud: 0.6, wet: 0.9 },
            { by: 'viol', line: shift(feet(FEET), by), loud: 0.5 },
          ],
          body: [
            { by: 'celesta', line: shift(`${F} | ${rubbed(HOME)} | ${O} | ${F}`, by + 12), loud: 0.7, wet: 0.45 },
            { by: 'organ', line: shift(`${F} | ${rest(40)} | ${O} | ${F}`, by), loud: 0.48, wet: 0.9 },
            { by: 'harmonium', line: shift(`${rest(64)} | ${H} | ${rest(96)}`, by), loud: 0.36, wet: 0.6 },
            { by: 'viol', line: shift(`${feet(FAR_FEET)} | ${feet(HOME_FEET)} | ${feet(FEET)} | ${feet(FAR_FEET)}`, by), loud: 0.44 },
            { by: 'tide', line: `${rest(60)} x ${rest(39)} x ${rest(99)}`, loud: 0.5 },
            { by: 'buoy', line: shift(`${rest(96)} | G4*8, | ${rest(32)} | ${rest(64)}`, by), loud: 0.4, pan: 0.4 },
          ],
          close: [
            { by: 'celesta', line: shift('F4+Ab4+Db5*4 F4+Ab4+C5*2 F4+Bb4*2 | D4+G4+B4*6 . . | C4+E4+G4+C5*8', by + 12), loud: 0.85, wet: 0.5 },
            { by: 'organ', line: shift('F4+Ab4+Db5*4 F4+Ab4+C5*2 F4+Bb4*2 | D4+G4+B4*6 . . | C4+E4+G4+C5*8', by), loud: 0.6, wet: 0.9 },
            { by: 'viol', line: shift('Db3*4 F2*2 Bb2*2 | G2*6 . . | C3*8', by), loud: 0.5 },
          ],
        };
      },
    },
  },
};
