import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** Four square lines. The only thing wrong is where he leans. */
const one = 'E4*2, F4*2! G4*2, E4*2, | D4*2, E4*2! F4*4,';
const two = 'E4*2, F4*2! G4*2, C5*2, | B4*2, D5*2! C5*4,';
const three = 'A4*2, B4*2! C5*2, A4*2, | G4*2, A4*2! G4*4,';
const four = 'F4*2, G4*2! A4*2, F4*2, | E4*2, F4*2! D4*4,';
const verse = `${one} | ${two}`;
const middle = `${three} | ${four}`;

/** Quiet, LOUD, quiet, quiet. All day. */
const lean = (quiet: string, loud: string) => `${quiet} . ${loud} . ${quiet} . ${quiet} .`;

export const theme: Theme = {
  id: 'steve',
  motif: one,
  idea: 'The most ordinary tune that anybody could write, square and tidy, and he leans on the second beat of every bar the whole way through. Nothing else about it’s wrong.',
  cities: {
    normal: {
      how: 'A school hall: piano, one oboe, and somebody on the cymbal who’s been told that it goes on two.',
      band: () => {
        const left = (chords: string) => comp(chords, "b*2, xf*2! b*2, x*2, |", { mid: 'G3', low: 'G2' });
        const A = 'C G7 C G7';
        const B = 'F C Dm G7';
        const drums = [
          { by: 'thump' as const, line: lean('.', 'X'), loud: 0.75 },
          { by: 'crash' as const, line: '. . X . . . . .', loud: 0.3, pan: 0.2 },
          { by: 'snare' as const, line: 'x . X . x . x .', loud: 0.4, pan: -0.1 },
        ];
        return {
          step: 0.2,
          bar: 8,
          beat: 2,
          open: [
            { by: 'piano', line: verse, loud: 1.05, pan: -0.1 },
            { by: 'pub', line: left(A), loud: 0.42, pan: 0.15 },
            { by: 'trombone', line: ". . C3' . . . . . | . . G2' . . . . .", loud: 0.7, pan: 0.3 },
            ...drums,
          ],
          body: [
            { by: 'piano', line: `${rest(64)} | ${verse} | ${rest(32)} | ${shift(verse, 2)} | D4*2, F4*2! G4*2, B4*2, | A4*2, B4*2! G4*4,`, loud: 0.8, pan: -0.1 },
            // It isn't the oboe's fault either.
            { by: 'oboe', line: `${middle} | ${verse} | ${shift('C4*2, D4*2! E4*2, C4*2, | B3*2, C4*2! D4*4, | C4*2, D4*2! E4*2, E4*2, | D4*2, F4*2! E4*4,', 12)} | ${middle} | ${shift('C4*2, D4*2! E4*2, C4*2, | B3*2, C4*2! D4*4, | C4*2, D4*2! E4*2, E4*2, | D4*2, F4*2! E4*4,', 14)} | ${rest(16)}`, loud: 0.62, pan: 0.2 },
            { by: 'pub', line: `${left(`${B} ${A} ${A} ${B}`)} ${left('D A7 D A7 G7 G7')}`, loud: 0.4, pan: 0.15 },
            { by: 'trombone', line: `${[...'FCDGCGCGCGCGFCDG'].map((note) => `. . ${note}${'FG'.includes(note) ? 2 : 3}' . . . . .`).join(' | ')} | . . D3' . . . . . | . . A2' . . . . . | . . D3' . . . . . | . . A2' . . . . . | . . G2' . . . . . | . . G2' . . . . .`, loud: 0.58, pan: 0.3 },
            { by: 'strings', line: `${rest(96)} | C4+F4+A4*8, | C4+E4+G4*8, | A3+D4+F4*8, | B3+D4+G4*8, | A3+D4+F#4*8, | A3+C#4+G4*8, | A3+D4+F#4*8, | A3+C#4+G4*8, | B3+D4+F4*8, | B3+D4+F4*8,`, loud: 0.34 },
            ...drums.map((drum) => ({ ...drum, loud: drum.loud * 0.8 })),
          ],
          close: [
            { by: 'piano', line: 'E4*2, F4*2! G4*2, C5*2, | B4*2, D5*2! C5*4,', loud: 1, pan: -0.1 },
            { by: 'pub', line: `${left('C')} G2+B3+F4*2, C3+E3+C4*2! C3+G3+E4*4,`, loud: 0.42, pan: 0.15 },
            { by: 'trombone', line: ". . C3' . . . . . | . . C3*2! . . . .", loud: 0.65, pan: 0.3 },
            { by: 'thump', line: '. . X . . . . . | . . X . . . . .', loud: 0.75 },
            { by: 'snare', line: 'x . X . x . x . | x . X . x . . .', loud: 0.4, pan: -0.1 },
            { by: 'crash', line: `. . X . . . . . | ${rest(8)}`, loud: 0.3, pan: 0.2 },
          ],
        };
      },
    },
    future: {
      how: 'What plays while you’re on hold to a very reliable company. The machine that makes it was given one number wrong, on the first day.',
      band: () => {
        const pad = (chords: string) => comp(chords, 'x*8 |', { mid: 'B3', size: 4 });
        const pluck = (chords: string) => comp(chords, '1 3 4 3 2 3 4 3 |', { mid: 'C5', size: 4 });
        const A = 'Cmaj7 G7 Cmaj7 G7sus4';
        const B = 'Fmaj7 Cmaj7 Dm7 G7';
        const bass = (notes: string) => notes.split(' ').map((note) => `${note}, . ${shift(note, 12)}*2! ${note}, . . .`).join(' | ');
        const kit = [
          { by: 'punch' as const, line: lean('x', 'X'), loud: 0.5 },
          { by: 'clap' as const, line: '. . X . . . . .', loud: 0.6 },
          { by: 'chip' as const, line: 'x x X x x x x x', loud: 0.36, pan: 0.25 },
        ];
        return {
          step: 0.19,
          bar: 8,
          beat: 2,
          open: [
            { by: 'tines', line: shift(verse, 0), loud: 1.05 },
            { by: 'warm', line: pad(A), loud: 0.42 },
            { by: 'rubber', line: bass('C2 G1 C2 G1'), loud: 0.55 },
            ...kit,
          ],
          body: [
            { by: 'tines', line: `${verse} | ${rest(32)} | ${verse} | ${rest(64)} | ${shift(verse, -2)} | ${rest(16)}`.replace(/^/, ''), loud: 0.85 },
            { by: 'crystal', line: `${rest(32)} | ${shift(middle, 12)} | ${shift('C4*2, D4*2! E4*2, C4*2, | B3*2, C4*2! D4*4, | C4*2, D4*2! E4*2, E4*2, | D4*2, F4*2! E4*4,', 12)} | ${rest(32)} | ${rest(80)}`, loud: 0.42, pan: 0.3 },
            // Your call's important.
            { by: 'oohs', line: `${rest(96)} | ${middle} | A4*2, B4*2! C5*2, D5*2, | C5*2, D5*2! E5*4, | F5*2, E5*2! D5*2, C5*2, | B4*2, C5*2! D5*4, | ${rest(48)}`, loud: 0.62, pan: -0.1 },
            { by: 'warm', line: `${pad(`${A} ${B} ${A} ${B} ${B}`)} ${pad('Bb6 F7 Bb6 F7 G7sus4 G7')}`, loud: 0.36 },
            { by: 'seq', line: `${rest(64)} | ${pluck(`${A} ${B} ${B}`)} ${pluck('Bbmaj7 F7 Bbmaj7 F7')} ${rest(16)}`, loud: 0.26, pan: -0.35 },
            { by: 'rubber', line: bass('C2 G1 C2 G1 F1 C2 D2 G1 C2 G1 C2 G1 F1 C2 D2 G1 F1 C2 D2 G1 Bb1 F1 Bb1 F1 G1 G1'), loud: 0.46 },
            ...kit.map((drum) => ({ ...drum, loud: drum.loud * 0.8 })),
          ],
          close: [
            { by: 'tines', line: 'E4*2, F4*2! G4*2, C5*2, | B4*2, D5*2! C5*4,', loud: 1 },
            { by: 'warm', line: 'E3+G3+B3+C4*8 | F3+G3+B3+D4*2 E3+G3+C4*6', loud: 0.42 },
            { by: 'rubber', line: 'C2, . C3*2! C2, . . . | G1, . C2*6!', loud: 0.55 },
            { by: 'punch', line: 'x . X . x . x . | x . X . . . . .', loud: 0.5 },
            { by: 'clap', line: '. . X . . . . . | . . X . . . . .', loud: 0.6 },
            { by: 'crystal', line: `${rest(12)} C6*4`, loud: 0.4, pan: 0.3 },
          ],
        };
      },
    },
    fantasy: {
      how: 'The village band, who’ve rehearsed. Everybody’s danced to it for four hundred years, and everybody comes down on the wrong foot.',
      band: () => {
        const strum = (chords: string) => comp(chords, "b' . x! . f' . x' . |", { mid: 'E4', low: 'C3' });
        const A = 'C G C G';
        const B = 'F C Dm G';
        const low = (notes: string) => notes.split(' ').map((note) => `${note}, . ${note}*2! ${shift(note, 7)}, . ${note}, .`).join(' | ');
        const feet = [
          { by: 'tabor' as const, line: 'x . X . x x x .', loud: 0.6, pan: 0.1 },
          { by: 'tambourine' as const, line: '. . X . . . . .', loud: 0.55, pan: 0.35 },
          { by: 'war' as const, line: '. . X . . . . .', loud: 0.4 },
        ];
        /** With a few more buttons on. */
        const fancy = 'E5 E5 F5*2! G5 F5 E5*2 | D5 D5 E5*2! F5*2 A5*2 | G5 E5 F5*2! G5*2 C6*2 | B5 A5 D6*2! C6*4';
        return {
          step: 0.212,
          bar: 8,
          beat: 2,
          open: [
            { by: 'fiddle', line: shift(verse, 0), loud: 1.05, pan: -0.15 },
            { by: 'cittern', line: strum(A), loud: 0.5, pan: 0.3 },
            { by: 'bassoon', line: low('C3 G2 C3 G2'), loud: 0.55 },
            ...feet,
          ],
          body: [
            { by: 'fiddle', line: `${verse} | ${middle} | ${rest(32)} | ${shift(verse, 12)} | ${middle} | ${verse}`, loud: 0.68, pan: -0.15 },
            { by: 'recorder', line: `${rest(32)} | ${shift('F4*2, G4*2! A4*2, F4*2, | E4*2, F4*2! E4*4, | D4*2, E4*2! F4*2, D4*2, | C4*2, D4*2! B3*4,', 12)} | ${fancy} | ${rest(32)} | ${shift('F4*2, G4*2! A4*2, F4*2, | E4*2, F4*2! E4*4, | D4*2, E4*2! F4*2, D4*2, | C4*2, D4*2! B3*4,', 12)} | ${fancy}`, loud: 0.62, pan: 0.2 },
            { by: 'cittern', line: strum(`${A} ${B} ${A} ${A} ${B} ${A}`), loud: 0.42, pan: 0.3 },
            { by: 'bassoon', line: low('C3 G2 C3 G2 F2 C3 D3 G2 C3 G2 C3 G2 C3 G2 C3 G2 F2 C3 D3 G2 C3 G2 C3 G2'), loud: 0.48 },
            { by: 'hurdy', line: `${rest(96)} | C3+G3*31 . | C3+G3*31 . | C3+G3*31 .`, loud: 0.28, pan: -0.3 },
            ...feet.map((drum) => ({ ...drum, loud: drum.loud * 0.8 })),
          ],
          close: [
            { by: 'fiddle', line: 'E4*2, F4*2! G4*2, C5*2, | B4*2, D5*2! C5*4,', loud: 1, pan: -0.15 },
            { by: 'recorder', line: 'C5*2, D5*2! E5*2, E5*2, | D5*2, F5*2! E5*4,', loud: 0.6, pan: 0.2 },
            { by: 'cittern', line: `${strum('C')} G3+B3+F4*2 C3+E3+G3+C4*2! C3+G3+C4+E4*4`, loud: 0.5, pan: 0.3 },
            { by: 'bassoon', line: `${low('C3')} | G2*2, C3*2! C3*4,`, loud: 0.55 },
            { by: 'tabor', line: 'x . X . x x x . | x . X . x . . .', loud: 0.6, pan: 0.1 },
            { by: 'war', line: '. . X . . . . . | . . X . . . . .', loud: 0.4 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A bandstand orchestra that leans on the third beat, then the first, then one that isn’t there. His is the only part you could set a watch by, and by the end they have.',
      band: () => {
        // Everybody's got their own idea of where it goes, and it's a new one every bar.
        const LEANS = ["b, . x, . X . x, .", "X . b, . x, . x, .", "b, . x, . x, X . x,", "b, . x, . x, . X ."];
        const wander = (chords: string) => chords.split(' ').map((chord, i) => comp(chord, LEANS[i % 4] as string, { mid: 'E4', low: 'C3' })).join(' | ');
        const agreed = (chords: string) => comp(chords, 'b, . X . x, . x, . |', { mid: 'E4', low: 'C3' }).replace(/ \|$/, '');
        const low = (notes: string) => notes.split(' ').map((note) => `${note}*3, . ${shift(note, -5)}*3, .`).join(' | ');
        const stamps = 'x . . . X . . . | X . . . x . . . | x . . . . X . . | x . . . . . X .';
        const A = 'C G C G';
        const B = 'F C Dm G';
        const TUNE_LOW = 'C3 G2 C3 G2';
        const MIDDLE_LOW = 'F2 C3 D3 G2';
        return {
          step: 0.222,
          bar: 8,
          beat: 2,
          open: [
            { by: 'clarinet', line: verse, loud: 1.05, pan: -0.1 },
            { by: 'sunk', line: wander(A), loud: 0.6, pan: 0.3 },
            { by: 'tuba', line: low(TUNE_LOW), loud: 0.6, pan: -0.3 },
            { by: 'frame', line: stamps, loud: 0.55 },
            { by: 'wood', line: '. . X . . . . .', loud: 0.35, pan: 0.1 },
          ],
          body: [
            { by: 'clarinet', line: `${verse} | ${middle} | ${verse} | ${middle} | ${verse}`, loud: 0.76, pan: -0.1 },
            { by: 'sunk', line: `${wander(A)} | ${wander(B)} | ${wander(A)} | ${agreed(B)} | ${agreed(A)}`, loud: 0.5, pan: 0.3 },
            { by: 'harmonium', line: `${rest(32)} | F3+A3+C4*8, | E3+G3+C4*8, | F3+A3+D4*8, | F3+G3+B3*8, | ${rest(32)} | F3+A3+C4*8, | E3+G3+C4*8, | F3+A3+D4*8, | F3+G3+B3*8, | G3+C4*8, | F3+G3+B3*8, | G3+C4*8, | D3+G3+B3*4, E3+G3+C4*4,`, loud: 0.32 },
            { by: 'tuba', line: low(`${TUNE_LOW} ${MIDDLE_LOW} ${TUNE_LOW} ${MIDDLE_LOW} ${TUNE_LOW}`), loud: 0.5, pan: -0.3 },
            { by: 'frame', line: `${stamps} | ${stamps} | ${stamps} | ${again('x . X . x . x . |', 8)}`.replace(/ ?\|$/, ''), loud: 0.42 },
            { by: 'wood', line: '. . X . . . . .', loud: 0.28, pan: 0.1 },
          ],
          close: [
            { by: 'clarinet', line: 'E4*2, F4*2! G4*2, C5*2, | B4*2, D5*2! C5*4,', loud: 1, pan: -0.1 },
            { by: 'sunk', line: 'C3, . E4+G4+C5! . E4+G4, . E4+G4, . | G2, . F4+G4+B4! . C3+E4+G4*4,', loud: 0.6, pan: 0.3 },
            { by: 'tuba', line: 'C3*3, . G2*3, . | G2*2, . . C3*4,', loud: 0.6, pan: -0.3 },
            { by: 'frame', line: 'x . X . x . x . | x . X . x . . .', loud: 0.55 },
            { by: 'wood', line: '. . X . . . . .', loud: 0.35, pan: 0.1 },
          ],
        };
      },
    },
  },
};
