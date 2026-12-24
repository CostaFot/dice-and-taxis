import type { Theme } from '../theme.ts';
import { again, comp, rest, shift } from '../write.ts';

/** He's arrived. It's being announced. */
const STATEMENT = 'C4*3! C4 G4*8 F4*2 Eb4*2 | D4*6 D4*2! G4*8';
/** Somebody with a guitar, who was here already. */
const ANSWER = '. . C5*2 D5*2 Eb5*2 G5*4 F5*2 Eb5*2 | D5*2 Eb5*2 C5*6 . . G4*2 C5*2';
/** What he plays when he thinks that everybody's gone home. */
const HOOK = 'C5*4 Ab4*2 C5*2 F5*6 Eb5*2 | D5*2 Eb5*2 C5*8 . . G4*2 | B4*4 G4*2 B4*2 D5*6 F5*2 | Eb5*2 D5*2 C5*8 .*4';
const CHOIR = 'Eb4*16 | D4*16 | C4*16 | B3*8 D4*8';
/** The last bit, with everybody standing up. */
const GRAND = `${STATEMENT} | Ab4*3! Ab4 C5*8 Bb4*2 Ab4*2 | G4*6 G4*2! B4*8`;
const LANDS = 'C4*3! C4 G4*8 F4*2 Eb4*2 | D4*4 F4*4 G4*4 B4*4 | C5*16!';

const TALK = 'Cm Gm Ab Cm';
const SONG = 'Fm Cm G Cm';
const FALL = 'Cm Bb Ab G';
const LAST = 'Cm Gm Ab G';
/** It's a horse. It's always been a horse. */
const HOOVES = 'X . x x X . x x X . x x X . x x |';
const bass = (chords: string, low: string): string => comp(chords, "b*2 b' b' b*2 b' b' f*2 f' f' b*2 b' b' |", { low });
const only = (part: 1 | 2 | 3 | 4, line: string): string => Array.from({ length: 4 }, (_, i) => (i + 1 === part ? line : rest(64))).join(' | ');

