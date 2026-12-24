import type { Theme } from '../theme.ts';
import { again, andThen, comp, rest, shift } from '../write.ts';

/** Nine storeys of it. */
const STEP = 'D2*3! D2 F2*2! G2*2 | A2*7! .';
/** And whoever's still on the bridge. */
const SALUTE = "A5*3 A5' D6*2 C#6*2 | D6*7 .";
const SECOND = 'Bb1*3! Bb1 D2*2! F2*2 | G2*7! .';
const REPORT = "Bb5*3 A5' G5*2 Bb5*2 | A5*7 .";
const THIRD = 'G2*3! A2 Bb2*2! G2*2 | A2*7! .';
const NOTED = "D6*3 C6' Bb5*2 G5*2 | A5*7 .";
/** What it was like up there. */
const VIEW = 'D4*4 F4*2 A4*2 | G4*6 F4*2 | E4*4 G4*2 C5*2 | A4*8 | Bb4*4 A4*2 G4*2 | A4*4 D5*4 | E5*3 D5 C#5*4 | D5*7 .';

/** Then the small one has a go at walking, and the big one has a go at the salute. */
const TIPTOE = `${shift(STEP, 36).replace(/!/g, "'")} | ${rest(16)}`;
const CURTSEY = `${rest(16)} | ${shift(SALUTE, -36)}`;

