import type { DriverId, FormId, SceneId } from '../../game/types.ts';
import { bass, brass, chip, harp, hat, keys, kick, musicBox, piano, pitch, pizzicato, type Player, playLine, shaker, strings } from '../band.ts';
import { drip } from '../eldritch.ts';
import { hiss, type Kit, knocks, level, mouth, type Sound, struck, through, tone } from '../kit.ts';
import { clockwork, fans, monks, rain, recite, thunder } from '../oddities.ts';
import { applause, coins, crowd, ding, door, engine } from '../props.ts';
import { comp, part, rest, type Tune } from '../score.ts';
import type { Voice } from '../speech.ts';

/** How the two streamers and the two singers sound, apart from their own music, which is in `themes/drivers`. When the singers sing it's in `singing.ts`. */

/* What they talk like */

export const ONAIR_VOICES = {
  // She's pleased to see you, and she's saying so from inside a foil jacket.
  tattie: { hz: 268, range: 6.6, speed: 1.16, size: 0.7, breath: 0.13, via: (k, t) => through(k, t, [['peaking', 2700, 1.4, 5], ['peaking', 620, 1, -4]]) },
  // It's a very good microphone, and she sighs into it.
  misty: {
    hz: 168, range: 2, speed: 0.78, size: 0.9, breath: 0.46, loud: 1.15,
    via: (k) => {
      const near = level(k, 0.85);
      near.connect(level(k, 0.3, k.hall));
      return near;
    },
  },
  // There's nothing in it that isn't meant to be there.
  lyra: {
    hz: 322, range: 3.2, speed: 0.96, size: 0.74, breath: 0.05, shake: 0.06,
    via: (k, t) => {
      const clean = through(k, t, [['highpass', 220], ['peaking', 3300, 1, 6]]);
      clean.connect(level(k, 0.22, k.hall));
      return clean;
    },
  },
  // To the back row, and the row behind that, and the car park.
  viola: {
    hz: 226, range: 10, speed: 1.02, size: 0.83, breath: 0.14, wobble: [5.7, 0.5], loud: 1.15,
    via: (k) => {
      const near = level(k, 0.8);
      near.connect(level(k, 0.42, k.hall));
      return near;
    },
  },
} satisfies Partial<Record<DriverId, Voice>>;

/* What they've got instead of a horn */

/** A foil jacket, moving. */
const foil = (k: Kit, t: number, seconds: number, loud: number): void => {
  const hits: [number, number][] = [];
  for (let at = 0; at < seconds; at += 0.018 + Math.random() * 0.03) hits.push([at, loud * (0.25 + Math.random() * 0.75)]);
  hiss(k, t, { vol: knocks(hits, 0.014), pass: [['highpass', 2600], ['peaking', 5200, 1, 6]] });
};

/** Ding ding ding! Somebody’s turned up! */
const tattie: Sound = (k, t) => {
  foil(k, t, 0.26, 0.5);
  for (const [i, note] of ['C5', 'E5', 'G5'].entries()) ding(k, t + 0.14 + i * 0.09, pitch(note), 0.5, 0.6);
  mouth(k, t + 0.46, { hz: [[0, 390], [0.12, 620], [0.3, 540]], vol: [[0.02, 0.8], [0.22, 0.7], [0.32, 0]], says: [[0, 'i'], [0.1, 'e'], [0.32, 'a']], size: 0.68, breath: 0.12 });
  coins(k, t + 0.8, 2, 0.08, 0.7);
  return 1.05;
};

/** It’s one note, and it gives up on it. Then the weather agrees with her. */
const misty: Sound = (k, t) => {
  for (const hz of [262, 311]) tone(k, t, { wave: [0.5, 0.8, 1, 0.8, 0.6, 0.4, 0.3], hz: [[0, hz], [0.35, hz], [1, hz * 0.62]], vol: [[0.03, 0.3], [0.4, 0.26], [1.02, 0]], to: through(k, t, [['highpass', 220], ['lowpass', [[0, 3400], [1, 700]]]]) });
  thunder(k, t + 0.9, 60, 1.3, 0.42);
  return 2;
};

