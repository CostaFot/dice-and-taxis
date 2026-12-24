import type { Theme } from '../theme.ts';
import { again, comp, rest } from '../write.ts';

/** Always these three, at this height, whatever's going on. Nobody's going to say why. */
const POMPOM = "F#5' A#5' C#6'";

/** Everybody else is in C, and minding their own business. */
const STROLL = 'E4*3 F4 G4*2 E4*2 | F4*3 G4 A4*4 | G4*3 F4 E4*2 C4*2 | D4*7 .';
const BACK = 'E4*3 F4 G4*2 C5*2 | A4*3 B4 C5*4 | G4*2 E4*2 F4*2 D4*2 | C4*7 .';
const ROUND = 'A4*3 G4 F4*2 A4*2 | G4*3 F4 E4*4 | F4*3 E4 D4*2 F4*2 | E4*7 .';
const BENCH = 'A4*3 B4 C5*2 A4*2 | G4*3 A4 B4*4 | C5*2 B4*2 A4*2 F4*2 | G4*7 .';

/** Where it's got to, a bar at a time. The number's how far into the bar it turns up. */
const pops = (bars: readonly (number | null)[]): string => bars.map((at) => (at === null ? rest(8) : `${at ? `${rest(at)} ` : ''}${POMPOM}${at < 5 ? ` ${rest(5 - at)}` : ''}`)).join(' | ');

const OPEN = pops([null, 5, null, 3]);
const BODY = pops([
  null, null, 5, null, null, 2, null, null,
  null, 4, null, null, null, null, null, 3,
  0, null, null, 5, null, null, null, 4,
]);
const CLOSE = pops([null, 5, 4]);

