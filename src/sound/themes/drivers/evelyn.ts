import type { Theme } from '../theme.ts';
import { comp, rest, shift } from '../write.ts';

/** Six notes, on their way out of the door. */
const OUT = 'G4*2 A4 B4 D5*2 B4*2 | E5*6 . .';
/** The same six, coming the other way. */
const BACK = 'E5*2 B4 D5 B4*2 A4*2 | G4*6 . .';
/** How far down the shelf is, each time she comes back in. */
const SHELVES = [0, -2, -4] as const;

const trips = (out: (down: number) => string, back: (down: number) => string): string => SHELVES.map((down) => `${out(down)} | ${back(down - 2)}`).join(' | ');

export const theme: Theme = {
  id: 'evelyn',
  motif: OUT,
  idea: 'Six tidy notes, on their way out. Then the same six the other way round, on their way back, a bit lower down each time and with their shoes wet. It’s never in a hurry.',
  cities: {
    eldritch: {
      how: 'A clarinet goes out in sensible shoes. A wet piano comes back, one shelf lower, carrying them. Near the end the two of them pass on the stairs, and neither of them says anything.',
      band: () => {
        const tidy = (chords: string) => comp(chords, "b' . x' . f' . x' . |", { mid: 'B3', low: 'E2', size: 2 }).replace(/ \|$/, '');
        const damp = (chords: string) => comp(chords, 'x*8, |', { mid: 'B3', size: 3 }).replace(/ \|$/, '');
        const going = (down: number) => shift(tidy('G C'), down);
        const coming = (down: number) => shift(damp('Em7 G'), down);
        const stamp = '. . x . . . x . | . . x . . . X .';
        return {
          step: 0.236,
          bar: 8,
          beat: 2,
          open: [
            { by: 'clarinet', line: `${OUT} | ${rest(16)}`, loud: 1, pan: -0.15 },
            { by: 'pizz', line: `${tidy('G C')} | ${rest(16)}`, loud: 0.72, pan: 0.25 },
            { by: 'wood', line: `${stamp} | ${rest(16)}`, loud: 0.32, pan: 0.4 },
            { by: 'sunk', line: `${rest(16)} | ${shift(BACK, -2)}`, loud: 1.05, pan: 0.15 },
            { by: 'harmonium', line: `${rest(16)} | ${coming(-2)}`, loud: 0.42, pan: -0.25 },
            { by: 'viol', line: `${rest(16)} | D2*8, | F2*8,`, loud: 0.5 },
            { by: 'tide', line: `${rest(16)} | x ${rest(15)}`, loud: 0.5, pan: -0.3 },
          ],
          body: [
            { by: 'clarinet', line: `${trips((down) => shift(OUT, down), () => rest(16))} | ${rest(32)} | ${OUT} | ${shift(OUT, -2)}`, loud: 0.78, pan: -0.15 },
            { by: 'sunk', line: `${trips(() => rest(16), (down) => shift(BACK, down))} | ${rest(32)} | ${BACK} | ${shift(BACK, -2)}`, loud: 0.85, pan: 0.15 },
            { by: 'pizz', line: `${trips(going, () => rest(16))} | ${comp('Bbm7 Eb7 Am7 D7', "b' 1' 2' 3' f' 3' 2' 1' |", { mid: 'B3', low: 'E2', size: 3 })} ${tidy('G C F Bb')}`, loud: 0.55, pan: 0.25 },
            { by: 'harmonium', line: `${trips(() => rest(16), coming)} | ${damp('Bbm7 Eb7 Am7 D7')} | ${damp('G C F Bb')}`, loud: 0.34, pan: -0.25 },
            // Somebody at the next desk has noticed.
            { by: 'oboe', line: `${rest(96)} | Db5*6 Bb4*2 | Db5*4 C5*4 | C5*6 A4*2 | C5*4 A4*4 | ${rest(32)}`, loud: 0.56, pan: -0.4 },
            { by: 'viol', line: `${trips(() => rest(16), (down) => shift('E2*8, | G2*8,', down))} | Bb2*8, | Eb2*8, | A2*8, | D2*8, | G2*8, | C3*8, | F2*8, | Bb2*8,`, loud: 0.42 },
            { by: 'wood', line: `${trips(() => stamp, () => rest(16))} | ${stamp} | ${stamp} | ${stamp} | ${stamp}`, loud: 0.26, pan: 0.4 },
            { by: 'tide', line: `${trips(() => rest(16), () => `x ${rest(15)}`)} | ${rest(32)} | x ${rest(31)}`, loud: 0.36, pan: -0.3 },
          ],
          close: [
            { by: 'clarinet', line: `${OUT.replace('E5*6 . .', 'E5*2 D5*6')}`, loud: 1, pan: -0.15 },
            { by: 'sunk', line: `${rest(8)} | . . B4 A4 G4*4`, loud: 0.95, pan: 0.15 },
            { by: 'pizz', line: "G2' . B3+D4' . D3' . B3+D4' . | C3' . D3' . G2*4", loud: 0.72, pan: 0.25 },
            { by: 'harmonium', line: 'B3+D4*8, | E3+G3+C4*2, F#3+A3+C4*2, D3+G3+B3*4,', loud: 0.4, pan: -0.25 },
            { by: 'wood', line: '. . x . . . x . | . . x . X . . .', loud: 0.32, pan: 0.4 },
          ],
        };
      },
    },
  },
};
