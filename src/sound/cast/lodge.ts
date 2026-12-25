import type { DriverId } from '../../game/types.ts';
import { bass, clap, clarinet, harpsichord, keys, musicBox, piano, pitch, pizzicato, type Player, shaker, squeezebox, strings, tuba } from '../band.ts';
import { about, hiss, type Kit, level, mouth, type Sound, struck, through, tone, up } from '../kit.ts';
import { boot, recite, static_ } from '../oddities.ts';
import { bell, bubbles, crowd, ding, hoot, thud } from '../props.ts';
import { comp, part, rest, type Tune } from '../score.ts';
import type { Voice } from '../speech.ts';

/** How the second four in Eldritch City sound, apart from their own music, which is in `themes/drivers`. */

/* What they talk like */

export const LODGE_VOICES = {
  // He's reading it out. Every sentence has got a small hill in it, and he's at the top.
  gillworthy: { hz: 138, range: 7.4, speed: 0.9, size: 0.98, breath: 0.1, wobble: [4.4, 0.25], loud: 1.1 },
  // It's all true, and it's all on the way down.
  morrow: { hz: 168, range: 2.2, speed: 0.8, size: 0.93, breath: 0.42, shake: 0.7 },
  // You'll want to lean in, and that's extra.
  vellum: {
    hz: 176, range: 4.4, speed: 0.84, size: 0.95, breath: 0.26,
    via: (k) => {
      const near = level(k, 0.9);
      near.connect(level(k, 0.16, k.hall));
      return near;
    },
  },
  // Can everybody hear at the back? Lovely.
  tuesday: { hz: 146, range: 8.2, speed: 1.14, size: 1, breath: 0.16, loud: 1.15 },
} satisfies Partial<Record<DriverId, Voice>>;

/* What they've got instead of a horn */

/** A hand bell, for the start of the lesson. And a cough, for you. */
const gillworthy: Sound = (k, t) => {
  for (const [at, loud] of [[0, 0.7], [0.15, 0.55], [0.3, 0.7]] as const) bell(k, t + at, about(1320, 0.004), 0.6, loud);
  mouth(k, t + 0.72, { hz: [[0, 150], [0.12, 164], [0.32, 126]], vol: [[0.015, 0.9], [0.2, 0.6], [0.34, 0]], says: [[0, 'e'], [0.13, 'm'], [0.32, 'm']], breath: 0.35, shake: 1 });
  return 1.3;
};

/** It works. It'd rather not. */
const morrow: Sound = (k, t) => {
  hoot(k, t, [349, 440], 0.12, 0.7);
  for (const hz of [349, 440]) tone(k, t + 0.26, { wave: [1, 0.7, 0.5, 0.35, 0.2], hz: [[0, hz], [0.2, hz * 0.98], [0.75, hz * 0.74]], vol: [[0.03, 0.3], [0.4, 0.2], [0.76, 0]] });
  hiss(k, t + 0.8, { vol: [[0.12, 0.3], [0.5, 0]], pass: [['bandpass', [[0, 1100], [0.5, 500]], 0.8]] });
  return 1.35;
};

/** One small bell on a reception desk. It's got an invoice with it. */
const vellum: Sound = (k, t) => {
  for (const [i, note] of ['A5', 'C#6', 'E6', 'G#6'].entries()) struck(k, t + i * 0.075, pitch(note), [[1, 0.55, 0.9], [2.76, 0.18, 0.4], [5.4, 0.07, 0.2]], 0.7);
  hiss(k, t + 0.62, { vol: [[0.04, 0.55], [0.12, 0.1], [0.2, 0.6], [0.3, 0]], pass: [['bandpass', [[0, 2600], [0.3, 4200]], 1.2]] });
  ding(k, t + 0.98, pitch('A6'), 0.6, 0.4);
  return 1.5;
};

/** The whistle, twice, and then everybody who heard the whistle. */
const tuesday: Sound = (k, t) => {
  for (const [at, long] of [[0, 0.12], [0.18, 0.34]] as const) {
    for (const off of [1, 1.06]) tone(k, t + at, { wave: [1, 0.12], hz: 2050 * off, wobble: [31, 0.8], vol: [[0.012, 0.24], [long * 0.85, 0.2], [long, 0]] });
    hiss(k, t + at, { vol: [[0.012, 0.16], [long, 0]], pass: [['bandpass', 3400, 1.4]] });
  }
  crowd(k, t + 0.62, { seconds: 0.5, loud: 0.8, says: ['i', 'e', 'a'], hz: 205, slide: 3, many: 9, late: 0.05 });
  thud(k, t + 0.86, 0.5, 78);
  return 1.35;
};

export const LODGE_HORNS = { gillworthy, morrow, vellum, tuesday } satisfies Partial<Record<DriverId, Sound>>;

/* What's on in the car */

const fish: Player = (k, t, _hz, _seconds, loud) => bubbles(k, t, 2, 0.16, loud, 380);
const nib: Player = (k, t, _hz, _seconds, loud) => hiss(k, t, { vol: [[0.03, loud * 0.5], [0.07, loud * 0.1], [0.12, loud * 0.6], [0.2, 0]], pass: [['bandpass', 3600, 1.2]] });
const slow: Player = (k, t, hz, seconds, loud) => {
  const far = through(k, t, [['bandpass', 1100, 0.7]], level(k, loud));
  keys({ ...k, out: far }, t, hz, seconds, 0.9);
};
const something = (k: Kit, t: number, hz: number, seconds: number, loud: number): void => {
  tone(k, t, { wave: [1, 0.35, 0.22, 0.1, 0.06], hz: [[0, up(hz, -1)], [0.25, hz], [seconds, hz]], wobble: [3.4, 0.3], vol: [[0.2, loud * 0.4], [seconds * 0.8, loud * 0.36], [seconds, 0]] });
};

