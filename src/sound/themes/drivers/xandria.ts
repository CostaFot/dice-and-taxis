import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest, shift } from '../write.ts';

/** Every leap's off the same rock. */
const CHARGE = 'D4! A4*5! | D4! B4*5! | D4! D5*3! E5*2! | A4*6!';
const BANNER = 'D4! F#5*5! | D4! E5*5! | D4! D5*3! B4*2! | A4*6!';
/** The view from the top of the ring road. */
const PLAIN = 'G4*2 D5*4 | B4*2 F#5*4 | E5*3 D5*3 | A4*6 | G4*2 D5*4 | B4*2 G5*4 | F#5*2 E5*2 D5*2 | E5*6';
const VICTORY = 'D4! A4*5! | D4! D5*5! | D4! F#5*3! E5*2! | D5*6!';

/** She calls. Somebody answers, from the far side of the multi-storey. It's her. */
const CALLS = `D4! A4*5! | ${rest(6)} | D4! B4*5! | ${rest(6)} | D4! D5*5! | ${rest(6)} | ${rest(12)}`;
const ECHO = `${rest(6)} | D4, A4*5, | ${rest(6)} | D4, B4*5, | ${rest(6)} | D4, D5*5, | ${rest(12)}`;
const ROLL = `X . . . . . | ${rest(6)} | X . . . . . | ${rest(6)} | X . . . . . | {0.25>1} x x x x x x x x x x x x X X X X X X`;