/** She gives it an A. Then she gives it a better one. */
const lyra: Sound = (k, t) => {
  struck(k, t, 880, [[1, 0.5, 1.3], [2, 0.12, 0.7], [6.27, 0.14, 0.09]], 0.8);
  for (const to of [k.out, k.hall]) mouth(k, t + 0.42, { hz: [[0, 872], [0.05, 880], [0.9, 880]], wobble: [5.4, [[0, 0], [0.5, 0], [0.9, 0.22]]], vol: [[0.05, 0.5], [0.7, 0.45], [0.92, 0]], says: [[0, 'u'], [0.92, 'a']], size: 0.7, breath: 0.03, shake: 0.04, to });
  return 1.5;
};

/** She leaves. (There’s a pause.) She’s back. */
const viola: Sound = (k, t) => {
  for (const [i, at] of [0, 0.13, 0.25].entries()) struck(k, t + at, 1350 - i * 90, [[1, 0.5, 0.03], [2.4, 0.25, 0.014]], 0.7 + i * 0.1);
  door(k, t + 0.36, 0.9);
  door(k, t + 1.12, 0.5);
  for (const to of [k.out, k.hall]) playLine({ ...k, out: to }, t + 1.24, harp, 'G4 B4 D5 G5', 0.045, 0.5);
  for (const note of ['G4', 'B4', 'D5']) brass(k, t + 1.44, pitch(note), 0.4, 0.3);
  return 2;
};

export const ONAIR_HORNS = { tattie, misty, lyra, viola } satisfies Partial<Record<DriverId, Sound>>;

/* What's on in the car */

const tin: Player = (k, t, _hz, _seconds, loud) => coins(k, t, 3, 0.1, loud);
const drop: Player = (k, t, hz, _seconds, loud) => drip(k, t, loud, hz);
const bows: Player = (k, t, _hz, seconds, loud) => applause(k, t, 14, seconds, loud);
const heels: Player = (k, t, hz, _seconds, loud) => struck(k, t, hz, [[1, 0.5, 0.03], [2.4, 0.25, 0.014]], loud);