export const LODGE_RADIOS = {
  /** Ours. It's an educational record. It's his, and it's him on it. */
  gillworthy: {
    step: 0.17,
    parts: [
      part(harpsichord, 0.34, `F4 . A4 . C5 . A4 . | D5 . C5 . Bb4 - - . | G4 . Bb4 . D5 . Bb4 . | C5 . Bb4 . A4 - - . | ${rest(32)}`),
      part(pizzicato, 0.5, 'F2 . C3 . F2 . C3 . | Bb2 . F2 . Bb2 . D3 . | G2 . D3 . G2 . Bb2 . | C3 . G2 . F2 . C3 . | F2 . . . C3 . . . | F2 . . . C3 . . . | G2 . . . C3 . . . | C3 . . . F2 . . .'),
      part(recite({ ...LODGE_VOICES.gillworthy, range: 3 }, ['chapter one', 'feet', 'there are two', 'nobody knows why']), 0.85, `${rest(32)}| C3 . . . . . . . | D3 . . . . . . . | C3 . . . . . . . | D3 . . . . . . .`),
      part(fish, 0.55, `${rest(32)}| . . . . . . x . | . . . . x . . . | . . . . . . . . | . . . . . . . x`),
    ],
  },
  /** Ours. It's the slowest music that they'll let you play in a car. Every so often the news tries to get in, and she turns it down. */
  morrow: {
    step: 0.24,
    swing: 0.22,
    parts: [
      part(clarinet, 0.4, `G4 - - F4 Eb4 - - . | F4 - - Eb4 C4 - - . | Ab4 - - G4 F4 - Eb4 . | D4 - - - - - . . | G4 - - Bb4 C5 - - . | Bb4 - - G4 F4 - - . | Eb4 - F4 - G4 - D4 . | C4 - - - - - . .`),
      part(slow, 0.8, comp('Eb3+G3+Bb3 | Ab3+C4+Eb4 | F3+Ab3+C4 | G3+B3+F4 | Eb3+G3+C4 | Eb3+G3+Bb3 | F3+Ab3+D4 | Eb3+G3+C4', 'x . . x . . . .')),
      part(bass, 0.46, 'C3 . . . G2 . . . | Ab2 . . . Eb3 . . . | F2 . . . C3 . . . | G2 . . . D3 . . . | C3 . . . G2 . . . | Eb3 . . . Bb2 . . . | F2 . . . G2 . . . | C3 . . . . . . .'),
      part(static_, 0.16, `${rest(24)}| . . . . . x - . | ${rest(32)}`),
      part(shaker, 0.16, '. . x . . . x .'),
    ],
  },
  /** Ours. It's what they'd play in a very good lift. She's marking something. */
  vellum: {
    step: 0.17,
    parts: [
      part(strings, 0.24, `E4+B4 - - - - - | G4+C5 - - - - - | F4+A4 - - - - - | E4+G#4 - - - - . | A4+C5 - - - - - | F4+D5 - - - - - | E4+B4 - - G#4+D5 - - | A4+C5 - - - - .`),
      part(musicBox, 0.4, `. . E5 . B5 . | . . G5 . C6 . | . . F5 . A5 . | . . . . . . | . . C6 . E6 . | . . D6 . F6 . | . . B5 . G#5 . | A5 . . . . .`),
      part(pizzicato, 0.55, 'A2 . E3+A3 . E3+A3 . | C3 . G3+C4 . G3+C4 . | D3 . F3+A3 . F3+A3 . | E3 . . . . . | A2 . E3+C4 . E3+C4 . | D3 . F3+A3 . F3+A3 . | E3 . G#3+B3 . G#3+D4 . | A2 . . . . .'),
      part(nib, 0.7, `${rest(18)}| . x . x . . | ${rest(24)}`),
    ],
  },
  /** Ours. It's the group's own tape, for practising with. There's somebody else on it, and nobody's asked who. */
  tuesday: {
    step: 0.155,
    parts: [
      part(squeezebox, 0.3, `D5 . F#5 . A5 - F#5 . | G5 . E5 . D5 - - . | D5 . F#5 . A5 - B5 . | A5 . F#5 . E5 - - . | G5 . B5 . A5 - F#5 . | G5 . E5 . F#5 - D5 . | E5 . F#5 . G5 . C#5 . | D5 - - - . . . .`),
      part(piano, 0.26, comp('F#3+A3+D4 | G3+B3+D4 | F#3+A3+D4 | G3+A3+C#4 | G3+B3+D4 | F#3+A3+D4 | G3+A3+C#4 | F#3+A3+D4', '. . x . . . x .')),
      part(tuba, 0.4, 'D2 . . . A2 . . . | G2 . . . D2 . . . | D2 . . . A2 . . . | A2 . . . E2 . . . | G2 . . . D2 . . . | E2 . . . D2 . . . | A2 . . . A2 . . . | D2 . A2 . D2 . . .'),
      part(clap, 0.3, '. . . . X . . . | . . . . X . X .'),
      part(boot, 0.34, 'X . . . . . . .'),
      part(something, 0.42, `${rest(8)}| . . . . D3 - - - | ${rest(8)}| . . . . C#3 - - - | ${rest(8)}| . . . . B2 - - - | A2 - - - - - - - | ${rest(8)}`),
    ],
  },
} satisfies Partial<Record<DriverId, Tune>>;