export const theme: Theme = {
  id: 'pompom',
  motif: POMPOM,
  idea: 'Three happy notes that don’t belong to the key that everything else is in. They’re always exactly the same three, and nothing ever explains them.',
  cities: {
    normal: {
      how: 'A bandstand, on a Sunday, playing something nobody could mind. And a whistle, from inside the picnic.',
      band: () => {
        const park = (chords: string) => comp(chords, "b*2' x*2' f*2' x*2' |", { mid: 'G3', low: 'G2', size: 2 });
        return {
          step: 0.196,
          swing: 0.06,
          bar: 8,
          beat: 2,
          open: [
            { by: 'ocarina', line: OPEN, loud: 1.1, pan: 0.1 },
            { by: 'flugel', line: STROLL, loud: 0.62, pan: -0.2 },
            { by: 'pizz', line: park('C F C G'), loud: 0.72, pan: 0.3 },
            { by: 'brush', line: 'x . X x x . X .', loud: 0.27, pan: -0.1 },
          ],
          body: [
            { by: 'ocarina', line: BODY, loud: 1, pan: 0.1 },
            { by: 'flugel', line: `${BACK} | ${ROUND} | ${rest(32)} | ${rest(32)} | ${STROLL} | ${BACK}`, loud: 0.5, pan: -0.2 },
            { by: 'cello', line: `${rest(64)} | ${BENCH} | ${STROLL} | ${rest(64)}`, loud: 0.62, pan: 0.05 },
            { by: 'pizz', line: park('C F G C F C Dm C Am Em F G C F C G C F C G C F G C'), loud: 0.6, pan: 0.3 },
            { by: 'clarinet', line: `${rest(64)} | C5*7, . | B4*7, . | A4*7, . | B4*7, . | G4*7, . | A4*7, . | G4*7, . | B4*7, . | ${rest(64)}`, loud: 0.36, pan: -0.4 },
            { by: 'brush', line: 'x . X x x . X .', loud: 0.24, pan: -0.1 },
          ],
          close: [
            { by: 'ocarina', line: CLOSE, loud: 1.1, pan: 0.1 },
            { by: 'flugel', line: 'G4*2 E4*2 F4*2 D4*2 | C4*7 . | . . . . . . . .', loud: 0.62, pan: -0.2 },
            { by: 'pizz', line: `C3*2' E3+G3*2' G2*2' D3+B3*2' | C3*2' . . C2+C3*4' | ${rest(8)}`, loud: 0.75, pan: 0.3 },
          ],
        };
      },
    },
    future: {
      how: 'The calm music from a very calm lift. It’s been serviced. The three notes aren’t on the diagram, and they aren’t on the invoice.',
      band: () => {
        const lift = (chords: string) => comp(chords, "x*3' . . x*2' . |", { mid: 'E4', size: 4 });
        const low = (notes: string) => notes.split(' ').map((note) => `${note}*3' . ${note}' . . .`).join(' | ');
        return {
          step: 0.186,
          bar: 8,
          beat: 2,
          open: [
            { by: 'bits', line: OPEN, loud: 1, pan: 0.1 },
            { by: 'sine', line: STROLL, loud: 0.72, pan: -0.15 },
            { by: 'rhodes', line: lift('Cmaj7 F6 Cmaj7 G6'), loud: 0.42, pan: 0.25 },
            { by: 'rubber', line: low('C2 F1 C2 G1'), loud: 0.62 },
            { by: 'chip', line: '. . x . . . x .', loud: 0.36, pan: -0.35 },
          ],
          body: [
            { by: 'bits', line: BODY, loud: 0.92, pan: 0.1 },
            { by: 'sine', line: `${BACK} | ${ROUND} | ${rest(32)} | ${STROLL} | ${STROLL} | ${BACK}`, loud: 0.56, pan: -0.15 },
            { by: 'oohs', line: `${rest(64)} | ${BENCH} | ${rest(96)}`, loud: 0.56, pan: 0.05 },
            { by: 'rhodes', line: lift('Cmaj7 F6 G6 C6 F6 Cmaj7 Dm7 C6 Am7 Em7 F6 G6 Cmaj7 F6 C6 G6 Cmaj7 F6 Cmaj7 G6 Cmaj7 F6 G6 C6'), loud: 0.34, pan: 0.25 },
            { by: 'warm', line: `${rest(64)} | C4+E4*8 | B3+G4*8 | C4+F4*8 | B3+D4*8 | ${rest(96)}`, loud: 0.34 },
            { by: 'rubber', line: low('C2 F1 G1 C2 F1 C2 D2 C2 A1 E1 F1 G1 C2 F1 C2 G1 C2 F1 C2 G1 C2 F1 G1 C2'), loud: 0.5 },
            { by: 'chip', line: '. . x . . . x .', loud: 0.3, pan: -0.35 },
          ],
          close: [
            { by: 'bits', line: CLOSE, loud: 1, pan: 0.1 },
            { by: 'sine', line: 'G4*2 E4*2 F4*2 D4*2 | C4*7 . | . . . . . . . .', loud: 0.72, pan: -0.15 },
            { by: 'rhodes', line: `${lift('G6')} E4+G4+B4+C5*7' . | ${rest(8)}`, loud: 0.42, pan: 0.25 },
            { by: 'rubber', line: `G1*3' . G1' . . . | C2*6 . . | ${rest(8)}`, loud: 0.62 },
          ],
        };
      },
    },
    fantasy: {
      how: 'Three good musicians and a pleasant tune in a rose garden. There’s something in the roses with a tin whistle, and it’s having the best day of its life.',
      band: () => {
        const garden = (chords: string) => comp(chords, "b*2 2 3 f*2 3 2 |", { mid: 'E4', low: 'G2', size: 3 });
        return {
          step: 0.207,
          bar: 8,
          beat: 2,
          open: [
            { by: 'whistle', line: OPEN, loud: 1.3, pan: 0.1 },
            { by: 'tenor', line: STROLL, loud: 0.7, pan: -0.2 },
            { by: 'lute', line: garden('C F C G'), loud: 0.62, pan: 0.3 },
            { by: 'gamba', line: 'C3*7, . | F2*7, . | C3*7, . | G2*7, .', loud: 0.42, pan: -0.05 },
          ],
          body: [
            { by: 'whistle', line: BODY, loud: 1, pan: 0.1 },
            { by: 'tenor', line: `${BACK} | ${ROUND} | ${rest(32)} | ${STROLL} | ${STROLL} | ${BACK}`, loud: 0.66, pan: -0.2 },
            { by: 'viol', line: `${rest(64)} | ${BENCH} | ${rest(32)} | E4*7, . | F4*7, . | E4*7, . | D4*7, . | E4*7, . | F4*7, . | D4*7, . | E4*7, .`, loud: 0.5, pan: 0.05 },
            { by: 'lute', line: garden('C F G C F C Dm C Am Em F G C F C G C F C G C F G C'), loud: 0.5, pan: 0.3 },
            { by: 'gamba', line: 'C3*7, . | F2*7, . | G2*7, . | C3*7, . | F2*7, . | C3*7, . | D3*7, . | C3*7, . | A2*7, . | E2*7, . | F2*7, . | G2*7, . | C3*7, . | F2*7, . | C3*7, . | G2*7, . | C3*7, . | F2*7, . | C3*7, . | G2*7, . | C3*7, . | F2*7, . | G2*7, . | C3*7, .', loud: 0.36, pan: -0.05 },
            { by: 'finger', line: `${rest(96)} | ${again('X . . x X . x . |', 12)}`.replace(/ ?\|\s*$/, ''), loud: 0.32 },
          ],
          close: [
            { by: 'whistle', line: CLOSE, loud: 1.15, pan: 0.1 },
            { by: 'tenor', line: 'G4*2 E4*2 F4*2 D4*2 | C4*7 . | . . . . . . . .', loud: 0.85, pan: -0.2 },
            { by: 'lute', line: `C3*2 E4 G4 G2*2 F4 B3 | C3+G3+C4+E4*7, . | ${rest(8)}`, loud: 0.66, pan: 0.3 },
            { by: 'gamba', line: `C3*4, G2*4, | C3*7, . | ${rest(8)}`, loud: 0.42, pan: -0.05 },
          ],
        };
      },
    },
    eldritch: {
      how: 'A perfectly good quartet on the esplanade, in C. There’s something in the water that isn’t, and every so often it comes up to say so.',
      band: () => {
        const front = (chords: string) => comp(chords, 'b*2 2 3 f*2 3 2 |', { mid: 'E4', low: 'G2', size: 3 }).replace(/ \|$/, '');
        const held = (notes: string) => notes.split(' ').map((note) => `${note}*7, .`).join(' | ');
        return {
          step: 0.212,
          bar: 8,
          beat: 2,
          open: [
            { by: 'xylo', line: OPEN, loud: 1.3, pan: 0.1 },
            { by: 'drip', line: OPEN.replace(/F#5' A#5' C#6'/g, '. . X'), loud: 0.5, pan: 0.2 },
            { by: 'clarinet', line: STROLL, loud: 0.72, pan: -0.2 },
            { by: 'sunk', line: front('C F C G'), loud: 0.6, pan: 0.3 },
            { by: 'cello', line: held('C3 F2 C3 G2'), loud: 0.42, pan: -0.05 },
          ],
          body: [
            { by: 'xylo', line: BODY, loud: 1, pan: 0.1 },
            { by: 'drip', line: BODY.replace(/F#5' A#5' C#6'/g, '. . X'), loud: 0.4, pan: 0.2 },
            { by: 'clarinet', line: `${BACK} | ${ROUND} | ${rest(32)} | ${STROLL} | ${STROLL} | ${BACK}`, loud: 0.68, pan: -0.2 },
            { by: 'saw', line: `${rest(64)} | ${BENCH} | ${rest(96)}`, loud: 0.5, pan: 0.05 },
            { by: 'harmonium', line: `${rest(96)} | ${comp('C F C G C F C G C F G C', 'x*7, . |', { mid: 'E4', size: 3 }).replace(/ \|$/, '')}`, loud: 0.32, pan: 0.05 },
            { by: 'sunk', line: front('C F G C F C Dm C Am Em F G C F C G C F C G C F G C'), loud: 0.48, pan: 0.3 },
            { by: 'cello', line: held('C3 F2 G2 C3 F2 C3 D3 C3 A2 E2 F2 G2 C3 F2 C3 G2 C3 F2 C3 G2 C3 F2 G2 C3'), loud: 0.36, pan: -0.05 },
          ],
          close: [
            { by: 'xylo', line: CLOSE, loud: 1.15, pan: 0.1 },
            { by: 'drip', line: CLOSE.replace(/F#5' A#5' C#6'/g, '. . X'), loud: 0.5, pan: 0.2 },
            { by: 'clarinet', line: `G4*2 E4*2 F4*2 D4*2 | C4*7 . | ${rest(8)}`, loud: 0.85, pan: -0.2 },
            { by: 'sunk', line: `C3*2 E4 G4 G2*2 F4 B3 | C3+G3+C4+E4*7, . | ${rest(8)}`, loud: 0.62, pan: 0.3 },
            { by: 'cello', line: `C3*4, G2*4, | C3*7, . | ${rest(8)}`, loud: 0.42, pan: -0.05 },
          ],
        };
      },
    },
  },
};
