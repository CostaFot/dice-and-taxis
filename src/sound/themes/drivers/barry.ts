import type { Theme } from '../theme.ts';
import { again, comp, rest } from '../write.ts';

/** Half a tune. He'll do the other half in a minute. */
const first = 'D4 G4 A4 B4*2 G4 E5*2 | D5*5 . . .';
const second = 'B4 C5 D5 B4*2 A4 F#4*2 | G4*5 . . .';

export const theme: Theme = {
  id: 'barry',
  motif: `${first} | ${rest(16)} | ${second}`,
  idea: 'An easy, friendly tune that stops halfway for as long as it likes, then finishes as if it hadn’t. The last chord costs a great deal more than the rest of it.',
  cities: {
    normal: {
      how: 'A steel guitar and a mouth organ on a bench. For the last chord there’s suddenly a string section and a harp, and nobody mentions it.',
      band: () => {
        const pick = (chords: string) => comp(chords, 'b 2 3 2 f 2 3 2 |', { mid: 'D4', low: 'E2' });
        const posh = 'G2+D3+B3+D4+A4+C#5+F#5*8,';
        return {
          step: 0.232,
          swing: 0.24,
          bar: 8,
          beat: 2,
          open: [
            { by: 'harmonica', line: `${first} | ${rest(16)} | ${second}`, loud: 1.05, pan: -0.15 },
            { by: 'steel', line: `${pick('G G G G D7')} ${rest(8)}`, loud: 0.62, pan: 0.25 },
            { by: 'strings', line: `${rest(40)} | G3+B3+D4+A4+C#5+F#5*7, .`, loud: 0.8 },
            { by: 'harp', line: `${rest(40)} | ${posh}`, loud: 0.75, pan: -0.3 },
          ],
          body: [
            // The bit he does with his mouth full is just the guitar, and it's as long as it needs to be.
            { by: 'harmonica', line: `${first} | ${rest(24)} | ${second} | ${rest(64)} | ${first} | ${rest(8)} | ${second} | ${rest(8)}`, loud: 0.78, pan: -0.15 },
            { by: 'slide', line: `${rest(56)} | D4 G4 A4 B4*2 G4 E5*2~ | D5*5 . . . | ${rest(32)} | B4 C5 D5 B4*2~ A4 F#4*2 | G4*5~ . . . | ${rest(48)}`, loud: 0.72, pan: 0.1 },
            { by: 'steel', line: `${pick('G G C G G D7')} ${rest(8)} ${pick('G Em7 Am7 D7 Em7 A7 D7')} ${rest(8)} ${pick('G G G D7')} ${rest(16)}`, loud: 0.52, pan: 0.25 },
            { by: 'upright', line: `${again('G2*3 . D2*3 . |', 2)} C2*3 . G2*3 . | ${again('G2*3 . D2*3 . |', 2)} D2*3 . A2*3 . | G2*8 | G2*3 . D2*3 . | E2*3 . B2*3 . | A2*3 . E2*3 . | D2*3 . A2*3 . | E2*3 . B2*3 . | A2*3 . E2*3 . | D2*3 . A2*3 . | G2*8 | ${again('G2*3 . D2*3 . |', 3)} D2*3 . A2*3 . | G2*8 | ${rest(8)}`, loud: 0.7 },
            { by: 'brush', line: `${again("x . X' x x . X' x |", 6)} ${rest(8)} | ${again("x . X' x x . X' x |", 7)} ${rest(8)} | ${again("x . X' x x . X' x |", 4)} ${rest(16)}`, loud: 0.32, pan: 0.15 },
            { by: 'strings', line: `${rest(48)} | G3+B3+D4+A4+C#5+F#5*7, . | ${rest(56)} | G3+B3+D4+A4+C#5+F#5*7, . | ${rest(32)} | G3+B3+D4+A4+C#5+F#5*14, . .`, loud: 0.72 },
            { by: 'harp', line: `${rest(48)} | ${posh} | ${rest(56)} | ${posh} | ${rest(32)} | ${posh} | ${rest(8)}`, loud: 0.68, pan: -0.3 },
          ],
          close: [
            { by: 'harmonica', line: `${second.replace('G4*5 . . .', 'G4*8')}`, loud: 1, pan: -0.15 },
            { by: 'steel', line: `${pick('D7')} ${rest(8)}`, loud: 0.6, pan: 0.25 },
            { by: 'upright', line: 'D2*3 . A2*3 . | G2*8', loud: 0.75 },
            { by: 'strings', line: `${rest(8)} | G3+B3+D4+A4+C#5+F#5*8,`, loud: 0.8 },
            { by: 'harp', line: `${rest(8)} | ${posh}`, loud: 0.75, pan: -0.3 },
          ],
        };
      },
    },
    future: {
      how: 'A cheap little keyboard with its own rhythm section. The last chord’s been outsourced to a much better machine.',
      band: () => {
        const oom = (chords: string) => comp(chords, "b' . x' . f' . x' . |", { mid: 'B3', low: 'G2' });
        const grand = (steps: number) => `B3+D4+A4+C#5+F#5*${steps}`;
        return {
          step: 0.224,
          bar: 8,
          beat: 2,
          open: [
            { by: 'bits', line: `${first} | ${rest(16)} | ${second}`, loud: 1.05, pan: -0.1 },
            { by: 'pulse', line: `${oom('G G G G D7')} ${rest(8)}`, loud: 0.5, pan: 0.25 },
            { by: 'chip', line: `${again('x . x x x . x x |', 5)} ${rest(8)}`, loud: 0.4, pan: 0.3 },
            { by: 'haze', line: `${rest(40)} | ${grand(8)}`, loud: 0.7 },
            { by: 'sub', line: `${rest(40)} | G1*8`, loud: 0.8 },
          ],
          body: [
            { by: 'bits', line: `${first} | ${rest(24)} | ${second} | ${rest(56)} | ${first} | ${rest(8)} | ${second} | ${rest(8)}`, loud: 0.82, pan: -0.1 },
            { by: 'blip', line: `${rest(56)} | D5 G5 A5 B5*2 G5 E6*2 | D6*5 . . . | ${rest(24)} | B5 C6 D6 B5*2 A5 F#5*2 | G5*5 . . . | ${rest(48)}`, loud: 0.7, pan: 0.1 },
            { by: 'pulse', line: `${oom('G G C G G D7')} ${rest(8)} | ${oom('G Em7 Am7 D7 G D7')} ${rest(8)} | ${oom('G G G D7')} ${rest(16)}`, loud: 0.4, pan: 0.25 },
            { by: 'chip', line: `${again('x . x x x . x x |', 6)} ${rest(8)} | ${again('x . x x x . x x |', 6)} ${rest(8)} | ${again('x . x x x . x x |', 4)} ${rest(16)}`, loud: 0.34, pan: 0.3 },
            { by: 'thump', line: `${again('x . . . x . . . |', 6)} ${rest(8)} | ${again('x . . . x . . . |', 6)} ${rest(8)} | ${again('x . . . x . . . |', 4)} ${rest(16)}`, loud: 0.42 },
            { by: 'haze', line: `${rest(48)} | ${grand(8)} | ${rest(48)} | ${grand(8)} | ${rest(32)} | ${grand(16)}`, loud: 0.62 },
            { by: 'crystal', line: `${rest(48)} | . F#5 A5 C#6 E6 A6*3 | ${rest(48)} | . F#5 A5 C#6 E6 A6*3 | ${rest(32)} | . F#5 A5 C#6 E6 A6*3 | ${rest(8)}`, loud: 0.36, pan: -0.35 },
            { by: 'sub', line: `${rest(48)} | G1*8 | ${rest(48)} | G1*8 | ${rest(32)} | G1*14 . .`, loud: 0.7 },
          ],
          close: [
            { by: 'bits', line: second.replace('G4*5 . . .', 'G4*8'), loud: 1, pan: -0.1 },
            { by: 'pulse', line: `${oom('D7')} ${rest(8)}`, loud: 0.5, pan: 0.25 },
            { by: 'chip', line: `x . x x x . x x | ${rest(8)}`, loud: 0.4, pan: 0.3 },
            { by: 'haze', line: `${rest(8)} | ${grand(8)}`, loud: 0.7 },
            { by: 'sub', line: `${rest(8)} | G1*8`, loud: 0.8 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A flute by a hedge with some lunch. The last chord’s a cathedral: choir, organ, the lot, and then back to the hedge.',
      band: () => {
        const strum = (chords: string) => comp(chords, 'b . 3 2 1 . 3 2 |', { mid: 'D4', low: 'G2' });
        const amen = 'G3+B3+D4+A4+F#5';
        return {
          step: 0.24,
          bar: 8,
          beat: 2,
          open: [
            { by: 'tenor', line: `${first} | ${rest(16)} | ${second}`, loud: 1.05, pan: -0.15 },
            { by: 'lute', line: `${strum('G G G G D7')} ${rest(8)}`, loud: 0.62, pan: 0.25 },
            { by: 'chorus', line: `${rest(40)} | ${amen}*7, .`, loud: 0.75 },
            { by: 'organ', line: `${rest(40)} | G2+D3+B3*7, .`, loud: 0.6 },
          ],
          body: [
            { by: 'tenor', line: `${first} | ${rest(24)} | ${second} | ${rest(56)} | ${first} | ${rest(8)} | ${second} | ${rest(8)}`, loud: 0.8, pan: -0.15 },
            { by: 'fiddle', line: `${rest(56)} | D4 G4 A4 B4*2 G4 E5*2 | D5*5 . . . | ${rest(24)} | B4 C5 D5 B4*2 A4 F#4*2 | G4*5 . . . | ${rest(48)}`, loud: 0.68, pan: 0.15 },
            { by: 'lute', line: `${strum('G G C G G D7')} ${rest(8)} | ${strum('G Em Am D7 G D7')} ${rest(8)} | ${strum('G G G D7')} ${rest(16)}`, loud: 0.5, pan: 0.25 },
            { by: 'gamba', line: `G2*8, | G2*8, | C3*8, | G2*8, | G2*8, | D2*8, | ${rest(8)} | G2*8, | E2*8, | A2*8, | D2*8, | G2*8, | D2*8, | ${rest(8)} | G2*8, | G2*8, | G2*8, | D2*8, | ${rest(16)}`, loud: 0.5, pan: -0.25 },
            { by: 'finger', line: `${again('x . . x . . x . |', 6)} ${rest(8)} | ${again('x . . x . . x . |', 6)} ${rest(8)} | ${again('x . . x . . x . |', 4)} ${rest(16)}`, loud: 0.34, pan: 0.1 },
            { by: 'chorus', line: `${rest(48)} | ${amen}*7, . | ${rest(48)} | ${amen}*7, . | ${rest(32)} | ${amen}*13, . . .`, loud: 0.68 },
            { by: 'organ', line: `${rest(48)} | G2+D3+B3*7, . | ${rest(48)} | G2+D3+B3*7, . | ${rest(32)} | G2+D3+B3*13, . . .`, loud: 0.52 },
          ],
          close: [
            { by: 'tenor', line: second.replace('G4*5 . . .', 'G4*8'), loud: 1, pan: -0.15 },
            { by: 'lute', line: `${strum('D7')} ${rest(8)}`, loud: 0.6, pan: 0.25 },
            { by: 'gamba', line: 'D2*8, | G2*8,', loud: 0.55, pan: -0.25 },
            { by: 'chorus', line: `${rest(8)} | ${amen}*8,`, loud: 0.75 },
            { by: 'organ', line: `${rest(8)} | G2+D3+B3*8,`, loud: 0.6 },
          ],
        };
      },
    },
    eldritch: {
      how: 'He’s having his lunch on the sea wall. For the last chord the sea stands up. Then it sits down again, and he’s on the crusts.',
      band: () => {
        const strum = (chords: string) => comp(chords, 'b . 2 3 1 . 2 . |', { mid: 'B3', low: 'G2' });
        // It's got his note on top. The rest of it's from further out.
        const stands = 'Eb3+Bb3+D4+G4+Bb4';
        return {
          step: 0.246,
          bar: 8,
          beat: 2,
          open: [
            { by: 'oboe', line: `${first} | ${rest(16)} | ${second}`, loud: 1.05, pan: -0.15 },
            { by: 'nylon', line: `${strum('G G G G D7')} ${rest(8)}`, loud: 0.62, pan: 0.25 },
            { by: 'organ', line: `${rest(40)} | Eb2+Bb2+Eb3*7, .`, loud: 0.6 },
            { by: 'women', line: `${rest(40)} | ${stands}*7, .`, loud: 0.72 },
            { by: 'tide', line: `${rest(36)} X . . . | ${rest(8)}`, loud: 0.8 },
          ],
          body: [
            { by: 'oboe', line: `${first} | ${rest(24)} | ${second} | ${rest(56)} | ${first} | ${rest(8)} | ${second} | ${rest(8)}`, loud: 0.8, pan: -0.15 },
            { by: 'saw', line: `${rest(56)} | ${first} | ${rest(24)} | B4 C5 D5 B4*2 A4 F#4*2~ | G4*5~ . . . | ${rest(48)}`, loud: 0.45, pan: 0.3 },
            { by: 'nylon', line: `${strum('G G C G G D7')} ${rest(8)} | ${strum('G Em Am D7 G D7')} ${rest(8)} | ${strum('G G G D7')} ${rest(16)}`, loud: 0.5, pan: 0.25 },
            { by: 'viol', line: `G2*8, | G2*8, | C3*8, | G2*8, | G2*8, | D2*8, | ${rest(8)} | G2*8, | E2*8, | A2*8, | D2*8, | G2*8, | D2*8, | ${rest(8)} | G2*8, | G2*8, | G2*8, | D2*8, | ${rest(16)}`, loud: 0.5, pan: -0.25 },
            { by: 'organ', line: `${rest(48)} | Eb2+Bb2+Eb3*7, . | ${rest(48)} | Eb2+Bb2+Eb3*7, . | ${rest(32)} | Eb2+Bb2+Eb3*7, . | G2+D3+B3*7, .`, loud: 0.5 },
            { by: 'women', line: `${rest(48)} | ${stands}*7, . | ${rest(48)} | ${stands}*7, . | ${rest(32)} | ${stands}*7, . | ${rest(8)}`, loud: 0.62 },
            { by: 'tide', line: `x ${rest(43)} X . . . | ${rest(8)} | x ${rest(43)} X . . . | ${rest(8)} | x ${rest(27)} X . . . | ${rest(16)}`, loud: 0.62 },
          ],
          close: [
            { by: 'oboe', line: second.replace('G4*5 . . .', 'G4*8'), loud: 1, pan: -0.15 },
            { by: 'nylon', line: `${strum('D7')} ${rest(8)}`, loud: 0.6, pan: 0.25 },
            { by: 'organ', line: `${rest(8)} | Eb2+Bb2+Eb3*8,`, loud: 0.62 },
            { by: 'women', line: `${rest(8)} | ${stands}*8,`, loud: 0.75 },
            { by: 'tide', line: `. . . . X . . . | ${rest(8)}`, loud: 0.8 },
          ],
        };
      },
    },
  },
};
