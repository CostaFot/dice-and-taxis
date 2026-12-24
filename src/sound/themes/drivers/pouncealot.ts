import type { Theme } from '../theme.ts';
import { comp, rest } from '../write.ts';

/** Forward! */
const CHARGE = "C5'! C5'! E5'! G5*3! E5'! C5'! | ";
/** And over the kerb. */
const TRIP = "F5'! E5' Eb5' D5' Db5' C5' . .";
/** He's all right. He'd like it known that he's all right. */
const UP = "C5'! C5'! E5'! G5*3! A5'! B5'! | C6*5! . . .";
/** For the horse. She's very comfortable. */
const FIELD = 'E4*3 F4 G4*2 C5*2 | B4*3 A4 G4*4 | A4*3 B4 C5*2 A4*2 | G4*7 . | E4*3 F4 G4*2 C5*2 | D5*3 C5 B4*2 A4*2 | G4*3 F4 E4*2 D4*2 | C4*7 .';
/** A road sign. Single combat. */
const SIGN = "G4'! G4'! G4'! C5*3! G4'! E4'! | A4'! A4'! A4'! D5*3! A4'! F4'! | B4'! B4'! B4'! E5*3! D5'! C5'! | D5*4! G4'! A4'! B4'! .";

export const theme: Theme = {
  id: 'pouncealot',
  motif: `${CHARGE}${TRIP}`,
  idea: 'A gallant fanfare that trips over the kerb, gets up, dusts itself off and does it again properly. He always finishes. It’s sometimes on the second go.',
  cities: {
    fantasy: {
      how: 'Shawms, a side drum and one very proud trumpet, all in armour that doesn’t match. When it goes down you can hear the pans. The quiet part’s for the horse.',
      band: () => {
        const troop = (chords: string) => comp(chords, "b' x' x' b' . x' x' x' |", { mid: 'G3', low: 'G2', size: 3 });
        const drum = "X . x x X . x x";
        const canter = 'X . x X . x X .';
        return {
          step: 0.172,
          bar: 8,
          beat: 2,
          open: [
            { by: 'trumpet', line: `${CHARGE}${TRIP} | ${UP}`, loud: 0.95, pan: 0.05 },
            { by: 'shawm', line: `E4'! E4'! G4'! C5*3! G4'! E4'! | ${rest(8)} | E4'! E4'! G4'! C5*3! F5'! G5'! | E5*5! . . .`, loud: 0.42, pan: -0.3 },
            { by: 'war', line: `${drum} | ${rest(8)} | ${drum} | X . . . . . . .`, loud: 0.62 },
            { by: 'snare', line: `${drum} | . . . . . . . . | ${drum} | X . x . X . . .`, loud: 0.33, pan: 0.25 },
            { by: 'xylo', line: `${rest(8)} | . F6' B5' G5' D5' B4' F4' C4' | ${rest(16)}`, loud: 0.5, pan: 0.35 },
            { by: 'crash', line: `${rest(8)} | . . . . . . x . | ${rest(16)}`, loud: 0.24, pan: 0.35 },
          ],
          body: [
            { by: 'trumpet', line: `${SIGN} | ${CHARGE}${TRIP} | ${CHARGE}${TRIP} | ${UP} | ${rest(64)} | ${SIGN} | ${CHARGE}${TRIP} | ${UP}`, loud: 0.66, pan: 0.05 },
            { by: 'shawm', line: `${rest(32)} | E4'! E4'! G4'! C5*3! G4'! E4'! | ${rest(8)} | E4'! E4'! G4'! C5*3! G4'! E4'! | ${rest(8)} | E4'! E4'! G4'! C5*3! F5'! G5'! | E5*5! . . . | ${rest(64)} | ${rest(32)} | E4'! E4'! G4'! C5*3! G4'! E4'! | ${rest(8)} | E4'! E4'! G4'! C5*3! F5'! G5'! | E5*5! . . .`, loud: 0.33, pan: -0.3 },
            { by: 'lute', line: `${troop('C Dm Em G')} ${troop('C')} ${rest(8)} | ${troop('C')} ${rest(8)} | ${troop('C C')} ${comp('C G F C C Dm G C', 'b*2 2 3 f*2 3 2 |', { mid: 'E4', low: 'G2', size: 3 })} ${troop('C Dm Em G')} ${troop('C')} ${rest(8)} | ${troop('C C')}`.replace(/ \|$/, ''), loud: 0.56, pan: 0.3 },
            { by: 'tenor', line: `${rest(80)} | ${FIELD} | ${rest(64)}`, loud: 0.85, pan: -0.1 },
            { by: 'gamba', line: `C3*8, | D3*8, | E3*8, | G2*8, | C3*8, | ${rest(8)} | C3*8, | ${rest(8)} | C3*8, | C3*8, | C3*8, | G2*8, | F2*8, | C3*8, | C3*8, | D3*8, | G2*8, | C3*8, | C3*8, | D3*8, | E3*8, | G2*8, | C3*8, | ${rest(8)} | C3*8, | C3*8,`, loud: 0.42 },
            { by: 'war', line: `${drum} | ${drum} | ${drum} | ${drum} | ${drum} | ${rest(8)} | ${drum} | ${rest(8)} | ${drum} | X . . . . . . . | ${rest(64)} | ${drum} | ${drum} | ${drum} | ${drum} | ${drum} | ${rest(8)} | ${drum} | X . . . . . . .`, loud: 0.45 },
            { by: 'snare', line: `${drum} | ${drum} | ${drum} | ${drum} | ${drum} | ${rest(8)} | ${drum} | ${rest(8)} | ${drum} | X . x . X . . . | ${rest(64)} | ${drum} | ${drum} | ${drum} | ${drum} | ${drum} | ${rest(8)} | ${drum} | X . x . X . . .`, loud: 0.24, pan: 0.25 },
            { by: 'xylo', line: `${rest(40)} | . F6' B5' G5' D5' B4' F4' C4' | ${rest(8)} | . F6' B5' G5' D5' B4' F4' C4' | ${rest(16)} | ${rest(64)} | ${rest(40)} | . F6' B5' G5' D5' B4' F4' C4' | ${rest(16)}`, loud: 0.38, pan: 0.35 },
            { by: 'claves', line: `${rest(80)} | ${Array.from({ length: 8 }, () => canter).join(' | ')} | ${rest(64)}`, loud: 0.27, pan: 0.4 },
          ],
          close: [
            { by: 'trumpet', line: `C5'! C5'! E5'! G5*3! F5'! D5'! | C5'! . C5'! C5'! C5*4!`, loud: 0.95, pan: 0.05 },
            { by: 'shawm', line: `E4'! E4'! G4'! C5*3! A4'! F4'! | E4'! . E4'! E4'! E4*4!`, loud: 0.42, pan: -0.3 },
            { by: 'lute', line: `${troop('C')} C3+G3+E4'! . C3+G3+E4'! C3+G3+E4'! C3+G3+E4*4!`, loud: 0.66, pan: 0.3 },
            { by: 'war', line: `${drum} | X . x x X . . .`, loud: 0.62 },
            { by: 'snare', line: `${drum} | X . x x X . . .`, loud: 0.33, pan: 0.25 },
          ],
        };
      },
    },
  },
};
