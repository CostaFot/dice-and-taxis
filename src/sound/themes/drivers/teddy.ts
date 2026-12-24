import type { Theme } from '../theme.ts';
import { andThen, comp, rest, shift, slow } from '../write.ts';

/** In, and out. */
const breathe = 'F3+A3+C4+E4*8, | G3+Bb3+D4+F4*8,';

/** Somebody's thinking of something nice. */
const NICE = 'A4*6, C5*2, A4*8, | G4*6, Bb4*2, G4*8, | A4*6, C5*2, E5*8, | D5*14, . .';

export const theme: Theme = {
  id: 'teddy',
  motif: 'F3+A3+C4+E4*8 | G3+Bb3+D4+F4*8',
  idea: 'Two warm chords, rocking, slower than everything round them. Nothing can make them hurry. The rest of the band arrives in a state, and after a while it slows down to match.',
  cities: {
    normal: {
      how: 'An accordion breathing in and out. A piano comes in late with its coat on, and by the end of the road it’s sitting down.',
      band: () => {
        const hurry = "A4' C5' E5' C5' A4' C5' G5' E5' C5' E5' A5' G5' E5' C5' A4' C5' | Bb4' D5' F5' D5' Bb4' D5' A5' F5' D5' F5' Bb5' A5' F5' D5' Bb4' D5'";
        return {
          step: 0.15,
          bar: 16,
          beat: 4,
          open: [
            { by: 'musette', line: slow(breathe, 2), loud: 1.05 },
            { by: 'upright', line: 'F2*8 C3*7 . | C2*8 G2*7 .', loud: 0.7 },
            { by: 'piano', line: `${rest(16)} | ${rest(10)} F5' D5' A5' F5' D5' Bb4'`, loud: 0.5, pan: 0.3 },
          ],
          body: andThen([
            // Four times faster than him, then twice, then the same.
            { by: 'musette', line: slow(breathe, 2), loud: 0.72 },
            { by: 'piano', line: `${hurry} | A4' C5' E5' C5' A4' C5' G5' E5' C5' E5' A5'*2 G5'*2 E5'*2 | F5*2 D5*2 A5*2 F5*2 D5*2 Bb4*2 F5*2 D5*2 | C5*2, E5*2, G5*2, E5*2, C5*3, E5*3, C5*2, | D5*4, F5*4, A5*4, F5*4, | E5*4, C5*4, G5*4, E5*4, | F5*8, D5*8, | E5*8, C5*8, | D5+F5*16, | C5+E5*16, | D5+F5*16, | ${rest(32)}`.replace(/'\*2/g, '*2'), loud: 0.46, pan: 0.3 },
            { by: 'upright', line: 'F2*8 C3*7 . | C2*8 G2*7 .', loud: 0.6 },
            { by: 'brush', line: `${Array.from({ length: 2 }, () => 'x . x x X . x x x . x x X . x x').join(' | ')} | ${Array.from({ length: 3 }, () => 'x . . x X . . x x . . x X . . .').join(' | ')} | ${Array.from({ length: 3 }, () => 'x . . . X . . . x . . . X . . .').join(' | ')} | ${Array.from({ length: 3 }, () => 'x . . . . . . . X . . . . . . .').join(' | ')} | ${rest(48)}`, loud: 0.3, pan: -0.2 },
            { by: 'clarinet', line: `${rest(64)} | G4*4, A4*4, C5*8, | D5*8, A4*6, . . | G4*8, E4*8, | F4*16, | A4*12, G4*4, | F4*16, | E4*12, G4*4, | F4*14, . . | ${rest(32)}`, loud: 0.42, pan: -0.3 },
          ], [
            { by: 'musette', line: slow(breathe, 2), loud: 0.72 },
            { by: 'piano', line: NICE, loud: 0.56, pan: 0.3 },
            { by: 'upright', line: 'F2*8 C3*7 . | C2*8 G2*7 .', loud: 0.6 },
            { by: 'brush', line: 'x . . . . . . . X . . . . . . .', loud: 0.27, pan: -0.2 },
          ]),
          close: [
            { by: 'musette', line: 'G3+Bb3+D4+F4*16, | F3+A3+C4+E4*16,', loud: 1 },
            { by: 'upright', line: 'C2*8 G2*7 . | F2*16', loud: 0.7 },
            { by: 'piano', line: `${rest(16)} | C5+E5+A5*16,`, loud: 0.42, pan: 0.3 },
          ],
        };
      },
    },
    future: {
      how: 'The kind of heating that asks how you slept. Everything else on the dashboard’s blinking, and it goes round them one at a time and tucks them in.',
      band: () => {
        const arp = (chord: string, rhythm: string) => comp(chord, `${rhythm} |`, { mid: 'C5', size: 4 });
        const quick = "1' 2' 3' 4' 2' 3' 4' 1' 3' 4' 1' 2' 4' 3' 2' 1'";
        const half = "1' . 3' . 2' . 4' . 1' . 3' . 2' . 4' .";
        const slower = "1*2, . . 3*2, . . 2*2, . . 4*2, . .";
        const nearly = '1*4, . . . . 4*4, . . . .';
        return {
          step: 0.158,
          bar: 16,
          beat: 4,
          open: [
            { by: 'warm', line: 'F3+A3+C4+E4*15 . | G3+Bb3+D4+F4*15 .', loud: 1.05 },
            { by: 'sub', line: 'F1*14 . . | C2*14 . .', loud: 0.6 },
            { by: 'blip', line: `${rest(16)} | ${rest(8)} D6' F6' D6' Bb5' D6' F6' Bb5' D6'`, loud: 0.42, pan: 0.4 },
          ],
          body: [
            { by: 'warm', line: 'F3+A3+C4+E4*15 . | G3+Bb3+D4+F4*15 .', loud: 0.78 },
            { by: 'sub', line: 'F1*14 . . | C2*14 . .', loud: 0.5 },
            { by: 'blip', line: `${arp('Fmaj7 Gm7 Fmaj7', quick)} ${arp('Gm7 Fmaj7 Gm7', half)} ${arp('Fmaj7 Gm7 Fmaj7', slower)} ${arp('Gm7 Fmaj7 Gm7', nearly)} ${rest(32)} | ${rest(32)}`, loud: 0.46, pan: 0.4 },
            { by: 'chip', line: `${Array.from({ length: 3 }, () => 'x x x x x x x x x x x x x x x x').join(' | ')} | ${Array.from({ length: 3 }, () => 'x . x . x . x . x . x . x . x .').join(' | ')} | ${Array.from({ length: 3 }, () => 'x . . . x . . . x . . . x . . .').join(' | ')} | ${Array.from({ length: 3 }, () => 'x . . . . . . . x . . . . . . .').join(' | ')} | ${rest(64)}`, loud: 0.27, pan: -0.35 },
            { by: 'oohs', line: `${rest(96)} | C5*8, E5*6, . . | F5*8, D5*6, . . | C5*12, A4*4, | Bb4*14, . . | A4*8, C5*8, | D5*16, | E5*16, | F5*8, D5*8, | C5*14, . . | ${rest(16)}`, loud: 0.42 },
            { by: 'boom', line: 'x . . . . . . . . . . . . . . .', loud: 0.4 },
          ],
          close: [
            { by: 'warm', line: 'G3+Bb3+D4+F4*16 | F3+A3+C4+E4*16', loud: 1.05 },
            { by: 'sub', line: 'C2*14 . . | F1*16', loud: 0.6 },
            { by: 'crystal', line: `${rest(16)} | A5*4, C6*4, E6*8,`, loud: 0.3, pan: 0.3 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Four very large men humming on a mountain. A recorder runs up in a panic about something, tells them, and by the time it’s finished it can’t remember.',
      band: () => {
        const by = (line: string) => shift(line, 2);
        return {
          step: 0.166,
          bar: 16,
          beat: 4,
          open: [
            { by: 'humming', line: by(slow(breathe, 2)), loud: 1.1 },
            { by: 'gamba', line: by('F2*15, . | C3*15, .'), loud: 0.55, pan: 0.15 },
            { by: 'recorder', line: by(`${rest(16)} | ${rest(8)} D5' F5' A5' F5' G5' F5' D5' F5'`), loud: 0.48, pan: -0.35 },
          ],
          body: andThen([
            { by: 'humming', line: by(slow(breathe, 2)), loud: 0.82 },
            { by: 'gamba', line: by('F2*15, . | C3*15, .'), loud: 0.46, pan: 0.15 },
            { by: 'recorder', line: by(`E5' G5' A5' G5' E5' G5' C6' A5' G5' A5' E5' G5' C5' E5' G5' A5' | F5' A5' Bb5' A5' F5' D5' F5' A5' D6' Bb5' A5' F5' G5' F5' D5' F5' | E5' . G5' . A5' . G5' . E5*2, C5*2, E5*2, G5*2, | F5*2, D5*2, F5*2, A5*2, G5*4, F5*4, | E5*4, C5*4, G5*4, E5*4, | F5*6, D5*2, F5*8, | E5*8, C5*8, | D5*16, | C5*16, | ${rest(16)} | ${rest(32)}`), loud: 0.5, pan: -0.35 },
            { by: 'harp', line: by(comp('F Gm F Gm F Gm F Gm F Gm F Gm', 'b*4, 1*4, 2*4, 3*4, |', { mid: 'G4', low: 'F2' })), loud: 0.4, pan: 0.4 },
            { by: 'fiddle', line: by(`${rest(80)} | Bb4*8, A4*8, | G4*12, A4*4, | F4*16, | G4*8, C5*8, | D5*12, C5*4, | A4*16, | ${rest(16)}`), loud: 0.38, pan: 0.2 },
            { by: 'finger', line: `x . x x x . x x x . x x x . x x | x . x x x . x x x . x x x . x x | x . . x . . x . x . . x . . x . | x . . x . . x . x . . . x . . . | x . . . x . . . x . . . x . . . | x . . . . . . . x . . . . . . . | ${rest(96)}`, loud: 0.3, pan: -0.15 },
          ], [
            { by: 'humming', line: by(slow(breathe, 2)), loud: 0.82 },
            { by: 'recorder', line: by(NICE), loud: 0.5, pan: -0.35 },
            { by: 'gamba', line: by('F2*15, . | C3*15, .'), loud: 0.46, pan: 0.15 },
            { by: 'harp', line: by(comp('F Gm F Gm', 'b*4, 1*4, 2*4, 3*4, |', { mid: 'G4', low: 'F2' })), loud: 0.36, pan: 0.4 },
          ]),
          close: [
            { by: 'humming', line: by('G3+Bb3+D4+F4*16, | F3+A3+C4+E4*16,'), loud: 1.05 },
            { by: 'gamba', line: by('C3*15, . | F2*16,'), loud: 0.55, pan: 0.15 },
            { by: 'harp', line: by('C3*4, Bb3*4, D4*4, F4*4, | F2+C3+A3+C4+E4+A4*16,'), loud: 0.45, pan: 0.4 },
          ],
        };
      },
    },
    eldritch: {
      how: 'Two chords and the tide, in and out. Something arrives in a great hurry about a lamp, and after a minute it’s breathing with them. So’s something past the end of the pier.',
      band: () => ({
        step: 0.168,
        bar: 16,
        beat: 4,
        open: [
          { by: 'harmonium', line: slow(breathe, 2), loud: 1.05 },
          { by: 'tide', line: `x ${rest(31)}`, loud: 0.62, pan: -0.25 },
          { by: 'clarinet', line: `${rest(24)} D5' F5' G5' F5' D5' F5' Bb5' F5'`, loud: 0.5, pan: 0.3 },
        ],
        body: [
          { by: 'harmonium', line: slow(breathe, 2), loud: 0.8 },
          { by: 'tide', line: `x ${rest(31)}`, loud: 0.46, pan: -0.25 },
          { by: 'clarinet', line: `E5' G5' A5' G5' E5' C5' E5' G5' A5' G5' E5' G5' C6' A5' G5' E5' | D5' F5' G5' F5' D5' Bb4' D5' F5' G5' Bb5' A5' G5' F5' D5' F5' D5' | E5' . C5' . E5' . G5' . A5*2, G5*2, E5*2, C5*2, | D5' . Bb4' . D5' . F5' . G5*2, F5*2, D5*4, | E5*4, G5*4, A5*4, E5*4, | F5*4, D5*4, Bb4*8, | C5*8, A4*8, | Bb4*14, . . | ${rest(32)} | ${NICE}`, loud: 0.56, pan: 0.3 },
          // This one's got a longer way to breathe.
          { by: 'organ', line: `${rest(96)} | F2+C3*30, . . | F2+C3*30, . . | F2+C3*30, . . | G2+D3*30, . .`, loud: 0.4 },
          { by: 'buoy', line: `${rest(128)} | C5*16, | D5*16, | C5*16, | D5*16, | C5*16, | D5*16,`, loud: 0.26, pan: 0.45 },
          { by: 'clock', line: `x . . . x . . . x . . . x . . . | x . . . x . . . x . . . x . . . | x . . . . . x . . . . . x . . . | x . . . . . . x . . . . . . . . | x . . . . . . . . . x . . . . . | ${rest(16)} | ${rest(128)}`, loud: 0.36, pan: 0.3 },
        ],
        close: [
          { by: 'harmonium', line: 'G3+Bb3+D4+F4*16, | F3+A3+C4+E4*16,', loud: 1.05 },
          { by: 'organ', line: 'C3+G3*15, . | F2+C3*16,', loud: 0.42 },
          { by: 'clarinet', line: 'D5*16, | C5*16,', loud: 0.42, pan: 0.3 },
          { by: 'tide', line: `x ${rest(31)}`, loud: 0.62, pan: -0.25 },
        ],
      }),
    },
  },
};
