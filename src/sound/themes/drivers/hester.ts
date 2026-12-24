import type { Theme } from '../theme.ts';
import { comp, rest } from '../write.ts';

/** Five in a bar, because four's for wizards. Three chops, and a look. */
const CHOP = "D4'! D4'! F4'! G4 D4 | A4'! G4'! F4*2 . | D4'! D4'! F4'! G4 A4 | G4'! F4'! D4*2 .";
const SAID = "A4'! A4'! C5'! D5 A4 | C5'! A4'! G4*2 . | F4'! F4'! G4'! A4 G4 | F4'! E4'! D4*2 .";
/** The side effect. It wasn't meant to do that. */
const TURNIPS = "D5 F#5 A5 B5 A5 | F#5 A5 D6*2 . | E5 G5 B5 D6 B5 | A5*4 .";
const STILL = "F4*3 G4*2 | A4*3 D4*2 | Bb4*3 A4*2 | G4*4 . | F4*3 G4*2 | A4*3 C5*2 | Bb4 A4 G4 F4 E4 | D4*4 .";

export const theme: Theme = {
  id: 'hester',
  motif: "D4'! D4'! F4'! G4 D4 | A4'! G4'! F4*2",
  idea: 'Three blunt chops and a look, in five, over and over. It’s a practical tune and it works. Every so often something grows out of the end of it, and it isn’t sorry.',
  cities: {
    fantasy: {
      how: 'Fiddle, hurdy-gurdy and a pot being hit with a spoon. No choir, no bells, no fuss. Then a harp and a whistle come up through the floorboards, in the wrong key, smelling faintly of turnips.',
      band: () => {
        const chop = (chords: string) => comp(chords, "bx!' x' x!' f x' |", { mid: 'F3', low: 'D2', size: 3 });
        const grow = (chords: string) => comp(chords, 'b 1 2 3 2 |', { mid: 'F#4', low: 'D3', size: 3 });
        const pot = 'X . x . x | X . x X .';
        const feet = 'X . . X . | X . . X x';
        return {
          step: 0.183,
          bar: 5,
          beat: 5,
          open: [
            { by: 'fiddle', line: CHOP, loud: 1.05, pan: -0.1 },
            { by: 'hurdy', line: chop('Dm Dm Bb Dm'), loud: 0.52, pan: 0.3 },
            { by: 'spoons', line: `${rest(10)} | X . x . x | X . x X .`, loud: 0.5, pan: 0.35 },
            { by: 'frame', line: feet, loud: 0.62 },
          ],
          body: [
            { by: 'fiddle', line: `${SAID} | ${CHOP} | ${rest(20)} | ${CHOP} | ${rest(40)} | ${SAID} | ${rest(20)} | ${CHOP} | ${SAID}`, loud: 0.76, pan: -0.1 },
            { by: 'bassoon', line: `${rest(20)} | ${CHOP.replace(/4/g, '3').replace(/A3/g, 'A2').replace(/G3/g, 'G3')} | ${rest(20)} | ${rest(20)} | ${rest(40)} | ${rest(20)} | ${rest(20)} | ${rest(20)} | ${rest(20)}`, loud: 0.5, pan: 0.2 },
            { by: 'hurdy', line: `${chop('Dm C Bb Dm Dm Dm Bb Dm')} ${rest(20)} | ${chop('Dm Dm Bb Dm')} ${rest(40)} | ${chop('Dm C Bb Dm')} ${rest(20)} | ${chop('Dm Dm Bb Dm Dm C Bb Dm')}`.replace(/ \|$/, ''), loud: 0.43, pan: 0.3 },
            // Up through the floor.
            { by: 'harp', line: `${rest(40)} | ${grow('D D Em A')} ${rest(20)} | ${rest(40)} | ${rest(20)} | ${grow('D D Em A')} ${rest(40)}`, loud: 0.6, pan: -0.35 },
            { by: 'whistle', line: `${rest(40)} | ${TURNIPS} | ${rest(20)} | ${rest(40)} | ${rest(20)} | ${TURNIPS} | ${rest(40)}`, loud: 0.5, pan: 0.1 },
            // When she's listening to something, everybody else shuts up as well.
            { by: 'viol', line: `${rest(80)} | ${STILL} | ${rest(80)}`, loud: 0.72, pan: -0.05 },
            { by: 'gamba', line: `D2*5, | D2*5, | Bb2*5, | D2*5, | D2*5, | D2*5, | Bb2*5, | D2*5, | D3*5, | D3*5, | E3*5, | A2*5, | D2*5, | D2*5, | Bb2*5, | D2*5, | D3*5, | D3*5, | G2*5, | C3*5, | D3*5, | A2*5, | G2*5, | D3*5, | D2*5, | C3*5, | Bb2*5, | D2*5, | D3*5, | D3*5, | E3*5, | A2*5, | D2*5, | D2*5, | Bb2*5, | D2*5, | D2*5, | C3*5, | Bb2*5, | D2*5,`, loud: 0.42 },
            { by: 'spoons', line: `${pot} | ${pot} | ${pot} | ${pot} | ${rest(20)} | ${pot} | ${pot} | ${rest(40)} | ${pot} | ${pot} | ${rest(20)} | ${pot} | ${pot} | ${pot} | ${pot}`, loud: 0.4, pan: 0.35 },
            { by: 'frame', line: `${feet} | ${feet} | ${feet} | ${feet} | X . . . . | ${rest(15)} | ${feet} | ${feet} | ${rest(40)} | ${feet} | ${feet} | X . . . . | ${rest(15)} | ${feet} | ${feet} | ${feet} | ${feet}`, loud: 0.5 },
          ],
          close: [
            { by: 'fiddle', line: "A4'! A4'! C5'! D5 A4 | C5'! A4'! G4 F4 E4 | D4'! D4'! D4*3!", loud: 1.05, pan: -0.1 },
            { by: 'hurdy', line: `${chop('Dm Bb')} D3+A3+D4'! D3+A3+D4'! D3+A3+D4*3!`, loud: 0.52, pan: 0.3 },
            { by: 'gamba', line: 'D2*5, | Bb2*5, | D2*5,', loud: 0.5 },
            { by: 'spoons', line: 'X . x . x | X . x X . | X X X . .', loud: 0.5, pan: 0.35 },
            { by: 'frame', line: 'X . . X . | X . . X x | X X X . .', loud: 0.62 },
          ],
        };
      },
    },
  },
};
