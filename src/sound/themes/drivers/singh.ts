import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** A stroll, to the end of the road and stop. */
const stroll = 'Bb2*2 D3*2 F3*2 G3*2 | A3*2 F3*2 Bb3*3 .';
/** And then the thought. */
const thought = '. . . C4*5';
const uphill = 'C3*2 Eb3*2 G3*2 A3*2 | Bb3*2 G3*2 D3*3 .';
const secondThought = '. . . F4*5';
const downhill = 'G3*2 F3*2 D3*2 Eb3*2 | C3*2 F3*2 Bb2*3 .';
const lastThought = '. . . A3*5';

const WALK = `${stroll} | ${thought}`;

export const theme: Theme = {
  id: 'singh',
  motif: WALK,
  idea: 'A walking tune with a ballroom step under it, slow, slow, quick quick, and the bass leads. It gets to the end, thinks, and adds one more note, which is the one you remember.',
  cities: {
    normal: {
      how: 'A double bass out in front and everybody else a step behind with their hand on its shoulder. A flugelhorn has the last word, and it’s only the one.',
      band: () => {
        // Slow, slow, quick quick: six beats across bars of four, so it's never standing where you left it.
        const fox = (chords: string) => comp(chords, "x*3' . x*3' . x' . x' .", { mid: 'D4', size: 3 });
        const only = (which: string) => `${rest(16)} | ${which}`;
        return {
          step: 0.232,
          swing: 0.16,
          bar: 8,
          beat: 2,
          open: [
            { by: 'upright', line: `${stroll} | ${rest(8)}`, loud: 1.15 },
            { by: 'bassClarinet', line: `${stroll} | ${rest(8)}`, loud: 0.45, pan: 0.1 },
            { by: 'flugel', line: only(thought), loud: 0.95, pan: -0.1 },
            { by: 'piano', line: `${fox('Bb6')} F3+G3+D4*3' . | . . . Eb3+G3+Bb3+D4*5,`, loud: 0.45, pan: 0.3 },
            { by: 'brush', line: "x . X' x x . X' x | x . X' x x . X' . | . . . x . . . .", loud: 0.36, pan: 0.15 },
          ],
          body: [
            { by: 'upright', line: `${stroll} | ${rest(8)} | ${uphill} | ${rest(8)} | ${downhill} | ${rest(8)} | G2*2 A2*2 Bb2*2 D3*2 | C3*2 D3*2 Eb3*2 G3*2 | F3*2 E3*2 Eb3*2 C3*2 | F2*2 G2*2 A2*2 C3*2 | Bb2*2 D3*2 F3*2 G3*2 | Eb3*2 C3*2 F3*2 A2*2 | ${stroll} | ${rest(8)} | ${uphill} | ${rest(8)}`, loud: 0.95 },
            { by: 'bassClarinet', line: `${stroll} | ${rest(8)} | ${uphill} | ${rest(8)} | ${downhill} | ${rest(8)} | ${rest(48)} | ${stroll} | ${rest(8)} | ${uphill} | ${rest(8)}`, loud: 0.36, pan: 0.1 },
            // They take a turn while the bass keeps walking.
            { by: 'clarinet', line: `${rest(72)} | D5*3, Bb4 C5 D5 F5*2, | Eb5*3, C5 D5 Eb5 G5*2, | F5*2, D5*2, C5*2, A4*2, | C5*6, . . | D5*3, F5 D5 C5 Bb4*2, | G4*2, Bb4*2, A4*3, . | ${rest(48)}`, loud: 0.55, pan: -0.3 },
            { by: 'flugel', line: `${only(thought)} | ${only(secondThought)} | ${only(lastThought)} | ${rest(48)} | ${only(thought)} | ${only('. . . G4*5')}`, loud: 0.8, pan: -0.1 },
            { by: 'piano', line: `${fox('Bb6')} F3+G3+D4*3' . | . . . Eb3+G3+Bb3+D4*5, | ${fox('Cm7')} F3+Bb3+D4*3' . | . . . Bb3+Db4+Eb4+Ab4*5, | ${fox('Gm7')} F3+G3+D4*3' . | . . . Eb3+G3+C4*5, | ${fox('Gm7 Cm7 F7 Bb6')} | ${fox('Bb6')} F3+G3+D4*3' . | . . . Eb3+G3+Bb3+D4*5, | ${fox('Cm7')} F3+Bb3+D4*3' . | . . . Eb3+A3+C4*5,`, loud: 0.38, pan: 0.3 },
            { by: 'brush', line: `${again("x . X' x x . X' x | x . X' x x . X' . | . . . x . . . . |", 3)} ${again("x . X' x x . X' x |", 6)} ${again("x . X' x x . X' x | x . X' x x . X' . | . . . x . . . . |", 2)}`, loud: 0.3, pan: 0.15 },
          ],
          close: [
            { by: 'upright', line: `${downhill} | ${rest(8)}`, loud: 1.1 },
            { by: 'bassClarinet', line: `${downhill} | ${rest(8)}`, loud: 0.42, pan: 0.1 },
            { by: 'piano', line: `${fox('Gm7')} F3+Bb3+D4*3' . | . . . Eb3+G3+Bb3+D4*5,`, loud: 0.45, pan: 0.3 },
            { by: 'flugel', line: only('. . . C5*5'), loud: 0.95, pan: -0.1 },
          ],
        };
      },
    },
    future: {
      how: 'A bass that’s been polishing its shoes since the lights went green. The city dances six against its four, and then waits, because it knows there’s one more.',
      band: () => {
        const up = (line: string) => shift(line, -12);
        const only = (which: string) => `${rest(16)} | ${which}`;
        const tap = "x*2' . . x*2' . . x' . x' .";
        return {
          step: 0.215,
          bar: 8,
          beat: 2,
          open: [
            { by: 'fmBass', line: `${stroll} | ${rest(8)}`, loud: 1.1 },
            { by: 'sub', line: up(`${stroll} | ${rest(8)}`), loud: 0.45 },
            { by: 'sine', line: only(shift(thought, 12)), loud: 0.75 },
            { by: 'warm', line: `${rest(16)} | . . . Eb3+G3+Bb3+D4*5`, loud: 0.62 },
            { by: 'rim', line: 'x . . . x . . . x . x . x . . . x . . . . . . .', loud: 0.5, pan: 0.25 },
            { by: 'chip', line: 'x . x x . x x . | x . x x . x x . | . . . . . . . .', loud: 0.36, pan: -0.3 },
          ],
          body: [
            { by: 'fmBass', line: `${stroll} | ${rest(8)} | ${uphill} | ${rest(8)} | ${stroll} | ${rest(8)} | ${downhill} | ${rest(8)} | ${shift(stroll, 3)} | ${rest(8)} | ${shift(uphill, 3)} | ${rest(8)} | ${stroll} | ${rest(8)} | ${uphill} | ${rest(8)}`, loud: 0.85 },
            { by: 'sub', line: up(`${stroll} | ${rest(8)} | ${uphill} | ${rest(8)} | ${stroll} | ${rest(8)} | ${downhill} | ${rest(8)} | ${shift(stroll, 3)} | ${rest(8)} | ${shift(uphill, 3)} | ${rest(8)} | ${stroll} | ${rest(8)} | ${uphill} | ${rest(8)}`), loud: 0.36 },
            { by: 'sine', line: shift([thought, secondThought, '. . . G4*5', lastThought, '. . . Eb4*5', '. . . Ab4*5', thought, '. . . A4*5'].map(only).join(' | '), 12), loud: 0.52 },
            { by: 'warm', line: ['Eb3+G3+Bb3+D4', 'Bb3+Db4+Ab4', 'Eb3+Bb3+D4', 'Eb3+G3+C4', 'Gb3+Bb3+Db4+F4', 'Db4+E4+B4', 'Eb3+G3+Bb3+D4', 'F3+A3+C4+Eb4'].map((chord) => `${rest(16)} | . . . ${chord}*5`).join(' | '), loud: 0.46 },
            { by: 'rhodes', line: [['Bb', 'Bb'], ['Cm', 'Gm'], ['Bb', 'Bb'], ['Gm', 'Bb'], ['Db', 'Db'], ['Ebm', 'Bbm'], ['Bb', 'Bb'], ['Cm', 'Gm']].map(([sets = '', lands = '']) => `${comp(sets, tap, { mid: 'D4', size: 3 })} ${comp(lands, "x*2' . .", { mid: 'D4', size: 3 })} | ${rest(8)}`).join(' | '), loud: 0.42, pan: 0.2 },
            { by: 'crystal', line: `${rest(72)} | . F5 . G5 . Bb5 . D6 | . C6 . A5 . F5 . . | ${rest(8)} | . Ab5 . Bb5 . Db6 . F6 | . Eb6 . C6 . Ab5 . . | ${rest(8)} | . Gb5 . Bb5 . Db6 . Eb6 | . Db6 . Bb5 . F5 . . | ${rest(8)} | ${rest(48)}`, loud: 0.26, pan: -0.4 },
            { by: 'rim', line: 'x . . . x . . . x . x . x . . . x . . . . . . .', loud: 0.42, pan: 0.25 },
            { by: 'boom', line: `x . . . x . . . | x . . . x . . . | ${rest(8)}`, loud: 0.42 },
            { by: 'chip', line: 'x . x x . x x . | x . x x . x x . | . . . . . . . .', loud: 0.28, pan: -0.3 },
          ],
          close: [
            { by: 'fmBass', line: `${downhill} | ${rest(8)}`, loud: 1.05 },
            { by: 'sub', line: up(`${downhill} | ${rest(8)}`), loud: 0.42 },
            { by: 'rhodes', line: `${comp('Gm7', `${tap} x*2' . .`, { mid: 'D4', size: 3 })} | ${rest(8)}`, loud: 0.45, pan: 0.2 },
            { by: 'warm', line: `${rest(16)} | . . . Eb3+G3+Bb3+D4*5`, loud: 0.62 },
            { by: 'sine', line: only('. . . C6*5'), loud: 0.7 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A viol da gamba, walking a lute home across a palace garden. One bell, on a very small tower, has had the same idea every evening for years.',
      band: () => {
        const by = (line: string) => shift(line, -3);
        const only = (which: string) => `${rest(16)} | ${which}`;
        const steps = (chords: string) => comp(chords, "x*3' . x*3' . x' . x' .", { mid: 'B3', size: 3 });
        return {
          step: 0.254,
          bar: 8,
          beat: 2,
          open: [
            { by: 'gamba', line: by(`${stroll} | ${rest(8)}`), loud: 1.15 },
            { by: 'lute', line: `${steps('G6')} D3+G3+B3*3' . | . . . C3+E3+G3+B3*5`, loud: 0.62, pan: 0.3 },
            { by: 'handbell', line: by(only(shift(thought, 12))), loud: 0.62, pan: -0.25 },
            { by: 'finger', line: 'x . . . x . . . x . x . x . . . x . . . . . . .', loud: 0.45, pan: 0.15 },
          ],
          body: [
            { by: 'gamba', line: by(`${stroll} | ${rest(8)} | ${uphill} | ${rest(8)} | ${downhill} | ${rest(8)} | Bb2*2, D3*2, Eb3*2, G3*2, | F3*2, Eb3*2, D3*2, C3*2, | Bb2*2, A2*2, G2*2, F2*2, | G2*2, Bb2*2, C3*2, D3*2, | Eb3*2, G3*2, F3*2, Eb3*2, | D3*2, C3*2, F2*3, . | ${stroll} | ${rest(8)}`), loud: 0.85 },
            { by: 'viol', line: by(`Bb2*2 . . F3*2 . . | D3*2 . . Bb2*2 . . | ${rest(8)} | C3*2 . . G3*2 . . | Bb2*2 . . D3*2 . . | ${rest(8)} | G2*2 . . D3*2 . . | C3*2 . . Bb2*2 . . | ${rest(8)} | ${rest(48)} | Bb2*2 . . F3*2 . . | D3*2 . . Bb2*2 . . | ${rest(8)}`), loud: 0.42, pan: -0.15 },
            { by: 'recorder', line: by(`${rest(72)} | F5*3 D5 Eb5*2 G5*2 | F5 G5 F5 Eb5 D5*2 F5*2 | D5*3 C5 Bb4*2 A4*2 | Bb4*2 D5*2 Eb5*2 F5*2 | G5*3 F5 Eb5*2 G5*2 | F5*2 D5 Eb5 C5*3 . | ${rest(24)}`), loud: 0.55, pan: -0.35 },
            { by: 'lute', line: `${steps('G6')} D3+G3+B3*3' . | . . . C3+E3+G3+B3*5 | ${steps('Am7')} D3+G3+B3*3' . | . . . G3+Bb3+C4+F4*5 | ${steps('Em7')} D3+G3+B3*3' . | . . . C3+E3+A3*5 | ${steps('G6 Em7 C6 D7')} | ${steps('G6')} D3+G3+B3*3' . | . . . C3+E3+G3+B3*5`, loud: 0.5, pan: 0.3 },
            { by: 'handbell', line: by(shift(`${only(thought)} | ${only(secondThought)} | ${only(lastThought)} | ${rest(48)} | ${only(thought)}`, 12)), loud: 0.5, pan: -0.25 },
            { by: 'finger', line: 'x . . . x . . . x . x . x . . . x . . . . . . .', loud: 0.34, pan: 0.15 },
          ],
          close: [
            { by: 'gamba', line: by(`${downhill} | ${rest(8)}`), loud: 1.1 },
            { by: 'lute', line: `${steps('Em7')} D3+G3+B3*3' . | . . . C3+E3+G3+B3*5`, loud: 0.62, pan: 0.3 },
            { by: 'handbell', line: by(only('. . . C5*5')), loud: 0.62, pan: -0.25 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A bassoon and an old piano, walking the length of the pier. The last note’s always one step further along than the pier is.',
      band: () => {
        const steps = (chords: string) => comp(chords, "x*3' . x*3' . x' . x' .", { mid: 'D4', size: 3 });
        const only = (which: string) => `${rest(16)} | ${shift(which, 12)}`;
        const HOME = "F3+Bb3+D4*3' .";
        const planks = 'x . . . x . . . x . x . x . . . x . . . . . . .';
        return {
          step: 0.248,
          bar: 8,
          beat: 2,
          open: [
            { by: 'bassoon', line: `${stroll} | ${rest(8)}`, loud: 1.1 },
            { by: 'sunk', line: `${steps('Bb6')} ${HOME} | . . . Eb3+G3+Bb3+D4*5`, loud: 0.62, pan: 0.3 },
            { by: 'buoy', line: only(thought), loud: 0.9, pan: -0.25 },
            { by: 'wood', line: planks, loud: 0.4, pan: 0.15 },
          ],
          body: [
            { by: 'bassoon', line: `${stroll} | ${rest(8)} | ${uphill} | ${rest(8)} | ${downhill} | ${rest(8)} | Bb2*2, D3*2, Eb3*2, G3*2, | F3*2, Eb3*2, D3*2, C3*2, | Bb2*2, A2*2, G2*2, F2*2, | G2*2, Bb2*2, C3*2, D3*2, | Eb3*2, G3*2, F3*2, Eb3*2, | D3*2, C3*2, F2*3, . | ${stroll} | ${rest(8)}`, loud: 0.82 },
            { by: 'saw', line: `${rest(72)} | D5*4 G5*4~ | F5*6 D5*2~ | Bb4*4 D5*4~ | Bb4*6 G4*2~ | G4*4 Bb4*2 C5*2~ | A4*7 . | ${rest(24)}`, loud: 0.46, pan: -0.35 },
            { by: 'sunk', line: `${steps('Bb6')} ${HOME} | . . . Eb3+G3+Bb3+D4*5 | ${steps('Cm7')} ${HOME} | . . . Bb3+Db4+Eb4+Ab4*5 | ${steps('Gm7')} ${HOME} | . . . Eb3+G3+C4*5 | ${steps('Bb6 Gm7 Eb6 F7')} | ${steps('Bb6')} ${HOME} | . . . Eb3+G3+Bb3+D4*5`, loud: 0.5, pan: 0.3 },
            { by: 'buoy', line: `${only(thought)} | ${only(secondThought)} | ${only(lastThought)} | ${rest(48)} | ${only(thought)}`, loud: 0.68, pan: -0.25 },
            { by: 'wood', line: planks, loud: 0.3, pan: 0.15 },
            { by: 'tide', line: `x ${rest(23)}`, loud: 0.34, pan: 0.4 },
          ],
          close: [
            { by: 'bassoon', line: `${downhill} | ${rest(8)}`, loud: 1.05 },
            { by: 'sunk', line: `${steps('Gm7')} ${HOME} | . . . Eb3+G3+Bb3+D4*5`, loud: 0.62, pan: 0.3 },
            { by: 'buoy', line: only(thought), loud: 0.9, pan: -0.25 },
            { by: 'wood', line: planks, loud: 0.4, pan: 0.15 },
          ],
        };
      },
    },
  },
};
