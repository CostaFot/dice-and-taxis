import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** Level, then down, and it stops with one step to go. The ground's D. */
const APPROACH = 'A5*12 | G5*3 F#5*3 D5*3 B4*3 | A4*3 F#4*3 E4*6';
/** Somewhere to be for a while. */
const CRUISE = 'A5*12 | B5*9 A5*3 | F#5*12 | E5*9 . . .';
/** The one line in ten. It goes up instead. */
const HOME = 'F#5*6 A5*6 | D6*9 C#6*3 | B5*6 F#5*6 | A5*9 . . .';

export const theme: Theme = {
  id: 'altitude',
  motif: APPROACH,
  idea: 'A long, level line, high up, that comes down as gently as it can and stops one step above the ground.',
  cities: {
    normal: {
      how: 'Cabin music. Strings a long way up, an electric piano being pleasant underneath, and a vibraphone with something to tell you, calmly.',
      band: () => {
        const cabin = (chords: string) => comp(chords, 'b x . x . x f x . x . . |', { mid: 'D4', low: 'D2', size: 4 });
        return {
          step: 0.2,
          bar: 12,
          beat: 3,
          open: [
            { by: 'strings', line: APPROACH, loud: 0.95 },
            { by: 'flute', line: APPROACH, loud: 0.5, pan: 0.15 },
            { by: 'rhodes', line: cabin('Dmaj7 G6 A7sus4'), loud: 0.42, pan: -0.25 },
            { by: 'upright', line: 'D2*9 . . . | G2*9 . . . | A2*6 D2*6', loud: 0.62 },
          ],
          body: [
            { by: 'strings', line: `${CRUISE} | ${APPROACH} | ${rest(12)} | ${HOME} | ${APPROACH} | ${rest(12)} | ${rest(12)}`, loud: 0.62 },
            { by: 'flute', line: `${rest(96)} | ${HOME} | ${APPROACH} | ${rest(24)}`, loud: 0.5, pan: 0.15 },
            // An announcement.
            { by: 'vibes', line: `${rest(84)} | E5*3 C#5*9 | ${rest(84)} | E5*3 C#5*3 F#5*6 | ${rest(12)}`, loud: 0.55, pan: 0.3 },
            { by: 'rhodes', line: cabin('Dmaj7 G6 Bm7 A7sus4 Dmaj7 G6 A7sus4 A7sus4 D G6 Bm7 A7sus4 Dmaj7 G6 A7sus4 A7sus4 Dmaj7'), loud: 0.38, pan: -0.25 },
            { by: 'cello', line: `${rest(96)} | D3*12, | G3*12, | B3*6, F#3*6, | E3*9, . . . | ${rest(60)}`, loud: 0.5, pan: 0.1 },
            { by: 'upright', line: 'D2*9 . . . | G2*9 . . . | B2*9 . . . | A2*9 . . . | D2*9 . . . | G2*9 . . . | A2*9 . . . | A2*9 . . . | D2*9 . . . | G2*9 . . . | B2*9 . . . | A2*9 . . . | D2*9 . . . | G2*9 . . . | A2*9 . . . | A2*9 . . . | D2*9 . . .', loud: 0.55 },
            { by: 'brush', line: "x . x X' . x x . x X' . x", loud: 0.24, pan: 0.2 },
          ],
          close: [
            { by: 'strings', line: 'G5*3 F#5*3 D5*3 B4*3 | A4*3 F#4*3 E4*6 | E4*12,', loud: 0.9 },
            { by: 'flute', line: `G5*3 F#5*3 D5*3 B4*3 | A4*3 F#4*3 E4*6 | ${rest(12)}`, loud: 0.45, pan: 0.15 },
            { by: 'rhodes', line: `${comp('G6 A7sus4', 'b x . x . x f x . x . . |', { mid: 'D4', low: 'D2', size: 4 })} D3+A3+D4*12,`, loud: 0.42, pan: -0.25 },
            // It's there. He can see it.
            { by: 'upright', line: 'G2*9 . . . | A2*9 . . . | D2*12', loud: 0.62 },
          ],
        };
      },
    },
    future: {
      how: 'One clean tone at thirty thousand feet, and a machine flying it with nobody in the seat. Everything below’s been switched to standby.',
      band: () => {
        const air = (chords: string) => comp(chords, 'x*12 |', { mid: 'A3', size: 4 });
        const lights = (chords: string) => comp(chords, "1' . 3' . 2' . 4' . 2' . 3' . |", { mid: 'D5', size: 4 });
        const engine = (notes: string) => notes.split(' ').map((note) => `${note}*12`).join(' | ');
        const seat = "x . . . x . x . . . x .";
        return {
          step: 0.21,
          bar: 12,
          beat: 3,
          open: [
            { by: 'glassy', line: APPROACH, loud: 0.75 },
            { by: 'sine', line: APPROACH, loud: 0.75 },
            { by: 'haze', line: air('Dadd9 Gmaj9 A7sus4'), loud: 0.36 },
            { by: 'sub', line: engine('D2 G1 A1'), loud: 0.7 },
            { by: 'seq', line: lights('Dadd9 Gmaj9 A7sus4'), loud: 0.27, pan: 0.35 },
          ],
          body: [
            { by: 'glassy', line: `${APPROACH} | ${rest(12)} | ${CRUISE} | ${HOME} | ${APPROACH} | ${rest(12)}`, loud: 0.5 },
            { by: 'sine', line: `${APPROACH} | ${rest(12)} | ${CRUISE} | ${HOME} | ${APPROACH} | ${rest(12)}`, loud: 0.56 },
            { by: 'chimes', line: `${rest(36)} | E5*3 C#5*9 | ${rest(132)} | E5*3 C#5*3 F#5*6`, loud: 0.6, pan: -0.3 },
            { by: 'haze', line: air('Dadd9 Gmaj9 A7sus4 A7sus4 Dadd9 Gmaj9 Bm9 A7sus4 Bm9 Gmaj9 Bm9 A7sus4 Dadd9 Gmaj9 A7sus4 A7sus4'), loud: 0.32 },
            { by: 'sub', line: engine('D2 G1 A1 A1 D2 G1 B1 A1 B1 G1 B1 A1 D2 G1 A1 A1'), loud: 0.56 },
            { by: 'seq', line: lights('Dadd9 Gmaj9 A7sus4 A7sus4 Dadd9 Gmaj9 Bm9 A7sus4 Bm9 Gmaj9 Bm9 A7sus4 Dadd9 Gmaj9 A7sus4 A7sus4'), loud: 0.24, pan: 0.35 },
            { by: 'servo', line: `${rest(48)} | ${again(`${rest(9)} x . . |`, 4)} ${rest(96)}`, loud: 0.18, pan: -0.45 },
            { by: 'chip', line: seat, loud: 0.24, pan: -0.2 },
          ],
          close: [
            { by: 'glassy', line: 'G5*3 F#5*3 D5*3 B4*3 | A4*3 F#4*3 E4*6 | E4*12,', loud: 0.72 },
            { by: 'sine', line: 'G5*3 F#5*3 D5*3 B4*3 | A4*3 F#4*3 E4*6 | E4*12,', loud: 0.7 },
            { by: 'haze', line: air('Gmaj9 A7sus4 D5'), loud: 0.36 },
            { by: 'sub', line: engine('G1 A1 D2'), loud: 0.7 },
          ],
        };
      },
    },
    fantasy: {
      how: 'A tin whistle on top of a very tall tower. There’s a harp some way below it, and pipes on the ground who’ve been waiting for it to come down.',
      band: () => {
        const by = (line: string) => shift(line, -2);
        const stairs = (chords: string) => by(comp(chords, 'b . 1 . 2 . 3 . 2 . 1 . |', { mid: 'D4', low: 'D2', size: 4 }));
        const ground = (n: number) => by(again('D3+A3*12, |', n)).replace(/ ?\|$/, '');
        return {
          step: 0.206,
          bar: 12,
          beat: 3,
          open: [
            { by: 'whistle', line: by(APPROACH), loud: 0.8 },
            { by: 'harp', line: stairs('D G A7sus4'), loud: 0.62, pan: 0.3 },
            { by: 'pipes', line: ground(3), loud: 0.27, pan: -0.2 },
          ],
          body: [
            { by: 'whistle', line: by(`${CRUISE} | ${APPROACH} | ${rest(12)} | ${rest(48)} | ${APPROACH} | ${rest(12)}`), loud: 0.52 },
            { by: 'fiddle', line: by(`${rest(96)} | ${HOME} | ${rest(48)}`), loud: 0.62, pan: 0.1 },
            { by: 'women', line: by(`${rest(96)} | F#4+A4*12, | G4+B4*12, | F#4+B4*12, | E4+A4*9, . . . | ${rest(48)}`), loud: 0.42, pan: -0.25 },
            { by: 'harp', line: stairs('D G Bm A7sus4 D G A7sus4 D5 Bm G Bm A D G A7sus4 D5'), loud: 0.5, pan: 0.3 },
            { by: 'pipes', line: `${ground(8)} | ${rest(48)} | ${ground(4)}`, loud: 0.24, pan: -0.2 },
            { by: 'gamba', line: by(`${rest(96)} | B2*12, | G2*12, | B2*12, | A2*12, | ${rest(48)}`), loud: 0.5 },
            { by: 'handbell', line: by(`${rest(84)} | A5*3 F#5*9 | ${rest(84)} | A5*3 F#5*9`), loud: 0.3, pan: 0.4 },
          ],
          close: [
            { by: 'whistle', line: by('G5*3 F#5*3 D5*3 B4*3 | A4*3 F#4*3 E4*6 | E4*12,'), loud: 0.8 },
            { by: 'harp', line: `${stairs('G A7sus4')} ${by('D2+A2+D3+A3+D4*12')}`, loud: 0.62, pan: 0.3 },
            { by: 'pipes', line: ground(3), loud: 0.27, pan: -0.2 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A level line, a long way above the fog. Somebody’s ringing a bell for it at the end of the runway, and by the sound of it the runway’s gone out with the tide.',
      band: () => {
        const by = (line: string) => shift(line, -4);
        const steps = (chords: string) => by(comp(chords, 'b . 1 . 2 . 3 . 2 . 1 . |', { mid: 'D4', low: 'D2', size: 4 })).replace(/ \|$/, '');
        const fog = (chords: string) => by(comp(chords, 'x*12, |', { mid: 'F#4', size: 3 })).replace(/ \|$/, '');
        const thin = (chords: string) => fog(chords.replace(/A7sus4/g, 'Asus2'));
        const AWAY = 'D G Bm A7sus4 D G A7sus4 D5';
        const HOMEWARD = 'Bm G Bm A';
        const DOWN = 'D G A7sus4 D5';
        return {
          step: 0.206,
          bar: 12,
          beat: 3,
          open: [
            { by: 'saw', line: by(APPROACH), loud: 0.85 },
            { by: 'glassy', line: thin('D G A7sus4'), loud: 0.42, pan: -0.25 },
            { by: 'sunk', line: steps('D G A7sus4'), loud: 0.6, pan: 0.3 },
            { by: 'viol', line: by('D3*36,'), loud: 0.42 },
          ],
          body: [
            { by: 'saw', line: by(`${CRUISE} | ${APPROACH} | ${rest(60)} | ${APPROACH} | ${rest(12)}`), loud: 0.62 },
            { by: 'horn', line: by(`${rest(96)} | ${shift(HOME, -12)} | ${rest(48)}`), loud: 0.7, pan: 0.15 },
            { by: 'glassy', line: `${thin(AWAY)} | ${fog(HOMEWARD)} | ${thin(DOWN)}`, loud: 0.32, pan: -0.25 },
            { by: 'sunk', line: `${steps(AWAY)} | ${steps(HOMEWARD)} | ${steps(DOWN)}`, loud: 0.48, pan: 0.3 },
            { by: 'viol', line: by('D3*48, | D3*48, | B2*12, | G2*12, | B2*12, | A2*12, | D3*48,'), loud: 0.4 },
            { by: 'buoy', line: by(`${rest(84)} | A4*3 F#4*9 | ${rest(84)} | A4*3 F#4*9`), loud: 0.6, pan: 0.45 },
            { by: 'tide', line: `x ${rest(47)}`, loud: 0.3, pan: -0.4 },
          ],
          close: [
            { by: 'saw', line: by('G5*3 F#5*3 D5*3 B4*3 | A4*3 F#4*3 E4*6 | E4*12~'), loud: 0.85 },
            { by: 'glassy', line: thin('G A7sus4 A7sus4'), loud: 0.42, pan: -0.25 },
            { by: 'sunk', line: `${steps('G A7sus4')} | ${by('D2+A2+D3+A3+D4*12')}`, loud: 0.6, pan: 0.3 },
            { by: 'buoy', line: by(`${rest(24)} | . . . F#4*9`), loud: 0.6, pan: 0.45 },
          ],
        };
      },
    },
  },
};
