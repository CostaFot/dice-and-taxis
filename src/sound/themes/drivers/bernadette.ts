import type { Theme } from '../theme.ts';
import { again, andThen, rest, shift } from '../write.ts';

/** One note for each number, all the way to ten. */
const ten = 'D4*2 E4*2 F#4*2 A4*2 B4*2 A4*2 F#4*2 E4*2 D4*4';
/** And a day when it's only seven. */
const seven = 'D4*2 E4*2 F#4*2 A4*2 B4*2 A4*2 F#4*2';
const nearly = 'D4*2 E4*2 F#4*2 A4*2 D5*2 B4*2 A4*2 F#4*2 E4*4';

export const theme: Theme = {
  id: 'bernadette',
  motif: ten,
  idea: 'A calm, even phrase that’s ten beats long, because she’s counting. Something’s coming up from underneath while she does it. Mostly she gets to ten. Once she gets to seven.',
  cities: {
    normal: {
      how: 'A felt piano and a cello being very sensible. A bassoon and a drum are the other thing.',
      band: () => {
        return {
          step: 0.238,
          bar: 20,
          beat: 2,
          open: [
            { by: 'felt', line: ten, loud: 1.05, pan: -0.1 },
            { by: 'cello', line: 'D3*8, A2*8, D3*4,', loud: 0.55, pan: 0.2 },
          ],
          body: andThen([
            // Ten, ten, seven, what happened then, a breath, and from the top.
            { by: 'felt', line: `${ten} ${nearly} ${seven} ${rest(14)} ${rest(12)} ${ten} ${ten}`, loud: 0.85, pan: -0.1 },
            { by: 'cello', line: `${rest(20)} A3*6, B3*6, C#4*4, A3*4, F#3*4, G3*4, A3*6, ${rest(26)} D3*8, G3*8, F#3*4, B3*6, G3*6, A3*4, F#3*4,`, loud: 0.6, pan: 0.2 },
            { by: 'upright', line: `D2*8 G2*8 D2*4 B2*6 G2*6 A2*8 D2*4 G2*4 E2*6 ${rest(26)} D2*8 G2*8 D2*4 B2*6 G2*6 A2*4 D2*4`, loud: 0.6 },
            { by: 'bassoon', line: `${rest(20)} ${rest(20)} {0.35>1.25} F2*2 F#2*2 G2*2 Ab2*2 A2*2 Bb2*2 B2*2 {1} C3' C3' . C3' F#2*2! . C3' . F#2*3! . . ${rest(12)} ${rest(12)} D2*8, ${rest(20)}`, loud: 0.8, pan: 0.3 },
            { by: 'thump', line: `${rest(40)} {0.3>1.1} x . x . x . x . x x x x x x {1} X X . X X . . X . X . . . . ${rest(12)} ${rest(40)}`, loud: 0.8 },
            { by: 'trombone', line: `${rest(54)} F#3' F#3' . F#3' C3*2! . F#3' . C3*3! . . ${rest(12)} ${rest(40)}`, loud: 0.7, pan: -0.3 },
            { by: 'crash', line: `${rest(54)} X ${rest(13)} ${rest(12)} ${rest(40)}`, loud: 0.4 },
            { by: 'clarinet', line: `${rest(80)} ${rest(20)} F#4*6, G4*8, F#4*2, E4*4,`, loud: 0.42, pan: 0.1 },
          ], [
            // The cello counts for her, so that she can look out of the window. Then everybody breathes out.
            { by: 'cello', line: `${shift(ten, -12)} ${shift(nearly, -12)} ${rest(20)}`, loud: 0.76, pan: 0.2 },
            { by: 'felt', line: `F#4+A4*8, D4+B4*8, F#4+A4*4, F#4+D5*6, D4+B4*6, E4+C#5*8, D4+A4*10, ${rest(10)}`, loud: 0.5, pan: -0.1 },
            { by: 'upright', line: `D2*8 G2*8 D2*4 B2*6 G2*6 A2*8 D2*8 ${rest(12)}`, loud: 0.6 },
            { by: 'clarinet', line: `${rest(36)} {0.6} F#4*4, {1} E4*4, F#4*8, ${rest(8)}`, loud: 0.42, pan: 0.1 },
          ]),
          close: [
            { by: 'felt', line: 'B4*2 A4*2 F#4*2 E4*2 D4*8', loud: 1, pan: -0.1 },
            { by: 'cello', line: 'G3*4, A3*4, F#3*8,', loud: 0.6, pan: 0.2 },
            { by: 'upright', line: 'G2*4 A2*4 D2*8', loud: 0.7 },
          ],
        };
      },
    },
    future: {
      how: 'A breathing exercise from an app, with a very soft voice. The bass under it’s from something else entirely, and it’s getting closer.',
      band: () => ({
        step: 0.238,
        bar: 20,
        beat: 2,
        open: [
          { by: 'rhodes', line: ten, loud: 1.05, pan: -0.1 },
          { by: 'glassy', line: 'D3+A3+E4*20', loud: 0.45 },
          { by: 'chimes', line: `D6*2, ${rest(18)}`, loud: 0.28, pan: 0.4 },
        ],
        body: andThen([
          { by: 'rhodes', line: `${ten} ${nearly} ${seven} ${rest(26)} ${ten} ${ten}`, loud: 0.82, pan: -0.1 },
          { by: 'glassy', line: `D3+A3+E4*20 G3+B3+F#4*12 A3+C#4+E4*8 G3+B3+D4*14 ${rest(14)} D3+A3+E4*12 D3+A3+F#4*20 G3+B3+F#4*12 D3+A3+F#4*8`, loud: 0.4 },
          { by: 'chimes', line: `D6*2, ${rest(18)} D6*2, ${rest(18)} D6*2, ${rest(12)} ${rest(26)} D6*2, ${rest(18)} D6*2, ${rest(18)}`, loud: 0.24, pan: 0.4 },
          { by: 'reese', line: `${rest(20)} ${rest(8)} {0.15>0.4} D1*12 {0.45>1.2} F1*2 F#1*2 G1*2 Ab1*2 A1*2 Bb1*2 B1*2 {1} C2' C2' . C2' F#1*2! . C2' . F#1*3! . . ${rest(12)} ${rest(40)}`, loud: 0.9 },
          { by: 'sub', line: `D2*8 G1*8 D2*4 B1*6 G1*6 A1*8 ${rest(40)} D2*8 G1*8 D2*4 B1*6 G1*6 A1*4 D2*4`, loud: 0.55 },
          { by: 'punch', line: `${rest(40)} ${rest(14)} X X . X X . . X . X . . . . ${rest(52)}`, loud: 0.8 },
          { by: 'stab', line: `${rest(54)} F#3+C4+F4' F#3+C4+F4' . F#3+C4+F4' C3+F#3+B3*2! . F#3+C4+F4' . C3+F#3+B3*3! . . ${rest(52)}`, loud: 0.7 },
          { by: 'hush', line: `${rest(20)} ${rest(20)} {0.4>1} ${again('x', 14)} {1} ${rest(14)} ${rest(52)}`, loud: 0.45, pan: -0.3 },
        ], [
          // “Well done. Let’s do one more together.”
          { by: 'oohs', line: `${ten} ${nearly} ${rest(20)}`, loud: 0.7, pan: 0.1 },
          { by: 'rhodes', line: `F#4+A4*8, D4+B4*8, F#4+A4*4, F#4+D5*6, D4+B4*6, E4+C#5*8, D4+A4*10, ${rest(10)}`, loud: 0.46, pan: -0.1 },
          { by: 'glassy', line: `D3+A3+E4*20 G3+B3+F#4*12 A3+C#4+E4*8 D3+A3+F#4*14 ${rest(6)}`, loud: 0.4 },
          { by: 'sub', line: `D2*8 G1*8 D2*4 B1*6 G1*6 A1*8 D2*8 ${rest(12)}`, loud: 0.55 },
          { by: 'chimes', line: `D6*2, ${rest(18)}`, loud: 0.24, pan: 0.4 },
        ]),
        close: [
          { by: 'rhodes', line: 'B4*2 A4*2 F#4*2 E4*2 D4*8', loud: 1, pan: -0.1 },
          { by: 'glassy', line: 'G3+B3+E4*8 D3+A3+F#4*8', loud: 0.45 },
          { by: 'sub', line: 'G1*4 A1*4 D2*8', loud: 0.65 },
          { by: 'chimes', line: `${rest(8)} D6*2, ${rest(6)}`, loud: 0.28, pan: 0.4 },
        ],
      }),
    },
    fantasy: {
      how: 'Nuns at the back, breathing in the right places. Whatever’s in the crypt has got a shawm.',
      band: () => ({
        step: 0.25,
        bar: 20,
        beat: 2,
        open: [
          { by: 'women', line: ten, loud: 1.05 },
          { by: 'harp', line: 'D3*8 A2*8 D3*4', loud: 0.55, pan: 0.3 },
        ],
        body: andThen([
          { by: 'women', line: `${ten} ${rest(20)} ${seven} ${rest(26)} ${ten} ${rest(20)}`, loud: 0.85 },
          { by: 'tenor', line: `${rest(20)} ${nearly} ${rest(40)} ${rest(20)} ${ten}`, loud: 0.8, pan: -0.15 },
          { by: 'harp', line: `D3 A3 D4 A3 F#3 A3 D4 A3 G2 D3 G3 D3 B2 D3 G3 D3 D3 A3 D4 A3 B2 F#3 B3 F#3 B2 F#3 G2 D3 G3 D3 G2 D3 A2 E3 A3 E3 C#3 E3 A3 E3 ${rest(40)} D3 A3 D4 A3 F#3 A3 D4 A3 G2 D3 G3 D3 B2 D3 G3 D3 D3 A3 D4 A3 B2 F#3 B3 F#3 B2 F#3 G2 D3 G3 D3 G2 D3 A2 E3 A3 E3 D3*4`, loud: 0.42, pan: 0.3 },
          { by: 'viols', line: `${rest(20)} D3+F#3+B3*6, D3+G3+B3*6, C#3+E3+A3*8, D3+G3+B3*14, ${rest(14)} ${rest(12)} D3+F#3+A3*8, D3+G3+B3*8, D3+F#3+A3*4, D3+F#3+B3*6, D3+G3+B3*6, C#3+E3+A3*4, D3+F#3+A3*4,`, loud: 0.42 },
          { by: 'shawm', line: `${rest(54)} F#4' F#4' . F#4' C4*2! . F#4' . C4*3! . . ${rest(12)} ${rest(40)}`, loud: 0.7, pan: 0.2 },
          { by: 'crumhorn', line: `${rest(40)} {0.3>1.2} F3*2 F#3*2 G3*2 Ab3*2 A3*2 Bb3*2 B3*2 {1} C4' C4' . C4' F#3*2! . C4' . F#3*3! . . ${rest(52)}`, loud: 0.75, pan: -0.25 },
          { by: 'war', line: `${rest(40)} {0.25>1} x . x . x . x . x x x x x x {1} X X . X X . . X . X . . . . ${rest(52)}`, loud: 0.8 },
        ], [
          // A lute, by the door, doing it with them. Nobody's asked it to.
          { by: 'lute', line: `${ten} ${nearly} D4*4, A3*4, D3*2, ${rest(10)}`, loud: 0.85, pan: -0.15 },
          { by: 'women', line: `F#4+A4*8, D4+B4*8, F#4+A4*4, F#4+D5*6, D4+B4*6, E4+C#5*8, D4+A4*12, ${rest(8)}`, loud: 0.42 },
          { by: 'harp', line: `D3*8 G2*8 D3*4 B2*6 G2*6 A2*8 D2*8 ${rest(12)}`, loud: 0.5, pan: 0.3 },
        ]),
        close: [
          { by: 'women', line: 'B4*2 A4*2 F#4*2 E4*2 D4*8', loud: 1 },
          { by: 'harp', line: 'G2 D3 G3 D3 A2 E3 A3 E3 D2+A2+D3+F#3+A3+D4*8', loud: 0.6, pan: 0.3 },
          { by: 'viols', line: 'D3+G3+B3*4, C#3+E3+A3*4, D3+F#3+A3*8,', loud: 0.45 },
        ],
      }),
    },
    eldritch: {
      how: 'She’s counting fathoms, and there’s a bell on the rope. Something comes up it, has a look round, and goes back down.',
      band: () => {
        const under = 'D3+F#3+A3*8, D3+G3+B3*8, D3+F#3+A3*4,';
        const nearlyUnder = 'D3+F#3+A3*8, D3+G3+B3*4, C#3+E3+A3*8,';
        const rope = 'D4*8, B3*8, D4*4,';
        const nearlyRope = 'D4*8, B3*4, A3*8,';
        return {
          step: 0.252,
          bar: 20,
          beat: 2,
          open: [
            { by: 'harmonium', line: ten, loud: 1.05 },
            { by: 'buoy', line: rope, loud: 0.45, pan: 0.35 },
            { by: 'tide', line: `x ${rest(19)}`, loud: 0.4, pan: -0.3 },
          ],
          body: [
            { by: 'harmonium', line: `${ten} | ${nearly} | {0.6} ${ten} {1} | ${seven} ${rest(6)} | ${rest(20)} | ${ten} | ${nearly} | ${ten}`, loud: 0.82 },
            { by: 'buoy', line: `${rope} | ${nearlyRope} | ${rest(60)} | ${rope} | ${nearlyRope} | ${rope}`, loud: 0.36, pan: 0.35 },
            // Up, a look, and down again.
            { by: 'bassClarinet', line: `${rest(40)} | {0.3>1.1} D2*2 Eb2*2 E2*2 F2*2 F#2*2 G2*2 Ab2*2 A2*2 Bb2*2 B2*2 | {1.1} C3*2 C#3*2 D3*6 .*4 F#3' . A3' . F#3' . | {1>0.3} D3*2 C#3*2 C3*2 B2*2 Bb2*2 A2*2 Ab2*2 G2*2 F#2*2 D2*2 | {1} ${rest(60)}`, loud: 0.85, pan: -0.2 },
            { by: 'humming', line: `${rest(20)} | ${nearlyUnder} | ${rest(60)} | ${under} | ${nearlyUnder} | ${under}`, loud: 0.38 },
            { by: 'viol', line: `D3*4 A2*4 G2*4 B2*4 D3*4 | D3*4 A2*4 G2*4 A2*4 A2*4 | ${rest(60)} | D3*4 A2*4 G2*4 B2*4 D3*4 | D3*4 A2*4 G2*4 A2*4 A2*4 | D3*4 A2*4 G2*4 B2*4 D3*4`, loud: 0.5, pan: 0.15 },
            { by: 'tide', line: `x ${rest(19)}`, loud: 0.3, pan: -0.3 },
          ],
          close: [
            { by: 'harmonium', line: 'B4*2 A4*2 F#4*2 E4*2 D4*12', loud: 1 },
            { by: 'buoy', line: `${rest(8)} D4*12`, loud: 0.62, pan: 0.35 },
            { by: 'humming', line: 'D3+G3+B3*4, C#3+E3+A3*4, D3+F#3+A3*12,', loud: 0.45 },
            { by: 'viol', line: 'G2*4 A2*4 D2*12', loud: 0.55, pan: 0.15 },
          ],
        };
      },
    },
  },
};
