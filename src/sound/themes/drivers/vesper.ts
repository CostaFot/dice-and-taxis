import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** From an E to the F next to it, by way of everybody he had to say good evening to. */
const out = 'E4*3 B4 D5*2 | C5*3 A4 G#4*2 | B4*2 A4*2 G4 D4 | F4*6';
/** And from the F back to the E, by the garden. */
const back = 'F4*3 D4 B3*2 | D4*3 C4 A3*2 | G#3*2 B3*2 D4 F4 | E4*6';

export const theme: Theme = {
  id: 'vesper',
  motif: out,
  idea: 'An old-fashioned, courteous phrase that takes the long way round between two notes that are right next to each other. He isn’t sinister, and nor is it.',
  cities: {
    normal: {
      how: 'A palm court that closed in 1931: one violin, a piano and a cello, and a waltz that waits for you to go first.',
      band: () => {
        const waltz = (chords: string) => comp(chords, "b*2, x*2,' x*2,' |", { mid: 'C4', low: 'E2' });
        const line = (from: string) => shift(from, 12);
        return {
          step: 0.212,
          bar: 6,
          beat: 2,
          open: [
            { by: 'fiddle', line: line(out), loud: 0.95, pan: -0.15 },
            { by: 'piano', line: waltz('E7 Am G7 F6'), loud: 0.6, pan: 0.2 },
            { by: 'cello', line: 'E3*6, | A2*6, | G2*6, | F2*6,', loud: 0.5, pan: 0.35 },
          ],
          body: [
            { by: 'fiddle', line: `${line(back)} | ${line(out)} | ${rest(48)} | C6*4, B5*2, | A5*4, G5*2, | F5*3, E5 D5*2 | E5*6, | F5*4, G5*2, | A5*3 C6 B5*2 | A5*2 G#5*2 F#5*2 | G#5*6, | ${line(out)} | ${line(back)}`, loud: 0.68, pan: -0.15 },
            // The cello asks if it may.
            { by: 'cello', line: `D3*6, | A2*6, | E3*6, | A2*6, | E3*6, | A2*6, | G2*6, | F2*6, | {1.25} ${shift(back, -0)} | ${shift(out, 0)} {1} | A3*4, G3*2, | F3*4, E3*2, | D3*4, G3*2, | C3*6, | F3*4, E3*2, | D3*4, F3*2, | B2*6, | E3*6, | E3*6, | A2*6, | G2*6, | F2*6, | D3*6, | A2*6, | E3*6, | A2*6,`, loud: 0.58, pan: 0.35 },
            { by: 'piano', line: `${waltz('Dm6 Am/C E7 Am E7 Am G7 F6 Dm6 Am/C E7 Am E7 Am G7 F6')} ${waltz('Am Dm7 G7 C6 F6 Dm7 B7 E7')} ${waltz('E7 Am G7 F6 Dm6 Am/C E7 Am')}`, loud: 0.46, pan: 0.2 },
            { by: 'triangle', line: `${rest(96)} | ${again(`x ${rest(11)} |`, 4)} ${rest(48)}`, loud: 0.14, pan: 0.4 },
          ],
          close: [
            { by: 'fiddle', line: 'B5*2 A5*2 G5 D5 | F5*6 | E5*6,', loud: 0.9, pan: -0.15 },
            { by: 'piano', line: `${waltz('G7')} ${waltz('E7')} A2+E3+C4+E4*6,`, loud: 0.58, pan: 0.2 },
            { by: 'cello', line: 'G2*6, | G#2*6, | A2*6,', loud: 0.55, pan: 0.35 },
          ],
        };
      },
    },
    future: {
      how: 'A harpsichord in a ballroom on the ninetieth floor, with everything under it turned down very low. It holds the door for you, and it doesn’t appear on the camera.',
      band: () => {
        const sway = (chords: string) => comp(chords, 'x*4 x*2, |', { mid: 'B3', size: 4 });
        const low = (notes: string) => notes.split(' ').map((note) => `${note}*4 . .`).join(' | ');
        return {
          step: 0.236,
          bar: 6,
          beat: 2,
          open: [
            { by: 'spinet', line: out, loud: 1.05, pan: -0.1 },
            { by: 'glassy', line: 'D4+G#4*6 | C4+E4*6 | B3+F4*6 | A3+C4+D4*6', loud: 0.42 },
            { by: 'sub', line: low('E2 A1 G1 F1'), loud: 0.6 },
            { by: 'snap', line: '. . x . x .', loud: 0.35, pan: 0.2 },
          ],
          body: [
            { by: 'spinet', line: `${back} | ${out} | ${rest(48)} | ${out} | ${back}`, loud: 0.8, pan: -0.1 },
            // Whoever he used to dance this with.
            { by: 'oohs', line: `${rest(48)} | C5*4 B4*2 | A4*4~ G4*2 | F4*3 E4 D4*2 | E4*6~ | F4*4 G4*2 | A4*3 C5 B4*2 | A4*2 G#4*2 F#4*2 | G#4*6 | ${rest(24)} | A4*6 | E4*6 | D4*6 | C4*6`, loud: 0.6, pan: 0.15 },
            { by: 'glassy', line: `${sway('Dm6 Am7 E7 Am7 E7 Am G7 F6 Am7 Dm7 G7 Cmaj7 F6 Dm7 B7 E7 E7 Am G7 F6 Dm6 Am7 E7 Am7')}`, loud: 0.34 },
            { by: 'sub', line: low('D2 C2 E2 A1 E2 A1 G1 F1 A1 D2 G1 C2 F1 D2 B1 E2 E2 A1 G1 F1 D2 C2 E2 A1'), loud: 0.5 },
            { by: 'crystal', line: `${rest(48)} | ${comp('Am7 Dm7 G7 Cmaj7 Fmaj7 Dm7 B7 E7', '. 1 2 3 4 3 |', { mid: 'E5', size: 4 })} ${rest(48)}`, loud: 0.26, pan: 0.4 },
            { by: 'snap', line: '. . x . x .', loud: 0.27, pan: 0.2 },
            { by: 'boom', line: 'x . . . . . | x . . . . x', loud: 0.42 },
          ],
          close: [
            { by: 'spinet', line: 'B4*2 A4*2 G4 D4 | F4*6 | E4*6', loud: 1, pan: -0.1 },
            { by: 'glassy', line: 'B3+F4*6 | B3+D4+G#4*6 | A3+C4+E4+B4*6', loud: 0.42 },
            { by: 'sub', line: 'G1*4 . . | E2*4 . . | A1*6', loud: 0.6 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A pavane for some very old friends, in a castle with one lamp lit. The harp shows everybody to the stairs.',
      band: () => {
        const up = (line: string) => shift(line, 3);
        const bow = 'X . . . x . | x . . x . .';
        return {
          step: 0.262,
          bar: 6,
          beat: 2,
          open: [
            { by: 'gamba', line: up(out), loud: 1.05, pan: -0.15 },
            { by: 'harp', line: `${comp('G7 Cm Bb7 Ab', 'b 1 2 3 2 1 |', { mid: 'D4', low: 'F2' })}`, loud: 0.52, pan: 0.3 },
            { by: 'frame', line: bow, loud: 0.4 },
          ],
          body: [
            { by: 'gamba', line: `${up(back)} | ${up(out)} | ${rest(48)} | C4*6 | F3*6 | Bb3*6 | Eb3*6 | ${up(out)} | ${up(back)}`, loud: 0.8, pan: -0.15 },
            { by: 'portative', line: `${rest(48)} | ${up(shift(out, 12))} | ${up(shift(back, 12))} | Eb5*4, D5*2, | C5*4, Bb4*2, | Ab4*3, G4 F4*2 | G4*6, | ${rest(48)}`, loud: 0.42, pan: 0.15 },
            { by: 'tenor', line: `${rest(96)} | G4*4, Bb4*2, | Ab4*4, G4*2, | F4*3, Eb4 D4*2 | Eb4*6, | D5*6, | C5*6, | D5*4, Bb4*2, | C5*6, | Ab4*6, | G4*6, | F4*6, | Eb4*6,`, loud: 0.42, pan: -0.35 },
            { by: 'harp', line: comp('Fm7 Cm G7 Cm G7 Cm Bb7 Ab G7 Cm Bb7 Ab Fm7 Cm G7 Cm Cm Fm Bb7 Eb G7 Cm Bb7 Ab Fm7 Cm G7 Cm', 'b 1 2 3 2 1 |', { mid: 'D4', low: 'F2' }), loud: 0.42, pan: 0.3 },
            { by: 'men', line: `${rest(96)} | C3+G3*6, | F3+Ab3*6, | Bb2+F3*6, | Eb3+G3*6, | ${rest(48)}`, loud: 0.45 },
            { by: 'frame', line: bow, loud: 0.32 },
          ],
          close: [
            { by: 'gamba', line: up('B4*2 A4*2 G4 D4 | F4*6 | E4*6'), loud: 1, pan: -0.15 },
            { by: 'harp', line: `${comp('Bb7 G7', 'b 1 2 3 2 1 |', { mid: 'D4', low: 'F2' })} C3+G3+C4+Eb4+G4*6`, loud: 0.52, pan: 0.3 },
            { by: 'portative', line: 'D5*6, | B4*6, | C5*6,', loud: 0.36, pan: 0.15 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A waltz in a hotel ballroom with the tide in, up to the ankle. Nobody’s stopped, and he’s turned up one trouser leg.',
      band: () => {
        const waltz = (chords: string) => comp(chords, "b*2' x*2, x*2, |", { mid: 'B3', low: 'E2' });
        const GARDEN = 'A4*4 C5*2~ | G4*6~ | F4*4 A4*2~ | E4*6~ | D5*4~ C5*2 | B4*4 G#4*2~ | A4*6 | .*6';
        return {
          step: 0.246,
          bar: 6,
          beat: 2,
          open: [
            { by: 'clarinet', line: out, loud: 1.05, pan: -0.15 },
            { by: 'sunk', line: waltz('E7 Am G7 F').replace(/ \|$/, ''), loud: 0.55, pan: 0.25 },
            { by: 'tide', line: `x ${rest(11)}`, loud: 0.42, pan: -0.35 },
          ],
          body: [
            { by: 'clarinet', line: `${back} | ${out} | ${rest(48)} | ${out} | ${back}`, loud: 0.8, pan: -0.15 },
            { by: 'saw', line: `${rest(48)} | ${GARDEN} | ${rest(48)}`, loud: 0.5, pan: 0.15 },
            { by: 'sunk', line: waltz('Dm Am E7 Am E7 Am G7 F F C Dm Am Bbmaj7 E7 Am E7 E7 Am G7 F Dm Am E7 Am').replace(/ \|$/, ''), loud: 0.45, pan: 0.25 },
            { by: 'cello', line: `${rest(24)} | ${rest(24)} | F2*6, | C3*6, | D3*6, | A2*6, | Bb2*6, | E2*6, | A2*6, | E2*6, | E4*6, | C4*4, A3*2, | B3*6, | A3*6, | F3*6, | E3*6, | D3*6, | C3*6,`, loud: 0.5, pan: -0.35 },
            { by: 'tide', line: `x ${rest(11)}`, loud: 0.32, pan: -0.35 },
            { by: 'drip', line: `. . . . x . | . . . . . .`, loud: 0.3, pan: 0.4 },
          ],
          close: [
            { by: 'clarinet', line: 'B4*2 A4*2 G4 D4 | F4*6 | E4*6', loud: 1, pan: -0.15 },
            { by: 'sunk', line: `${waltz('G7 F')} A2+E3+A3+C4+E4*6`, loud: 0.55, pan: 0.25 },
            { by: 'cello', line: 'G2*6, | F2*6, | A2*6,', loud: 0.5, pan: -0.35 },
          ],
        };
      },
    },
  },
};
