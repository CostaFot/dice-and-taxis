import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest, shift } from '../write.ts';

/** The whole thing, which hardly ever happens. */
const all = 'A4 C5 B4*2 G4*2 E5*2 | D5*3 B4 C5*4 | A4 C5 B4*2 G4*2 A4*2 | G4*8';
/** Went to put the kettle on. */
const most = 'A4 C5 B4*2 G4*2, {0.7} E4, {0.5} D4, {1} | .*8';
const some = 'A4 C5 B4*2 {0.7} G4*3, {1} . | .*8';
const hardly = 'A4 C5 {0.7} B4*5, {1} . | .*8';

/** Stuck on the first two. It might be on purpose. */
const fiddling = `${again('A4, C5, A4, C5, A4, C5, A4, C5, |', 5)} A4, C5, {0.7} A4*5, {1} .`;
const elsewhere = 'D4*3, F4, E4*4, | C4*6, . . | C4*3, E4, D4*4, | G3*6, . . | D4*3, F4, E4*2, C4*2, | D4*7, .';

export const theme: Theme = {
  id: 'alex',
  motif: 'A4 C5 B4*2 G4*2',
  idea: 'A few notes that wander off before the end, as if they’d lost interest. Once in a while it does finish, and it’s lovely, and nothing’s said about it.',
  cities: {
    normal: {
      how: 'An electric guitar in a bedroom with the door shut. The bass carries on for a bit in case there’s more. When there is, a cello’s been in there the whole time.',
      band: () => {
        const under = (chords: string) => comp(chords, 'b3*3, 2, 1*2, 2*2, |', { mid: 'C4', low: 'F2' });
        return {
          step: 0.268,
          bar: 8,
          beat: 2,
          open: [
            { by: 'twang', line: `${most} | ${some}`, loud: 1.05, pan: -0.15 },
            { by: 'felt', line: `F2+C4+E4*8, | ${rest(8)} | F2+C4+E4*8, | ${rest(8)}`, loud: 0.55, pan: 0.25 },
            { by: 'fingers', line: `F2*4 C3*3 . | F2*3 . . . . . | F2*4 C3*3 . | E2*3 . . . . .`, loud: 0.6 },
          ],
          body: andThen([
            { by: 'twang', line: `${most} | ${hardly} | ${rest(16)} | ${all} | ${rest(16)} | ${some}`, loud: 0.85, pan: -0.15 },
            { by: 'felt', line: `F2+C4+E4*8, | ${rest(8)} | F2+C4+E4*8, | ${rest(8)} | ${under('Am7 G6')} ${under('Fmaj7')} ${comp('G6', 'b3*3, 2,', { mid: 'C4', low: 'F2' })} ${comp('C', 'b1*2, 2*2, |', { mid: 'C4', low: 'F2' })} ${under('Fmaj7 C')} ${under('Fmaj7 Am7')} F2+C4+E4*8, | ${rest(8)}`, loud: 0.42, pan: 0.25 },
            { by: 'fingers', line: `F2*4 C3*3 . | F2*3 . . E2 . . | F2*4 C3*3 . | D2*3 . . . . . | A2*4 E3*3 . | G2*4 D3*2 E2*2 | F2*4 C3*4 | G2*4 D3*3 G2 | F2*4 C3*3 G2 | C3*6 G2*2 | F2*4 C3*3 . | A2*4 G2*3 . | F2*4 C3*3 . | F2*3 . . . . .`, loud: 0.55 },
            { by: 'brush', line: `${rest(64)} | ${again('x . . x X . x . |', 4)} x . . x X . . . | ${rest(8)} | ${rest(16)}`.replace(`${rest(64)}`, `${rest(16)} | x . . x X . x . | x . . . . . . . | x . . x X . x . | x . . x X . x .`), loud: 0.34, pan: 0.1 },
            // The bit he doesn't mention.
            { by: 'cello', line: `${rest(48)} | C4*4, D4*2, C4*2, | B3*4, D4*4, | C4*4, E4*2, F4*2, | E4*6, . . | ${rest(32)}`, loud: 0.62, pan: 0.1 },
            { by: 'glock', line: `${rest(64)} | . . . . . . C6, B5, | G5*4, E6*4, | ${rest(32)}`.replace(`${rest(64)}`, `${rest(48)} | ${rest(16)}`), loud: 0.22, pan: 0.4 },
          ], [
            { by: 'twang', line: fiddling, loud: 0.5, pan: -0.15 },
            { by: 'cello', line: elsewhere, loud: 0.62, pan: 0.1 },
            { by: 'felt', line: under('Dm7 Am7 Fmaj7 C Dm7 G'), loud: 0.4, pan: 0.25 },
            { by: 'fingers', line: 'D2*4 A2*3 . | A2*4 E2*3 . | F2*4 C3*3 . | C3*4 G2*3 . | D2*4 A2*3 . | G2*5 . . .', loud: 0.55 },
            { by: 'brush', line: 'x . . x X . x .', loud: 0.3, pan: 0.1 },
          ]),
          close: [
            { by: 'twang', line: 'A4 C5 B4*2 G4*2, E5*2 | D5*3, B4, C5*4,', loud: 1, pan: -0.15 },
            { by: 'felt', line: 'F2+C4+E4*8, | G2+B3+F4*4, C3+G3+E4*4,', loud: 0.5, pan: 0.25 },
            { by: 'cello', line: 'C4*4, A3*4, | B3*4, G3*4,', loud: 0.5, pan: 0.1 },
          ],
        };
      },
    },
    future: {
      how: 'An old electric piano with half a battery left. The end of every phrase gets sucked backwards into the wall, and then once it’s let out again.',
      band: () => {
        const wash = (chords: string) => comp(chords, 'x*8 |', { mid: 'C4', size: 4 });
        return {
          step: 0.282,
          bar: 8,
          beat: 2,
          open: [
            { by: 'rhodes', line: `${most} | ${hardly}`, loud: 1.05 },
            { by: 'backwards', line: `${rest(8)} | . . A4, . . . . . | ${rest(8)} | . C5, . . . . . .`, loud: 0.5, pan: 0.4 },
            { by: 'sub', line: 'F1*5 . . . | . . . . . . . . | F1*5 . . . | E1*5 . . .', loud: 0.6 },
            { by: 'tape', line: '. . x . . . x .', loud: 0.36, pan: -0.2 },
          ],
          body: [
            { by: 'rhodes', line: `${some} | ${most} | ${shift(hardly, -2)} | ${rest(16)} | ${all} | ${rest(16)} | ${hardly}`, loud: 0.8 },
            { by: 'backwards', line: `${rest(8)} | . . G4, . . . . . | ${rest(8)} | . . . E5, . . . . | ${rest(8)} | . . A4, . . . F4, . | . . . . . . D5, . | . . . . E5, . . . | ${rest(32)} | . . C5, . . . . . | . . . . . . . . | ${rest(8)} | . . A4, . . . . .`, loud: 0.4, pan: 0.4 },
            { by: 'warm', line: `${wash('Fmaj7 Fmaj7 Fmaj7 Em7 Bbmaj7 Bbmaj7 Am7 G6 Fmaj7')} ${comp('G7 C', 'x*4', { mid: 'C4', size: 4 })} | ${wash('Fmaj7 Cmaj7 Fmaj7 Em7 Fmaj7 Fmaj7')}`, loud: 0.36 },
            { by: 'sub', line: 'F1*5 . . . | F1*3 . . . . . | F1*5 . . . | E1*5 . . . | Bb1*5 . . . | Bb1*3 . . . . . | A1*5 . . . | G1*5 . . . | F1*7 . | G1*7 . | F1*7 . | C2*7 . | F1*5 . . . | E1*5 . . . | F1*5 . . . | F1*3 . . . . .', loud: 0.5 },
            { by: 'boom', line: 'x . . . . x . . | x . . . . . . .', loud: 0.42 },
            { by: 'rim', line: '. . . . x . . .', loud: 0.36, pan: 0.15 },
            { by: 'tape', line: '. . x . . . x .', loud: 0.28, pan: -0.2 },
            { by: 'oohs', line: `${rest(64)} | E4*4, D4*4, | F4*3, D4, E4*4, | E4*8, | E4*7, . | ${rest(32)}`, loud: 0.5, pan: 0.1 },
            { by: 'crystal', line: `${rest(64)} | . . . . . . . . | . . . . G5 B5 C6*2 | . . . . . . . . | . . C5 E5 G5 B5 E6*2 | ${rest(32)}`, loud: 0.26, pan: -0.4 },
          ],
          close: [
            { by: 'rhodes', line: 'A4 C5 B4*2 G4*2, E5*2 | D5*3, B4, C5*4,', loud: 1 },
            { by: 'warm', line: 'E3+A3+C4*8 | F3+B3+D4*4 E3+G3+C4*4', loud: 0.42 },
            { by: 'sub', line: 'F1*7 . | G1*4 C2*4', loud: 0.6 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A lute, on a wall, by somebody who’s meant to be guarding it. When the tune gets to the end there are three viols and a harp, and then he looks at his boots.',
      band: () => {
        const roll = (chords: string) => comp(chords, 'b 1 2 3 2 3 1 2 |', { mid: 'A4', low: 'F2' });
        return {
          step: 0.292,
          bar: 8,
          beat: 2,
          open: [
            { by: 'lute', line: `${some} | ${most}`, loud: 1.1, pan: -0.1 },
            { by: 'gamba', line: 'F2*8, | F2*5, . . . | F2*8, | E2*5, . . .', loud: 0.55, pan: 0.15 },
          ],
          body: andThen([
            { by: 'lute', line: `${hardly} | ${most} | A2*8, | E3 B3 E4 G4*2, . . . | ${all} | ${hardly} | ${rest(16)}`, loud: 0.9, pan: -0.1 },
            { by: 'gamba', line: 'F2*8, | F2*5, . . . | F2*8, | D2*5, . . . | A2*8, | E2*8, | F2*8, | G2*8, | F2*8, | C3*8, | F2*8, | F2*5, . . . | D2*8, | E2*8,', loud: 0.48, pan: 0.15 },
            { by: 'viols', line: `${rest(48)} | A3+C4+E4*8, | G3+B3+D4*4, G3+C4+E4*4, | F3+A3+C4*4, A3+C4+F4*4, | G3+C4+E4*8, | ${rest(32)}`, loud: 0.5 },
            { by: 'harp', line: `${rest(48)} | ${roll('F G F C')} ${rest(32)}`, loud: 0.4, pan: 0.35 },
            { by: 'tenor', line: `${rest(80)} | ${rest(16)} | A4*5, G4, F4*2, | G4*7, .`.replace(`${rest(80)} | ${rest(16)}`, rest(96)), loud: 0.42, pan: -0.35 },
            { by: 'finger', line: `${rest(16)} | x . . . x . . . | . . . . . . . . | x . . . x . x . | x . . . x . . . | ${again('x . . x x . x . |', 4)} ${rest(16)} | x . . . x . x . | x . . . . . . .`, loud: 0.32, pan: 0.3 },
          ], [
            { by: 'lute', line: fiddling, loud: 0.62, pan: -0.1 },
            { by: 'viol', line: elsewhere, loud: 0.6, pan: 0.2 },
            { by: 'gamba', line: 'D2*8, | A2*8, | F2*8, | C3*8, | D2*8, | G2*7, .', loud: 0.45, pan: 0.15 },
            { by: 'harp', line: roll('Dm Am F C Dm G'), loud: 0.34, pan: 0.35 },
            { by: 'finger', line: 'x . . . x . x .', loud: 0.3, pan: 0.3 },
          ]),
          close: [
            { by: 'lute', line: 'A4 C5 B4*2 G4*2 E5*2 | D5*3 B4 C5*4', loud: 1.05, pan: -0.1 },
            { by: 'gamba', line: 'F2*8, | G2*4, C2*4,', loud: 0.55, pan: 0.15 },
            { by: 'viols', line: 'A3+C4+E4*8, | G3+B3+F4*4, G3+C4+E4*4,', loud: 0.45 },
          ],
        };
      },
    },
    eldritch: {
      how: 'When it wanders off, something under the floorboards has a go at the end. It’s not bad. Nobody’s going to say so.',
      band: () => {
        const under = 'E3*2 D3*2 C3*4';
        return {
          step: 0.286,
          bar: 8,
          beat: 2,
          open: [
            { by: 'nylon', line: `${some} | ${most}`, loud: 1.1, pan: -0.1 },
            { by: 'cello', line: 'F2*8, | E2*6, . . | D3*8, | G2*6, . .', loud: 0.5, pan: 0.15 },
            { by: 'sunk', line: `${rest(24)} | B2*2 A2*2 G2*4`, loud: 0.8, pan: 0.3 },
          ],
          body: [
            { by: 'nylon', line: `${hardly} | ${most} | ${some} | ${all} | ${rest(8)} | ${hardly} | ${some}`, loud: 0.9, pan: -0.1 },
            { by: 'sunk', line: `${rest(8)} | ${under} | ${rest(8)} | B2*2 A2*2 G2*4 | ${rest(8)} | A2*2 B2*2 E3*4 | ${rest(40)} | ${rest(6)} G3*2 | ${under} | ${rest(8)} | B2*2 D3*2 E3*4`, loud: 0.72, pan: 0.3 },
            { by: 'cello', line: 'F2*8, | C3*8, | D3*8, | G2*8, | A2*8, | E2*8, | F2*8, | G2*8, | F2*8, | C3*8, | C3*6, . . | F2*8, | C3*8, | A2*8, | E2*6, . .', loud: 0.45, pan: 0.15 },
            // It's got to the end by itself, so everybody very quietly comes and stands behind it.
            { by: 'harmonium', line: `${rest(48)} | A3+C4+E4*8, | G3+B3+D4*4, G3+C4+E4*4, | A3+C4+F4*8, | G3+C4+E4*8, | ${rest(40)}`, loud: 0.42 },
            { by: 'glassy', line: `${rest(48)} | E5*8, | G5*8, | F5*8, | E5*8, | ${rest(40)}`, loud: 0.3, pan: -0.35 },
            { by: 'clock', line: `x . . . x . . .`, loud: 0.26, pan: 0.45 },
          ],
          close: [
            { by: 'nylon', line: 'A4 C5 B4*2 G4*2 E5*2 | D5*3 B4 C5*4', loud: 1.05, pan: -0.1 },
            { by: 'cello', line: 'F2*8, | G2*4, C3*4,', loud: 0.5, pan: 0.15 },
            { by: 'sunk', line: `${rest(8)} | . . . . C3+E3*4`, loud: 0.7, pan: 0.3 },
          ],
        };
      },
    },
  },
};
