import type { Theme } from '../theme.ts';
import { again, comp, rest } from '../write.ts';

/** Down a step at a time, as far as it goes. */
const SINK = 'A4*3 G4*3 F4*2 | E4*6 . . | F4*3 E4*3 D4*2 | C#4*6 . .';
const LOWER = 'D5*3 C5*3 Bb4*2 | A4*6 . . | G4*3 F4*3 E4*2 | D4*6 . .';
/** She's forgotten herself. */
const PRETTY = 'F4*2 A4*2 C5*2 F5*2 | E5*3 D5 C5*4';
/** And she's remembered. */
const OH = "C5*2' . . . . . . | Bb4*3 A4*3 G4*2";
const LAST = 'A4*3 G4*3 F4*2 | E4*6 . . | F4*3 E4*3 C#4*2 | D4*6 . .';

const SKY = 'Dm A7/C# Gm/Bb A7 Gm Dm Em7b5 Dm';
const GLOOM = 'Dm A7/C# A7 Dm';
/** Everything but the good bit, which belongs to somebody else. */
const around = (first: string, oh: string, last: string): string => `${first} | ${rest(16)} | ${oh} | ${last}`;
const tune = `${SINK} | ${LOWER} | ${rest(16)} | ${OH} | ${LAST}`;
const pretty = (line: string): string => `${rest(64)} | ${line} | ${rest(48)}`;

