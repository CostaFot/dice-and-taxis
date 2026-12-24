import type { Theme } from '../theme.ts';
import { again, comp, rest, shift, slow } from '../write.ts';

/** A hat coming off, a stroll, one cold moment, and then nothing happened. */
const manners = 'C4 A4*2 G4 F4 D5*2 C5 | Ab4*3 G4 A4 C5 F4*2';

export const theme: Theme = {
  id: 'vito',
  motif: manners,
  idea: 'A handsome, old-fashioned tune with lovely manners. The harmony goes cold under one note of it, everybody else stops, and it’s charming again before you can say where.',
  cities: {
    normal: {
      how: 'A supper club that never hurries: a flugelhorn, a guitar and brushes. On the cold note they all stop playing and look at the table.',
      band: () => ({
        step: 0.283,
        swing: 0.12,
        bar: 8,
        beat: 2,
        open: [
          { by: 'flugel', line: `${manners}`, loud: 1.05, pan: -0.1 },
          { by: 'archtop', line: `${comp('F6', "b . x' . f x' . x' |", { mid: 'A3', low: 'F2' })} . . . . ${comp('C7', "x' .", { mid: 'A3', low: 'F2' })} ${comp('F69', 'x*2', { mid: 'A3', low: 'F2' })}`, loud: 0.62, pan: 0.35 },
          { by: 'upright', line: 'F2*3 C2 D2*3 A2 | Db2*3 . C2*2 F2*2', loud: 0.9 },
          { by: 'cello', line: `${rest(8)} | Db3+G3*3, .*5`, loud: 0.6, pan: 0.2 },
          { by: 'brush', line: `x . X' x x . X' x | . . . . x . X' .`, loud: 0.45, pan: 0.15 },
        ],
        body: [
          // Twice from him, twice from the piano, then a middle bit that's all charm until a whole bar of the other thing.
          { by: 'flugel', line: `${manners} | Bb4 D5*2 C5 Bb4 G4*2 A4 | A4*3 G4 F4*2 . . | ${rest(8)} | C5*4, B4*4, | Bb4*4, D5*2, C5*2, | A4*5, . . . | D5*3 F5 D5*2 C5 Bb4 | B4*3 D5 F5*2 D5 B4 | C5*3 A4 F#4*2 A4 C5 | Bb4*3 A4 G4*3 . | Ab4*7, . | ${manners} | Bb4 D5*2 C5 Bb4 E4*2 G4 | F4*5 . . .`, loud: 0.85, pan: -0.1 },
          { by: 'piano', line: `${rest(32)} | ${shift(manners, 12)} | Bb5 D6*2 C6 Bb5 G5*2 A5 | A5*3 G5 F5*2 . C5 | F5+D6*2, . . F5+C6*2, . . | F5+D6*2, . . Ab5+D6*2, . . | A5+C6*2, . . C5+F#5*2, . . | D5+G5*2, . . Bb4+E5*2, . . | ${rest(8)} | ${rest(16)} | . . D6 C6 Bb5 G5*2 E5 | A5 C6 F6*2, . . C5+E5+Bb5*2,`, loud: 0.62, pan: 0.3 },
          { by: 'archtop', line: `${comp('F6 Db7#11 Gm7 F6 F6 Db7#11 Gm7 F6', "b' x' . x' f' x' . x' |", { mid: 'A3', low: 'F2' })} ${comp('Bbmaj7:2 Bdim7:2 F/C D7b9 Gm7 C7', "b' x' . x'", { mid: 'A3', low: 'F2' })} | ${rest(8)} | ${comp('F6', "b' x' . x' f' x' . x' |", { mid: 'A3', low: 'F2' })} ${rest(4)} ${comp('C7 F6', "x' .", { mid: 'A3', low: 'F2' })} | ${comp('Gm7 C7', "b' x' . x'", { mid: 'A3', low: 'F2' })} | ${comp('F69', "x*3 . . . . .", { mid: 'A3' })}`, loud: 0.5, pan: 0.35 },
          { by: 'upright', line: `F2*3 C2 D2*3 A2 | Db2*3 G2 C2*2 F2*2 | G2*3 D2 C2*3 E2 | F2*3 E2 D2*2 C2*2 | F2*3 C2 D2*3 A2 | Db2*3 G2 C2*2 F2*2 | G2*3 D2 C2*3 E2 | F2*2 A2*2 C3*2 A2*2 | Bb2*3 F2 Bb2*3 A2 | B2*3 F2 B2*3 D3 | C3*3 A2 D3*2 F#2*2 | G2*3 D2 C2*3 E2 | Db2*7 . | F2*3 C2 D2*3 A2 | Db2*3 . C2*2 F2*2 | G2*3 D2 C2*3 E2 | F2*2 C2*2 C2*2 E2*2`, loud: 0.85 },
          { by: 'cello', line: `${rest(8)} | Db3+Ab3*3, .*5 | ${rest(16)} | ${rest(8)} | F3*4, E3*4, | D3*4, E3*4, | F3*8, | F3*8, | F3*8, | F3*4, F#3*4, | G3*4, E3*4, | Db3+G3*7 . | A3*4, D4*4, | Db4*3, . Bb3*2, A3*2, | G3*4, Bb3*4, | A3*6, . .`, loud: 0.62, pan: 0.2 },
          { by: 'brush', line: `x . X' x x . X' x | . . . x x . X' x | ${again("x . X' x x . X' x |", 3)} . . . x x . X' x | ${again("x . X' x x . X' x |", 6)} ${rest(8)} | x . X' x x . X' x | . . . . x . X' . | x . X' x x . X' x | x . X' . x . . x`, loud: 0.4, pan: 0.15 },
        ],
        close: [
          { by: 'flugel', line: `Ab4*3, G4 A4 C5 F4*2 | F4*8`, loud: 1, pan: -0.1 },
          { by: 'archtop', line: `. . . . ${comp('C7', 'x*2', { mid: 'A3' })} . . | F2+C3+A3+D4+G4*8`, loud: 0.65, pan: 0.35 },
          { by: 'upright', line: 'Db2*3 . C2*2 C2*2 | F1+F2*8', loud: 0.9 },
          { by: 'cello', line: 'Db3+G3*3, . E3*4, | F3*8,', loud: 0.6, pan: 0.2 },
        ],
      }),
    },
    future: {
      how: 'The same manners in the lobby of a very tall building, polished until there’s nothing to hold on to. On the cold note the polish goes, and it’s one voice in an empty room.',
      band: () => {
        const calls = slow(manners, 2);
        return {
          step: 0.172,
          bar: 16,
          beat: 4,
          open: [
            { by: 'sine', line: `C4*2 A4*4~ G4*2 F4*2 D5*4~ C5*2 | Ab4*6 G4*2 A4*2 C5*2 F4*4~`, loud: 1 },
            { by: 'glassy', line: 'A3+C4+G4*8 F3+C4+E4*8 | .*6 . . Bb3+D4+G4*4 A3+C4+G4*4', loud: 0.55 },
            { by: 'sub', line: 'F2*7 . D2*7 . | Db2*6 . . C2*4 F2*4', loud: 0.8 },
            { by: 'crystal', line: `${rest(28)} C6 G6 A6 E7`, loud: 0.3, pan: 0.5 },
          ],
          body: [
            { by: 'sine', line: `${calls} | Bb4*2 D5*4~ C5*2 Bb4*2 G4*4~ A4*2 | A4*6 G4*2~ F4*4 . . . . | ${rest(32)} | ${rest(32)} | D5*6 F5*2 D5*4 C5*2 Bb4*2 | A4*6 C5*2~ E4*8 | Ab4*14 . . | C4*2 A4*4~ G4*2 F4*2 D5*4~ C5*2 | Ab4*6 G4*2 A4*2 C5*2 F4*4 | ${rest(16)}`, loud: 0.78 },
            { by: 'rhodes', line: `${rest(4)} E4+G4+A4*3, .*5 E4+A4+C5*3, . | ${rest(8)} Bb3+D4+G4*3, . A3+E4+G4*3, . | . . . . F4+A4+D5*3, .*5 E4+Bb4+D5*3, . | . . . . E4+G4+C5*3, .*9 | C5*2 A5*4 G5*2 F5*2 D6*4 C6*2 | Ab5*6 G5*2 A5*2 C6*2 F5*4 | Bb5*2 D6*4 C6*2 Bb5*2 G5*4 A5*2 | A5*6 G5*2 F5*8 | F4+A4+C5*8, F4+A4+D5*8, | E4+G4+C5*8, E4+G4+B4*8, | ${rest(16)} | . . . . E4+G4+A4*3, .*5 E4+A4+C5*3, . | ${rest(8)} Bb3+D4+G4*3, . A3+E4+G4*3, . | E4+G4+C5*4, . . D5 E5 G5 C6*7`, loud: 0.62, pan: -0.25 },
            { by: 'glassy', line: `A3+C4+G4*8 F3+C4+E4*8 | ${rest(8)} Bb3+D4+G4*4 A3+C4+G4*4 | Bb3+D4+F4*8 Bb3+D4+E4*8 | A3+C4+E4*16 | A3+C4+G4*8 F3+C4+E4*8 | Ab3+B3+F4*6 . . Bb3+D4+G4*4 A3+C4+G4*4 | Bb3+D4+F4*8 Bb3+D4+E4*8 | A3+C4+E4*16 | Bb3+D4+F4*16 | A3+C4+E4*8 G3+B3+E4*8 | ${rest(16)} | A3+C4+G4*8 F3+C4+E4*8 | ${rest(8)} Bb3+D4+G4*4 A3+C4+G4*4 | A3+C4+E4*16`, loud: 0.42 },
            { by: 'sub', line: `F2*7 . D2*5 . A1 . | Db2*6 . . C2*3 . F2*3 . | G2*7 . C2*5 . E2 . | F2*7 . A2*3 . C2*3 . | F2*7 . D2*5 . A1 . | Db2*6 . . C2*3 . F2*3 . | G2*7 . C2*5 . E2 . | F2*7 . F2*3 . A2*3 . | Bb1*7 . Bb1*5 . C2 . | A1*7 . E2*5 . D2 . | Db2*15 . | F2*7 . D2*5 . A1 . | Db2*6 . . C2*3 . F2*3 . | F2*7 . C2*7 .`, loud: 0.72 },
            { by: 'boom', line: `${again('x . . . . . . . . . x . . . . . | . . . . . . . . x . . . . . x . | x . . . . . . . . . x . . . . . | x . . . . . x . . . x . . . . . |', 2)} x . . . . . . . . . x . . . . . | x . . . . . x . . . x . . . . . | ${rest(16)} | x . . . . . . . . . x . . . . . | . . . . . . . . x . . . . . x . | x . . . . . . . . . . . . . . .`, loud: 0.6 },
            { by: 'snap', line: `${again('. . . . x . . . . . . . x . . . | . . . . . . . . . . . . x . . . | . . . . x . . . . . . . x . . . | . . . . x . . . . . . . x . . . |', 2)} . . . . x . . . . . . . x . . . | . . . . x . . . . . . . x . . . | ${rest(16)} | . . . . x . . . . . . . x . . . | . . . . . . . . . . . . x . . . | . . . . x . . . . . . . . . . .`, loud: 0.42, pan: 0.1 },
            { by: 'chip', line: `${again('x . x x . . x . x . x x . . x x | . . . . . . . . x . x x . . x . | x . x x . . x . x . x x . . x x | x . x x . . x . x . x x . x x x |', 2)} x . x x . . x . x . x x . . x x | x . x x . . x . x . x x . x x x | ${rest(16)} | x . x x . . x . x . x x . . x x | . . . . . . . . x . x x . . x . | x . x x . . x . . . . . . . . .`, loud: 0.3, pan: 0.4 },
            { by: 'crystal', line: `${rest(48)} | ${rest(8)} C6 E6 G6 C7 .*4 | ${rest(64)} | ${rest(48)} | ${rest(12)} G5 C6 E6 G6 | ${rest(16)} | ${rest(16)}`, loud: 0.26, pan: 0.5 },
          ],
          close: [
            { by: 'sine', line: 'Ab4*6 G4*2 A4*2 C5*2 F4*4~ | F4*16', loud: 0.95 },
            { by: 'glassy', line: `${rest(8)} Bb3+D4+G4*8 | A3+C4+E4+G4*16`, loud: 0.5 },
            { by: 'sub', line: 'Db2*6 . . C2*7 . | F1*16', loud: 0.8 },
            { by: 'crystal', line: `${rest(16)} | C6 G6 A6 E7 ${rest(12)}`, loud: 0.3, pan: 0.5 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A consort of viols at a very polite court, in the time it takes to bow. The cold note’s a chord from somebody else’s kingdom, with one tap on a drum, and the lute covers for it.',
      band: () => ({
        step: 0.31,
        bar: 8,
        beat: 2,
        open: [
          { by: 'tenor', line: shift(manners, 12), loud: 0.95, pan: -0.15 },
          { by: 'viols', line: 'F3+A3+C4*4 D3+A3+D4*4 | Db3+F3*3, . C3+G3+E4*2 F3+A3+C4*2', loud: 0.62 },
          { by: 'gamba', line: 'F2*4 D2*4 | Db2*3 . C2*2 F2*2', loud: 0.75, pan: 0.2 },
          { by: 'lute', line: `F3+C4+F4+A4*2 . . D3+A3+D4+F4*2 . . | . . . . C3+G3+E4+Bb4*2 F3+C4+F4+A4*2`, loud: 0.6, pan: 0.4 },
          { by: 'frame', line: `X . . . x . . . | x . . . . . . .`, loud: 0.5 },
        ],
        body: [
          { by: 'tenor', line: `${shift(manners, 12)} | Bb5 D6*2 C6 Bb5 G5*2 A5 | A5*3 G5 F5*4 | ${rest(32)} | D5*3 E5 F5*2 G5 A5 | Bb5*3 A5 G5*4 | A5*3 G5 F5 E5 D5 C#5 | D5*4 C5*4 | ${rest(8)} | ${shift(manners, 12)} | Bb5 D6*2 C6 Bb5 G5 E5 G5 | F5*6 . .`, loud: 0.8, pan: -0.15 },
          { by: 'fiddle', line: `${rest(32)} | ${manners} | Bb4 D5*2 C5 Bb4 G4*2 A4 | A4*3 G4 F4*4 | F4*4, C5*4, | D5*4, D5*2, C5*2, | C#5*4, D5 C5 Bb4 A4, | A4*4, E4*4, | Ab4*7, . | F4*4, A4*4, | F4*3, . G4*2, F4*2, | G4*4, E4*4, | F4*6, . .`, loud: 0.58, pan: 0.15 },
          { by: 'viols', line: `F3+A3+C4*4 D3+A3+D4*4 | Db3+F3*3, . C3+G3+E4*2 F3+A3+C4*2 | G3+Bb3+D4*4 E3+G3+C4*4 | F3+A3+C4*8 | F3+A3+C4*4 D3+A3+F4*4 | Db3+F3+Ab3*3, . C3+G3+E4*2 F3+A3+C4*2 | G3+Bb3+D4*4 E3+G3+C4*4 | F3+A3+C4*8 | D3+A3+F4*4 F3+C4+A4*4 | G3+Bb3+D4*4 G3+Bb3+E4*4 | A3+C#4+E4*4 D3+A3+F4*4 | D3+A3+F4*4 E3+G3+C4*4 | Db3+F3+Ab3*7 . | F3+A3+C4*4 D3+A3+D4*4 | Db3+F3*3, . C3+G3+E4*2 F3+A3+C4*2 | G3+Bb3+D4*4 E3+G3+C4*4 | F3+A3+C4*6 . .`, loud: 0.5 },
          { by: 'gamba', line: `F2*4 D2*4 | Db2*3 . C2*2 F2*2 | G2*4 C2*3 E2 | F2*4 C2*2 E2*2 | F2*4 D2*4 | Db2*3 . C2*2 F2*2 | G2*4 C2*3 E2 | F2*4 C2*2 F2*2 | D2*4 F2*4 | G2*4 C2*2 E2*2 | A2*4 D2*2 E2*2 | F2*4 C2*4 | Db2*7 . | F2*4 D2*4 | Db2*3 . C2*2 F2*2 | G2*4 C2*3 E2 | F2*4 C2*2 E2*2`, loud: 0.7, pan: 0.2 },
          // The lute's got more to say every time round, and it's all small talk.
          { by: 'lute', line: `${comp('F Dm', "b 1 2 3", { mid: 'A4', low: 'C3' })} | . . . . ${comp('C7 F', 'b 2', { mid: 'A4', low: 'C3' })} | ${comp('Gm C7', "b 1 2 3", { mid: 'A4', low: 'C3' })} | F4 G4 A4 Bb4 C5 Bb4 A4 G4 | ${comp('F Dm', "b2 1 3 1", { mid: 'A4', low: 'C3' })} | . . . . ${comp('C7 F', 'b 2', { mid: 'A4', low: 'C3' })} | ${comp('Gm C7', "b2 1 3 1", { mid: 'A4', low: 'C3' })} | F4 E4 F4 G4 A4 G4 A4 C5 | ${comp('Dm F Gm C7 A7 Dm Dm C', "b2 1 3 1", { mid: 'A4', low: 'C3' })} | ${rest(8)} | ${comp('F Dm', "b 1 2 3", { mid: 'A4', low: 'C3' })} | . . . . ${comp('C7 F', 'b 2', { mid: 'A4', low: 'C3' })} | ${comp('Gm C7', "b2 1 3 1", { mid: 'A4', low: 'C3' })} | F3+C4+F4+A4*4 . . . .`, loud: 0.5, pan: 0.4 },
          { by: 'frame', line: `X . . . x . . . | x . . . . . . . | X . . . x . . . | X . . . x . x . | X . . . x . . . | x . . . . . . . | X . . . x . . . | X . . . x . x . | X . . . x . . . | X . . . x . . . | X . . . x . . . | X . . . x . x . | X . . . . . . . | X . . . x . . . | x . . . . . . . | X . . . x . . . | X . . . . . . .`, loud: 0.42 },
          { by: 'finger', line: `${rest(32)} | . . x . . . x x | ${rest(8)} | . . x . . . x x | . . x . . . x x | . . x . . . x x | . . x . . . x x | . . x . . . x x | . . x . . . x x | ${rest(8)} | . . x . . . x x | ${rest(8)} | . . x . . . x x | ${rest(8)}`, loud: 0.3, pan: -0.3 },
        ],
        close: [
          { by: 'tenor', line: 'Ab5*3, G5 A5 C6 F5*2 | F5*8', loud: 0.95, pan: -0.15 },
          { by: 'viols', line: 'Db3+F3*3, . C3+G3+E4*2 F3+A3+C4*2 | F3+A3+C4+F4*8', loud: 0.65 },
          { by: 'gamba', line: 'Db2*3 . C2*2 C2*2 | F2*8', loud: 0.8, pan: 0.2 },
          { by: 'lute', line: '. . . . C3+G3+E4+Bb4*2 C4+F4+A4*2 | F3+C4+F4+A4+C5*8', loud: 0.65, pan: 0.4 },
          { by: 'frame', line: 'x . . . . . . . | X . . . . . . .', loud: 0.5 },
        ],
      }),
    },
    eldritch: {
      how: 'A supper club below the waterline, with lovely manners. On the cold note they all look round at the porthole, and it’s already looked away.',
      band: () => {
        const on = 'Bb4 D5*2 C5 Bb4 G4*2 A4 | A4*3 G4 F4*2 . .';
        const bridge = 'D5*3 F5 D5*2 C5 Bb4 | B4*3 D5 F5*2 D5 B4 | C5*3 A4 F#4*2 A4 C5 | Bb4*3 A4 G4*3 .';
        const room = (chords: string) => comp(chords, "b' . x*2,", { mid: 'A3', low: 'F2', size: 3 });
        const COLD = 'Db3+F3+Ab3*3, . E3+Bb3+C4*2, F3+A3+C4*2,';
        const verse = `${room('F Dm7')} | ${COLD} | ${room('Gm7 C7')} | ${room('F C7')}`;
        return {
          step: 0.302,
          bar: 8,
          beat: 2,
          open: [
            { by: 'muted', line: manners, loud: 0.95, pan: -0.15 },
            { by: 'sunk', line: `${room('F Dm7')} | ${COLD}`, loud: 0.6, pan: 0.3 },
            { by: 'viol', line: 'F2*4 D3*4 | Db3*3 . C3*2 F2*2', loud: 0.65 },
            { by: 'glassy', line: `${rest(8)} | Ab4+Db5*3, ${rest(5)}`, loud: 0.5 },
            { by: 'swish', line: '. . x . . . x . | . . . . . . x .', loud: 0.4, pan: 0.15 },
          ],
          body: [
            { by: 'muted', line: `${manners} | ${on} | ${rest(32)} | ${bridge} | Ab4*7, . | ${rest(8)} | ${manners}`, loud: 0.76, pan: -0.15 },
            { by: 'bassClarinet', line: `${rest(32)} | ${shift(manners, -12)} | ${shift(on, -12)} | ${rest(32)} | ${rest(16)} | ${rest(16)}`, loud: 0.7, pan: 0.1 },
            { by: 'sunk', line: `${verse} | ${verse} | ${room('Bb6 Bb6 G7 G7 D7 D7 Gm7 C7')} | Db3+F3+Ab3*7, . | ${rest(8)} | ${room('F Dm7')} | ${COLD}`, loud: 0.48, pan: 0.3 },
            { by: 'viol', line: 'F2*4 D3*4 | Db3*3 . C3*2 F2*2 | G2*4 C3*4 | F2*4 C3*4 | F2*4 D3*4 | Db3*3 . C3*2 F2*2 | G2*4 C3*4 | F2*4 C3*4 | Bb2*4 F2*4 | G2*4 D3*4 | D3*4 A2*4 | G2*4 C3*4 | Db3*7 . | . . . . . . . . | F2*4 D3*4 | Db3*3 . C3*2 F2*2', loud: 0.55 },
            { by: 'glassy', line: `${rest(8)} | Ab4+Db5*3, ${rest(5)} | ${rest(16)} | ${rest(8)} | Ab4+Db5*3, ${rest(5)} | ${rest(16)} | ${rest(32)} | Ab4+Db5+F5*7, . | ${rest(8)} | ${rest(8)} | Ab4+Db5*3, ${rest(5)}`, loud: 0.42 },
            { by: 'drip', line: `${rest(96)} | . . . . x . . . | x . . . . . x . | ${rest(16)}`, loud: 0.5, pan: 0.45 },
            { by: 'swish', line: `. . x . . . x . | . . . . . . x . | . . x . . . x . | . . x . . . x . | . . x . . . x . | . . . . . . x . | . . x . . . x . | . . x . . . x . | ${again('. . x . . . x . |', 4)} ${rest(16)} | . . x . . . x . | . . . . . . x .`, loud: 0.32, pan: 0.15 },
          ],
          close: [
            { by: 'muted', line: 'Ab4*3, G4 A4 C5 F4*2 | F4*8', loud: 0.95, pan: -0.15 },
            { by: 'sunk', line: `${COLD} | F2+C3+F3+A3+C4*8`, loud: 0.6, pan: 0.3 },
            { by: 'viol', line: 'Db3*3 . C3*2 C3*2 | F2*8', loud: 0.65 },
            { by: 'glassy', line: `Ab4+Db5*3, ${rest(5)} | ${rest(8)}`, loud: 0.5 },
          ],
        };
      },
    },
  },
};
