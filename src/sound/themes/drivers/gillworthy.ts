import type { Theme } from '../theme.ts';
import { comp, rest, shift } from '../write.ts';

/** He plays it to you. He lets the last note be wrong, to see if anybody notices. */
const SAID = "D4*2 F#4' A4' B4*2 A4' . | G4*2 E4' F4' . . . .";
/** Nobody did. So this is how it goes. */
const PUT_RIGHT = "D4*2 F#4' A4' C#5^B4*2 A4' . | G4*2 E4' F#4' D4*2! . .";
/** Somebody at the back, who only likes the tune. */
const WHISTLED = 'D5*3 F#5 A5 B5*2 A5 | G5*3 E5 D5*3~ .';
const LECTURE = "B3*2 D4' F#4' B4*2 A4' . | G4*2 B4' D5' E5*3 . | E4*2 G4' B4' D5*2 C#5' . | A4' B4' C#5' D5' E5*2~ C#5' .";

export const theme: Theme = {
  id: 'gillworthy',
  motif: `${SAID} | ${PUT_RIGHT}`,
  idea: 'He plays you something, and then he plays it again, correctly. Anybody who joins in gets put right as well. By the end he’s nearly enjoying himself, and he’d like that left out of the notes.',
  cities: {
    eldritch: {
      how: 'A bassoon gives the lecture and a harpsichord turns the pages. A saw at the back only wants to whistle it. It gets corrected twice, and then the bassoon gives up and goes along with it.',
      band: () => {
        const desk = (chords: string) => comp(chords, "b' . x' .", { mid: 'A3', low: 'D2', size: 3 });
        const stroll = (chords: string) => comp(chords, "b' x, f' x,", { mid: 'A3', low: 'D2', size: 3 });
        const point = 'D D Em7 A7 D D A7 D';
        // It gets a tick.
        const marked = `${rest(24)} | . . . . . x X .`;
        const silence = `${rest(8)} | . . . . . . x . | ${rest(16)}`;
        return {
          step: 0.226,
          bar: 8,
          beat: 2,
          open: [
            { by: 'bassoon', line: `${SAID} | ${PUT_RIGHT}`, loud: 1.05, pan: -0.1 },
            { by: 'spinet', line: desk(point), loud: 0.5, pan: 0.25 },
            { by: 'pen', line: marked, loud: 0.8, pan: 0.35 },
            { by: 'drip', line: silence, loud: 0.45, pan: -0.45 },
            { by: 'harmonium', line: 'D3+A3*8, | E3+B3*4, . . . . | D3+A3*8, | A2+E3*4, D3+A3*2, . .', loud: 0.3, pan: -0.2 },
          ],
          body: [
            { by: 'bassoon', line: `${SAID} | ${PUT_RIGHT} | ${shift(SAID, 5)} | ${shift(PUT_RIGHT, 5)} | ${rest(16)} | ${PUT_RIGHT} | ${rest(16)} | ${shift(PUT_RIGHT, 5)} | ${LECTURE} | ${shift(WHISTLED, -12)} | ${shift(WHISTLED, -12)}`, loud: 0.8, pan: -0.1 },
            { by: 'saw', line: `${rest(64)} | ${WHISTLED} | ${rest(16)} | ${shift(WHISTLED, 5)} | ${rest(16)} | ${rest(32)} | ${WHISTLED} | ${WHISTLED}`, loud: 0.62, pan: 0.4 },
            { by: 'spinet', line: `${desk(point)} | ${desk('G G Am7 D7 G G D7 G')} | ${stroll('D D Em7 D')} | ${desk('D D A7 D')} | ${stroll('G G Am7 G')} | ${desk('G G D7 G')} | ${desk('Bm Bm G G Em7 Em7 A7 A7')} | ${stroll('D D Em7 D D D Em7 D')}`, loud: 0.42, pan: 0.25 },
            { by: 'viol', line: `${rest(64)} | D3*4, A2*4, | E3*4, D3*4, | ${rest(16)} | G2*4, D3*4, | A2*4, G2*4, | ${rest(16)} | B2*8, | G2*8, | E2*8, | A2*8, | D3*4, A2*4, | E3*4, D3*4, | D3*4, A2*4, | E3*4, D3*4,`, loud: 0.45 },
            { by: 'harmonium', line: `D3+A3*8, | E3+B3*4, . . . . | D3+A3*8, | A2+E3*4, D3+A3*2, . . | G3+D4*8, | A3+E4*4, . . . . | G3+D4*8, | D3+A3*4, G3+D4*2, . . | ${rest(64)} | B2+F#3*8, | G3+D4*8, | E3+B3*8, | A2+E3*8, | F#3+A3*8, | G3+B3*4, F#3+A3*4, | F#3+A3*8, | G3+B3*4, F#3+A3*4,`, loud: 0.28, pan: -0.2 },
            { by: 'pen', line: `${marked} | ${marked} | ${marked} | ${marked} | ${rest(64)}`, loud: 0.65, pan: 0.35 },
            { by: 'drip', line: `${silence} | ${silence} | ${rest(96)} | . . . . . . . . | . . . . . . x . | . . . . . . . . | . . . . . . x x`, loud: 0.4, pan: -0.45 },
          ],
          close: [
            { by: 'bassoon', line: "D4*2 F#4' A4' B4*2 A4' . | G4*2 E4' C#4' D4*4", loud: 1.05, pan: -0.1 },
            { by: 'spinet', line: `${desk('D D')} | ${desk('A7')} D2+A3+D4+F#4*4`, loud: 0.5, pan: 0.25 },
            { by: 'harmonium', line: 'D3+A3*8, | A2+E3*4, D3+A3*4,', loud: 0.32, pan: -0.2 },
            // It got the last word.
            { by: 'saw', line: `${rest(8)} | . . . . . F#5*3~`, loud: 0.5, pan: 0.4 },
            { by: 'pen', line: `${rest(8)} | . . . . . . . X`, loud: 0.7, pan: 0.35 },
          ],
        };
      },
    },
  },
};