export const theme: Theme = {
  id: 'overdrive',
  motif: `${STEP} | ${SALUTE}`,
  idea: 'It starts where something nine storeys tall would start, so low that a taxi can only hint at it. Something small has to finish it, a long way up, and does it with great dignity.',
  cities: {
    normal: {
      how: 'Two tubas, a trombone and a kettledrum, squeezed into the back. The triumphant bit’s been given to one flute, and it’s standing up straight.',
      band: () => {
        const tread = 'X . . . X . . . | X . x . X . x .';
        const up = (line: string) => shift(line, 12);
        const hall = (chords: string) => comp(chords, 'x*8, |', { mid: 'A3', size: 3 });
        return {
          step: 0.214,
          bar: 8,
          beat: 2,
          open: [
            { by: 'tuba', line: `${STEP} | ${rest(16)}`, loud: 1.05, pan: -0.15 },
            { by: 'trombone', line: `${up(STEP)} | ${rest(16)}`, loud: 0.72, pan: 0.25 },
            { by: 'timpani', line: `${tread} | ${rest(16)}`, loud: 0.75 },
            { by: 'flute', line: `${rest(16)} | ${SALUTE}`, loud: 0.95, pan: 0.1 },
            { by: 'snare', line: `${rest(16)} | . . . . x . x x | X . . . . . . .`, loud: 0.24, pan: 0.3 },
          ],
          body: andThen([
            { by: 'tuba', line: `${SECOND} | ${rest(16)} | ${THIRD} | ${rest(16)} | D2*8 | Bb1*8 | C2*8 | F2*8 | G2*8 | D2*8 | A1*8 | D2*7 . | ${STEP} | ${rest(16)}`, loud: 0.85, pan: -0.15 },
            { by: 'trombone', line: `${up(SECOND)} | ${rest(16)} | ${up(THIRD)} | ${rest(16)} | ${rest(64)} | ${up(STEP)} | ${rest(16)}`, loud: 0.56, pan: 0.25 },
            { by: 'timpani', line: `${tread} | ${rest(16)} | ${tread} | ${rest(16)} | ${rest(64)} | ${tread} | ${rest(16)}`, loud: 0.6 },
            { by: 'flute', line: `${rest(16)} | ${REPORT} | ${rest(16)} | ${NOTED} | ${rest(64)} | ${rest(16)} | ${SALUTE}`, loud: 0.75, pan: 0.1 },
            { by: 'snare', line: `${rest(16)} | . . . . x . x x | X . . . . . . . | ${rest(16)} | . . . . x . x x | X . . . . . . . | ${rest(64)} | ${rest(16)} | . . . . x . x x | X . . . . . . .`, loud: 0.2, pan: 0.3 },
            { by: 'horn', line: `${rest(64)} | ${VIEW} | ${rest(32)}`, loud: 0.76, pan: -0.05 },
            { by: 'strings', line: `${rest(64)} | ${hall('Dm Bb C F Gm Dm A7 Dm')} ${rest(32)}`, loud: 0.5 },
            { by: 'harp', line: `${rest(64)} | ${comp('Dm Bb C F Gm Dm A7 Dm', 'b 1 2 3 2 1 2 3 |', { mid: 'F4', low: 'C3', size: 3 })} ${rest(32)}`, loud: 0.36, pan: 0.35 },
          ], [
            { by: 'flute', line: TIPTOE, loud: 0.62, pan: 0.1 },
            { by: 'pizz', line: `D3' . A3' . D3' . A3' . | A2' . E3' . A2' . . . | ${rest(16)}`, loud: 0.42, pan: 0.35 },
            { by: 'tuba', line: CURTSEY, loud: 0.76, pan: -0.15 },
            { by: 'trombone', line: `${rest(16)} | ${shift(SALUTE, -24)}`, loud: 0.42, pan: 0.25 },
            { by: 'timpani', line: `${rest(24)} | {0.3>1} x x x x x x x x`, loud: 0.5 },
          ]),
          close: [
            { by: 'tuba', line: `${STEP} | ${rest(16)}`, loud: 1.05, pan: -0.15 },
            { by: 'trombone', line: `${up(STEP)} | ${rest(16)}`, loud: 0.72, pan: 0.25 },
            { by: 'timpani', line: `${tread} | ${rest(16)}`, loud: 0.75 },
            { by: 'flute', line: `${rest(16)} | ${SALUTE.replace('D6*7 .', 'D6*8')}`, loud: 0.95, pan: 0.1 },
          ],
        };
      },
    },
    future: {
      how: 'The lights dim for the main engine. There isn’t one, so the dashboard does the rest of it, in one small, correct tone.',
      band: () => {
        const tread = 'X . . . . . . . | X . . . X . . .';
        const up = (line: string) => shift(line, 12);
        const air = (chords: string) => comp(chords, 'x*8 |', { mid: 'A3', size: 4 });
        return {
          step: 0.203,
          bar: 8,
          beat: 2,
          open: [
            { by: 'reese', line: `${STEP} | ${rest(16)}`, loud: 0.76 },
            { by: 'brassy', line: `${up(STEP)} | ${rest(16)}`, loud: 0.62, pan: 0.15 },
            { by: 'boom', line: `${tread} | ${rest(16)}`, loud: 0.85 },
            { by: 'blip', line: `${rest(16)} | ${SALUTE}`, loud: 1.05 },
            { by: 'chimes', line: `${rest(24)} | D6*7 .`, loud: 0.4, pan: 0.3 },
          ],
          body: andThen([
            { by: 'reese', line: `${SECOND} | ${rest(16)} | ${THIRD} | ${rest(16)} | ${rest(64)} | ${STEP} | ${rest(16)}`, loud: 0.6 },
            { by: 'brassy', line: `${up(SECOND)} | ${rest(16)} | ${up(THIRD)} | ${rest(16)} | ${rest(64)} | ${up(STEP)} | ${rest(16)}`, loud: 0.5, pan: 0.15 },
            { by: 'boom', line: `${tread} | ${rest(16)} | ${tread} | ${rest(16)} | ${again('X . . . . . . . |', 8)} ${tread} | ${rest(16)}`, loud: 0.62 },
            { by: 'blip', line: `${rest(16)} | ${REPORT} | ${rest(16)} | ${NOTED} | ${rest(64)} | ${rest(16)} | ${SALUTE}`, loud: 0.82 },
            { by: 'chimes', line: `${rest(24)} | A5*7 . | ${rest(24)} | A5*7 . | ${rest(64)} | ${rest(24)} | D6*7 .`, loud: 0.32, pan: 0.3 },
            { by: 'lead', line: `${rest(64)} | ${VIEW} | ${rest(32)}`, loud: 0.56 },
            { by: 'haze', line: `${rest(64)} | ${air('Dm9 Bbmaj9 C69 Fmaj9 Gm7 Dm9 A7sus4 Dm9')} ${rest(32)}`, loud: 0.32 },
            { by: 'sub', line: `${rest(64)} | D2*8 | Bb1*8 | C2*8 | F1*8 | G1*8 | D2*8 | A1*8 | D2*7 . | ${rest(32)}`, loud: 0.62 },
            { by: 'chip', line: `${rest(64)} | ${again('x . x x . x x . |', 8)} ${rest(32)}`, loud: 0.3, pan: -0.3 },
          ], [
            { by: 'blip', line: TIPTOE, loud: 0.72 },
            { by: 'chip', line: `x . x . x . x . | x . x . x . . . | ${rest(16)}`, loud: 0.3, pan: -0.3 },
            { by: 'reese', line: CURTSEY, loud: 0.6 },
            { by: 'brassy', line: `${rest(16)} | ${shift(SALUTE, -24)}`, loud: 0.42, pan: 0.15 },
            { by: 'boom', line: `${rest(16)} | X . . . . . . . | X . . . . . . .`, loud: 0.56 },
          ]),
          close: [
            { by: 'reese', line: `${STEP} | ${rest(16)}`, loud: 0.76 },
            { by: 'brassy', line: `${up(STEP)} | ${rest(16)}`, loud: 0.62, pan: 0.15 },
            { by: 'boom', line: `${tread} | ${rest(16)}`, loud: 0.85 },
            { by: 'blip', line: `${rest(16)} | ${SALUTE.replace('D6*7 .', 'D6*8')}`, loud: 1.05 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Something enormous turns over under the hill: bass voices, a bassoon and the big drum. A recorder on the battlements takes it from there, and salutes.',
      band: () => {
        const by = (line: string) => shift(line, 2);
        const up = (line: string) => shift(line, 14);
        const tread = 'X . . . X . . . | X . x . X . x .';
        const hall = (chords: string) => by(comp(chords, 'x*8, |', { mid: 'A3', size: 3 }));
        return {
          step: 0.224,
          bar: 8,
          beat: 2,
          open: [
            { by: 'gamba', line: `${by(STEP)} | ${rest(16)}`, loud: 0.9, pan: -0.15 },
            { by: 'men', line: `${up(STEP)} | ${rest(16)}`, loud: 0.76, pan: 0.15 },
            { by: 'bassoon', line: `${by(STEP).replace(/!/g, '')} | ${rest(16)}`, loud: 0.62, pan: 0.3 },
            { by: 'war', line: `${tread} | ${rest(16)}`, loud: 0.85 },
            { by: 'recorder', line: `${rest(16)} | ${by(SALUTE)}`, loud: 0.85, pan: 0.05 },
          ],
          body: andThen([
            { by: 'gamba', line: by(`${SECOND.replace(/Bb1/g, 'Bb2').replace('D2*2! F2*2 | G2', 'D3*2! F3*2 | G3')} | ${rest(16)} | ${THIRD} | ${rest(16)} | D2*8 | Bb2*8 | C3*8 | F2*8 | G2*8 | D2*8 | A2*8 | D2*7 . | ${STEP} | ${rest(16)}`), loud: 0.72, pan: -0.15 },
            { by: 'men', line: `${up(SECOND)} | ${rest(16)} | ${up(THIRD)} | ${rest(16)} | ${rest(64)} | ${up(STEP)} | ${rest(16)}`, loud: 0.56, pan: 0.15 },
            { by: 'bassoon', line: `${by(shift(SECOND, 12))} | ${rest(16)} | ${by(THIRD)} | ${rest(16)} | ${rest(64)} | ${by(STEP)} | ${rest(16)}`, loud: 0.5, pan: 0.3 },
            { by: 'war', line: `${tread} | ${rest(16)} | ${tread} | ${rest(16)} | ${again('x . . . . . . . |', 8)} ${tread} | ${rest(16)}`, loud: 0.62 },
            { by: 'recorder', line: by(`${rest(16)} | ${REPORT} | ${rest(16)} | ${NOTED} | ${rest(64)} | ${rest(16)} | ${SALUTE}`), loud: 0.66, pan: 0.05 },
            { by: 'viol', line: by(`${rest(64)} | ${VIEW} | ${rest(32)}`), loud: 0.76, pan: -0.05 },
            { by: 'organ', line: `${rest(64)} | ${hall('Dm Bb C F Gm Dm A7 Dm')} ${rest(32)}`, loud: 0.34 },
            { by: 'lute', line: `${rest(64)} | ${by(comp('Dm Bb C F Gm Dm A7 Dm', 'b . 1 . 2 . 3 . |', { mid: 'F4', low: 'C3', size: 3 }))} ${rest(32)}`, loud: 0.5, pan: 0.35 },
          ], [
            { by: 'recorder', line: by(TIPTOE), loud: 0.56, pan: 0.05 },
            { by: 'lute', line: by(`D3' . A3' . D3' . A3' . | A2' . E3' . A2' . . . | ${rest(16)}`), loud: 0.5, pan: 0.35 },
            { by: 'gamba', line: by(CURTSEY), loud: 0.62, pan: -0.15 },
            { by: 'men', line: by(`${rest(16)} | ${shift(SALUTE, -24)}`), loud: 0.5, pan: 0.15 },
            { by: 'war', line: `${rest(24)} | {0.3>1} x x x x x x x x`, loud: 0.5 },
          ]),
          close: [
            { by: 'gamba', line: `${by(STEP)} | ${rest(16)}`, loud: 0.9, pan: -0.15 },
            { by: 'men', line: `${up(STEP)} | ${rest(16)}`, loud: 0.76, pan: 0.15 },
            { by: 'bassoon', line: `${by(STEP).replace(/!/g, '')} | ${rest(16)}`, loud: 0.62, pan: 0.3 },
            { by: 'war', line: `${tread} | ${rest(16)}`, loud: 0.85 },
            { by: 'recorder', line: `${rest(16)} | ${by(SALUTE.replace('D6*7 .', 'D6*8'))}`, loud: 0.85, pan: 0.05 },
          ],
        };
      },
    },
    eldritch: {
      how: 'Something nine storeys tall is wading across the bay, being careful of the boats. There’s somebody on top in a very small hat, and they salute the lighthouse.',
      band: () => {
        const by = (line: string) => shift(line, -1);
        const up = (line: string) => by(shift(line, 12));
        const tread = 'X . . . X . . . | X . x . X . x .';
        const hall = (chords: string) => by(comp(chords, 'x*8, |', { mid: 'A3', size: 3 })).replace(/ \|$/, '');
        const VIEWS = 'Dm Bb C F Gm Dm A7 Dm';
        return {
          step: 0.23,
          bar: 8,
          beat: 2,
          open: [
            { by: 'tuba', line: `${up(STEP)} | ${rest(16)}`, loud: 1, pan: -0.15 },
            { by: 'organ', line: `${up(STEP).replace(/!/g, '')} | ${rest(16)}`, loud: 0.6, pan: 0.2 },
            { by: 'timpani', line: `${tread} | ${rest(16)}`, loud: 0.6 },
            { by: 'tide', line: `X ${rest(7)} | X ${rest(23)}`, loud: 0.6 },
            { by: 'clarinet', line: `${rest(16)} | ${by(SALUTE)}`, loud: 0.8, pan: 0.05 },
          ],
          body: andThen([
            { by: 'tuba', line: `${up(SECOND)} | ${rest(16)} | ${up(THIRD)} | ${rest(16)} | ${rest(64)} | ${up(STEP)} | ${rest(16)}`, loud: 0.8, pan: -0.15 },
            { by: 'organ', line: `${up(SECOND).replace(/!/g, '')} | ${rest(16)} | ${up(THIRD).replace(/!/g, '')} | ${rest(16)} | ${hall(VIEWS)} | ${up(STEP).replace(/!/g, '')} | ${rest(16)}`, loud: 0.44, pan: 0.2 },
            { by: 'timpani', line: `${tread} | ${rest(16)} | ${tread} | ${rest(16)} | ${rest(64)} | ${tread} | ${rest(16)}`, loud: 0.46 },
            { by: 'tide', line: `X ${rest(7)} | X ${rest(23)} | X ${rest(7)} | X ${rest(23)} | x ${rest(63)} | X ${rest(7)} | X ${rest(23)}`, loud: 0.44 },
            { by: 'clarinet', line: by(`${rest(16)} | ${REPORT} | ${rest(16)} | ${NOTED} | ${rest(64)} | ${rest(16)} | ${SALUTE}`), loud: 0.64, pan: 0.05 },
            { by: 'horn', line: by(`${rest(64)} | ${VIEW} | ${rest(32)}`), loud: 0.76, pan: -0.05 },
            { by: 'sunk', line: `${rest(64)} | ${by(comp(VIEWS, 'b . 1 . 2 . 3 . |', { mid: 'F4', low: 'C3', size: 3 }))} ${rest(32)}`, loud: 0.5, pan: 0.35 },
          ], [
            { by: 'clarinet', line: by(TIPTOE), loud: 0.56, pan: 0.05 },
            { by: 'pizz', line: by(`D3' . A3' . D3' . A3' . | A2' . E3' . A2' . . . | ${rest(16)}`), loud: 0.6, pan: 0.35 },
            { by: 'tuba', line: by(`${rest(16)} | ${shift(SALUTE, -24)}`), loud: 0.7, pan: -0.15 },
            { by: 'timpani', line: `${rest(24)} | {0.3>1} x x x x x x x x`, loud: 0.42 },
          ]),
          close: [
            { by: 'tuba', line: `${up(STEP)} | ${rest(16)}`, loud: 1, pan: -0.15 },
            { by: 'organ', line: `${up(STEP).replace(/!/g, '')} | ${rest(16)}`, loud: 0.6, pan: 0.2 },
            { by: 'timpani', line: `${tread} | ${rest(16)}`, loud: 0.6 },
            { by: 'tide', line: `X ${rest(7)} | X ${rest(23)}`, loud: 0.6 },
            { by: 'clarinet', line: `${rest(16)} | ${by(SALUTE.replace('D6*7 .', 'D6*8'))}`, loud: 0.8, pan: 0.05 },
          ],
        };
      },
    },
  },
};