export const theme: Theme = {
  id: 'xandria',
  motif: CHARGE,
  idea: 'Wide, open and enormous, all leaps and drums, and completely sincere. It’s far too big for the road and it never lets on that it’s noticed.',
  cities: {
    normal: {
      how: 'The entire brass section of a Tuesday evening band class, and one set of kettledrums. They’re playing to a mini-roundabout and they mean every bar.',
      band: () => {
        const wall = (chords: string) => comp(chords, "x! . x' x' . x' |", { mid: 'A3', size: 3 });
        const sky = (chords: string) => comp(chords, 'x*6 |', { mid: 'D4', size: 3 });
        const drums = 'X . . x x x';
        return {
          step: 0.232,
          bar: 6,
          beat: 2,
          open: [
            { by: 'horn', line: CHARGE, loud: 1.05, pan: -0.15 },
            { by: 'trumpet', line: `${rest(12)} | . D5*3! E5*2! | A4*6!`, loud: 0.62, pan: 0.2 },
            { by: 'trombone', line: wall('D5 G D A'), loud: 0.56, pan: 0.4 },
            { by: 'tuba', line: 'D2*4! . . | G2*4! . . | D2*4! . . | A2*4! . .', loud: 0.75 },
            { by: 'timpani', line: again(`${drums} |`, 4), loud: 0.75 },
            { by: 'crash', line: `X ${rest(23)}`, loud: 0.3 },
          ],
          body: andThen([
            { by: 'horn', line: `${CHARGE} | ${BANNER} | ${rest(48)} | ${CHARGE} | ${VICTORY}`, loud: 0.8, pan: -0.15 },
            { by: 'trumpet', line: `${rest(24)} | ${BANNER} | ${rest(48)} | ${CHARGE} | ${VICTORY}`, loud: 0.5, pan: 0.2 },
            { by: 'strings', line: `${rest(48)} | ${PLAIN} | ${sky('D G D A D G A D')}`, loud: 0.62 },
            { by: 'cello', line: `${rest(48)} | B3*6 | D4*6 | G3*6 | F#3*6 | B3*6 | D4*6 | A3*6 | C#4*6 | ${rest(48)}`, loud: 0.5, pan: -0.35 },
            { by: 'trombone', line: `${wall('D5 G D A D G Bm A')} ${rest(48)} | ${wall('D5 G D A D G A D')}`, loud: 0.42, pan: 0.4 },
            { by: 'tuba', line: 'D2*4! . . | G2*4! . . | D2*4! . . | A2*4! . . | D2*4! . . | G2*4! . . | B2*4! . . | A2*4! . . | G2*6 | G2*6 | E2*6 | D2*6 | G2*6 | G2*6 | A2*6 | A2*6 | D2*4! . . | G2*4! . . | D2*4! . . | A2*4! . . | D2*4! . . | G2*4! . . | A2*4! . . | D2*4! . .', loud: 0.6 },
            { by: 'timpani', line: `${again(`${drums} |`, 8)} ${again('x . . . . . |', 7)} x x x X X X | ${again(`${drums} |`, 8)}`, loud: 0.56 },
            { by: 'crash', line: `X ${rest(23)} | X ${rest(23)} | ${rest(48)} | X ${rest(23)} | X ${rest(23)}`, loud: 0.24 },
          ], [
            { by: 'horn', line: CALLS, loud: 0.8, pan: -0.15 },
            { by: 'trumpet', line: ECHO, loud: 0.3, pan: 0.5, wet: 1 },
            { by: 'strings', line: `D3+A3*48,`, loud: 0.42 },
            { by: 'timpani', line: ROLL, loud: 0.56 },
          ]),
          close: [
            { by: 'horn', line: VICTORY, loud: 1.05, pan: -0.15 },
            { by: 'trumpet', line: VICTORY, loud: 0.6, pan: 0.2 },
            { by: 'strings', line: sky('D G A D'), loud: 0.5 },
            { by: 'trombone', line: `${wall('D5 G A')} D3+A3+F#4*6!`, loud: 0.56, pan: 0.4 },
            { by: 'tuba', line: 'D2*4! . . | G2*4! . . | A2*4! . . | D2*6!', loud: 0.75 },
            { by: 'timpani', line: `${drums} | ${drums} | X x x X x x | X . . . . .`, loud: 0.75 },
          ],
        };
      },
    },
    future: {
      how: 'The size of a planet, in a lane for buses. The drums are three streets wide, and somewhere a parking sensor’s trying to join in.',
      band: () => {
        const wall = (chords: string) => comp(chords, 'x! . . x*3 |', { mid: 'D4', size: 3 });
        const sky = (chords: string) => comp(chords, 'x*6 |', { mid: 'A3', size: 4 });
        const drums = 'X . x x . x';
        return {
          step: 0.22,
          bar: 6,
          beat: 2,
          open: [
            { by: 'brassy', line: CHARGE, loud: 0.85 },
            { by: 'lead', line: CHARGE, loud: 0.5, pan: 0.15 },
            { by: 'stab', line: wall('D5 G D A'), loud: 0.45, pan: -0.3 },
            { by: 'reese', line: 'D2*5! . | G1*5! . | D2*5! . | A1*5! .', loud: 0.62 },
            { by: 'boom', line: 'X . . . . . | X . . . . . | X . . . . . | X . . . . .', loud: 0.75 },
            { by: 'timpani', line: again(`${drums} |`, 4), loud: 0.56 },
          ],
          body: [
            { by: 'brassy', line: `${CHARGE} | ${VICTORY} | ${rest(48)} | ${CHARGE} | ${BANNER} | ${CHARGE} | ${VICTORY}`, loud: 0.62 },
            { by: 'lead', line: `${rest(48)} | ${PLAIN} | ${rest(24)} | ${BANNER} | ${CHARGE} | ${VICTORY}`, loud: 0.52, pan: 0.15 },
            { by: 'stab', line: `${wall('D5 G D A D G A D')} ${rest(48)} | ${wall('D5 G D A D G Bm A D5 G D A D G A D')}`, loud: 0.34, pan: -0.3 },
            { by: 'warm', line: `${rest(48)} | ${sky('G Bm Em7 D G G D/A A')} ${rest(96)}`, loud: 0.4 },
            { by: 'reese', line: `D2*5 . | G1*5 . | D2*5 . | A1*5 . | D2*5 . | G1*5 . | A1*5 . | D2*5 . | G1*6 | B1*6 | E1*6 | D2*6 | G1*6 | G1*6 | A1*6 | A1*6 | ${again('D2*5 . | G1*5 . | D2*5 . | A1*5 . | D2*5 . | G1*5 . | A1*5 . | D2*5 . |', 2)}`, loud: 0.42 },
            { by: 'boom', line: 'X . . . . .', loud: 0.6 },
            { by: 'timpani', line: `${again(`${drums} |`, 8)} ${rest(42)} | x x x X X X | ${again(`${drums} |`, 16)}`, loud: 0.42 },
            { by: 'blip', line: `${rest(48)} | ${again(`. . . . . . | D6' . D6' . D6' . |`, 4)} ${rest(96)}`, loud: 0.27, pan: 0.5 },
          ],
          close: [
            { by: 'brassy', line: VICTORY, loud: 0.85 },
            { by: 'lead', line: VICTORY, loud: 0.5, pan: 0.15 },
            { by: 'stab', line: `${wall('D5 G A')} D4+A4+D5*6!`, loud: 0.45, pan: -0.3 },
            { by: 'reese', line: 'D2*5! . | G1*5! . | A1*5! . | D2*6!', loud: 0.6 },
            { by: 'boom', line: 'X . . . . . | X . . . . . | X . . . . . | X . . . . .', loud: 0.75 },
            { by: 'timpani', line: `${drums} | ${drums} | X x x X x x | X . . . . .`, loud: 0.56 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Everybody the theatre’s got: a choir, two shawms, a hurdy-gurdy and a drum that needed its own cart. It was booked for a siege, and it’s been brought to a bend.',
      band: () => {
        const by = (line: string) => shift(line, -2);
        const wall = (chords: string) => by(comp(chords, 'x*5! . |', { mid: 'A3', size: 3 }));
        const drums = 'X . . X x x';
        return {
          step: 0.243,
          bar: 6,
          beat: 2,
          open: [
            { by: 'shawm', line: by(CHARGE), loud: 0.95, pan: -0.2 },
            { by: 'men', line: by('D3+A3*5, . | D3+B3*5, . | D3+A3*5, . | E3+A3*6,'), loud: 0.62 },
            { by: 'women', line: by(`${rest(12)} | . D5*3 E5*2 | A4*6`), loud: 0.6, pan: 0.2 },
            { by: 'hurdy', line: by('D3+A3*24'), loud: 0.27, pan: 0.35 },
            { by: 'war', line: again(`${drums} |`, 4), loud: 0.85 },
          ],
          body: andThen([
            { by: 'shawm', line: by(`${CHARGE} | ${BANNER} | ${rest(48)} | ${CHARGE} | ${VICTORY}`), loud: 0.66, pan: -0.2 },
            { by: 'women', line: by(`${rest(24)} | ${BANNER} | ${PLAIN} | ${CHARGE} | ${VICTORY}`), loud: 0.56, pan: 0.2 },
            { by: 'men', line: `${wall('D5 G D A D G Bm A')} ${wall('G Bm Em D G G D A')} ${wall('D5 G D A D G A D')}`, loud: 0.5 },
            { by: 'harp', line: `${rest(48)} | ${by(comp('G Bm Em D G G D A', 'b 1 2 3 2 1 |', { mid: 'D4', low: 'D2', size: 3 }))} ${rest(48)}`, loud: 0.5, pan: 0.4 },
            { by: 'hurdy', line: by(`D3+A3*48 | ${rest(48)} | D3+A3*48`), loud: 0.24, pan: 0.35 },
            { by: 'war', line: `${again(`${drums} |`, 8)} ${again('X . . . . . |', 7)} x x x X X X | ${again(`${drums} |`, 8)}`, loud: 0.6 },
            { by: 'frame', line: `${rest(48)} | ${again('. . x . x x |', 8)} ${rest(48)}`, loud: 0.4, pan: -0.35 },
          ], [
            { by: 'shawm', line: by(CALLS), loud: 0.66, pan: -0.2 },
            { by: 'women', line: by(ECHO), loud: 0.34, pan: 0.5, wet: 1 },
            { by: 'hurdy', line: by('D3+A3*48'), loud: 0.27, pan: 0.35 },
            { by: 'war', line: ROLL, loud: 0.6 },
          ]),
          close: [
            { by: 'shawm', line: by(VICTORY), loud: 0.95, pan: -0.2 },
            { by: 'women', line: by(VICTORY), loud: 0.6, pan: 0.2 },
            { by: 'men', line: wall('D5 G A D'), loud: 0.62 },
            { by: 'war', line: `${drums} | ${drums} | X x x X x x | X . . . . .`, loud: 0.85 },
          ],
        };
      },
    },
    eldritch: {
      how: 'It was booked for a sea battle, and somebody read the tide table upside down. So it’s her, an organ, two drums and a mile of mud. She calls across it, and it’s very sorry.',
      band: () => {
        const by = (line: string) => shift(line, -5);
        const wall = (chords: string) => by(comp(chords, 'x*5! . |', { mid: 'A3', size: 3 })).replace(/ \|$/, '');
        const roots = (chords: string) => by(comp(chords, 'b*5 . |', { low: 'D2' })).replace(/ \|$/, '');
        const drums = 'X . . X x x';
        return {
          step: 0.246,
          bar: 6,
          beat: 2,
          open: [
            { by: 'horn', line: by(CHARGE), loud: 1.05, pan: -0.2 },
            { by: 'organ', line: wall('D5 G D A'), loud: 0.6 },
            { by: 'tuba', line: roots('D G D A'), loud: 0.6, pan: 0.2 },
            { by: 'timpani', line: again(`${drums} |`, 4).replace(/ \|$/, ''), loud: 0.7 },
          ],
          body: andThen([
            { by: 'horn', line: by(`${CHARGE} | ${BANNER} | ${rest(48)} | ${CHARGE} | ${VICTORY}`), loud: 0.76, pan: -0.2 },
            { by: 'oboe', line: by(`${rest(24)} | ${BANNER} | ${PLAIN} | ${rest(24)} | ${VICTORY}`), loud: 0.58, pan: 0.2 },
            { by: 'organ', line: `${wall('D5 G D A D G Bm A')} | ${rest(48)} | ${wall('D5 G D A D G A D')}`, loud: 0.48 },
            { by: 'sunk', line: `${rest(48)} | ${by(comp('G Bm Em D G G D A', 'b 1 2 3 2 1 |', { mid: 'D4', low: 'D2', size: 3 }))} ${rest(48)}`, loud: 0.55, pan: 0.35 },
            { by: 'tuba', line: `${roots('D G D A D G Bm A')} | ${rest(48)} | ${roots('D G D A D G A D')}`, loud: 0.48, pan: 0.2 },
            { by: 'timpani', line: `${again(`${drums} |`, 8)} ${rest(48)} | ${again(`${drums} |`, 8)}`.replace(/ \|$/, ''), loud: 0.5 },
            { by: 'frame', line: `${rest(48)} | ${again('. . x . x x |', 8)} ${rest(48)}`, loud: 0.38, pan: -0.35 },
          ], [
            { by: 'horn', line: by(CALLS), loud: 0.76, pan: -0.2 },
            // The far side.
            { by: 'saw', line: by(ECHO), loud: 0.5, pan: 0.5, wet: 1 },
            { by: 'tide', line: `x ${rest(23)} | x ${rest(23)}`, loud: 0.42 },
            { by: 'timpani', line: ROLL, loud: 0.5 },
          ]),
          close: [
            { by: 'horn', line: by(VICTORY), loud: 1.05, pan: -0.2 },
            { by: 'oboe', line: by(VICTORY), loud: 0.62, pan: 0.2 },
            { by: 'organ', line: wall('D5 G A D'), loud: 0.6 },
            { by: 'tuba', line: roots('D G A D'), loud: 0.6, pan: 0.2 },
            { by: 'timpani', line: `${drums} | ${drums} | X x x X x x | X . . . . .`, loud: 0.7 },
          ],
        };
      },
    },
  },
};
