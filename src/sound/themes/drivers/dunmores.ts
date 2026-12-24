import type { Theme } from '../theme.ts';
import { andThen, comp, rest, shift } from '../write.ts';

/** What Keith says. */
const said = 'A4 C#5*2 B4 G4*2, A4*2,';
/** What Keith meant. She leans on the one he got wrong. */
const meant = 'A4 C#5*2 B4 G#4*2! A4*2,';
/** And then the end, the pair of them, a third apart. */
const his = 'E4 F#4*2 G#4 A4*4,';
const hers = 'G#4 A4*2 B4 C#5*4,';

export const theme: Theme = {
  id: 'dunmores',
  motif: `${said} | ${shift(meant, 12)}`,
  idea: 'Two voices. The second one says what the first one said, with one note put right, and they get to the end together. It’s a different note each time, and it takes both of them.',
  cities: {
    normal: {
      how: 'A bassoon in the driving seat and a flute with the map. A nylon guitar stays out of it.',
      band: () => {
        const pick = (chords: string) => comp(chords, "b' . 2 3 f' . 2 3 |", { mid: 'C#4', low: 'E2' });
        const k = (line: string) => shift(line, -12);
        const m = (line: string) => shift(line, 12);
        return {
          step: 0.228,
          swing: 0.14,
          bar: 8,
          beat: 2,
          open: [
            { by: 'bassoon', line: `${k(said)} | ${rest(8)} | ${k(his)}`, loud: 1.05, pan: -0.35 },
            { by: 'flute', line: `${rest(8)} | ${m(meant)} | ${m(hers)}`, loud: 0.85, pan: 0.35 },
            { by: 'nylon', line: `${pick('A')} A2' . C#4 E4 . . . . | ${pick('A')}`, loud: 0.55 },
            { by: 'brush', line: "x . X' x x . X' .", loud: 0.32, pan: 0.1 },
          ],
          body: andThen([
            // A wrong third, a wrong landing, and then one that he gets right, so she tries it the other way just to be sure.
            { by: 'bassoon', line: `${k('E4 A4*2 G#4 F4*2, E4*2,')} | ${rest(8)} | ${k(his)} | ${k('D4 F#4*2 A4 C5*2, B4*2,')} | ${rest(8)} | ${k('G#4 F#4*2 E4 D4*4,')} | ${k('A4 C#5*2 B4 A4*2, Bb4*2,')} | ${rest(8)} | ${k('F#4*2, E4*2, D4*2, C#4*2,')} | ${k('B3*2, C#4*2, E4*4,')} | ${k(meant)} | ${rest(16)} | ${k(his)} | ${k(said)} | ${rest(8)} | ${k(his)} | ${rest(16)}`, loud: 0.82, pan: -0.35 },
            { by: 'flute', line: `${rest(8)} | ${m('E4 A4*2 G#4 F#4*2! E4*2,')} | ${m(hers)} | ${rest(8)} | ${m('D4 F#4*2 A4 C#5*2! B4*2,')} | ${m('B4 A4*2 G#4 F#4*4,')} | ${rest(8)} | ${m('A4 C#5*2 B4 G#4*2! A4*2,')} | ${m('A4*2, G#4*2, F#4*2, E4*2,')} | ${m('D4*2, E4*2, G#4*4,')} | ${rest(8)} | ${m(said)} | ${m('. . . . G#4*2, A4*2,')} | ${m(hers)} | ${rest(8)} | ${m(meant)} | ${m(hers)} | ${rest(16)}`, loud: 0.64, pan: 0.35 },
            { by: 'nylon', line: `${pick('A F#m A D Bm E7 A A D E7 A A E7 A A')} A2' . C#4 E4 . . . . | ${pick('A E7 A')}`, loud: 0.44 },
            { by: 'upright', line: `A2*3, . E2*3, . | F#2*3, . C#2*3, . | A2*3, . E2*3, . | D2*3, . A2*3, . | B2*3, . F#2*3, . | E2*3, . B2*3, . | A2*3, . E2*3, . | A2*3, . C#3*3, . | D3*2, C#3*2, B2*2, A2*2, | G#2*2, F#2*2, E2*4, | A2*3, . E2*3, . | A2*3, . E2*3, . | E2*8, | A2*3, . E2*3, . | A2*3, . E2*3, . | A2*3, . C#3*3, . | A2*3, . E2*3, . | E2*3, . B2*3, . | A2*3, . E2*3, .`, loud: 0.7 },
            { by: 'brush', line: "x . X' x x . X' .", loud: 0.28, pan: 0.1 },
          ], [
            // Somebody else has had a go at it. They both think it's very good, and they'd both change one thing.
            { by: 'nylon', line: 'A2+A4, C#5*2, B4, E3+G#4*2, A4*2, | D3+F#4, A4*2, G#4, A2+E4*2, F#4*2, | B2+D4, F#4*2, A4, E3+G#4*2, B4*2, | A2+E3+C#4+A4*8,', loud: 0.85 },
            { by: 'bassoon', line: `${rest(24)} | . . . . A2*2, A2*2,`, loud: 0.62, pan: -0.35 },
            { by: 'flute', line: `${rest(24)} | . . . . . . E5*2,`, loud: 0.5, pan: 0.35 },
            { by: 'upright', line: 'A2*3, . E2*3, . | D2*3, . A2*3, . | B2*3, . E2*3, . | A2*6, . .', loud: 0.6 },
            { by: 'brush', line: "x . X' x x . X' .", loud: 0.24, pan: 0.1 },
          ]),
          close: [
            { by: 'bassoon', line: `${k(his)} | ${rest(8)}`.replace(`| ${rest(8)}`, `| ${k('A4*8,')}`).replace('A3*4,', 'G#3*4,'), loud: 1, pan: -0.35 },
            { by: 'flute', line: `${m('G#4 A4*2 B4 D5*4,')} | ${m('C#5*8,')}`, loud: 0.8, pan: 0.35 },
            { by: 'nylon', line: `${pick('E7')} A2+E3+A3+C#4+E4*8`, loud: 0.55 },
            { by: 'upright', line: 'E2*3, . B2*3, . | A2*8', loud: 0.75 },
          ],
        };
      },
    },
    future: {
      how: 'The satnav, and the satnav’s wife. They’ve been set to different sides of the car, and neither of them’s ever been wrong for longer than a bar.',
      band: () => {
        const tick = "A3' . E4' . C#4' . E4' .";
        const chord = (notes: string) => `. . ${notes}' . . ${notes}' . .`;
        return {
          step: 0.214,
          bar: 8,
          beat: 2,
          open: [
            { by: 'acid', line: shift(`${said} | ${rest(8)} | ${his}`, -12), loud: 1, pan: -0.5 },
            { by: 'oohs', line: `${rest(8)} | ${shift(meant, 0)} | ${hers}`, loud: 0.95, pan: 0.5 },
            { by: 'fmBass', line: "A1*3' . . A1' E2*2' | A1*3' . . A1' E2*2' | E1*3' . A1*4", loud: 0.7 },
            { by: 'chip', line: 'x . x x . x x .', loud: 0.4 },
          ],
          body: andThen([
            { by: 'acid', line: shift(`${shift('A4 C5*2 B4 G#4*2, A4*2,', 0)} | ${rest(8)} | ${his} | ${rest(8)} | F#4 A4*2 G4 E4*2, F#4*2, | ${rest(8)} | D4 E4*2 F#4 A4*4, | ${rest(8)} | ${said} | . A4 C#5*2 B4 F4*2, A4 | . . A4 C#5*2 B4 G#4*2 | ${his} | ${rest(32)} | ${said} | ${rest(8)} | ${his}`, -12), loud: 0.72, pan: -0.5 },
            { by: 'oohs', line: `${rest(8)} | ${meant} | ${hers} | ${rest(16)} | F#4 A4*2 G#4! E4*2, F#4*2, | F#4 G#4*2 A4 C#5*4, | ${rest(8)} | . . . . . . G#4 . | . . . . . . . G#4 | . . . . . . . . | ${hers} | ${rest(32)} | ${rest(8)} | ${meant} | ${hers}`, loud: 0.66, pan: 0.5 },
            // The two of them looking out of their own windows.
            { by: 'tines', line: `${rest(96)} | C#5*3 E5 D5*2 C#5*2 | B4*3 C#5 A4*4 | D5*3 F#5 E5*2 D5*2 | C#5*3 B4 B4*4 | ${rest(24)}`, loud: 0.62 },
            { by: 'crystal', line: `${rest(96)} | . . . . E6*2 E6*2 | . . . . C#6*4 | . . . . F#6*2 E6*2 | . . . . G#5*4 | ${rest(24)}`, loud: 0.3, pan: 0.3 },
            { by: 'warm', line: `E3+C#4+E4*16 | ${rest(16)} | F#3+A3+C#4*16 | D3+F#3+B3*8 | E3+G#3+B3*8 | E3+C#4+E4*24 | ${rest(8)} | E3+C#4+E4*8 | F#3+A3+C#4*8 | D3+F#3+A3*8 | E3+G#3+B3*8 | E3+C#4+E4*16 | ${rest(8)}`, loud: 0.3 },
            { by: 'pulse', line: `${rest(64)} | ${[tick, tick, tick, "G#3' . E4' . B3' . E4' .", tick, "F#3' . C#4' . A3' . C#4' .", "D4' . A3' . F#4' . A3' .", "G#3' . E4' . B3' . E4' .", tick, tick, tick].join(' | ')}`, loud: 0.26, pan: -0.15 },
            { by: 'hush', line: `${chord('x').replace(/x'/g, 'x')}`, loud: 0.36, pan: 0.2 },
            { by: 'fmBass', line: "A1*3' . . A1' E2*2' | A1*3' . . A1' E2*2' | E1*3' . A1*4 | A1*3' . . A1' G#1*2' | F#1*3' . . F#1' C#2*2' | F#1*3' . . F#1' C#2*2' | B1*3' . . B1' D2*2' | E1*3' . . E1' G#1*2' | A1*3' . . A1' E2*2' | A1*3' . . A1' E2*2' | A1*3' . . A1' E2*2' | E1*3' . A1*4 | A1*3' . . A1' E2*2' | F#1*3' . . F#1' C#2*2' | D2*3' . . D2' A1*2' | E1*3' . . E1' G#1*2' | A1*3' . . A1' E2*2' | A1*3' . . A1' E2*2' | E1*3' . A1*4", loud: 0.56 },
            { by: 'thump', line: 'x . . . . x . .', loud: 0.45 },
            { by: 'chip', line: 'x . x x . x x .', loud: 0.32 },
          ], [
            { by: 'tines', line: 'A4 C#5*2 B4 G#4*2 A4*2 | F#4 A4*2 G#4 E4*2 F#4*2 | D4 F#4*2 A4 G#4*2 B4*2 | A4*8', loud: 0.76 },
            { by: 'warm', line: 'E3+C#4+E4*8 | F#3+A3+C#4*8 | D3+F#3+B3*4 E3+G#3+B3*4 | E3+C#4+E4*8', loud: 0.36 },
            { by: 'acid', line: shift(`${rest(24)} | . . . . A3*2, A3*2,`, -12), loud: 0.62, pan: -0.5 },
            { by: 'oohs', line: `${rest(24)} | . . . . . . E4*2,`, loud: 0.6, pan: 0.5 },
            { by: 'fmBass', line: "A1*3' . . A1' E2*2' | F#1*3' . . F#1' C#2*2' | B1*3' . E1*3' . | A1*6 . .", loud: 0.56 },
            { by: 'chip', line: 'x . x x . x x .', loud: 0.3 },
          ]),
          close: [
            { by: 'acid', line: shift('E4 F#4*2 G#4 G#4*4, | A4*8,', -12), loud: 1, pan: -0.5 },
            { by: 'oohs', line: 'G#4 A4*2 B4 B4*4, | C#5*8,', loud: 0.95, pan: 0.5 },
            { by: 'fmBass', line: "E1*3' . . E1' G#1*2' | A1*8", loud: 0.7 },
            { by: 'chip', line: 'x . x x . x x . | x . . . . . . .', loud: 0.4 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A crumhorn and a recorder, married. The spinet’s heard all of it before and knows exactly where to come in.',
      band: () => {
        const up = (line: string) => shift(line, 12 - 2);
        const down = (line: string) => shift(line, -2);
        const strum = (chords: string) => comp(chords, "b . 3' 2 1 . 3' . |", { mid: 'D4', low: 'D2' });
        return {
          step: 0.244,
          bar: 8,
          beat: 2,
          open: [
            { by: 'crumhorn', line: `${down(said)} | ${rest(8)} | ${down(his)}`, loud: 0.95, pan: -0.35 },
            { by: 'recorder', line: `${rest(8)} | ${up(meant)} | ${up(hers)}`, loud: 0.85, pan: 0.35 },
            { by: 'spinet', line: `${strum('G')} G2 . B3' D4 . . . . | ${strum('G')}`, loud: 0.62 },
            { by: 'tabor', line: 'X . x . X x x .', loud: 0.36, pan: 0.1 },
          ],
          body: andThen([
            // By the second verse they've stopped waiting for each other to finish.
            { by: 'crumhorn', line: `${down('A4 C#5*2 B4 G#4*2, B4*2,')} | ${rest(8)} | ${down(his)} | ${down('F#4 A4*2 G#4 E4*2, F4*2,')} | ${rest(8)} | ${down('D4 E4*2 F#4 E4*4,')} | ${down(said)} | ${down('. . . . E4*2, F#4*2,')} | ${down('A4 C5*2 B4 G#4*2, A4*2,')} | ${down('. . . . E4*2, D4*2,')} | ${down('C#4*2, E4*2, D4*2, F#4*2,')} | ${down('E4*2, G#4*2, A4*4,')} | ${rest(24)} | ${down(said)} | ${rest(8)} | ${down(his)}`, loud: 0.7, pan: -0.35 },
            { by: 'recorder', line: `${rest(8)} | ${up(meant)} | ${up(hers)} | ${rest(8)} | ${up('F#4 A4*2 G#4 E4*2, F#4*2!')} | ${up('F#4 G#4*2 A4 G#4*4,')} | . . . . ${up('A4 C#5*2 B4')} | ${up('G#4*2, A4*2, C#5*2, D5*2,')} | . . . . ${up('A4 C#5*2 B4')} | ${up('G#4*2, A4*2, G#4*2, F#4*2,')} | ${up('E4*2, G#4*2, F#4*2, A4*2,')} | ${up('G#4*2, B4*2, C#5*4,')} | ${rest(24)} | ${rest(8)} | ${up(meant)} | ${up(hers)}`, loud: 0.62, pan: 0.35 },
            { by: 'spinet', line: `${strum('G G G Em Em D7 G C G C C D7')} G2 D4 G4 B4 A4 G4 D4 B3 | C3 E4 G4 C5 B4 G4 E4 C4 | D3 F#4 A4 C5 B4 A4 F#4 D4 | ${strum('G')} G2 . B3' D4 . . . . | ${strum('G')}`, loud: 0.5 },
            { by: 'gamba', line: 'G2*8, | G2*8, | G2*8, | E2*8, | E2*8, | D2*8, | G2*8, | C3*8, | G2*8, | C3*8, | C3*8, | D3*8, | G2*8, | C3*8, | D3*8, | G2*8, | G2*8, | G2*8,', loud: 0.45, pan: -0.1 },
            { by: 'tabor', line: 'X . x . X x x .', loud: 0.3, pan: 0.1 },
          ], [
            { by: 'spinet', line: down('A2+A4, C#5*2, B4, E3+G#4*2, A4*2, | D3+F#4, A4*2, G#4, A2+E4*2, F#4*2, | B2+D4, F#4*2, A4, E3+G#4*2, B4*2, | A2+E3+C#4+A4*8,'), loud: 0.9 },
            { by: 'crumhorn', line: `${rest(24)} | . . . . ${down('A3*2, A3*2,')}`, loud: 0.56, pan: -0.35 },
            { by: 'recorder', line: `${rest(24)} | . . . . . . ${up('E4*2,')}`, loud: 0.5, pan: 0.35 },
            { by: 'gamba', line: 'G2*8, | C3*4, G2*4, | A2*4, D3*4, | G2*8,', loud: 0.42, pan: -0.1 },
            { by: 'tabor', line: 'X . x . X x x .', loud: 0.26, pan: 0.1 },
          ]),
          close: [
            { by: 'crumhorn', line: `${down('E4 F#4*2 G#4 G#4*4,')} | ${down('A4*8,')}`, loud: 0.95, pan: -0.35 },
            { by: 'recorder', line: `${up('G#4 A4*2 B4 B4*4,')} | ${up('C#5*8,')}`, loud: 0.8, pan: 0.35 },
            { by: 'spinet', line: `${strum('D7')} G2+D3+G3+B3+D4+G4*8`, loud: 0.62 },
            { by: 'gamba', line: 'D2*8, | G2*8,', loud: 0.5, pan: -0.1 },
          ],
        };
      },
    },
    eldritch: {
      how: 'He’s got the chart and she’s got the tide table. The same street’s in two different places, and they’re both right.',
      band: () => {
        const down = (line: string) => shift(line, -12);
        const strum = (chords: string) => comp(chords, "b*3, . 1, 2, 3*2, |", { mid: 'E4', low: 'E2' });
        return {
          step: 0.25,
          bar: 8,
          beat: 2,
          open: [
            { by: 'cello', line: `${down(said)} | ${rest(8)} | ${down(his)}`, loud: 1.1, pan: -0.35 },
            { by: 'oboe', line: `${rest(8)} | ${meant} | ${hers}`, loud: 0.85, pan: 0.35 },
            { by: 'sunk', line: `${strum('A')} ${strum('A')} ${comp('E7 A', 'b*2, x*2,', { mid: 'E4', low: 'E2' })}`, loud: 0.55 },
          ],
          body: [
            // The street's in A, then it's in C, then it's in E flat, and then it's back. They haven't noticed.
            { by: 'cello', line: `${down(said)} | ${rest(8)} | ${down(his)} | ${down(shift(said, 3))} | ${rest(8)} | ${down(shift(his, 3))} | ${down(shift(said, 6))} | ${rest(8)} | ${rest(32)} | ${down(meant)} | ${rest(8)} | ${down(his)} | ${down(his)} | ${rest(16)}`, loud: 0.85, pan: -0.35 },
            { by: 'oboe', line: `${rest(8)} | ${meant} | ${hers} | ${rest(8)} | ${shift(meant, 3)} | ${shift(hers, 3)} | ${rest(8)} | ${shift(meant, 6)} | ${rest(32)} | ${rest(8)} | ${said} | ${hers} | ${shift(hers, 0)} | ${rest(16)}`, loud: 0.7, pan: 0.35 },
            { by: 'sunk', line: `${strum('A A')} ${comp('E7 A', 'b*2, x*2,', { mid: 'E4', low: 'E2' })} | ${strum('C C')} ${comp('G7 C', 'b*2, x*2,', { mid: 'E4', low: 'E2' })} | ${strum('Eb Eb')} A4, C#5*2, B4, G#4*4, | F#4, A4*2, G#4, E4*2, F#4*2, | D4, F#4*2, A4, G#4*2, B4*2, | A4*8, | ${strum('A A')} ${comp('E7 A E7 A', 'b*2, x*2,', { mid: 'E4', low: 'E2' })} | A2, E3, A3, C#4, E4, A4, C#5*2, | A2+E3+A3*8,`, loud: 0.5 },
            { by: 'harmonium', line: `${rest(64)} | E3+A3+C#4*4, D3+G#3+B3*4, | D3+F#3+A3*4, C#3+E3+A3*4, | D3+F#3+B3*4, D3+G#3+B3*4, | C#3+E3+A3*8, | ${rest(48)}`, loud: 0.4, pan: 0.1 },
            { by: 'clock', line: 'x . . . x . . .', loud: 0.3, pan: 0.15 },
            { by: 'tide', line: `x ${rest(23)}`, loud: 0.3, pan: -0.15 },
          ],
          close: [
            { by: 'cello', line: `${down('E4 F#4*2 G#4 G#4*4,')} | ${down('A4*8,')}`, loud: 1.05, pan: -0.35 },
            { by: 'oboe', line: 'G#4 A4*2 B4 B4*4, | C#5*8,', loud: 0.8, pan: 0.35 },
            { by: 'sunk', line: `${strum('E7')} A2+E3+A3+C#4+E4*8`, loud: 0.55 },
          ],
        };
      },
    },
  },
};
