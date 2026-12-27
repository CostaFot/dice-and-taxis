import type { DriverId } from '../../game/types.ts';
import { bass, clarinet, flute, keys, piano, strings, tuba } from '../band.ts';
import { type Sound } from '../kit.ts';
import { applause, bell, clang, door, engine, shutter, splash, thud, whoosh } from '../props.ts';
import { part, rest, type Tune } from '../score.ts';
import type { Voice } from '../speech.ts';

/** How the Movie pack sounds, apart from their own music, which is in `themes/drivers`. */

export const MOVIE_VOICES = {
  // Unbothered. It goes up at the end of a fall the same as the start of one.
  val: { hz: 196, range: 3, speed: 0.96, size: 0.92, breath: 0.18 },
  // Quick and high, as if something's behind her.
  shelley: { hz: 232, range: 3.6, speed: 1.14, size: 0.86, breath: 0.24 },
  // Big, and every sentence goes up.
  dash: { hz: 152, range: 4, speed: 1.16, size: 1.02, breath: 0.14 },
  // Gentle, and sorry to bother you.
  colin: { hz: 138, range: 1.8, speed: 0.92, size: 1, breath: 0.2 },
  // Projected to the back of the house.
  ruby: { hz: 214, range: 3.8, speed: 1.02, size: 0.94, breath: 0.2 },
  // Low, level and in no hurry.
  hush: { hz: 94, range: 0.9, speed: 0.78, size: 1.14, breath: 0.16 },
  // Small, and it trails off.
  dennis: { hz: 168, range: 1.4, speed: 0.94, size: 0.96, breath: 0.34 },
} satisfies Partial<Record<DriverId, Voice>>;

/** Instead of a horn she runs a shower, and the water hits the floor. */
const shelley: Sound = (k, t) => {
  splash(k, t, 0.5, 0.9);
  bell(k, t + 0.85, 1180, 0.5, 0.35);
  return 1.5;
};

/** He leaps in: a whoosh, a landing and the car starting before the door's shut. */
const dash: Sound = (k, t) => {
  whoosh(k, t, 0.35, 0.5);
  thud(k, t + 0.36, 0.8, 80);
  engine(k, t + 0.45, { revs: [[0, 110], [0.6, 320]], vol: [[0.05, 0.5], [0.5, 0.4], [0.7, 0]] });
  return 1.2;
};

/** A shot that misses, and something a long way off falls over. */
const colin: Sound = (k, t) => {
  whoosh(k, t, 0.22, 0.45, 2600, 700);
  thud(k, t + 0.55, 0.5, 60);
  bell(k, t + 0.62, 390, 0.5, 0.3);
  return 1.3;
};

/** Cameras, and then somebody starts clapping. */
const ruby: Sound = (k, t) => {
  for (const at of [0, 0.14, 0.23]) shutter(k, t + at, 0.55);
  applause(k, t + 0.35, 9, 0.9, 0.3);
  return 1.45;
};

/** A car door, shut properly. That's all he's got to say. */
const hush: Sound = (k, t) => {
  door(k, t, 0.8);
  bell(k, t + 0.5, 1480, 0.6, 0.25);
  return 1.2;
};

/** Instead of a horn she does a jump: a rev, a long way through the air, and a landing with a hubcap in it. */
const val: Sound = (k, t) => {
  engine(k, t, { revs: [[0, 90], [0.4, 240]], vol: [[0.05, 0.5], [0.36, 0.45], [0.45, 0]] });
  whoosh(k, t + 0.4, 0.55, 0.45);
  thud(k, t + 0.98, 0.85, 70);
  clang(k, t + 1.06, 610, 0.45, 0.3);
  return 1.6;
};

/** A shop bell, from somebody coming in behind somebody else, and a small cough of an engine. */
const dennis: Sound = (k, t) => {
  bell(k, t, 990, 0.3, 0.3);
  bell(k, t + 0.3, 1320, 0.25, 0.25);
  engine(k, t + 0.55, { revs: [[0, 80], [0.35, 130]], vol: [[0.05, 0.3], [0.25, 0.25], [0.4, 0]] });
  return 1.1;
};

export const MOVIE_HORNS = { val, shelley, dash, colin, ruby, hush, dennis } satisfies Partial<Record<DriverId, Sound>>;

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
  /** Nothing with any sudden noises in it. */
  shelley: {
    step: 0.3,
    parts: [
      part(flute, 0.2, 'G5 - - - E5 - - - | F5 - - - D5 - - - | E5 - - - C5 - - - | D5 - - - - - . .'),
      part(keys, 0.18, `C4+E4 . . . . . . . | D4+F4 . . . . . . . | A3+C4 . . . . . . . | ${rest(8)}`),
    ],
  },
  /** Nothing but countdowns and theme tunes. */
  dash: {
    step: 0.14,
    parts: [
      part(keys, 0.25, 'C5 . C5 . C5 . G5 - | A5 - G5 - E5 - - - | C5 . C5 . C5 . A5 - | B5 - C6 - - - . .'),
      part(bass, 0.35, 'C2 C3 C2 C3 C2 C3 C2 C3 | F2 F3 F2 F3 C2 C3 C2 C3 | A1 A2 A1 A2 F2 F3 F2 F3 | G2 G3 G2 G3 C2 . . .'),
    ],
  },
  /** A pension phone-in, with its little jingle. */
  colin: {
    step: 0.22,
    parts: [
      part(clarinet, 0.28, `C4 E4 G4 . A4 G4 E4 . | F4 - D4 - G4 - . . | ${rest(16)}`),
      part(tuba, 0.3, `C2 . G1 . C2 . G1 . | F1 . G1 . C2 . . . | ${rest(16)}`),
    ],
  },
  /** Film music, which she says she's never heard before. */
  ruby: {
    step: 0.24,
    parts: [
      part(strings, 0.22, 'C5 - - - E5 - G5 - | A5 - - - G5 - - - | F5 - E5 - D5 - C5 - | D5 - - - - - . .'),
      part(piano, 0.2, 'C3 G3 E4 G3 C3 G3 E4 G3 | F3 C4 A4 C4 C3 G3 E4 G3 | D3 A3 F4 A3 A2 E3 C4 E3 | G2 D3 B3 D3 G3 . . .'),
    ],
  },
  /** What plays in a café while nobody takes your order. */
  dennis: {
    step: 0.24,
    parts: [
      part(clarinet, 0.22, 'G4 - A4 - B4 - - . | E4 - G4 - F#4 - - . | A4 - B4 - C5 - B4 - | A4 - - - - - . .'),
      part(keys, 0.16, 'C4+E4 . . . C4+E4 . . . | A3+C4 . . . A3+C4 . . . | F3+A3 . . . F3+A3 . . . | G3+B3 . . . G3+B3 . . .'),
      part(bass, 0.28, `C3 . . . . . . . | A2 . . . . . . . | F2 . . . . . . . | G2 . . . ${rest(4)}`),
    ],
  },
  /** Very soft piano, and no interruptions. */
  hush: {
    step: 0.42,
    parts: [part(piano, 0.22, `A2 . E3 . C4 . B3 . | F2 . C3 . A3 . . . | D3 . A3 . F4 . E4 . | E2 . B2 . ${rest(4)}`)],
  },
} satisfies Partial<Record<DriverId, Tune>>;
