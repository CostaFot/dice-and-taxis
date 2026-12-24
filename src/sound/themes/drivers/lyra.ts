import type { Theme } from '../theme.ts';
import { again, comp, rest } from '../write.ts';

/** Very even, and washed first. */
const GLASSES = 'E5 B4 F#5 B4 G#5 B4 F#5 B4 | E5 C#5 F#5 C#5 G#5*2 E5*2 | A5*2 G#5 F#5 E5*4';
/** Somebody else's turn. She counts it, and then she carries on. */
const GAP = rest(8);
const SECOND = 'E5 B4 F#5 B4 G#5 B4 A5 B4 | B5*2 G#5*2 E5*4 | F#5*2 E5 D#5 C#5*4';
const HIGHER = 'A5*3 G#5 A5*2 B5*2 | G#5*3 F#5 E5*4 | F#5*3 E5 C#5*2 D#5*2';
const LAST = 'E5 B4 F#5 B4 G#5 B4 F#5 B4 | E5 C#5 F#5 C#5 G#5*2 A5*2 | G#5*2 F#5*2 E5*4';
const VERSES = [GLASSES, SECOND, HIGHER, GLASSES, LAST];
const TUNE = VERSES.map((verse) => `${verse} | ${GAP}`).join(' | ');

const CHORDS = ['E C#m7 A', 'E C#m7 F#m7', 'A E/G# F#m7', 'E C#m7 A', 'E C#m7 A'];
/** Whatever they do, and what they do while she's counting. */
const under = (rhythm: string, gap = GAP, how: Parameters<typeof comp>[2] = {}): string => CHORDS.map((three) => `${comp(three, rhythm, how)} | ${gap}`).join(' | ');
const inTheGap = (line: string): string => again(`${rest(24)} | ${line}`, 5).replace(/ \.\*24/g, ' | .*24');

