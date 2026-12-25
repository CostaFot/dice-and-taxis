import type { Theme } from '../theme.ts';
import { again, at, comp, rest, shift } from '../write.ts';

/** On tiptoe, and then she puts it down. It's a ballet, and she's twice the wrestling champion of the world. */
const STEPS = 'G2 . B2 . D3 . | G3*5 . | E3 . C3 . A2 . | D3*5 .';
const LANDS = 'G2 . B2 . D3 . | B3*5 . | A3 . F#3 . D3 . | G3*5 .';
/** Up there, looking at somebody. She isn't crying. */
const GENTLY = 'B4*4 G4*2 | F#4*6 | E4*4 G4*2 | D4*5 . | C5*4 A4*2 | D5*4 B4*2 | E5*4 D5*2 | A4*5 .';
/** The bottom of it, when somebody else has the tune. */
const HOLDS_UP = 'E2*5 . | B2*5 . | C3*5 . | G2*5 . | A2*5 . | B2*5 . | C3*5 . | D3*5 .';
const HOME = 'G G Am7 D7 G Em D7 G';
const AWAY = 'Em Bm C G Am Bm C D7';

/** Something goes over. She stops, and everybody small carries on, looking round. */
const OOPS = `G2 . B2 . D3 . | G2+D3*2! . . . . | ${rest(12)}`;

const only = (bars: number, line: string, after = 0): string => `${bars ? `${rest(bars * 6)} | ` : ''}${line}${after ? ` | ${rest(after * 6)}` : ''}`;

