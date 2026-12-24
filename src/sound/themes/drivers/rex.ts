import type { Theme } from '../theme.ts';
import { rest, shift, slow } from '../write.ts';

/** The last four bars. There weren't any others. */
const FINALE = "C5' C5' C5' E5*2 D5' C5*2 | D5' D5' D5' F5*2 E5' D5*2 | E5*2 G5*2 F5*2 D5*2 | C5*3! G4' C5*4!";
/** An octave down, or a third, whichever the trombones can reach. */
const under = (last = 'E4'): string => `E4' E4' E4' G4*2 F4' E4*2 | F4' F4' F4' A4*2 G4' F4*2 | G4*2 C5*2 A4*2 B4*2 | ${last}*3! G4' ${last}*4!`;
/** It's the same note on top. It's what's under it that says it isn't over. */
const ENDINGS = { C: 'E3+G3+C4', Ab: 'Eb3+Ab3+C4', F: 'F3+A3+C4', D: 'F#3+A3+C4', Am: 'E3+A3+C4' } as const;
type Ending = keyof typeof ENDINGS;
const ROOTS: Record<Ending, string> = { C: 'C2', Ab: 'Ab1', F: 'F1', D: 'D2', Am: 'A1' };

const chords = (end: Ending): string => `E3+G3+C4*2' . . E3+G3+C4*2' . . | F3+G3+B3*2' . . F3+G3+B3*2' . . | E3+G3+C4*2 E3+G3+C4*2 F3+A3+D4*2 F3+G3+B3*2 | ${ENDINGS[end]}*3! . ${ENDINGS[end]}*4!`;
const bass = (end: Ending): string => `C2*2' . G1*2' C2*2' . | G1*2' . D2*2' G1*2' . | C2*2 E2*2 F2*2 G2*2 | ${ROOTS[end]}*3! G1' ${ROOTS[end]}*4!`;
const DRUMS = "X . x X . x X x | X . x X . x X x | X x X x X x X X | X . . X X . . .";
const CYMBALS = "X . . . . . . . | X . . . . . . . | . . . . . . X . | X . . . X . . .";