export const theme: Theme = {
  id: 'lyra',
  motif: GLASSES,
  idea: 'High, clean and very even, like glasses being tapped by somebody who’s washed them first. Every fourth bar there’s nothing in it at all. She counts that, and she’s never said who it’s for.',
  cities: {
    normal: {
      how: 'The good glasses, out of the cabinet, and a double bass being careful round them. In the gap there’s only a triangle, counting to four.',
      band: () => ({
        step: 0.218,
        bar: 8,
        beat: 2,
        open: [
          { by: 'celesta', line: `${GLASSES} | ${GAP}`, loud: 1 },
          { by: 'glassy', line: `E4+G#4+B4*8, | C#4+E4+G#4*8, | C#4+E4+A4*8, | ${GAP}`, loud: 0.42, pan: -0.25 },
          { by: 'upright', line: "E2*3 . B2' . . . | C#3*3 . G#2' . . . | A2*3 . E3' . A2*2' | .*8", loud: 0.6 },
          { by: 'triangle', line: `${rest(24)} | x . x . x . x .`, loud: 0.34, pan: 0.35 },
        ],
        body: [
          { by: 'celesta', line: TUNE, loud: 0.86 },
          { by: 'glassy', line: under('x*8,', GAP, { mid: 'E4' }), loud: 0.36, pan: -0.25 },
          { by: 'upright', line: under("b*3 . f' . b' .", GAP, { low: 'E2' }), loud: 0.52 },
          { by: 'harp', line: `${rest(64)} | A3 C#4 E4 A4 C#5 A4 E4 C#4 | G#3 B3 E4 G#4 B4 G#4 E4 B3 | F#3 A3 C#4 E4 A4 E4 C#4 A3 | ${GAP} | ${rest(64)}`, loud: 0.46, pan: 0.25 },
          { by: 'brush', line: again('x . x x x . x x | x . x x x . x x | x . x x x . x x | . . . . . . . .', 5), loud: 0.24, pan: 0.1 },
          { by: 'triangle', line: inTheGap('x . x . x . x .'), loud: 0.3, pan: 0.35 },
        ],
        close: [
          { by: 'celesta', line: 'A5*2 G#5 F#5 E5*4 | .*8 | E5+G#5+B5*8', loud: 1 },
          { by: 'glassy', line: `C#4+E4+A4*8, | ${GAP} | B3+E4+G#4*8,`, loud: 0.42, pan: -0.25 },
          { by: 'upright', line: "A2*3 . B2' . B2*2' | .*8 | E2*8", loud: 0.6 },
          { by: 'triangle', line: `${rest(8)} | x . x . x . x . | X . . . . . . .`, loud: 0.34, pan: 0.35 },
        ],
      }),
    },
    future: {
      how: 'Forty thousand people with their hands in the air, and one very tidy singer. In the gap the drums stop, and all of them count to four.',
      band: () => ({
        step: 0.2174,
        bar: 8,
        beat: 2,
        open: [
          { by: 'crystal', line: `${GLASSES} | ${GAP}`, loud: 1 },
          { by: 'haze', line: `E4+G#4+B4*8 | C#4+E4+G#4*8 | C#4+E4+A4*8 | ${GAP}`, loud: 0.5 },
          { by: 'sub', line: "E2*8 | C#2*8 | A1*8 | .*8", loud: 0.5 },
          { by: 'chip', line: `${rest(24)} | X . X . X . X .`, loud: 0.42, pan: 0.2 },
        ],
        body: [
          { by: 'crystal', line: TUNE, loud: 0.76 },
          // It breathes with the drum, or it'd be a wall.
          { by: 'haze', line: under("{0.35} x' {1} x {0.35} x' {1} x {0.35} x' {1} x {0.35} x' {1} x", GAP, { mid: 'E4' }), loud: 0.34 },
          { by: 'fmBass', line: under(". b' . b' . b' . b'", GAP, { low: 'E2' }), loud: 0.5 },
          { by: 'seq', line: under('1 3 2 4 1 3 2 4', GAP, { mid: 'B4', size: 3 }), loud: 0.26, pan: -0.35 },
          { by: 'punch', line: again('X . X . X . X . | X . X . X . X . | X . X . X . X . | . . . . . . . .', 5), loud: 0.52 },
          { by: 'tss', line: again('. x . x . x . x | . x . x . x . x | . x . x . x . x | . . . . . . . .', 5), loud: 0.26, pan: 0.2 },
          { by: 'clap', line: inTheGap('x . x . x . x .'), loud: 0.34 },
        ],
        close: [
          { by: 'crystal', line: 'A5*2 G#5 F#5 E5*4 | .*8 | E5+G#5+B5*8', loud: 1 },
          { by: 'haze', line: `C#4+E4+A4*8 | ${GAP} | B3+E4+G#4*8`, loud: 0.5 },
          { by: 'sub', line: 'A1*8 | .*8 | E2*8', loud: 0.5 },
          { by: 'clap', line: `${rest(8)} | x . x . x . x . | X . . . . . . .`, loud: 0.42 },
          { by: 'punch', line: 'X . X . X . X . | .*8 | X . . . . . . .', loud: 0.58 },
        ],
      }),
    },
    fantasy: {
      how: 'A psaltery, up a tower, on a clear night. The ladies in the gallery come in under it, and in the gap somebody turns a page.',
      band: () => ({
        step: 0.226,
        bar: 8,
        beat: 2,
        open: [
          { by: 'psaltery', line: `${GLASSES} | ${GAP}`, loud: 1 },
          { by: 'women', line: `E4+G#4+B4*8, | E4+G#4+C#5*8, | E4+A4+C#5*8, | ${GAP}`, loud: 0.45, pan: -0.2 },
          { by: 'viol', line: "E2*3 . B2*2 . . | C#3*3 . G#2*2 . . | A2*3 . E2*2 . . | .*8", loud: 0.6 },
          { by: 'finger', line: `${rest(24)} | x . x . x . x .`, loud: 0.4, pan: 0.3 },
        ],
        body: [
          { by: 'psaltery', line: TUNE, loud: 0.84 },
          { by: 'women', line: under('x*8,', GAP, { mid: 'G#4' }), loud: 0.4, pan: -0.2 },
          { by: 'viol', line: under("b*3 . f*2 . b'", GAP, { low: 'E2' }), loud: 0.52 },
          { by: 'recorder', line: `${rest(32)} | G#4*6, . . | G#4*4, B4*4, | A4*4, C#5*4, | ${GAP} | C#5*8, | B4*8, | A4*6, . . | ${GAP} | ${rest(64)}`, loud: 0.42, pan: 0.2 },
          { by: 'frame', line: again('X . . x x . x . | X . . x x . x . | X . . x x . x . | . . . . . . . .', 5), loud: 0.34 },
          { by: 'finger', line: inTheGap('x . x . x . x .'), loud: 0.34, pan: 0.3 },
        ],
        close: [
          { by: 'psaltery', line: 'A5*2 G#5 F#5 E5*4 | .*8 | E5+G#5+B5*8', loud: 1 },
          { by: 'women', line: `E4+A4+C#5*8, | ${GAP} | E4+G#4+B4*8,`, loud: 0.48, pan: -0.2 },
          { by: 'viol', line: "A2*3 . B2*2 . . | .*8 | E2*8", loud: 0.6 },
          { by: 'finger', line: `${rest(8)} | x . x . x . x . | X . . . . . . .`, loud: 0.42, pan: 0.3 },
        ],
      }),
    },
    eldritch: {
      how: 'She taps a glass, and far down something taps one back. It’s very good at counting. In the gap it does all four, and it’s never once been early.',
      band: () => ({
        step: 0.23,
        bar: 8,
        beat: 2,
        open: [
          { by: 'handbell', line: `${GLASSES} | ${GAP}`, loud: 1 },
          { by: 'harmonium', line: `B3+E4+G#4*8, | C#4+E4+G#4*8, | C#4+E4+A4*8, | ${GAP}`, loud: 0.4, pan: -0.25 },
          { by: 'buoy', line: `E3*8 | C#3*8 | A3*8 | ${GAP}`, loud: 0.45, pan: 0.3 },
          { by: 'drip', line: `${rest(24)} | X . X . X . X .`, loud: 0.44, pan: 0.4 },
        ],
        body: [
          { by: 'handbell', line: TUNE, loud: 0.8 },
          { by: 'harmonium', line: under('x*8,', GAP, { mid: 'E4' }), loud: 0.32, pan: -0.25 },
          { by: 'sunk', line: under('b 1 2 3 2 1 2 3', GAP, { mid: 'E4', low: 'E2' }), loud: 0.42, pan: 0.15 },
          { by: 'buoy', line: under('b*8', GAP, { low: 'A2' }), loud: 0.36, pan: 0.3 },
          { by: 'drip', line: inTheGap('X . X . X . X .'), loud: 0.38, pan: 0.4 },
          { by: 'tide', line: `x ${rest(79)}`, loud: 0.4 },
        ],
        close: [
          { by: 'handbell', line: 'A5*2 G#5 F#5 E5*4 | .*8 | E5+G#5+B5*8', loud: 1 },
          { by: 'harmonium', line: `C#4+E4+A4*8, | ${GAP} | B3+E4+G#4*8,`, loud: 0.42, pan: -0.25 },
          { by: 'buoy', line: `A3*8 | ${GAP} | E3*8`, loud: 0.48, pan: 0.3 },
          { by: 'drip', line: `${rest(8)} | X . X . X . X . | X . . . . . . .`, loud: 0.44, pan: 0.4 },
        ],
      }),
    },
  },
};