export const ONAIR_RADIOS = {
  /** Ours. It's the noise her stream makes when somebody's been kind, and her mum's got hold of the button. */
  tattie: {
    step: 0.15,
    swing: 0.12,
    parts: [
      part(musicBox, 0.42, `C5 . E5 . G5 - . . | ${rest(8)}| D5 . F5 . A5 - . . | ${rest(8)}| E5 . G5 . C6 - . . | ${rest(8)}| A5 . G5 . E5 . D5 . | C5 - - - . . . .`),
      part(recite({ ...ONAIR_VOICES.tattie, range: 2.4, speed: 1.3 }, ['thank you', 'thank you mum', 'mum stop it', 'love you'] ), 0.8, `${rest(8)}| C3 . . . . . . . | ${rest(8)}| C#3 . . . . . . . | ${rest(8)}| D3 . . . . . . . | ${rest(8)}| . . . . D#3 . . .`),
      part(tin, 0.4, `. . . . x . . . | ${rest(8)}| . . . . x . . . | ${rest(8)}| . . . . x . . . | ${rest(8)}| ${rest(8)}| ${rest(8)}`),
      part(keys, 0.2, comp('E4+G4+C5 | E4+G4+C5 | F4+A4+D5 | F4+A4+D5 | E4+G4+C5 | E4+G4+C5 | F4+A4+D5 | E4+G4+C5', '. . x . . . x .')),
      part(bass, 0.5, 'C3 . . . G2 . . . | C3 . . . G2 . . . | F2 . . . C3 . . . | F2 . . . G2 . . . | C3 . . . G2 . . . | A2 . . . E2 . . . | F2 . . . G2 . . . | C3 . . . . . . .'),
      part(shaker, 0.22, 'x . x x x . x x'),
      part(kick, 0.4, 'X . . . X . . .'),
    ],
  },
  /** Ours. It's rain, for studying to. She's put a piano in, a long way off, in case anybody was enjoying the rain. */
  misty: {
    step: 0.3,
    parts: [
      part(rain, 0.12, 'x - - - - - - -'),
      part(piano, 0.34, `A4 . . F4 . . D4 . | ${rest(8)}| G4 . . E4 . . C#4 . | ${rest(8)}| F4 . . D4 . . Bb3 . | ${rest(8)}| E4 . . C#4 . . A3 . | ${rest(8)}`),
      part(monks, 0.2, 'D3 - - - - - - - | D3 - - - - - . . | C#3 - - - - - - - | C#3 - - - - - . . | Bb2 - - - - - - - | Bb2 - - - - - . . | A2 - - - - - - - | A2 - - - - - . .'),
      part(drop, 0.5, `${rest(8)}| . . F5 . . . A5 . | ${rest(8)}| . . . E5 . . . . | ${rest(8)}| . D5 . . . F5 . . | ${rest(8)}| . . . . C#5 . . .`),
      // Somebody's sent her something. She doesn't look round.
      part(tin, 0.16, `${rest(56)}| . . . . . . x .`),
    ],
  },
  /** Ours. It's her scales. She's done them every day since she was switched on, and they've never been wrong. */
  lyra: {
    step: 0.16,
    parts: [
      part(harp, 0.5, 'E4 F#4 G#4 A4 B4 C#5 D#5 E5 | D#5 C#5 B4 A4 G#4 F#4 E4 . | F4 G4 A4 Bb4 C5 D5 E5 F5 | E5 D5 C5 Bb4 A4 G4 F4 . | F#4 G#4 A#4 B4 C#5 D#5 F5 F#5 | F5 D#5 C#5 B4 A#4 G#4 F#4 . | G4 A4 B4 C5 D5 E5 F#5 G5 | G5 - - - . . . .'),
      part(strings, 0.12, `E4+G#4+B4 - - - - - - - | E4+G#4+B4 - - - - - . . | F4+A4+C5 - - - - - - - | F4+A4+C5 - - - - - . . | F#4+A#4+C#5 - - - - - - - | F#4+A#4+C#5 - - - - - . . | G4+B4+D5 - - - - - - - | G4+B4+D5 - - - . . . .`),
      part(clockwork, 0.3, 'C7 . C6 . C6 . C6 .'),
      part(recite({ ...ONAIR_VOICES.lyra, range: 0.6, speed: 1.2 }, ['and again']), 0.7, `${rest(56)}| . . . . C3 . . .`),
    ],
  },
  /** Ours. It's the end of one of her concerts. There's one bar of the song in it, and the rest's the applause. */
  viola: {
    step: 0.17,
    parts: [
      part(brass, 0.4, `D5 - - C#5 D5 Bb4 G4 . | G4+B4+D5 - - - - - . . | ${rest(48)}`),
      part(bows, 0.5, `${rest(12)} x - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - . . . . . . . .`),
      part(fans, 0.4, `${rest(14)} x - - - . . . . . . . . . . x - - - . . . . . . . . . . . . x - - - . . . . . . . . . . . . . .`),
      part(recite({ ...ONAIR_VOICES.viola, speed: 1.1 }, ['no no', 'stop it', 'please', 'dont stop']), 0.9, `${rest(16)}| . . . . C3 . . . | ${rest(8)}| C#3 . . . . . . . | . . . . D3 . . . | ${rest(8)}| D#3 . . . . . . .`),
      part(heels, 0.3, `${rest(56)}| . . C7 . B6 . C7 .`),
      part(pizzicato, 0.5, `G2 . . D3 G2 . D3 . | G2 . . . . . . . | ${rest(48)}`),
      part(hat, 0.14, `x . x x x . x . | ${rest(56)}`),
    ],
  },
} satisfies Partial<Record<DriverId, Tune>>;

/* What it sounds like when a streamer’s gauge goes over */

/** A small bird that's got nothing to do with any of this. */
const bird = (k: Kit, t: number, loud: number): void => {
  for (const [at, from, to] of [[0, 2300, 3100], [0.12, 2900, 2400], [0.24, 2500, 3400]] as const) tone(k, t + at, { hz: [[0, from], [0.07, to]], vol: [[0.012, loud], [0.08, 0]] });
};

