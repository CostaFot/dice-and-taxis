import { brass, clarinet, cymbal, flute, kick, type Player, playLine, snare, tambourine, timpani, tuba } from './band.ts';
import type { Sound } from './kit.ts';
import { crowd, hoot } from './props.ts';
import { comp, part, type Tune } from './score.ts';

/**
 * For the end of a day that got finished. It's the hold music, which you've been listening to since this morning, and
 * a brass band has won something with it. If you missed any, it's the same band, and they walked here.
 *
 * Sixteen steps to a bar. The tune in the first half is the hold music's first half, and so is the second.
 */

/** The hold music, on its feet. */
const TUNE = `C5 - - A4 C5 - - - E5 - - - C5 - - - | D5 - - C5 A4 - - - - - - - . . . . |
  D5 - - Bb4 D5 - - - F5 - - - D5 - - - | E5 - - D5 C5 - - - - - - - . . . . |
  A5 - - G5 F5 - - - E5 - - - F5 - - - | F5 - - D5 F#5 - - - - - - - . . . . |`;
const AGAIN = 'G5 - - F5 D5 - - - Bb4 - - - D5 - - - | C5 - - D5 E5 - - - G4 - - - . . . . |';
const HOME = 'G5 - - F5 D5 - - - E5 - - - G5 - - - | F5 - - - C5 - - C5 F5 - - - . . . . |';
/** The other half, for whoever's got the breath. */
const SONG = `D5 - - - - - - - - - - - F5 - - - | A5 - - - - - - - G5 - - - F5 - - - |
  E5 - - - - - - - - - - - G5 - - - | F#5 - - - - - - - A5 - - - - - - - |
  Bb5 - - - - - A5 - - - - - G5 - - - | F5 - - - - - - - D5 - - - - - - - |
  E5 - - - G5 - - - Bb5 - - - G5 - - - | E5 - - - C5 - - - - - - - . . . . |`;

/** Underneath the tune, a third or so. */
const SECOND = `A4 - - F4 A4 - - - C5 - - - A4 - - - | Bb4 - - A4 F4 - - - - - - - . . . . |
  Bb4 - - G4 Bb4 - - - D5 - - - Bb4 - - - | C5 - - Bb4 G4 - - - - - - - . . . . |
  F5 - - E5 C5 - - - C5 - - - C5 - - - | D5 - - A4 C5 - - - - - - - . . . . |
  D5 - - D5 Bb4 - - - C5 - - - Bb4 - - - | A4 - - - A4 - - A4 C5 - - - . . . . |`;
/** The trombones, whenever the trumpets stop to breathe. */
const REPLIES = `F3 - - - . . . . . . . . . . . . | . . . . . . . . F3 - - G3 A3 - Bb3 C4 |
  Bb3 - - - . . . . . . . . . . . . | . . . . . . . . C4 - - Bb3 A3 - G3 E3 |
  F3 - - - . . . . . . . . . . . . | . . . . . . . . D4 - - C4 A3 - F#3 A3 |
  Bb3 - - - . . . . . . . . . . . . | . . . . . . . . C4 - - C4 C4 - D4 E4 |`;

const quiet = (bars: number): string => '. . . . . . . . . . . . . . . . | '.repeat(bars);
/** Two notes a bar. */
const steps = (notes: string): string => notes.split(' ').map((note) => `${note} - - . . . . .`).join(' | ');

const F = 'A3+C4+F4';
const Gm = 'Bb3+D4+G4';
const C7 = 'Bb3+C4+E4';
const D7 = 'A3+C4+F#4';
const Bb = 'Bb3+D4+F4';
const Am = 'A3+C4+E4';
/** Half a bar each. */
const OPENS = [F, F, F, F, Gm, Gm, C7, C7, F, F, D7, D7];
const CHORDS = [OPENS, [Gm, Gm, C7, C7], OPENS, [Gm, C7, F, F], [Bb, Bb, Bb, Bb, Am, Am, D7, D7, Gm, Gm, Gm, Gm, C7, C7, C7, C7], OPENS, [Gm, C7, F, F]].flat().join(' | ');

const WALKS = 'F2 C3 F2 C3 G2 D3 C3 G2 F2 C3 D3 A2';
const BASS = steps(`${WALKS} G2 D3 C3 E3 ${WALKS} G2 C3 F2 C3 Bb2 F2 Bb2 F2 A2 E3 D3 A2 G2 D3 G2 D3 C3 G2 C3 E3 ${WALKS} G2 C3 F2 C3`);

const EIGHT = 'X . . . . . . . . . . . . . . . | ';