export const theme: Theme = {
  id: 'tiny',
  motif: STEPS,
  idea: 'Something enormous, dancing on tiptoe, and putting each foot down as if the floor might mind. Something small goes round after it, checking that nothing’s broken. Once, something nearly is.',
  cities: {
    normal: {
      how: 'A tuba, doing ballet on tiptoe. A tiny glockenspiel checks the floor. It only knocks something over once.',
      band: () => {
        const waltz = (chords: string) => comp(chords, ". . x' . x' . |", { mid: 'G4' });
        const check = `${rest(6)} | . . D6, . B5, . | ${rest(6)} | . . A5, . F#5, .`;
        const checked = `${rest(6)} | . . B5, . G5, . | ${rest(6)} | . . D6, . G6, .`;
        const brush = "X, . x' . x' .";
        return {
          step: 0.2,
          bar: 6,
          beat: 2,
          open: [
            { by: 'tuba', line: `${STEPS} | ${LANDS}`, loud: 1.1 },
            { by: 'horn', line: shift(`${STEPS} | ${LANDS}`, 12), loud: 0.92, pan: 0.1 },
            { by: 'pizz', line: waltz(HOME), loud: 0.62, pan: -0.35 },
            { by: 'glock', line: `${check} | ${checked}`, loud: 0.4, pan: 0.4 },
            { by: 'brush', line: brush, loud: 0.34, pan: 0.15 },
          ],
          body: [
            { by: 'tuba', line: `${HOLDS_UP} | ${STEPS} | ${LANDS} | ${OOPS} | ${LANDS} | ${STEPS} | ${LANDS}`, loud: 0.95 },
            { by: 'horn', line: `${rest(48)} | ${shift(`${STEPS} | ${LANDS} | G2 . B2 . D3 . | ${rest(18)} | ${LANDS} | ${STEPS} | ${LANDS}`, 12)}`, loud: 0.8, pan: 0.1 },
            { by: 'cello', line: `${GENTLY} | ${rest(96)} | B4*5, . | B4*5, . | C5*5, . | C5*5, . | B4*5, . | G4*5, . | F#4*5, . | G4*5, .`, loud: 0.78, pan: 0.2 },
            { by: 'pizz', line: `${waltz(AWAY)} ${waltz(HOME)} ${waltz('G')} ${rest(6)} | ${at(1.5, waltz('G D7'))} ${waltz('G Em D7 G')} ${waltz(HOME)}`, loud: 0.56, pan: -0.35 },
            // Is that all right? And that? And that one?
            { by: 'glock', line: `${rest(48)} | ${check} | ${checked} | ${rest(12)} | {2} D6 . B5 . A5 . | B5 . D6 . G6 . | {1} ${checked} | ${check} | ${checked}`, loud: 0.34, pan: 0.4 },
            { by: 'strings', line: only(24, comp(HOME, 'x*5, . |', { mid: 'D4' })), loud: 0.42 },
            { by: 'brush', line: `${again(`${brush} |`, 17)} ${rest(6)} | ${again(`${brush} |`, 14)}`, loud: 0.28, pan: 0.15 },
            { by: 'stomp', line: only(17, 'X . . . . .', 14), loud: 0.75 },
            { by: 'spoons', line: only(17, '{0.9} . x x x x x | {0.5} x . x . . x | {0.3} . . x . . .', 12), loud: 0.4, pan: 0.45 },
          ],
          close: [
            { by: 'tuba', line: 'A3 . F#3 . D3 . | G2*6 | .*6', loud: 1.05 },
            { by: 'horn', line: 'A4 . F#4 . D4 . | G3*6 | .*6', loud: 0.55, pan: 0.1 },
            { by: 'pizz', line: `${waltz('D7')} ${waltz('G')} ${rest(6)}`, loud: 0.5, pan: -0.35 },
            { by: 'strings', line: 'C4+D4+F#4*6, | B3+D4+G4*12,', loud: 0.42 },
            { by: 'glock', line: `${rest(6)} | . . D6, . B5, . | G6*6,`, loud: 0.4, pan: 0.4 },
          ],
        };
      },
    },
    future: {
      how: 'A cargo robot, on tiptoe. The shelves chime, to say that they’re all still up. Once, it has to count them.',
      band: () => {
        const glow = (chords: string) => comp(chords, "1' 3' 2' 3' 4' 3' |", { mid: 'G4' });
        const feet = 'x . x . x . | X . . . . .';
        const beat = 'x . . . . . | . . . . x .';
        const fine = '. . . D6, . G6, | . . . . . .';
        const deep = 'G1*5 . | G1*5 . | A1*5 . | D2*5 . | G1*5 . | E2*5 . | D2*5 . | G1*5 .';
        return {
          step: 0.205,
          bar: 6,
          beat: 2,
          open: [
            { by: 'reese', line: `${STEPS} | ${LANDS}`, loud: 0.95 },
            { by: 'brassy', line: shift(`${STEPS} | ${LANDS}`, 12), loud: 0.74, pan: 0.05 },
            { by: 'tines', line: glow(HOME), loud: 0.48, pan: -0.4 },
            { by: 'chimes', line: `${rest(6)} | ${fine} | ${fine} | ${fine} | . . . D6, . G6,`, loud: 0.34, pan: 0.4 },
            { by: 'servo', line: feet, loud: 0.34, pan: 0.2 },
            { by: 'boom', line: beat, loud: 0.45 },
          ],
          body: [
            { by: 'reese', line: `${STEPS} | ${LANDS} | ${rest(48)} | ${OOPS} | ${LANDS} | ${STEPS} | ${LANDS}`, loud: 0.8 },
            { by: 'brassy', line: shift(`${STEPS} | ${LANDS} | ${rest(48)} | G2 . B2 . D3 . | ${rest(18)} | ${LANDS} | ${STEPS} | ${LANDS}`, 12), loud: 0.64, pan: 0.05 },
            { by: 'tines', line: `${glow(HOME)} ${glow(AWAY)} ${glow('G')} ${rest(6)} | ${at(1.2, glow('G D7'))} ${glow('G Em D7 G')} ${glow(HOME)}`, loud: 0.42, pan: -0.4 },
            { by: 'oohs', line: `${rest(48)} | ${GENTLY} | ${rest(48)} | ${shift(`${STEPS} | ${LANDS}`, 24).replace(/ \./g, ', .')}`, loud: 0.68, pan: -0.1 },
            { by: 'haze', line: `${rest(48)} | ${comp(AWAY, 'x*6, |', { mid: 'D4' })} ${rest(48)} | ${comp(HOME, 'x*6, |', { mid: 'D4' })}`, loud: 0.46 },
            // One, two, three, four, five. They're all there.
            { by: 'chimes', line: `${rest(6)} | ${fine} | ${fine} | ${fine} | . . . D6, . G6, | ${rest(48)} | ${rest(12)} | {1.5} G5 . A5 . B5 . | D6 . G6 . . . | {1} ${rest(6)} | ${fine} | . . . D6, . G6, | ${rest(6)} | ${fine} | ${fine} | ${fine} | . . . D6, . G6,`, loud: 0.32, pan: 0.4 },
            { by: 'servo', line: `${again(`${feet} |`, 4)} ${rest(48)} | x . x . x . | X . x x x x | ${rest(12)} | ${again(`${feet} |`, 6)}`.replace(/ \|$/, ''), loud: 0.3, pan: 0.2 },
            { by: 'boom', line: `${again(`${beat} |`, 8)} x . . . . . | X . . . . . | ${rest(12)} | ${again(`${beat} |`, 6)}`.replace(/ \|$/, ''), loud: 0.42 },
            { by: 'sub', line: `${deep} | E2*5 . | B1*5 . | C2*5 . | G1*5 . | A1*5 . | B1*5 . | C2*5 . | D2*5 . | G1*5 . | G1*5 . | ${rest(12)} | G1*5 . | E2*5 . | D2*5 . | G1*5 . | ${deep}`, loud: 0.42 },
          ],
          close: [
            { by: 'reese', line: 'A3 . F#3 . D3 . | G2*6 | .*6', loud: 0.9 },
            { by: 'brassy', line: 'A4 . F#4 . D4 . | G3*6 | .*6', loud: 0.55, pan: 0.05 },
            { by: 'tines', line: `${glow('D7 G')} ${rest(6)}`, loud: 0.42, pan: -0.4 },
            { by: 'haze', line: 'C4+D4+F#4*6, | B3+D4+G4*12,', loud: 0.45 },
            { by: 'chimes', line: `${rest(6)} | . . D6, . B5, . | G6*6,`, loud: 0.4, pan: 0.4 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A bassoon and a men’s choir, carrying a chapel to a better view, on tiptoe. A harp keeps an eye on the windows.',
      band: () => {
        const up = (line: string) => shift(line, 3);
        const windows = (chords: string) => comp(chords, 'b, 1, 2, 3, 4, 3, |', { mid: 'C5', low: 'G3' });
        const drum = 'x . . x x .';
        // They only do the long ones. It's them that's carrying it.
        const heave = `${rest(6)} | G2+D3*5 . | ${rest(6)} | D3+A3*5 . | ${rest(6)} | E3+B3*5 . | ${rest(6)} | G2+D3*5 .`;
        return {
          step: 0.212,
          bar: 6,
          beat: 2,
          open: [
            { by: 'bassoon', line: up(`${STEPS} | ${LANDS}`), loud: 1.25, pan: -0.1 },
            { by: 'crumhorn', line: up(shift(`${STEPS} | ${LANDS}`, 12)), loud: 0.55, pan: 0.15 },
            { by: 'men', line: up(heave), loud: 0.55 },
            { by: 'harp', line: up(windows(HOME)), loud: 0.74, pan: 0.4 },
            { by: 'tabor', line: drum, loud: 0.36, pan: -0.3 },
          ],
          body: [
            { by: 'bassoon', line: up(`${STEPS} | ${LANDS} | ${OOPS} | ${LANDS} | ${rest(48)} | ${STEPS} | ${LANDS}`), loud: 1.1, pan: -0.1 },
            { by: 'crumhorn', line: up(shift(`${STEPS} | ${LANDS} | G2 . B2 . D3 . | ${rest(18)} | ${LANDS} | ${rest(48)} | ${STEPS} | ${LANDS}`, 12)), loud: 0.48, pan: 0.15 },
            { by: 'men', line: up(`${heave} | ${rest(6)} | G2+D3*2 . . . . | ${rest(12)} | ${rest(6)} | E3+B3*5 . | ${rest(6)} | G2+D3*5 . | E3+B3*5, . | B2+F#3*5, . | C3+G3*5, . | G2+D3*5, . | A2+E3*5, . | B2+F#3*5, . | C3+G3*5, . | D3+A3*5, . | ${heave}`), loud: 0.5 },
            { by: 'women', line: up(`${rest(96)} | ${GENTLY} | B4*5, . | B4*5, . | C5*5, . | C5*5, . | B4*5, . | B4*5, . | A4*5, . | B4*5, .`), loud: 0.62, pan: 0.05 },
            // Every one of them. It takes a moment.
            { by: 'harp', line: up(`${windows(HOME)} ${windows('G')} ${rest(6)} | {1.3} G4 . A4 . B4 . | D5 . G5 . B5 . | {1} ${windows('G Em D7 G')} ${windows(AWAY)} ${windows(HOME)}`), loud: 0.64, pan: 0.4 },
            { by: 'tabor', line: `${again(`${drum} |`, 9)} ${rest(6)} | ${again(`${drum} |`, 22)}`, loud: 0.3, pan: -0.3 },
            { by: 'war', line: only(9, 'X . . . . .', 22), loud: 0.5 },
            { by: 'triangle', line: only(9, '. . x . x . | . x . . . . | .*6', 20), loud: 0.24, pan: 0.45 },
          ],
          close: [
            { by: 'bassoon', line: up('A3 . F#3 . D3 . | G2*6 | .*6'), loud: 1.05, pan: -0.1 },
            { by: 'men', line: up('D3+A3*6, | G2+D3*12,'), loud: 0.8 },
            { by: 'women', line: up('F#4*6, | G4*12,'), loud: 0.45, pan: 0.05 },
            { by: 'harp', line: up(`${windows('D7 G')} G4+B4+D5+G5*6,`), loud: 0.5, pan: 0.4 },
          ],
        };
      },
    },
    eldritch: {
      how: 'An organ crosses the harbour on tiptoe. There’s a bell for every step that lands, and one glass that nearly doesn’t.',
      band: () => {
        const down = (line: string) => shift(line, -2);
        const glasses = (chords: string) => comp(chords, ". . 1' 2' 3' . |", { mid: 'G5' });
        const ring = (...notes: string[]) => notes.map((note) => `${rest(6)} | ${note}*6,`).join(' | ');
        const bells = ring('G4', 'D4', 'E4', 'G4');
        const sways = (chords: string) => comp(chords, 'x*2, . x*2, . |', { mid: 'D4' });
        const tick = 'x . . x . .';
        return {
          step: 0.216,
          bar: 6,
          beat: 2,
          open: [
            { by: 'organ', line: down(`${STEPS} | ${LANDS}`), loud: 1.05 },
            { by: 'bassClarinet', line: down(shift(`${STEPS} | ${LANDS}`, 12)), loud: 0.62, pan: -0.15 },
            { by: 'harmonium', line: down(sways(HOME)), loud: 0.42, pan: -0.35 },
            { by: 'celesta', line: down(glasses(HOME)), loud: 0.46, pan: 0.4 },
            { by: 'buoy', line: down(bells), loud: 0.42, pan: 0.2 },
            { by: 'tide', line: `x ${rest(23)}`, loud: 0.36 },
          ],
          body: [
            { by: 'organ', line: down(`${STEPS} | ${LANDS} | ${HOLDS_UP} | ${STEPS} | ${LANDS} | ${OOPS} | ${LANDS}`), loud: 0.9 },
            { by: 'bassClarinet', line: down(shift(`${STEPS} | ${LANDS} | ${rest(48)} | ${STEPS} | ${LANDS} | G2 . B2 . D3 . | ${rest(18)} | ${LANDS}`, 12)), loud: 0.52, pan: -0.15 },
            { by: 'harmonium', line: down(`${sways(HOME)} ${sways(AWAY)} ${sways(HOME)} ${sways('G')} ${rest(6)} | ${at(1.7, sways('G D7'))} ${sways('G Em D7 G')}`), loud: 0.36, pan: -0.35 },
            { by: 'humming', line: down(`${rest(48)} | ${GENTLY} | B3*5, . | B3*5, . | C4*5, . | C4*5, . | B3*5, . | B3*5, . | A3*5, . | B3*5, . | ${rest(48)}`), loud: 0.8, pan: 0.05 },
            // It goes round and round on its edge, and then it thinks better of it.
            { by: 'celesta', line: down(`${glasses(HOME)} ${glasses(AWAY)} ${glasses(HOME)} ${glasses('G')} {2.2} B5' D6' B5' D6' B5' D6' | {2} B5' . D6' . B5' . | {1.6} D6' . . B5*3 | {1} ${glasses('G Em D7 G')}`), loud: 0.4, pan: 0.4 },
            { by: 'buoy', line: down(`${bells} | ${rest(48)} | ${bells} | ${rest(24)} | ${ring('E4', 'G4')}`), loud: 0.34, pan: 0.2 },
            { by: 'rim', line: `${again(`${tick} |`, 25)} ${rest(6)} | ${again(`${tick} |`, 6)}`, loud: 0.2, pan: -0.45 },
            { by: 'timpani', line: only(25, 'X . . . . .', 6), loud: 0.62 },
            { by: 'tide', line: `x ${rest(23)}`, loud: 0.3 },
          ],
          close: [
            { by: 'organ', line: down('A3 . F#3 . D3 . | G2*6 | .*6'), loud: 1 },
            { by: 'bassClarinet', line: down('A4 . F#4 . D4 . | G3*6 | .*6'), loud: 0.55, pan: -0.15 },
            { by: 'harmonium', line: down('C4+D4+F#4*6, | B3+D4+G4*12,'), loud: 0.4, pan: -0.35 },
            { by: 'celesta', line: down(`${glasses('D7 G')} G6*6,`), loud: 0.42, pan: 0.4 },
            { by: 'buoy', line: down(`${rest(6)} | G4*12,`), loud: 0.42, pan: 0.2 },
          ],
        };
      },
    },
  },
};