export const ONAIR_FORMS = {
  // Back to nothing in the tin, and she's thrilled about it.
  onAir: (k, t) => {
    foil(k, t, 0.2, 0.4);
    ding(k, t + 0.14, pitch('G5'), 0.3, 0.45);
    ding(k, t + 0.24, pitch('C5'), 0.45, 0.45);
    return 0.7;
  },
  goalReached: (k, t) => {
    coins(k, t, 9, 0.4, 0.55);
    for (const [i, note] of ['C5', 'E5', 'G5', 'C6', 'E6', 'G6'].entries()) chip(k, t + 0.1 + i * 0.06, pitch(note), 0.08, 0.32);
    for (const note of ['C5', 'E5', 'G5', 'C6']) ding(k, t + 0.48, pitch(note), 0.9, 0.32);
    crowd(k, t + 0.5, { seconds: 0.8, loud: 0.5, says: ['i', 'e', 'a'], hz: 420, slide: 3, many: 7, size: 0.66 });
    return 1.5;
  },
  // There it goes.
  overcast: (k, t) => {
    mouth(k, t, { hz: [[0, 232], [0.2, 214], [0.75, 146]], vol: [[0.08, 0.6], [0.5, 0.4], [0.78, 0]], says: [[0, 'a'], [0.3, 'er'], [0.78, 'u']], size: 0.9, breath: 0.62 });
    rain(k, t + 0.35, 0, 0.8, 0.22);
    return 1.4;
  },
  // It's only for a minute. She'll be all right.
  sunnySpell: (k, t) => {
    rain(k, t, 0, 0.3, 0.2);
    playLine(k, t + 0.42, harp, 'F4 A4 C5 F5 A5 C6', 0.07, 0.5);
    for (const note of ['F4', 'A4', 'C5']) strings(k, t + 0.5, pitch(note), 0.9, 0.22);
    bird(k, t + 1.05, 0.3);
    return 1.65;
  },
} satisfies Partial<Record<FormId, Sound>>;

/* What's in the road */

/** Hot fat, a bell for the next one, and a man who's just had an idea. */
const chipVan: Sound = (k, t) => {
  const fat: [number, number][] = [];
  for (let at = 0; at < 1.7; at += 0.008 + Math.random() * 0.024) fat.push([at, 0.15 + Math.random() * 0.5]);
  hiss(k, t, { vol: knocks(fat, 0.012), pass: [['highpass', 2300], ['lowpass', 8200]] });
  hiss(k, t, { vol: [[0.12, 0.24], [1.4, 0.2], [1.75, 0]], pass: [['bandpass', 4300, 0.6]] });
  ding(k, t + 0.3, 2093, 0.7, 0.5);
  mouth(k, t + 0.95, { hz: [[0, 118], [0.25, 104], [0.6, 152]], vol: [[0.05, 0.9], [0.5, 0.8], [0.62, 0]], says: [[0, 'm'], [0.62, 'm']], size: 1.12 });
  // She waves.
  for (const [at, hz] of [[1.68, 500], [1.84, 600]] as const) mouth(k, t + at, { hz: [[0, hz * 0.9], [0.05, hz], [0.14, hz * 0.94]], vol: [[0.012, 0.6], [0.1, 0.5], [0.15, 0]], says: [[0, 'e'], [0.15, 'u']], size: 0.68 });
  return 2.05;
};

/** A quiet engine, a bird, a green light, and another one. Then it's slowing down. Then a leaf. */
const greenLights: Sound = (k, t) => {
  engine(k, t, { revs: [[0, 62], [0.9, 60], [1.7, 31]], vol: [[0.1, 0.3], [0.9, 0.3], [1.8, 0]], top: 1300 });
  bird(k, t + 0.12, 0.34);
  for (const at of [0.5, 0.85, 1.2]) ding(k, t + at, 1318, 0.25, 0.32);
  hiss(k, t + 1.9, { vol: [[0.02, 0.4], [0.1, 0.12], [0.16, 0.3], [0.3, 0]], pass: [['bandpass', [[0, 3800], [0.3, 1900]], 1.4]] });
  return 2.25;
};

export const ONAIR_SCENES = { chipVan, greenLights } satisfies Partial<Record<SceneId, Sound>>;
