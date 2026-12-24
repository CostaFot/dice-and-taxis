import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** In quarters of a bar. Each corner's: here, out wide, in from the side, and there. */
const corner = (from: string, wide: string, near: string, to: string, unit: number): string =>
  `${from}*${4 * unit} | ${wide}*${2 * unit + unit / 2}~ ${near}*${2 * unit - unit / 2}~ | ${to}*${4 * unit}`;

export const theme: Theme = {
  id: 'kenji',
  motif: 'E4*8 | C5*5 B4*3 | A4*8',
  idea: 'A slow, calm line over something very quick. It swings out wide of the note it wants, and comes into it from the side, exactly on time.',
  cities: {
    normal: {
      how: 'A slide guitar in no hurry at all, on top of a guitar, a bass and a pair of brushes going like a train.',
      band: () => {
        const run = (chords: string) => comp(chords, "1' 2' 3' 2' 1' 3' 2' 3' 1' 2' 3' 2' 1' 3' 2' 3' |", { mid: 'B3' });
        const bass = (notes: string) => notes.split(' ').map((note) => `${note}*2' . ${note}' . . ${shift(note, 7)}' . ${note}*2' . . ${shift(note, 12)}' . ${shift(note, 7)}' .`).join(' | ');
        return {
          step: 0.094,
          bar: 16,
          beat: 4,
          open: [
            { by: 'slide', line: `${corner('E4', 'C5', 'B4', 'A4', 4)} | A4*8 ${rest(8)}`, loud: 1.15, pan: -0.05 },
            { by: 'archtop', line: run('Em C Am Am'), loud: 0.42, pan: 0.35 },
            { by: 'upright', line: bass('E2 C3 A2 A2'), loud: 0.62 },
            { by: 'brush', line: "x x X' x x x X' x x x X' x x x X' x", loud: 0.36, pan: -0.2 },
          ],
          body: [
            { by: 'slide', line: `${corner('A4', 'F5', 'E5', 'D5', 4)} | D5*12~ . . . . | ${corner('D5', 'G4', 'A4', 'B4', 4)} | B4*12 . . . . | ${rest(128)} | ${corner('G5', 'C5', 'D5', 'E5', 4)} | E5*12 . . . . | ${corner('C5', 'F#5', 'G5', 'F#5', 4).replace('F#5*16', 'D#5*16')} | B4*12~ . . . . | ${corner('E4', 'C5', 'B4', 'A4', 4)} | A4*8 . . . . . . . .`, loud: 0.88, pan: -0.05 },
            // The other line through the same bend.
            { by: 'cello', line: `${rest(128)} | ${corner('B3', 'G4', 'F#4', 'E4', 4)} | E4*14 . . | ${corner('E4', 'A3', 'B3', 'C4', 4)} | D4*8~ E4*8~ | ${rest(192)}`, loud: 0.72, pan: 0.1 },
            { by: 'archtop', line: run('Am F Dm G G Em Em B7 Em C Am Em C Am F G Em Am Em C C Am B7 B7 Em C Am Am'), loud: 0.36, pan: 0.35 },
            { by: 'upright', line: bass('A2 F2 D2 G2 G2 E2 E2 B2 E2 C3 A2 E2 C3 A2 F2 G2 E2 A2 E2 C3 C3 A2 B2 B2 E2 C3 A2 A2'), loud: 0.55 },
            { by: 'brush', line: "x x X' x x x X' x x x X' x x x X' x", loud: 0.3, pan: -0.2 },
            { by: 'vibes', line: `${rest(128)} | ${comp('Em9 Cmaj7 Am9 Em9 Cmaj7 Am9 Fmaj7 G6', 'x*14, . . |', { mid: 'B4', size: 3 })} ${rest(192)}`, loud: 0.3, pan: -0.4 },
          ],
          close: [
            { by: 'slide', line: `C5*10~ B4*6~ | E4*8 ${rest(8)} | G4*10~ F#4*6~ | E4*16`, loud: 1.1, pan: -0.05 },
            { by: 'archtop', line: `${run('C Em B7')} E3+B3+E4+G4*16`, loud: 0.42, pan: 0.35 },
            { by: 'upright', line: `${bass('C3 E2 B2')} | E2*16`, loud: 0.62 },
            { by: 'brush', line: `${again("x x X' x x x X' x x x X' x x x X' x |", 3)} X' ${rest(15)}`, loud: 0.36, pan: -0.2 },
          ],
        };
      },
    },
    future: {
      how: 'Drums at a hundred and seventy, a long way below. Above them there’s one line of light going sideways round a corner.',
      band: () => {
        const break1 = 'X . . . . . . . . . X . . . . .';
        const snare = '. . . . X . . x . x . . X . . x';
        const spin = (chords: string) => comp(chords, "1' . 3' 2' . 4' 1' . 3' . 2' 4' . 1' 3' . |", { mid: 'E4', size: 4 });
        const float = (chords: string) => comp(chords, 'x*16 x*16 |'.replace(' x*16 |', ' |'), { mid: 'B3', size: 4 });
        const deep = (notes: string) => notes.split(' ').map((note) => `${note}*7 . . . ${note}*4 . .`).join(' | ');
        return {
          step: 0.088,
          bar: 16,
          beat: 4,
          open: [
            { by: 'lead', line: `${corner('E4', 'C5', 'B4', 'A4', 4)} | A4*12 . . . .`, loud: 1 },
            { by: 'sub', line: deep('E2 C2 A1 A1'), loud: 0.7 },
            { by: 'punch', line: break1, loud: 0.62 },
            { by: 'snare', line: snare, loud: 0.4 },
            { by: 'chip', line: 'x x x x x x x x x x x x x x x x', loud: 0.3, pan: 0.3 },
          ],
          body: [
            { by: 'lead', line: `${corner('E4', 'C5', 'B4', 'A4', 4)} | A4*12 . . . . | ${corner('A4', 'F5', 'E5', 'D5', 4)} | D5*12 . . . . | ${corner('D5', 'A4', 'B4', 'C5', 4)} | C5*12 . . . . | ${corner('E5', 'B5', 'A5', 'G5', 4)} | F#5*12~ . . . . | ${rest(128)} | ${corner('E4', 'C5', 'B4', 'A4', 4)} | A4*12 . . . . | ${corner('C5', 'G5', 'F#5', 'E5', 4)} | E5*12 . . . .`, loud: 0.7 },
            { by: 'seq', line: `${spin('Em7 Cmaj7 Am7 Am7 Am7 Fmaj7 Dm7 Dm7 Dm7 Am7 Fmaj7 Fmaj7 Em7 Em7 Cmaj7 B7 Em7 G6 Am7 Cmaj7 Em7 G6 Am7 B7 Em7 Cmaj7 Am7 Am7 Fmaj7 G6 Em7 Em7')}`, loud: 0.3, pan: -0.35 },
            { by: 'haze', line: float('Em7 C6 Am7 Am7 Am7 F6 Dm7 Dm7 Dm7 Am7 Fmaj7 Fmaj7 Em7 Em7 Cmaj7 B7 Em7 G6 Am7 Cmaj7 Em7 G6 Am7 B7 Em7 C6 Am7 Am7 Fmaj7 G6 Em7 Em7'), loud: 0.27 },
            { by: 'sub', line: deep('E2 C2 A1 A1 A1 F1 D2 D2 D2 A1 F1 F1 E2 E1 C2 B1 E1 G1 A1 C2 E1 G1 A1 B1 E2 C2 A1 A1 F1 G1 E2 E1'), loud: 0.56 },
            { by: 'punch', line: `${again(`${break1} |`, 16)} ${rest(112)} . . . . . . . . . . X . X . X . | ${again(`${break1} |`, 8)}`, loud: 0.5 },
            { by: 'snare', line: `${again(`${snare} |`, 16)} ${rest(112)} | ${rest(8)} . . x . x x X x | ${again(`${snare} |`, 8)}`, loud: 0.3 },
            { by: 'chip', line: 'x x x x x x x x x x x x x x x x', loud: 0.24, pan: 0.3 },
          ],
          close: [
            { by: 'lead', line: `C5*10~ B4*6~ | E4*12 . . . . | G4*10~ F#4*6~ | E4*16`, loud: 0.95 },
            { by: 'haze', line: float('C6 Em7 Em7 Em7'), loud: 0.36 },
            { by: 'sub', line: `${deep('C2 E2 G1')} | E1*16`, loud: 0.7 },
            { by: 'punch', line: `${again(`${break1} |`, 3)} X ${rest(15)}`, loud: 0.6 },
            { by: 'snare', line: `${again(`${snare} |`, 3)} ${rest(16)}`, loud: 0.36 },
            { by: 'chip', line: `${again('x x x x x x x x x x x x x x x x |', 3)} ${rest(16)}`, loud: 0.3, pan: 0.3 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A fiddle leaning back on a cart that’s going downhill sideways. The cittern and the drums can see the edge, and the fiddle’s looking at the view.',
      band: () => {
        const by = (line: string) => shift(line, 5);
        const bend = (from: string, wide: string, near: string, to: string) => `${from}*12 | ${wide}*8~ ${near}*4~ | ${to}*12`;
        const reel = (chords: string) => by(comp(chords, "b' 1' 2' 3' 2' 1' f' 1' 2' 3' 2' 1' |", { mid: 'E4', low: 'G2' }));
        const gallop = 'X . x x . x X . x x . x';
        return {
          step: 0.106,
          bar: 12,
          beat: 3,
          open: [
            { by: 'fiddle', line: by(`${bend('E4', 'C5', 'B4', 'A4')} | A4*9 . . .`), loud: 1.05, pan: -0.1 },
            { by: 'cittern', line: reel('Em C Am Am'), loud: 0.42, pan: 0.35 },
            { by: 'tabor', line: gallop, loud: 0.5 },
            { by: 'finger', line: '. x . . x . . x . . x x', loud: 0.36, pan: -0.35 },
          ],
          body: [
            { by: 'fiddle', line: by(`${bend('A4', 'E5', 'D5', 'C5')} | C5*9 . . . | ${bend('C5', 'F4', 'G4', 'A4')} | B4*9~ . . . | ${bend('E4', 'C5', 'B4', 'A4')} | A4*9 . . . | ${rest(96)} | ${bend('D5', 'A5', 'G5', 'F#5')} | F#5*9 . . . | ${bend('F#5', 'B4', 'C#5', 'D5')} | D5*9 . . . | ${bend('E4', 'C5', 'B4', 'A4')} | A4*9 . . .`), loud: 0.75, pan: -0.1 },
            { by: 'whistle', line: by(`${rest(144)} | ${bend('B4', 'G5', 'F#5', 'E5')} | E5*9 . . . | ${bend('E5', 'A4', 'B4', 'C5')} | B4*9~ . . . | ${rest(144)}`), loud: 0.42, pan: 0.15 },
            { by: 'cittern', line: reel('Am Am F F F F Dm G Em C Am Am Em G C Am C F Am B D D D D Bm Bm G G Em C Am Am'), loud: 0.34, pan: 0.35 },
            { by: 'gamba', line: by('A2*12, | A2*12, | F2*12, | F2*12, | F2*12, | F2*12, | D2*12, | G2*12, | E2*12, | C3*12, | A2*12, | A2*12, | E2*12, | G2*12, | C3*12, | A2*12, | C3*12, | F2*12, | A2*12, | B2*12, | D3*12, | D3*12, | D3*12, | D3*12, | B2*12, | B2*12, | G2*12, | G2*12, | E2*12, | C3*12, | A2*12, | A2*12,'), loud: 0.42, pan: 0.1 },
            { by: 'tabor', line: gallop, loud: 0.38 },
            { by: 'finger', line: '. x . . x . . x . . x x', loud: 0.28, pan: -0.35 },
          ],
          close: [
            { by: 'fiddle', line: by('C5*8~ B4*4~ | E4*9 . . . | G4*8~ F#4*4~ | E4*12'), loud: 1, pan: -0.1 },
            { by: 'cittern', line: `${reel('C Em B')} ${by('E3+B3+E4+G4*12')}`, loud: 0.42, pan: 0.35 },
            { by: 'gamba', line: by('C3*12, | E2*12, | B2*12, | E2+B2*12,'), loud: 0.5, pan: 0.1 },
            { by: 'tabor', line: `${again(`${gallop} |`, 3)} X ${rest(11)}`, loud: 0.45 },
          ],
        };
      },
    },
    eldritch: {
      how: 'The road folds over in the middle, and he goes round the fold sideways with one hand. The water underneath’s in a terrible hurry about it.',
      band: () => {
        const bend = (from: string, wide: string, near: string, to: string) => `${from}*12 | ${wide}*8~ ${near}*4~ | ${to}*12 | ${to}*9 . . .`;
        const LEFT = bend('A4', 'E5', 'D5', 'C5');
        const UNDER = bend('C5', 'F4', 'G4', 'A4');
        const HOME = bend('E4', 'C5', 'B4', 'A4');
        const water = (chords: string) => comp(chords, "b' 1' 2' 3' 2' 1' f' 1' 2' 3' 2' 1' |", { mid: 'E4', low: 'E3' }).replace(/ \|$/, '');
        const bed = (chords: string) => comp(chords, 'b*12, |', { low: 'E2' }).replace(/ \|$/, '');
        const ON = 'Am C F F F Dm F Dm Em C Am Am';
        const FOLD = 'Bbm Db Gb Gb Fm Db Bbm Bbm';
        const OFF = 'Em G Am B7 Em C Am Am';
        return {
          step: 0.112,
          bar: 12,
          beat: 3,
          open: [
            { by: 'saw', line: HOME, loud: 0.95, pan: -0.1 },
            { by: 'marimba', line: water('Em C Am Am'), loud: 0.6, pan: 0.35 },
            { by: 'viol', line: bed('Em C Am Am'), loud: 0.55 },
            { by: 'drip', line: '. x . . x . . x . . x x', loud: 0.3, pan: -0.35 },
          ],
          body: [
            { by: 'saw', line: `${LEFT} | ${UNDER} | ${HOME} | ${shift(LEFT, 1)} | ${shift(HOME, 1)} | ${rest(48)} | ${HOME}`, loud: 0.68, pan: -0.1 },
            { by: 'marimba', line: `${water(ON)} | ${water(FOLD)} | ${water(OFF)}`, loud: 0.5, pan: 0.35 },
            { by: 'viol', line: `${bed(ON)} | ${bed(FOLD)} | ${bed(OFF)}`, loud: 0.5 },
            { by: 'glassy', line: `${rest(144)} | F4+Bb4*12, | F4+Ab4*12, | Gb4+Bb4*12, | Gb4+Bb4*9, . . . | F4+Ab4*12, | F4+Ab4*12, | F4+Bb4*12, | F4+Bb4*9, . . . | G4+B4*12, | G4+B4*12, | E4+A4*12, | D#4+A4*9, . . . | ${rest(48)}`, loud: 0.34, pan: 0.1 },
            { by: 'drip', line: '. x . . x . . x . . x x', loud: 0.22, pan: -0.35 },
            { by: 'tide', line: `x ${rest(47)}`, loud: 0.3, pan: 0.2 },
          ],
          close: [
            { by: 'saw', line: 'C5*8~ B4*4~ | E4*9 . . . | G4*8~ F#4*4~ | E4*12~', loud: 0.95, pan: -0.1 },
            { by: 'marimba', line: `${water('C Em B')} | E3+B3+E4+G4*12`, loud: 0.6, pan: 0.35 },
            { by: 'viol', line: bed('C Em B Em'), loud: 0.55 },
          ],
        };
      },
    },
  },
};
