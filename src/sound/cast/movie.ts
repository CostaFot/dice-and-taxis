import type { DriverId } from '../../game/types.ts';
import { bass, flute, piano } from '../band.ts';
import { type Sound } from '../kit.ts';
import { clang, engine, thud, whoosh } from '../props.ts';
import { part, rest, type Tune } from '../score.ts';
import type { Voice } from '../speech.ts';

/** How the Movie pack sounds, apart from their own music, which is in `themes/drivers`. */

export const MOVIE_VOICES = {
  // Unbothered. It goes up at the end of a fall the same as the start of one.
  val: { hz: 196, range: 3, speed: 0.96, size: 0.92, breath: 0.18 },
} satisfies Partial<Record<DriverId, Voice>>;

/** Instead of a horn she does a jump: a rev, a long way through the air, and a landing with a hubcap in it. */
const val: Sound = (k, t) => {
  engine(k, t, { revs: [[0, 90], [0.4, 240]], vol: [[0.05, 0.5], [0.36, 0.45], [0.45, 0]] });
  whoosh(k, t + 0.4, 0.55, 0.45);
  thud(k, t + 0.98, 0.85, 70);
  clang(k, t + 1.06, 610, 0.45, 0.3);
  return 1.6;
};

export const MOVIE_HORNS = { val } satisfies Partial<Record<DriverId, Sound>>;

export const MOVIE_RADIOS = {
  /** Very gentle easy listening. She says she's had enough excitement. */
  val: {
    step: 0.26,
    parts: [
      part(flute, 0.3, 'E5 - - - D5 - C5 - | A4 - - - - - . . | D5 - - - C5 - B4 - | G4 - - - - - . .'),
      part(piano, 0.22, 'C4+E4+G4 . . . . . . . | F3+A3+C4 . . . . . . . | D4+F4+A4 . . . . . . . | G3+B3+D4 . . . . . . .'),
      part(bass, 0.35, `C3 . . . G2 . . . | F2 . . . C3 . . . | D3 . . . A2 . . . | G2 . . . ${rest(4)}`),
    ],
  },
} satisfies Partial<Record<DriverId, Tune>>;