export const theme: Theme = {
  id: 'misty',
  motif: SINK,
  idea: 'It sinks a step at a time, over rain, and it’s very good at it. In the middle, for two bars, it forgets, and it’s rather pretty. Then it remembers.',
  cities: {
    normal: {
      how: 'A bassoon having a bad day, and the rain’s all plucked strings. For two bars somebody opens the curtains and there’s a string section out there. The bassoon shuts them.',
      band: () => ({
        step: 0.262,
        bar: 8,
        beat: 2,
        open: [
          { by: 'bassoon', line: SINK, loud: 1, pan: -0.05 },
          { by: 'felt', line: comp('Dm A7/C# Gm/Bb A7', 'bx*7, .', { mid: 'D4', low: 'A2' }), loud: 0.5, pan: 0.2 },
          { by: 'pizz', line: '. A4\' . D5\' . . F5\' . | . . E5\' . A4\' . . C#5\' | . Bb4\' . . D5\' . F5\' . | E5\' . . C#5\' . . . .', loud: 0.4, pan: 0.4 },
        ],
        body: [
          { by: 'bassoon', line: tune, loud: 0.84, pan: -0.05 },
          { by: 'felt', line: around(comp(SKY, 'bx*7, .', { mid: 'D4', low: 'A2' }), `${rest(8)} | ${comp('Gm', 'bx*7, .', { mid: 'D4', low: 'A2' })}`, comp(GLOOM, 'bx*7, .', { mid: 'D4', low: 'A2' })), loud: 0.42, pan: 0.2 },
          { by: 'pizz', line: around(again(". A4' . D5' . . F5' . | . . E5' . A4' . . C#5' | . Bb4' . . D5' . F5' . | E5' . . C#5' . . A4' .", 2), `${rest(8)} | . . D5' . . G4' . Bb4'`, ". A4' . D5' . . F5' . | . . E5' . A4' . . C#5' | . Bb4' . . D5' . F5' . | . . A4' . . . D4' ."), loud: 0.34, pan: 0.4 },
          { by: 'strings', line: pretty(PRETTY), loud: 0.8 },
          { by: 'harp', line: pretty('F3 A3 C4 F4 A4 C5 F5 A5 | C3 G3 C4 E4 G4 C5 E5 G5'), loud: 0.55, pan: 0.3 },
          { by: 'cello', line: pretty('F2+C3*8, | C3+G3*8,'), loud: 0.45, pan: -0.2 },
          { by: 'brush', line: around(again('x . x . x . x .', 8), `${rest(16)}`, again('x . x . x . x .', 4)), loud: 0.22, pan: -0.3 },
        ],
        close: [
          { by: 'bassoon', line: 'F4*3 E4*3 C#4*2 | D4*6 . .', loud: 1, pan: -0.05 },
          { by: 'felt', line: 'A2+E4+G4*7, . | D3+F3+A3*6, . .', loud: 0.5, pan: 0.2 },
          { by: 'pizz', line: ". A4' . C#5' . . E5' . | D4*2' . . . . . .", loud: 0.42, pan: 0.4 },
        ],
      }),
    },
    future: {
      how: 'A weather service that’s been asked how it feels. It’s got a chart. Two bars of it are a mistake, and it’s sorry for any inconvenience.',
      band: () => ({
        step: 0.262,
        bar: 8,
        beat: 2,
        open: [
          { by: 'sine', line: 'A4*3~ G4*3~ F4*2~ | E4*6~ . . | F4*3~ E4*3~ D4*2~ | C#4*6~ . .', loud: 1.05 },
          { by: 'haze', line: 'D3+F3+A3*8, | C#3+E3+G3*8, | Bb2+D3+F3*8, | A2+E3+G3*8,', loud: 0.5 },
          { by: 'chip', line: again('x . x x . x . x', 4), loud: 0.3, pan: 0.35 },
        ],
        body: [
          { by: 'sine', line: tune.replace(/([A-G][#b]?\d\*[23])(?=\s)/g, '$1~'), loud: 0.86 },
          { by: 'haze', line: around(comp(SKY, 'x*8,', { mid: 'A3' }), `${rest(8)} | ${comp('Gm', 'x*8,', { mid: 'A3' })}`, comp(GLOOM, 'x*8,', { mid: 'A3' })), loud: 0.4 },
          { by: 'sub', line: around(comp(SKY, "b*6 . b'", { low: 'A1' }), `${rest(8)} | ${comp('Gm', "b*6 . b'", { low: 'A1' })}`, comp(GLOOM, "b*6 . b'", { low: 'A1' })), loud: 0.5 },
          { by: 'crystal', line: pretty(PRETTY), loud: 0.8 },
          { by: 'warm', line: pretty('F3+A3+C4*8, | C3+G3+E4*8,'), loud: 0.6 },
          { by: 'tines', line: around(again(". . . . A5' . . . | . . . . . . E5' . | . . . . F5' . . . | . . . . . . . .", 2), rest(16), ". . . . A5' . . . | . . . . . . E5' . | . . . . F5' . . . | . . . . . . . ."), loud: 0.26, pan: -0.35 },
          { by: 'chip', line: around(again('x . x x . x . x | . x x . x . x x', 4), rest(16), again('x . x x . x . x | . x x . x . x x', 2)), loud: 0.22, pan: 0.35 },
        ],
        close: [
          { by: 'sine', line: 'F4*3~ E4*3~ C#4*2~ | D4*6~ . .', loud: 1.05 },
          { by: 'haze', line: 'A2+E3+G3*8, | D3+F3+A3*6, . .', loud: 0.5 },
          { by: 'sub', line: 'A1*7 . | D2*6 . .', loud: 0.5 },
          { by: 'chip', line: 'x . x x . x . x | x . . . . . . .', loud: 0.3, pan: 0.35 },
        ],
      }),
    },
    fantasy: {
      how: 'A viol by a window, with the rain on a psaltery. A minstrel goes past underneath and he’s in love with somebody. She waits for him to turn the corner.',
      band: () => ({
        step: 0.27,
        bar: 8,
        beat: 2,
        open: [
          { by: 'gamba', line: SINK, loud: 1, pan: -0.1 },
          { by: 'portative', line: 'D3+F3+A3*8, | C#3+E3+G3*8, | Bb2+D3+F3*8, | A2+E3+G3*8,', loud: 0.36, pan: 0.2 },
          { by: 'psaltery', line: ". A4 . D5 . . F5 . | . . E5 . A4 . . C#5 | . Bb4 . . D5 . F5 . | E5 . . C#5 . . . .", loud: 0.36, pan: 0.4 },
        ],
        body: [
          { by: 'gamba', line: tune, loud: 0.86, pan: -0.1 },
          { by: 'portative', line: around(comp(SKY, 'bx*8,', { mid: 'A3', low: 'A2' }), `${rest(8)} | ${comp('Gm', 'bx*8,', { mid: 'A3', low: 'A2' })}`, comp(GLOOM, 'bx*8,', { mid: 'A3', low: 'A2' })), loud: 0.3, pan: 0.2 },
          { by: 'psaltery', line: around(again('. A4 . D5 . . F5 . | . . E5 . A4 . . C#5 | . Bb4 . . D5 . F5 . | E5 . . C#5 . . A4 .', 2), `${rest(8)} | . . D5 . . G4 . Bb4`, '. A4 . D5 . . F5 . | . . E5 . A4 . . C#5 | . Bb4 . . D5 . F5 . | . . A4 . . . D4 .'), loud: 0.32, pan: 0.4 },
          { by: 'tenor', line: pretty(PRETTY), loud: 0.8, pan: 0.1 },
          { by: 'lute', line: pretty("F3 C4 F4+A4 C4 A3 C4 F4+A4 C4 | C3 G3 C4+E4 G3 E3 G3 C4+E4 G3"), loud: 0.6, pan: 0.3 },
          { by: 'frame', line: around(again('X . . . . . x .', 8), rest(16), again('X . . . . . x .', 4)), loud: 0.3 },
        ],
        close: [
          { by: 'gamba', line: 'F4*3 E4*3 C#4*2 | D4*6 . .', loud: 1, pan: -0.1 },
          { by: 'portative', line: 'A2+E3+G3*8, | D3+F3+A3*6, . .', loud: 0.36, pan: 0.2 },
          { by: 'psaltery', line: '. A4 . C#5 . . E5 . | D4 . . . . . . .', loud: 0.36, pan: 0.4 },
          { by: 'frame', line: 'X . . . . . x . | X . . . . . . .', loud: 0.34 },
        ],
      }),
    },
    eldritch: {
      how: 'It’s raining on the sea, which she says is typical. A musical saw does the sighing. For two bars something under the water has a lovely time, and then it notices her.',
      band: () => ({
        step: 0.272,
        bar: 8,
        beat: 2,
        open: [
          { by: 'saw', line: SINK, loud: 1 },
          { by: 'sunk', line: comp('Dm A7/C# Gm/Bb A7', 'b*2 x*2, x*2, x*2,', { mid: 'D4', low: 'A2' }), loud: 0.5, pan: -0.25 },
          { by: 'drip', line: again('x . . x . x . .', 4), loud: 0.4, pan: 0.4 },
          { by: 'tide', line: `x ${rest(31)}`, loud: 0.5 },
        ],
        body: [
          { by: 'saw', line: tune, loud: 0.8 },
          { by: 'sunk', line: around(comp(SKY, 'b*2 x*2, x*2, x*2,', { mid: 'D4', low: 'A2' }), `${rest(8)} | ${comp('Gm', 'b*2 x*2, x*2, x*2,', { mid: 'D4', low: 'A2' })}`, comp(GLOOM, 'b*2 x*2, x*2, x*2,', { mid: 'D4', low: 'A2' })), loud: 0.42, pan: -0.25 },
          { by: 'drip', line: around(again('x . . x . x . . | . x . . x . . x', 4), rest(16), again('x . . x . x . . | . x . . x . . x', 2)), loud: 0.34, pan: 0.4 },
          { by: 'women', line: pretty(PRETTY), loud: 0.75 },
          { by: 'celesta', line: pretty('F4 A4 C5 F5 A5 C6 A5 F5 | G4 C5 E5 G5 C6 G5 E5 C5'), loud: 0.42, pan: 0.3 },
          { by: 'cello', line: pretty('F2+C3*8, | C3+G3*8,'), loud: 0.45 },
          { by: 'tide', line: `x ${rest(63)} | ${rest(16)} | x ${rest(47)}`, loud: 0.45 },
        ],
        close: [
          { by: 'saw', line: 'F4*3 E4*3 C#4*2 | D4*6 . .', loud: 1 },
          { by: 'sunk', line: 'A2*2 E4+G4*2, E4+G4*2, C#4+G4*2, | D3+A3+F4*6 . .', loud: 0.5, pan: -0.25 },
          { by: 'drip', line: 'x . . x . x . . | x . . . . . . .', loud: 0.4, pan: 0.4 },
        ],
      }),
    },
  },
};