export const theme: Theme = {
  id: 'mariner',
  motif: `${STATEMENT} | ${ANSWER}`,
  idea: 'Something enormous announces itself, and a man with a guitar answers as if he’d only asked the time. By the end they’ve joined up, and you can’t say which of them’s in charge.',
  cities: {
    normal: {
      how: 'An army band that’s been put up over a saloon. The horns do the announcing and the guitar does the talking, and there’s a horse in the drums the whole way.',
      band: () => ({
        step: 0.148,
        bar: 16,
        beat: 4,
        open: [
          { by: 'horn', line: `${STATEMENT} | ${rest(32)}`, loud: 1 },
          { by: 'trombone', line: `${shift(STATEMENT, -12)} | ${rest(32)}`, loud: 0.8, pan: -0.2 },
          { by: 'timpani', line: `C3! . . . . . . . G2! . . . . . . . | G2 . . . G2 . . . {0.4>1} G2 G2 G2 G2 G2 G2 G2 G2 | ${rest(32)}`, loud: 0.75 },
          { by: 'twang', line: `${rest(32)} | ${ANSWER}`, loud: 1, pan: 0.15 },
          { by: 'fingers', line: `${rest(32)} | ${bass('Ab Cm', 'E1')}`, loud: 0.55 },
          { by: 'tabor', line: `${rest(32)} | ${again(HOOVES, 2)}`, loud: 0.42, pan: -0.25 },
        ],
        body: [
          { by: 'horn', line: `${STATEMENT} | ${rest(32)} | ${rest(64)} | ${rest(64)} | ${GRAND}`, loud: 0.85 },
          { by: 'trombone', line: `${shift(STATEMENT, -12)} | ${rest(32)} | ${rest(64)} | ${rest(64)} | ${shift(GRAND, -12)}`, loud: 0.62, pan: -0.2 },
          { by: 'trumpet', line: only(4, GRAND), loud: 0.5, pan: 0.2 },
          { by: 'twang', line: `${rest(32)} | ${ANSWER} | ${HOOK} | ${comp(FALL, 'b*2 1*2 2*2 3*2 2*2 1*2 3*2 2*2 |', { mid: 'G4', low: 'C3' })} ${rest(64)}`, loud: 0.8, pan: 0.15 },
          { by: 'men', line: `${rest(64)} | ${comp(SONG, 'x*16 |', { mid: 'A3', size: 2 })} ${CHOIR} | ${comp(LAST, 'x*16 |', { mid: 'C4', size: 3 })}`, loud: 0.62 },
          { by: 'fingers', line: `${bass(TALK, 'E1')} ${bass(SONG, 'E1')} ${comp(FALL, 'b*12 b*4 |', { low: 'E1' })} ${bass(LAST, 'E1')}`, loud: 0.5 },
          { by: 'tabor', line: `${again(HOOVES, 8)} ${rest(64)} | ${again(HOOVES, 4)}`, loud: 0.34, pan: -0.25 },
          { by: 'war', line: `${again('X . . . . . . . X . . . . . . . |', 8)} ${again('X . . . . . . . . . . . . . x x |', 4)} ${again('X . . . . . x . X . . . . . x x |', 4)}`, loud: 0.52 },
          { by: 'timpani', line: `${rest(112)} | .*8 {0.4>1} G2*2 G2*2 G2*2 G2*2 | ${rest(48)} | .*8 {0.4>1} G2 G2 G2 G2 G2 G2 G2 G2 | ${again('C3! . . . . . . . G2 . . . G2 . . . |', 4)}`, loud: 0.5 },
        ],
        close: [
          { by: 'horn', line: LANDS, loud: 1 },
          { by: 'trombone', line: shift(LANDS, -12), loud: 0.8, pan: -0.2 },
          { by: 'trumpet', line: LANDS, loud: 0.6, pan: 0.2 },
          { by: 'men', line: `${comp('Cm G C', 'x*16 |', { mid: 'C4', size: 3 })}`, loud: 0.8 },
          { by: 'timpani', line: 'C3! . . . . . . . G2 . . . G2 . . . | {0.4>1.2} G2 G2 G2 G2 G2 G2 G2 G2 G2 G2 G2 G2 G2 G2 G2 G2 | C3*16!', loud: 0.75 },
          { by: 'twang', line: `${rest(32)} | C3+G3+C4+E4*16`, loud: 0.8, pan: 0.15 },
          { by: 'war', line: 'X . . . . . x . X . . . . . x x | X . . . x . . . X . . . x . x x | X*16', loud: 0.6 },
        ],
      }),
    },
    future: {
      how: 'The announcement’s coming out of the sides of the buildings. The guitar isn’t. It’s in the car with you, and it’s the only thing for miles that’s made of wood.',
      band: () => ({
        step: 0.143,
        bar: 16,
        beat: 4,
        open: [
          { by: 'brassy', line: `${STATEMENT} | ${rest(32)}`, loud: 1 },
          { by: 'reese', line: `${comp('Cm Gm', 'b*16 |', { low: 'C2' })} ${rest(32)}`, loud: 0.6 },
          { by: 'boom', line: `X . . . . . . . X . . . . . . . | X . . . . . . . X . . . x . x . | ${rest(32)}`, loud: 0.8 },
          { by: 'twang', line: `${rest(32)} | ${ANSWER}`, loud: 1.05, pan: 0.15 },
          { by: 'seq', line: `${rest(32)} | ${bass('Ab Cm', 'C2')}`, loud: 0.5, pan: -0.1 },
          { by: 'spark', line: `${rest(32)} | ${again(HOOVES, 2)}`, loud: 0.36, pan: -0.3 },
        ],
        body: [
          { by: 'brassy', line: `${STATEMENT} | ${rest(32)} | ${rest(64)} | ${rest(64)} | ${GRAND}`, loud: 0.78 },
          { by: 'twang', line: `${rest(32)} | ${ANSWER} | ${HOOK} | ${comp(FALL, 'b*2 1*2 2*2 3*2 2*2 1*2 3*2 2*2 |', { mid: 'G4', low: 'C3' })} ${rest(64)}`, loud: 0.85, pan: 0.15 },
          { by: 'robots', line: `${rest(64)} | ${comp(SONG, 'x*16 |', { mid: 'A3', size: 2 })} ${CHOIR} | ${comp(LAST, 'x*16 |', { mid: 'C4', size: 3 })}`, loud: 0.42 },
          { by: 'seq', line: `${bass(TALK, 'C2')} ${bass(SONG, 'C2')} ${rest(64)} | ${bass(LAST, 'C2')}`, loud: 0.42, pan: -0.1 },
          { by: 'reese', line: `${rest(64)} | ${rest(64)} | ${comp(FALL, 'b*16 |', { low: 'C2' })} ${comp(LAST, 'b*16 |', { low: 'C2' })}`, loud: 0.5 },
          { by: 'spark', line: `${again(HOOVES, 8)} ${rest(64)} | ${again(HOOVES, 4)}`, loud: 0.28, pan: -0.3 },
          { by: 'boom', line: `${again('X . . . . . . . X . . . . . . . |', 8)} ${again('X . . . . . . . . . . . . . x x |', 4)} ${again('X . . . . . x . X . . . . . x x |', 4)}`, loud: 0.62 },
          { by: 'clap', line: `${again('. . . . X . . . . . . . X . . . |', 8)} ${rest(64)} | ${again('. . . . X . . . . . . . X . . . |', 4)}`, loud: 0.4, pan: 0.1 },
        ],
        close: [
          { by: 'brassy', line: LANDS, loud: 1 },
          { by: 'robots', line: comp('Cm G C', 'x*16 |', { mid: 'C4', size: 3 }), loud: 0.6 },
          { by: 'reese', line: comp('Cm G C', 'b*16 |', { low: 'C2' }), loud: 0.62 },
          { by: 'boom', line: 'X . . . . . x . X . . . . . x x | X . . . x . . . X . . . x . x x | X*16', loud: 0.8 },
          { by: 'twang', line: `${rest(32)} | C3+G3+C4+E4*16`, loud: 0.85, pan: 0.15 },
        ],
      }),
    },
    fantasy: {
      how: 'He’s been given a cathedral to be announced in. The guitar’s a cittern, and it’s sitting on the steps outside with its hat over its eyes.',
      band: () => ({
        step: 0.15,
        bar: 16,
        beat: 4,
        open: [
          { by: 'trombone', line: `${STATEMENT} | ${rest(32)}`, loud: 1 },
          { by: 'organ', line: `${comp('Cm Gm', 'bx*16 |', { mid: 'G3', low: 'C2', size: 3 })} ${rest(32)}`, loud: 0.55 },
          { by: 'war', line: `X . . . . . . . X . . . . . . . | X . . . . . . . X . . . x . x . | ${rest(32)}`, loud: 0.62 },
          { by: 'cittern', line: `${rest(32)} | ${ANSWER}`, loud: 1, pan: 0.2 },
          { by: 'viol', line: `${rest(32)} | ${bass('Ab Cm', 'C2')}`, loud: 0.62, pan: -0.15 },
          { by: 'finger', line: `${rest(32)} | ${again(HOOVES, 2)}`, loud: 0.42, pan: -0.3 },
        ],
        body: [
          { by: 'trombone', line: `${STATEMENT} | ${rest(32)} | ${rest(64)} | ${rest(64)} | ${GRAND}`, loud: 0.8 },
          { by: 'shawm', line: only(4, GRAND), loud: 0.42, pan: 0.25 },
          { by: 'cittern', line: `${rest(32)} | ${ANSWER} | ${HOOK} | ${comp(FALL, 'b*2 1*2 2*2 3*2 2*2 1*2 3*2 2*2 |', { mid: 'G4', low: 'C3' })} ${rest(64)}`, loud: 0.78, pan: 0.2 },
          { by: 'men', line: `${rest(64)} | ${comp(SONG, 'x*16 |', { mid: 'A3', size: 2 })} ${CHOIR} | ${comp(LAST, 'x*16 |', { mid: 'C4', size: 3 })}`, loud: 0.64 },
          { by: 'organ', line: `${rest(128)} | ${comp(FALL, 'b*16 |', { low: 'C2' })} ${comp(LAST, 'bx*16 |', { mid: 'G3', low: 'C2', size: 3 })}`, loud: 0.42 },
          { by: 'viol', line: `${bass(TALK, 'C2')} ${bass(SONG, 'C2')} ${rest(64)} | ${bass(LAST, 'C2')}`, loud: 0.52, pan: -0.15 },
          { by: 'finger', line: `${again(HOOVES, 8)} ${rest(64)} | ${again(HOOVES, 4)}`, loud: 0.34, pan: -0.3 },
          { by: 'war', line: `${again('X . . . . . . . X . . . . . . . |', 8)} ${again('X . . . . . . . . . . . . . x x |', 4)} ${again('X . . . . . x . X . . . . . x x |', 4)}`, loud: 0.48 },
        ],
        close: [
          { by: 'trombone', line: LANDS, loud: 1 },
          { by: 'shawm', line: LANDS, loud: 0.55, pan: 0.25 },
          { by: 'men', line: comp('Cm G C', 'x*16 |', { mid: 'C4', size: 3 }), loud: 0.8 },
          { by: 'organ', line: comp('Cm G C', 'bx*16 |', { mid: 'G3', low: 'C2', size: 3 }), loud: 0.6 },
          { by: 'war', line: 'X . . . . . x . X . . . . . x x | X . . . x . . . X . . . x . x x | X*16', loud: 0.6 },
          { by: 'cittern', line: `${rest(32)} | C3+G3+C4+E4*16`, loud: 0.8, pan: 0.2 },
        ],
      }),
    },
    eldritch: {
      how: 'He’s announced himself to the sea, and there’s been an answer from a long way down. The guitar’s on the sea wall. It’s heard worse, and it slides about a bit.',
      band: () => ({
        step: 0.154,
        bar: 16,
        beat: 4,
        open: [
          { by: 'tuba', line: `${shift(STATEMENT, -12)} | ${rest(32)}`, loud: 1 },
          { by: 'harmonium', line: `${comp('Cm Gm', 'x*16 |', { mid: 'G3', size: 3 })} ${rest(32)}`, loud: 0.55, pan: -0.2 },
          { by: 'frame', line: `X . . . . . . . X . . . . . . . | X . . . . . . . X . . . x . x . | ${rest(32)}`, loud: 0.62 },
          { by: 'slide', line: `${rest(32)} | ${ANSWER}`, loud: 1, pan: 0.2 },
          { by: 'pizz', line: `${rest(32)} | ${bass('Ab Cm', 'C2')}`, loud: 0.6, pan: -0.1 },
          { by: 'spoons', line: `${rest(32)} | ${again(HOOVES, 2)}`, loud: 0.3, pan: -0.3 },
        ],
        body: [
          { by: 'tuba', line: `${shift(STATEMENT, -12)} | ${rest(32)} | ${rest(64)} | ${rest(64)} | ${shift(GRAND, -12)}`, loud: 0.8 },
          { by: 'horn', line: only(4, GRAND), loud: 0.6, pan: 0.2 },
          { by: 'slide', line: `${rest(32)} | ${ANSWER} | ${HOOK.replace('F5*6', 'F5*6~')} | ${rest(64)} | ${rest(64)}`, loud: 0.8, pan: 0.2 },
          // This is the answer.
          { by: 'humming', line: `${rest(64)} | ${comp(SONG, 'x*16 |', { mid: 'G3', size: 2 })} ${shift(CHOIR, -12)} | ${comp(LAST, 'x*16 |', { mid: 'G3', size: 3 })}`, loud: 0.72 },
          { by: 'harmonium', line: `${rest(128)} | ${comp(FALL, 'x*16 |', { mid: 'G3', size: 3 })} ${comp(LAST, 'x*16 |', { mid: 'G3', size: 3 })}`, loud: 0.38, pan: -0.2 },
          { by: 'pizz', line: `${bass(TALK, 'C2')} ${bass(SONG, 'C2')} ${rest(64)} | ${bass(LAST, 'C2')}`, loud: 0.5, pan: -0.1 },
          { by: 'spoons', line: `${again(HOOVES, 8)} ${rest(64)} | ${again(HOOVES, 4)}`, loud: 0.24, pan: -0.3 },
          { by: 'frame', line: `${again('X . . . . . . . X . . . . . . . |', 8)} ${again('X . . . . . . . . . . . . . x x |', 4)} ${again('X . . . . . x . X . . . . . x x |', 4)}`, loud: 0.5 },
          { by: 'tide', line: `${rest(128)} | ${again(`X ${rest(31)} |`, 2)} ${rest(64)}`, loud: 0.4 },
        ],
        close: [
          { by: 'tuba', line: shift(LANDS, -12), loud: 0.95 },
          { by: 'horn', line: LANDS, loud: 0.85, pan: 0.2 },
          { by: 'humming', line: comp('Cm G C', 'x*16 |', { mid: 'G3', size: 3 }), loud: 0.8 },
          { by: 'frame', line: 'X . . . . . x . X . . . . . x x | X . . . x . . . X . . . x . x x | X*16', loud: 0.6 },
          { by: 'slide', line: `${rest(32)} | G4*2 C5*14~`, loud: 0.8, pan: 0.2 },
        ],
      }),
    },
  },
};