/** All five. */
export const WON: Tune = {
  step: 0.13,
  parts: [
    part(brass, 0.36, `${TUNE} ${AGAIN} ${TUNE} ${HOME} ${quiet(7)} . . . . . . . . G4 - - Bb4 C5 - - - | ${TUNE} ${HOME}`),
    part(brass, 0.2, `${quiet(8)} ${SECOND} ${quiet(8)} ${SECOND}`),
    part(brass, 0.3, `${REPLIES} ${REPLIES} ${quiet(8)} ${REPLIES}`),
    part(clarinet, 0.3, `${quiet(16)} ${SONG} ${quiet(8)}`),
    part(up8(flute), 0.16, `${quiet(8)} ${TUNE} ${HOME} ${SONG} ${TUNE} ${HOME}`),
    part(tuba, 0.46, BASS),
    part(brass, 0.11, comp(CHORDS, '. . . . x - . . | . . . . x - x -')),
    part(kick, 0.4, 'X . . . . . . .'),
    part(snare, 0.2, `${'X . . x X . . x X . x x X . . x | '.repeat(7)} X . x x X . x x X x x x X x x x`),
    part(tambourine, 0.14, '. . . . X . . .'),
    part(cymbal, 0.2, `${EIGHT} ${quiet(7)}`),
  ],
};

/** An octave up, on something small. */
function up8(player: Player): Player {
  return (k, t, hz, seconds, loud) => player(k, t, hz * 2, seconds, loud);
}

/** Four, or three. They stop for breath at the end of every line, and nobody's quite holding it up. */
export const GOT_THERE: Tune = {
  step: 0.156,
  pace: (step) => (step % 32 > 26 ? 0.86 : 1),
  bend: (step) => -0.12 - 0.16 * Math.sin((step % 32) / 10) ** 2,
  parts: [
    part(brass, 0.3, `${TUNE} ${AGAIN} ${quiet(8)} ${quiet(8)} ${TUNE} ${HOME}`),
    part(clarinet, 0.34, `${quiet(8)} ${TUNE} ${HOME} ${SONG} ${quiet(8)}`),
    // He's only got the one lot of puff.
    part(brass, 0.24, `${quiet(1)} . . . . . . . . F3 - - G3 A3 - - - | ${quiet(5)} . . . . . . . . C4 - - C4 B3 - - -`),
    part(tuba, 0.46, BASS),
    part(brass, 0.09, comp(CHORDS, '. . . . x - . . | . . . . . . . .')),
    part(kick, 0.3, 'X . . . . . . . . . . . . . . .'),
    part(snare, 0.14, `${'X . . . x . . . x . . . x . . . | '.repeat(3)} X . . . x . . . . . . . x . x .`),
  ],
};

/**
 * The hold music's first four notes, and the fourth one lands with the paper, which is `THUD` in `cues.ts`. Then the
 * next four, higher up. It's over on the beat, and that's where the march comes in.
 */
export const fanfare: Sound = (k, t) => {
  const { step } = WON;
  const last = playLine(k, t, brass, 'C5 - - A4 C5 - | G4+C5+E5 - - - - - . C5 D5 - - Bb4 D5 - - - | Bb4+D5+F5 - - - - - . F5 C5+E5+G5 - - - - - - .', step, 0.36);
  playLine(k, t, tuba, '. . . . . . | C3 - - - G2 - - - Bb2 - - - . . . . | Bb2 - - - F2 - - - C3 - - - C3 - - -', step, 0.5);
  playLine(k, t, timpani, '. . . . . . | C3 . . . . . . . . . . . . . F2 F2 | Bb2 . . . . . . . C3 . C3 . C3 C3 C3 C3', step, 0.5);
  playLine(k, t, snare, '. . . . . . | X . . . . . . . . . . . . . . . | X . . . . . . . {0.4>1} X x x x X x x x', step, 0.3);
  for (const at of [6, 22]) cymbal(k, t + at * step, 0, 1.4, 0.5);
  crowd(k, t + 6 * step, { seconds: 1.1, loud: 0.3, says: ['e', 'e', 'i'], hz: 330, slide: 2, many: 8, size: 0.8 });
  return last;
};

/** The same four notes. The last chord isn't it, and then it is. */
export const flatFanfare: Sound = (k, t) => {
  const { step } = GOT_THERE;
  const last = playLine(k, t, brass, 'C5 - A4 C5 - | C5+E5 - - - - . . . D5 - Bb4 D5 - - . . | Bb4+F5 - - - - . . . C5+F#5 - - C5+G5 - - . .', step, 0.4);
  playLine(k, t, tuba, '. . . . . | C3 - - - . . . . Bb2 - - - . . . . | Bb2 - - - . . . . B2 - - C3 - - . .', step, 0.5);
  playLine(k, t, snare, '. . . . . | X . . . . . . . . . . . . . . . | X . . . . . . . . . . . x . x x', step, 0.24);
  // Somebody's outside, and would like the space.
  hoot(k, t + 18.5 * step, [392, 440], 0.12, 0.4);
  return last;
};
