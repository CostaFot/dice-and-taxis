import type { Theme } from '../theme.ts';
import { again, comp, rest, shift, slow } from '../write.ts';

/** Every note there is round a D, and never the D. */
const round = "C#3' Eb3' . C#3' E3*2 Eb3' C3' | C#3*2 . Eb3' C#3' . . .";
const wider = "Eb3' C#3' . F3' E3*2 C3' Eb3' | C#3*2 . Eb3' C#3' . . .";

export const theme: Theme = {
  id: 'norman',
  motif: round,
  idea: 'Low, close and quiet, going round and round one note that it never plays. When anybody else comes in it stops dead, and when they’ve gone it carries on. It’s never late and never early.',
  cities: {
    normal: {
      how: 'A bass clarinet and a double bass in the dark, exactly together. A flute keeps coming in with something nice about the note they’re avoiding.',
      band: () => {
        const beat = "x . x' x x . x' .";
        return {
          step: 0.196,
          bar: 8,
          beat: 2,
          open: [
            { by: 'bassClarinet', line: `${round} | ${wider}`, loud: 1.05 },
            { by: 'upright', line: `${rest(16)} | ${shift(wider, 0)}`, loud: 0.7, pan: 0.15 },
            { by: 'brush', line: again(`${beat} |`, 4), loud: 0.36, pan: -0.2 },
          ],
          body: [
            { by: 'bassClarinet', line: `${round} | ${wider} | ${rest(16)} | ${round} | ${wider} | ${rest(8)} | ${round} | ${shift(round, 1)} | ${shift(wider, 1)} | ${rest(16)} | ${round} | ${wider}`, loud: 0.85 },
            { by: 'upright', line: `${round} | ${wider} | ${rest(16)} | ${round} | ${wider} | ${rest(8)} | ${round} | ${shift(round, 1)} | ${shift(wider, 1)} | ${rest(16)} | ${round} | ${wider}`, loud: 0.6, pan: 0.15 },
            // Whoever this is, they've no idea.
            { by: 'flute', line: `${rest(32)} | D5*2 F#5 A5 D6*2 A5*2 | B5 A5 F#5*2 D5*3 . | ${rest(32)} | D5 E5 F#5 A5 D6*3 . | ${rest(48)} | F#5*2 A5 B5 A5*2 F#5*2 | E5 F#5 E5*2 D5*3 . | ${rest(32)}`, loud: 0.6, pan: -0.3 },
            { by: 'archtop', line: `${rest(32)} | ${comp('D6 G6 D6 D6', "x' . x' .", { mid: 'F#4' })} | ${rest(32)} | ${comp('D6 D6', "x' . x' .", { mid: 'F#4' })} | ${rest(48)} | ${comp('D6 G6 A7 D6', "x' . x' .", { mid: 'F#4' })} | ${rest(32)}`, loud: 0.42, pan: 0.35 },
            { by: 'brush', line: beat, loud: 0.32, pan: -0.2 },
            { by: 'vibes', line: `${rest(96)} | . . . . . A3+Eb4*3, | ${rest(24)} | . . . . . G3+C#4*3, | ${rest(48)}`, loud: 0.4, pan: 0.4 },
          ],
          close: [
            { by: 'bassClarinet', line: "C#3' Eb3' . C#3' E3*2 Eb3' C3' | C#3*2 . Eb3' C#3*4", loud: 1 },
            { by: 'upright', line: "C#3' Eb3' . C#3' E3*2 Eb3' C3' | C#3*2 . Eb3' C#2*4", loud: 0.75, pan: 0.15 },
            { by: 'brush', line: `${beat} | x . x' x x . . .`, loud: 0.36, pan: -0.2 },
          ],
        };
      },
    },
    future: {
      how: 'A hum in the wall that turns out to have a pattern. A door chime keeps going off, and it stops and waits for the door to shut.',
      band: () => {
        const wall = (line: string) => slow(line, 2);
        return {
          step: 0.102,
          bar: 16,
          beat: 4,
          open: [
            { by: 'fmBass', line: `${wall(round)} | ${wall(wider)}`, loud: 1 },
            { by: 'knock', line: `${rest(32)} | ${wall(shift(wider, 12))}`, loud: 0.42, pan: 0.4 },
            { by: 'hush', line: `${rest(32)} | x . . x . . x . x . . x . . x . | x . . x . . x . x . . x . . x .`, loud: 0.4, pan: -0.3 },
          ],
          body: [
            { by: 'fmBass', line: `${wall(round)} | ${wall(wider)} | ${rest(32)} | ${wall(round)} | ${wall(wider)} | ${rest(16)} | ${wall(round)} | ${wall(shift(round, 1))} | ${wall(shift(wider, 1))} | ${rest(32)} | ${wall(round)} | ${wall(wider)}`, loud: 0.82 },
            { by: 'knock', line: `${wall(shift(round, 12))} | ${wall(shift(wider, 12))} | ${rest(32)} | ${wall(shift(round, 24))} | ${wall(shift(wider, 24))} | ${rest(16)} | ${wall(shift(round, 12))} | ${wall(shift(round, 13))} | ${wall(shift(wider, 13))} | ${rest(32)} | ${wall(shift(round, 24))} | ${wall(shift(wider, 12))}`, loud: 0.34, pan: 0.4 },
            { by: 'chimes', line: `${rest(64)} | D5*4 F#5*4 A5*8 | ${rest(16)} | ${rest(64)} | A5*4 F#5*4 D5*8 | ${rest(96)} | D5*4 F#5*4 A5*8 | ${rest(16)} | ${rest(64)}`, loud: 0.55 },
            { by: 'warm', line: `${rest(64)} | D3+A3+F#4*32 | ${rest(64)} | D3+A3+E4*16 | ${rest(96)} | D3+A3+F#4*16 | G3+B3+E4*16 | ${rest(64)}`, loud: 0.4 },
            { by: 'hush', line: 'x . . x . . x . x . . x . . x .', loud: 0.34, pan: -0.3 },
            { by: 'boom', line: `${again('x . . . . . . . . . x . . . . . |', 4)} ${rest(32)} | ${again('x . . . . . . . . . x . . . . . |', 4)} ${rest(16)} | ${again('x . . . . . . . . . x . . . . . |', 6)} ${rest(32)} | ${again('x . . . . . . . . . x . . . . . |', 4)}`, loud: 0.5 },
          ],
          close: [
            { by: 'fmBass', line: `${slow("C#3' Eb3' . C#3' E3*2 Eb3' C3'", 2)} | C#3*4 . . Eb3*2' C#3*8`, loud: 1 },
            { by: 'knock', line: `${slow("C#4' Eb4' . C#4' E4*2 Eb4' C4'", 2)} | C#4*4 . . Eb4*2' C#4*8`, loud: 0.42, pan: 0.4 },
            { by: 'hush', line: `x . . x . . x . x . . x . . x . | x . . x . . x . x . . . . . . .`, loud: 0.4, pan: -0.3 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A viol being plucked behind a curtain, with one finger on a drum. A recorder comes through with a dance in it, and the curtain keeps very still.',
      band: () => {
        const tap = 'x . x x x . x .';
        return {
          step: 0.208,
          bar: 8,
          beat: 2,
          open: [
            { by: 'viol', line: `${round} | ${wider}`, loud: 1.05, pan: -0.1 },
            { by: 'bassoon', line: `${rest(16)} | ${wider}`, loud: 0.62, pan: 0.15 },
            { by: 'finger', line: tap, loud: 0.45, pan: 0.2 },
          ],
          body: [
            { by: 'viol', line: `${round} | ${wider} | ${rest(16)} | ${round} | ${wider} | ${rest(8)} | ${round} | ${shift(round, 1)} | ${shift(wider, 1)} | ${rest(16)} | ${round} | ${wider}`, loud: 0.85, pan: -0.1 },
            { by: 'bassoon', line: `${rest(32)} | ${rest(16)} | ${round} | ${wider} | ${rest(8)} | ${rest(16)} | ${shift(round, 1)} | ${shift(wider, 1)} | ${rest(16)} | ${rest(16)} | ${wider}`, loud: 0.55, pan: 0.15 },
            { by: 'recorder', line: `${rest(32)} | D5*2 F#5 A5 B5 A5 F#5 E5 | F#5 G5 F#5 E5 D5*3 . | ${rest(32)} | A5 B5 A5 F#5 D5*3 . | ${rest(48)} | F#5*2 A5 B5 A5 G5 F#5 E5 | D5 E5 F#5 E5 D5*3 . | ${rest(32)}`, loud: 0.6, pan: -0.35 },
            { by: 'cittern', line: `${rest(32)} | ${comp('D G D D', "b' x x' x", { mid: 'F#4', low: 'D3' })} | ${rest(32)} | ${comp('D D', "b' x x' x", { mid: 'F#4', low: 'D3' })} | ${rest(48)} | ${comp('D G A D', "b' x x' x", { mid: 'F#4', low: 'D3' })} | ${rest(32)}`, loud: 0.42, pan: 0.35 },
            { by: 'finger', line: tap, loud: 0.38, pan: 0.2 },
            { by: 'hurdy', line: `${rest(96)} | . . . . . A3+Eb4*3, | ${rest(24)} | . . . . . G3+C#4*3, | ${rest(48)}`, loud: 0.28, pan: 0.3 },
          ],
          close: [
            { by: 'viol', line: "C#3' Eb3' . C#3' E3*2 Eb3' C3' | C#3*2 . Eb3' C#3*4", loud: 1, pan: -0.1 },
            { by: 'bassoon', line: "C#3' Eb3' . C#3' E3*2 Eb3' C3' | C#3*2 . Eb3' C#3*4", loud: 0.65, pan: 0.15 },
            { by: 'finger', line: `${tap} | x . x x x . . .`, loud: 0.45, pan: 0.2 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A piano in a cellar with its lid shut, going round one note. Something bright comes down the stairs with a lamp, and the piano keeps very still until it’s gone back up.',
      band: () => {
        const drops = 'x . . x . . x .';
        return {
          step: 0.228,
          bar: 8,
          beat: 2,
          open: [
            { by: 'sunk', line: `${round} | ${wider}`, loud: 1.1, pan: -0.1 },
            { by: 'cello', line: `${rest(16)} | C#3*8, | C#3*6, . .`, loud: 0.5, pan: 0.2 },
            { by: 'drip', line: drops, loud: 0.42, pan: 0.3 },
          ],
          body: [
            { by: 'sunk', line: `${round} | ${wider} | ${rest(16)} | ${round} | ${wider} | ${rest(8)} | ${round} | ${shift(round, 1)} | ${shift(wider, 1)} | ${rest(16)} | ${round} | ${wider}`, loud: 0.9, pan: -0.1 },
            { by: 'cello', line: `${rest(16)} | C#3*8, | C#3*6, . . | ${rest(16)} | C#3*8, | C#3*6, . . | C#3*8, | C#3*6, . . | ${rest(8)} | ${rest(16)} | D3*8, | D3*6, . . | D3*8, | D3*6, . . | ${rest(16)} | C#3*8, | C#3*6, . . | C#3*8, | C#3*6, . .`, loud: 0.42, pan: 0.2 },
            { by: 'celesta', line: `${rest(32)} | F#5*2 A5*2 D6*2 C#6 B5 | A5*2 F#5*2 D5*3 . | ${rest(32)} | A5 B5 A5 F#5 D5*3 . | ${rest(48)} | A5*2 B5*2 F#5*2 G5 E5 | D5 E5 F#5 E5 D5*3 . | ${rest(32)}`, loud: 0.62, pan: -0.35 },
            { by: 'harmonium', line: `${rest(32)} | D4+F#4+A4*8, | D4+F#4+A4*7, . | ${rest(32)} | D4+F#4+A4*7, . | ${rest(48)} | D4+F#4+B4*8, | D4+F#4+A4*7, . | ${rest(32)}`, loud: 0.34, pan: 0.35 },
            { by: 'drip', line: drops, loud: 0.34, pan: 0.3 },
            { by: 'buoy', line: `${rest(96)} | . . . . . Eb4*3, | ${rest(24)} | . . . . . C#4*3, | ${rest(48)}`, loud: 0.3, pan: 0.45 },
          ],
          close: [
            { by: 'sunk', line: "C#3' Eb3' . C#3' E3*2 Eb3' C3' | C#3*2 . Eb3' C#3*4", loud: 1.05, pan: -0.1 },
            { by: 'cello', line: 'C#3*8, | C#3*8,', loud: 0.5, pan: 0.2 },
            { by: 'drip', line: `${drops} | x . . x . . . .`, loud: 0.42, pan: 0.3 },
          ],
        };
      },
    },
  },
};