export const theme: Theme = {
  id: 'rex',
  motif: FINALE,
  idea: 'It’s all finale: the last four bars of something triumphant, and then the last four bars of it again. Nobody’s told it that it’s over, and something small and ordinary always gets the last word.',
  cities: {
    normal: {
      how: 'A stadium band on its ninth lap of honour. It gets further away each time, and then there’s a second-hand bell, and it’s back.',
      band: () => {
        /** The big one, whatever key the crowd's in by now. */
        const lap = (line: string, up = 0) => shift(line, up);
        const small = `. . . . C6' . . .`;
        return {
          step: 0.158,
          bar: 8,
          beat: 2,
          open: [
            { by: 'trumpet', line: `${FINALE} | ${rest(8)}`, loud: 0.9, pan: -0.1 },
            { by: 'horn', line: `${under()} | ${rest(8)}`, loud: 0.5, pan: 0.25 },
            { by: 'trombone', line: `${chords('C')} | ${rest(8)}`, loud: 0.5, pan: 0.4 },
            { by: 'tuba', line: `${bass('C')} | ${rest(8)}`, loud: 0.72 },
            { by: 'snare', line: `${DRUMS} | ${rest(8)}`, loud: 0.45, pan: 0.1 },
            { by: 'crash', line: `${CYMBALS} | ${rest(8)}`, loud: 0.27 },
            { by: 'toy', line: `${rest(32)} | ${small}`, loud: 1 },
          ],
          body: [
            // All of it, and the crowd wants more.
            { by: 'trumpet', line: `${FINALE} | ${lap(FINALE)} | ${rest(40)} | ${rest(64)} | ${rest(8)} | ${lap(FINALE, 2)} | ${lap(FINALE, 2)} | ${rest(8)}`, loud: 0.62, pan: -0.1 },
            // From the car park.
            { by: 'muted', line: `${rest(64)} | ${FINALE} | ${rest(8)} | ${rest(64)} | ${rest(8)} | ${rest(72)}`, loud: 0.6, pan: 0.45 },
            // When everybody's gone home.
            { by: 'flugel', line: `${rest(104)} | ${slow(FINALE.replace(/'/g, ''), 2).replace(/!/g, '')} | ${rest(8)} | ${rest(72)}`, loud: 0.62, pan: -0.05 },
            { by: 'strings', line: `${rest(104)} | E4+G4*8, | E4+G4*8, | F4+G4*8, | F4+B4*8, | E4+G4*8, | A4+D5*4, F4+B4*4, | E4+G4*8, | E4+A4*8, | ${rest(8)} | ${rest(72)}`, loud: 0.36 },
            { by: 'cello', line: `${rest(104)} | C3*8, | C3*8, | G2*8, | G2*8, | C3*4, E3*4, | F3*4, G3*4, | C3*8, | A2*8, | ${rest(8)} | ${rest(72)}`, loud: 0.5, pan: -0.25 },
            { by: 'horn', line: `${under('Eb4')} | ${under('F4')} | ${rest(112)} | ${lap(under(), 2)} | ${lap(under(), 2)} | ${rest(8)}`, loud: 0.38, pan: 0.25 },
            { by: 'trombone', line: `${chords('Ab')} | ${chords('F')} | ${rest(112)} | ${lap(chords('Am'), 2)} | ${lap(chords('C'), 2)} | ${rest(8)}`, loud: 0.38, pan: 0.4 },
            { by: 'tuba', line: `${bass('Ab')} | ${bass('F')} | ${bass('C')} | ${rest(8)} | ${rest(72)} | ${lap(bass('Am'), 2)} | ${lap(bass('C'), 2)} | ${rest(8)}`, loud: 0.55 },
            { by: 'snare', line: `${DRUMS} | ${DRUMS} | ${rest(112)} | ${DRUMS} | ${DRUMS} | ${rest(8)}`, loud: 0.34, pan: 0.1 },
            { by: 'tick', line: `${rest(64)} | x . x x . x x x | x . x x . x x x | x x x x x x x x | x . . x x . . . | ${rest(8)} | ${rest(144)}`, loud: 0.4, pan: 0.45 },
            { by: 'crash', line: `${CYMBALS} | ${CYMBALS} | ${rest(112)} | ${CYMBALS} | ${CYMBALS} | ${rest(8)}`, loud: 0.2 },
            { by: 'toy', line: `${rest(96)} | ${small} | ${rest(64)} | ${small} | ${rest(64)} | ${shift(small, 2)}`, loud: 0.85 },
          ],
          close: [
            { by: 'trumpet', line: `${FINALE} | ${rest(8)}`, loud: 0.9, pan: -0.1 },
            { by: 'horn', line: `${under()} | ${rest(8)}`, loud: 0.5, pan: 0.25 },
            { by: 'trombone', line: `${chords('C')} | ${rest(8)}`, loud: 0.5, pan: 0.4 },
            { by: 'tuba', line: `${bass('C')} | ${rest(8)}`, loud: 0.72 },
            { by: 'snare', line: `${DRUMS} | ${rest(8)}`, loud: 0.45, pan: 0.1 },
            { by: 'crash', line: `${CYMBALS} | ${rest(8)}`, loud: 0.27 },
            { by: 'toy', line: `${rest(32)} | . . . . C6*4`, loud: 1 },
          ],
        };
      },
    },
    future: {
      how: 'A victory animation that’s got stuck. It’s had to be escorted off the big screen, and it’s come back up on the lifts.',
      band: () => {
        const lap = (line: string, up = 0) => shift(line, up);
        const small = "C6' . . . . . . .";
        const kick = "X . . X . . X . | X . . X . . X . | X . X . X . X X | X . . . X . . .";
        const zip = "x x X x x X x x | x x X x x X x x | x x x x X X X X | X . . . X . . .";
        return {
          step: 0.15,
          bar: 8,
          beat: 2,
          open: [
            { by: 'lead', line: `${FINALE} | ${rest(8)}`, loud: 0.72 },
            { by: 'brassy', line: `${under()} | ${rest(8)}`, loud: 0.5, pan: 0.2 },
            { by: 'stab', line: `${chords('C')} | ${rest(8)}`, loud: 0.45, pan: -0.25 },
            { by: 'reese', line: `${bass('C')} | ${rest(8)}`, loud: 0.5 },
            { by: 'punch', line: `${kick} | ${rest(8)}`, loud: 0.55 },
            { by: 'spark', line: `${zip} | ${rest(8)}`, loud: 0.3, pan: 0.35 },
            { by: 'bits', line: `${rest(32)} | . . . . ${small.slice(0, 9)}`, loud: 1 },
          ],
          body: [
            { by: 'lead', line: `${FINALE} | ${FINALE} | ${rest(40)} | ${rest(72)} | ${lap(FINALE, 3)} | ${lap(FINALE, 3)} | ${rest(8)}`, loud: 0.52 },
            { by: 'bits', line: `${rest(64)} | ${shift(FINALE, 12)} | ${rest(8)} | ${rest(72)} | ${rest(72)}`, loud: 0.62, pan: 0.4 },
            { by: 'oohs', line: `${rest(104)} | ${slow(FINALE.replace(/'/g, ''), 2).replace(/!/g, '')} | ${rest(8)} | ${rest(72)}`, loud: 0.62 },
            { by: 'warm', line: `${rest(104)} | C4+E4*8 | C4+E4*8 | B3+F4*8 | B3+F4*8 | C4+E4*8 | A3+D4*4 B3+D4*4 | C4+E4*8 | C4+E4*8 | ${rest(8)} | ${rest(72)}`, loud: 0.4 },
            { by: 'sub', line: `${rest(104)} | C2*8 | C2*8 | G1*8 | G1*8 | C2*4 E2*4 | F2*4 G2*4 | C2*8 | A1*8 | ${rest(8)} | ${rest(72)}`, loud: 0.56 },
            { by: 'brassy', line: `${under('Eb4')} | ${under('F#4')} | ${rest(112)} | ${lap(under('F4'), 3)} | ${lap(under(), 3)} | ${rest(8)}`, loud: 0.36, pan: 0.2 },
            { by: 'stab', line: `${chords('Ab')} | ${chords('D')} | ${rest(112)} | ${lap(chords('F'), 3)} | ${lap(chords('C'), 3)} | ${rest(8)}`, loud: 0.34, pan: -0.25 },
            { by: 'reese', line: `${bass('Ab')} | ${bass('D')} | ${rest(112)} | ${lap(bass('F'), 3)} | ${lap(bass('C'), 3)} | ${rest(8)}`, loud: 0.36 },
            { by: 'punch', line: `${kick} | ${kick} | ${kick} | ${rest(8)} | ${rest(72)} | ${kick} | ${kick} | ${rest(8)}`, loud: 0.42 },
            { by: 'spark', line: `${zip} | ${zip} | ${rest(112)} | ${zip} | ${zip} | ${rest(8)}`, loud: 0.24, pan: 0.35 },
            { by: 'bits', line: `${rest(96)} | . . . . ${small.slice(0, 9)} | ${rest(64)} | . . . . ${small.slice(0, 9)} | ${rest(64)} | . . . . ${shift(small.slice(0, 9), 3)}`, loud: 0.85 },
          ],
          close: [
            { by: 'lead', line: `${FINALE} | ${rest(8)}`, loud: 0.72 },
            { by: 'brassy', line: `${under()} | ${rest(8)}`, loud: 0.5, pan: 0.2 },
            { by: 'stab', line: `${chords('C')} | ${rest(8)}`, loud: 0.45, pan: -0.25 },
            { by: 'reese', line: `${bass('C')} | ${rest(8)}`, loud: 0.5 },
            { by: 'punch', line: `${kick} | ${rest(8)}`, loud: 0.55 },
            { by: 'spark', line: `${zip} | ${rest(8)}`, loud: 0.3, pan: 0.35 },
            { by: 'bits', line: `${rest(32)} | . . . . C6*4`, loud: 1 },
          ],
        };
      },
    },
    fantasy: {
      how: 'The end of a coronation: choir, organ and every bell in the building. It finishes, and a sheep outside the window has something to add. It’s played on a crumhorn.',
      band: () => {
        const by = (line: string, up = 0) => shift(line, up - 3);
        const small = "Bb3*2, . . . . .";
        const drums = "X . . X . . X . | X . . X . . X . | X x X x X x X X | X . . . X . . .";
        return {
          step: 0.169,
          bar: 8,
          beat: 2,
          open: [
            { by: 'women', line: by(`${FINALE.replace(/'/g, '')} | ${rest(8)}`), loud: 0.8 },
            { by: 'trumpet', line: by(`${FINALE} | ${rest(8)}`), loud: 0.5, pan: -0.2 },
            { by: 'organ', line: by(`${chords('C').replace(/\*2' \. \./g, '*4').replace(/\*4 (\S+)\*4 \|/g, '*4 $1*4 |')} | ${rest(8)}`), loud: 0.5 },
            { by: 'bassoon', line: by(shift(`${bass('C')} | ${rest(8)}`, 12)), loud: 0.55, pan: 0.25 },
            { by: 'timpani', line: `${drums} | ${rest(8)}`, loud: 0.56 },
            { by: 'handbell', line: by(`C5 E5 G5 C6 G5 E5 C5 E5 | D5 G5 B5 D6 B5 G5 D5 G5 | C6 G5 C6 G5 D6 A5 D6 B5 | C6*4 G5*4 | ${rest(8)}`), loud: 0.27, pan: 0.4 },
            { by: 'crumhorn', line: by(`${rest(32)} | . . . . ${small.slice(0, 7)} . .`), loud: 0.95 },
          ],
          body: [
            { by: 'women', line: by(`${FINALE.replace(/'/g, '')} | ${FINALE.replace(/'/g, '')} | ${rest(40)} | ${rest(72)} | ${shift(FINALE.replace(/'/g, ''), 2)} | ${shift(FINALE.replace(/'/g, ''), 2)} | ${rest(8)}`), loud: 0.56 },
            { by: 'trumpet', line: by(`${rest(32)} | ${FINALE} | ${rest(112)} | ${rest(32)} | ${shift(FINALE, 2)} | ${rest(8)}`), loud: 0.42, pan: -0.2 },
            // It carries on in the vestry.
            { by: 'recorder', line: by(`${rest(64)} | ${shift(FINALE, 12)} | ${rest(8)} | ${rest(144)}`), loud: 0.6, pan: 0.35 },
            { by: 'lute', line: by(`${rest(64)} | ${chords('C')} | ${rest(8)} | ${rest(144)}`), loud: 0.62, pan: 0.2 },
            { by: 'viol', line: by(`${rest(104)} | ${slow(FINALE.replace(/'/g, ''), 2).replace(/!/g, '')} | ${rest(8)} | ${rest(72)}`), loud: 0.6 },
            { by: 'organ', line: by(`${chords('Ab').replace(/\*2' \. \./g, '*4')} | ${chords('F').replace(/\*2' \. \./g, '*4')} | ${rest(40)} | E3+G3+C4*8 | E3+G3+C4*8 | F3+G3+B3*8 | F3+G3+B3*8 | E3+G3+C4*8 | F3+A3+D4*4 F3+G3+B3*4 | E3+G3+C4*8 | E3+A3+C4*8 | ${rest(8)} | ${shift(chords('Am').replace(/\*2' \. \./g, '*4'), 2)} | ${shift(chords('C').replace(/\*2' \. \./g, '*4'), 2)} | ${rest(8)}`), loud: 0.38 },
            { by: 'bassoon', line: by(shift(`${bass('Ab')} | ${bass('F')} | ${bass('C')} | ${rest(8)} | ${rest(72)} | ${shift(bass('Am'), 2)} | ${shift(bass('C'), 2)} | ${rest(8)}`, 12)), loud: 0.45, pan: 0.25 },
            { by: 'timpani', line: `${drums} | ${drums} | ${rest(112)} | ${drums} | ${drums} | ${rest(8)}`, loud: 0.42 },
            { by: 'handbell', line: by(`${rest(176)} | ${shift('C5 E5 G5 C6 G5 E5 C5 E5 | D5 G5 B5 D6 B5 G5 D5 G5 | C6 G5 C6 G5 D6 A5 D6 B5 | C6*4 G5*4', 2)} | ${shift('C5 E5 G5 C6 G5 E5 C5 E5 | D5 G5 B5 D6 B5 G5 D5 G5 | C6 G5 C6 G5 D6 A5 D6 B5 | C6*4 G5*4', 2)} | ${rest(8)}`), loud: 0.2, pan: 0.4 },
            { by: 'crumhorn', line: by(`${rest(96)} | . . . . ${small.slice(0, 7)} . . | ${rest(64)} | . . . . ${small.slice(0, 7)} . . | ${rest(64)} | . . . . ${shift(small.slice(0, 7), 2)} . .`), loud: 0.8 },
          ],
          close: [
            { by: 'women', line: by(`${FINALE.replace(/'/g, '')} | ${rest(8)}`), loud: 0.8 },
            { by: 'trumpet', line: by(`${FINALE} | ${rest(8)}`), loud: 0.5, pan: -0.2 },
            { by: 'organ', line: by(`${chords('C').replace(/\*2' \. \./g, '*4')} | ${rest(8)}`), loud: 0.5 },
            { by: 'bassoon', line: by(shift(`${bass('C')} | ${rest(8)}`, 12)), loud: 0.55, pan: 0.25 },
            { by: 'timpani', line: `${drums} | ${rest(8)}`, loud: 0.56 },
            { by: 'crumhorn', line: by(`${rest(32)} | . . . . Bb3*4,`), loud: 0.95 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A brass band on a pontoon that’s come undone. They finish, and they finish again, a bit further out. When it’s over there’s one small plop.',
      band: () => {
        const by = (line: string, up = 0) => shift(line, up - 5);
        const long = (end: Ending) => chords(end).replace(/\*2' \. \./g, '*4');
        const drums = 'X . . X . . X . | X . . X . . X . | X x X x X x X X | X . . . X . . .';
        const plop = '. . . . X . . .';
        const small = `. . . . Bb4' . . .`;
        const TWICE = slow(FINALE.replace(/['!]/g, ''), 2);
        return {
          step: 0.172,
          bar: 8,
          beat: 2,
          open: [
            { by: 'flugel', line: by(`${FINALE} | ${rest(8)}`), loud: 1.05, pan: -0.2 },
            { by: 'horn', line: by(`${under()} | ${rest(8)}`), loud: 0.6, pan: 0.2 },
            { by: 'harmonium', line: by(`${long('C')} | ${rest(8)}`), loud: 0.42 },
            { by: 'tuba', line: by(shift(`${bass('C')} | ${rest(8)}`, 12)), loud: 0.6, pan: 0.1 },
            { by: 'timpani', line: `${drums} | ${rest(8)}`, loud: 0.5 },
            { by: 'drip', line: `${rest(32)} | ${plop}`, loud: 1.1, pan: 0.25 },
            { by: 'pizz', line: by(`${rest(32)} | ${small}`), loud: 0.7, pan: 0.25 },
          ],
          body: [
            { by: 'flugel', line: by(`${FINALE} | {0.85} ${FINALE} {1} | ${rest(120)} | {0.8} ${shift(FINALE, 2)} | {0.65} ${shift(FINALE, 2)} {1} | ${rest(8)}`), loud: 0.76, pan: -0.2 },
            { by: 'horn', line: by(`${under('Eb4')} | {0.85} ${under('F4')} {1} | ${rest(120)} | {0.8} ${shift(under(), 2)} | {0.65} ${shift(under(), 2)} {1} | ${rest(8)}`), loud: 0.46, pan: 0.2 },
            // It carries on below deck.
            { by: 'sunk', line: by(`${rest(72)} | ${FINALE} | ${rest(8)} | ${rest(144)}`), loud: 0.95, pan: 0.15 },
            { by: 'cello', line: by(`${rest(112)} | ${shift(TWICE, -12)} | ${rest(80)}`), loud: 0.76, pan: -0.1 },
            { by: 'harmonium', line: by(`${long('Ab')} | ${long('F')} | ${rest(48)} | E3+G3+C4*16 | F3+G3+B3*16 | E3+G3+C4*8 | F3+A3+D4*4 F3+G3+B3*4 | E3+G3+C4*8 | E3+A3+C4*8 | ${rest(8)} | ${shift(long('Am'), 2)} | ${shift(long('C'), 2)} | ${rest(8)}`), loud: 0.34 },
            { by: 'tuba', line: by(shift(`${bass('Ab')} | ${bass('F')} | ${rest(120)} | ${shift(bass('Am'), 2)} | ${shift(bass('C'), 2)} | ${rest(8)}`, 12)), loud: 0.46, pan: 0.1 },
            { by: 'timpani', line: `${drums} | ${drums} | ${rest(120)} | ${drums} | ${drums} | ${rest(8)}`, loud: 0.38 },
            { by: 'drip', line: `${rest(64)} | ${plop} | ${rest(32)} | ${plop} | ${rest(64)} | ${plop} | ${rest(64)} | ${plop}`, loud: 0.95, pan: 0.25 },
            { by: 'pizz', line: by(`${rest(64)} | ${small} | ${rest(32)} | ${small} | ${rest(64)} | ${small} | ${rest(64)} | ${shift(small, 2)}`), loud: 0.6, pan: 0.25 },
          ],
          close: [
            { by: 'flugel', line: by(`${FINALE} | ${rest(8)}`), loud: 1, pan: -0.2 },
            { by: 'horn', line: by(`${under()} | ${rest(8)}`), loud: 0.6, pan: 0.2 },
            { by: 'harmonium', line: by(`${long('C')} | ${rest(8)}`), loud: 0.42 },
            { by: 'tuba', line: by(shift(`${bass('C')} | ${rest(8)}`, 12)), loud: 0.6, pan: 0.1 },
            { by: 'timpani', line: `${drums} | ${rest(8)}`, loud: 0.5 },
            { by: 'drip', line: `${rest(32)} | . . X . . . . .`, loud: 1.1, pan: 0.25 },
            { by: 'pizz', line: by(`${rest(32)} | . . Bb4' . . . . .`), loud: 0.7, pan: 0.25 },
          ],
        };
      },
    },
  },
};
