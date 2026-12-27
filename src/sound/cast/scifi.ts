import type { DriverId, SceneId } from '../../game/types.ts';
import { bass, brass, flute, keys, piano, pitch, type Player, playLine, shaker, strings, timpani } from '../band.ts';
import { about, hiss, judder, type Kit, knocks, level, mouth, type Sound, struck, through, tone } from '../kit.ts';
import { beep, hum, recite, static_ } from '../oddities.ts';
import { clang, coo, crowd, ding, engine, thud, whoosh } from '../props.ts';
import { comp, part, rest, type Tune } from '../score.ts';
import type { Voice } from '../speech.ts';

/** How the four from science fiction sound, apart from their own music, which is in `themes/drivers`. */

/* What they talk like */

export const SCIFI_VOICES = {
  // It's a very big helmet, and he's making the most of it.
  mariner: {
    hz: 94, range: 4.2, speed: 0.88, size: 1.18, breath: 0.12, loud: 1.2,
    via: (k, t) => {
      const near = through(k, t, [['peaking', 780, 1.2, 6], ['highpass', 90]], level(k, 0.8));
      near.connect(level(k, 0.4, k.hall));
      return near;
    },
  },
  // She's never had to raise it.
  flockhart: { hz: 192, range: 3.4, speed: 0.98, size: 0.88, breath: 0.1 },
  // Nearly the same note every time. It's the nearly that does it.
  una: {
    hz: 184, range: 1.3, speed: 0.84, size: 0.86, breath: 0.32, shake: 0.08,
    via: (k) => {
      const near = level(k, 0.85);
      near.connect(level(k, 0.26, k.hall));
      return near;
    },
  },
  // Eager, and a bit up at the end of everything.
  wally: { hz: 152, range: 6, speed: 1.14, size: 0.98, breath: 0.12 },
  // Flat and quick. She's asking, even when it isn't a question.
  anita: { hz: 172, range: 2.4, speed: 1.02, size: 0.9, breath: 0.1 },
  // A very big voice that's being kept down, with a hall behind it.
  queen: {
    hz: 148, range: 5.6, speed: 0.84, size: 1.04, breath: 0.2,
    via: (k) => {
      const near = level(k, 0.9);
      near.connect(level(k, 0.34, k.hall));
      return near;
    },
  },
} satisfies Partial<Record<DriverId, Voice>>;

/* What Driver Guy does instead */

/** Something inside the armour, moving the armour. */
const servo = (k: Kit, t: number, seconds: number, loud: number, from = 170, to = 330): void => {
  const box = through(k, t, [['bandpass', 1150, 0.8], ['peaking', 2300, 2, 6]], judder(k, t, seconds + 0.05, 38, 0.3));
  tone(k, t, { wave: 'sawtooth', hz: [[0, from], [seconds * 0.3, to], [seconds * 0.8, to * 0.96], [seconds, from * 0.9]], vol: [[0.03, loud * 0.5], [seconds * 0.85, loud * 0.45], [seconds, 0]], to: box });
  hiss(k, t, { vol: [[0.03, loud * 0.12], [seconds, 0]], pass: [['bandpass', 2600, 1.4]] });
};

/** A plate, landing on another plate. */
const plate = (k: Kit, t: number, loud: number, hz = 168): void => {
  clang(k, t, about(hz, 0.05), 0.16, loud * 0.5, through(k, t, [['lowpass', 2400]]));
  thud(k, t, loud * 0.6, 92);
};

/** Everything he does is a move and a stop. So it's one of those for every sentence, and he's never needed more than three. */
export function armour(k: Kit, t: number, line: string): number {
  const moves = line.split(/[.?!]/).filter((it) => it.trim()).slice(0, 3);
  let at = 0;
  moves.forEach((move, i) => {
    const long = Math.min(0.55, 0.16 + move.trim().split(/\s+/).length * 0.05);
    const up = i % 2 === 0;
    servo(k, t + at, long, 0.8, up ? 170 : 300, up ? 330 : 190);
    plate(k, t + at + long, 0.75, up ? 168 : 214);
    at += long + 0.2;
  });
  return at + 0.1;
}

/** Thinking it over. You can hear him breathing, and then a finger, tapping on something that costs a lot. */
export function breathing(k: Kit, t: number, seconds: number): number {
  const end = Math.max(0.6, seconds);
  const visor = through(k, t, [['bandpass', 620, 0.9], ['peaking', 1500, 2, 5]]);
  for (let at = 0; at < end - 0.4; at += 1.1) {
    hiss(k, t + at, { vol: [[0.2, 0.5], [0.42, 0.06], [0.5, 0.05], [0.72, 0.34], [1, 0]], pass: [['lowpass', 1800]], to: visor });
  }
  for (let at = 0.55; at < end; at += 0.55) struck(k, t + at, about(420, 0.04), [[1, 0.4, 0.05], [2.7, 0.3, 0.03]], 0.5);
  return end;
}

/* What they've got instead of a horn */

/** Three notes, and a boot. (There’s a squeak.) It’s a proud knee. */
const mariner: Sound = (k, t) => {
  for (const [at, notes, seconds] of [[0, ['C3', 'C4'], 0.2], [0.24, ['C3', 'C4'], 0.1], [0.38, ['G3', 'C4', 'G4'], 0.62]] as const) for (const note of notes) brass(k, t + at, pitch(note), seconds, 0.4);
  thud(k, t + 0.38, 0.8, 70);
  for (const at of [1.12, 1.34]) plate(k, t + at, 0.8, 142);
  tone(k, t + 1.42, { wave: [1, 0.5, 0.3], hz: [[0, 1300], [0.09, 1720], [0.17, 1180]], vol: [[0.02, 0.18], [0.12, 0.14], [0.18, 0]] });
  return 1.7;
};

/** There’s a button for it. He uses his fist. */
const driverGuy: Sound = (k, t) => {
  servo(k, t, 0.22, 0.7, 150, 380);
  for (const [at, hard] of [[0.26, 1], [0.44, 0.8]] as const) {
    plate(k, t + at, hard, 150);
    for (const hz of [196, 247, 294]) tone(k, t + at, { wave: 'sawtooth', hz, vol: [[0.01, 0.2 * hard], [0.12, 0.17 * hard], [0.15, 0]], to: through(k, t, [['highpass', 300], ['peaking', 1200, 1.2, 7], ['lowpass', 4200]]) });
  }
  clang(k, t + 0.78, 560, 0.5, 0.35);
  return 1.35;
};

/** Up, and up again, the way they pipe an admiral on board. Then she counts you. */
const flockhart: Sound = (k, t) => {
  const pipe = through(k, t, [['highpass', 1200]]);
  tone(k, t, { wave: [1, 0.08, 0.05], hz: [[0, 1560], [0.3, 1580], [0.38, 2320], [0.86, 2340], [0.96, 1500]], wobble: [19, [[0, 0], [0.4, 0], [0.6, 0.5], [0.86, 0.5]]], vol: [[0.03, 0.4], [0.32, 0.34], [0.42, 0.46], [0.84, 0.4], [0.97, 0]], to: pipe });
  hiss(k, t, { vol: [[0.03, 0.1], [0.9, 0.08], [0.97, 0]], pass: [['bandpass', 3200, 1.2]] });
  ding(k, t + 1.16, pitch('F6'), 0.9, 0.5);
  return 1.9;
};

/** One note, politely. She was going to do another one. */
const una: Sound = (k, t) => {
  for (const off of [0.997, 1.004]) tone(k, t, { wave: [1, 0.3, 0.18, 0.05], hz: 330 * off, vol: [[0.06, 0.34], [0.5, 0.3], [0.72, 0]] });
  for (const off of [0.997, 1.004]) tone(k, t + 0.86, { wave: [1, 0.3, 0.18, 0.05], hz: 311 * off, vol: [[0.05, 0.2], [0.12, 0.16], [0.2, 0]] });
  tone(k, t, { hz: 330, vol: [[0.1, 0.16], [0.6, 0.12], [1.3, 0]], to: k.hall });
  return 1.35;
};

/** The charge, on a bugle. One note of it is perfect, and it's the first. */
const wally: Sound = (k, t) => {
  for (const [at, note, long] of [[0, 'G4', 0.12], [0.14, 'C5', 0.12], [0.28, 'E5', 0.12], [0.42, 'G5', 0.5]] as const) brass(k, t + at, pitch(note), long, 0.4);
  brass(k, t + 1.05, pitch('F#5'), 0.18, 0.18);
  return 1.35;
};

/** It's heard that you beep, and it doesn't know how. */
const anthropomorph: Sound = (k, t) => {
  scream(k, t, 0.28, 0.6);
  scream(k, t + 0.36, 0.55, 0.6);
  return 1;
};

/** Two sharp pips, and the handcuffs. */
const anita: Sound = (k, t) => {
  for (const at of [0, 0.16]) beep(k, t + at, pitch('A5'), 0.08, 0.3);
  clang(k, t + 0.4, about(1240, 0.04), 0.12, 0.3);
  clang(k, t + 0.52, about(1100, 0.04), 0.2, 0.28);
  return 0.85;
};

/** A great many small wings, and then a very old bell. */
const queen: Sound = (k, t) => {
  for (const hz of [196, 203, 247]) tone(k, t, { wave: 'sawtooth', hz, wobble: [23, 0.4], vol: [[0.3, 0.09], [0.8, 0.08], [1.05, 0]], to: through(k, t, [['bandpass', 900, 0.7]]) });
  ding(k, t + 0.75, pitch('E4'), 1.1, 0.45);
  return 1.9;
};

export const SCIFI_HORNS = { mariner, driverGuy, flockhart, una, wally, anthropomorph, anita, queen } satisfies Partial<Record<DriverId, Sound>>;

/* What the Anthropomorph does instead */

/** One scream, as polite as it can make it. It starts as a word and gets away from it. */
const scream = (k: Kit, t: number, seconds: number, loud: number): void => {
  mouth(k, t, { hz: [[0, 310], [seconds * 0.3, 640], [seconds * 0.75, 590], [seconds, 380]], vol: [[0.03, loud], [seconds * 0.8, loud * 0.8], [seconds, 0]], says: [[0, 'e'], [seconds * 0.3, 'a'], [seconds, 'o']], size: 1.25, breath: 0.55 });
};

/** From a long way down, between screams. */
const growl = (k: Kit, t: number, seconds: number, loud: number): void => {
  tone(k, t, { wave: 'sawtooth', hz: [[0, 74], [seconds, 58]], vol: [[0.05, loud * 0.4], [seconds * 0.8, loud * 0.35], [seconds, 0]], to: judder(k, t, seconds + 0.05, 27, 0.7, through(k, t, [['lowpass', 900]])) });
};

/** A scream for the first sentence, and a growl for whatever comes after. */
export function screams(k: Kit, t: number, line: string): number {
  const long = Math.min(0.75, 0.3 + line.length * 0.006);
  scream(k, t, long, 0.6);
  growl(k, t + long + 0.08, 0.4, 0.9);
  return long + 0.55;
}

/** Thinking it over, which it does in the back of its throat. */
export function purrs(k: Kit, t: number, seconds: number): number {
  growl(k, t, Math.max(0.3, seconds), 0.8);
  return seconds;
}

/* What's on in the car */

const boots: Player = (k, t, _hz, _seconds, loud) => plate(k, t, loud, 150);
const finger: Player = (k, t, _hz, _seconds, loud) => struck(k, t, about(430, 0.03), [[1, 0.5, 0.05], [2.7, 0.35, 0.03]], loud);
const one: Player = (k, t, hz, _seconds, loud) => ding(k, t, hz, 0.7, loud);

export const SCIFI_RADIOS = {
  /** Ours. It's only the traffic news. He's asked them to do it properly. */
  mariner: {
    step: 0.15,
    parts: [
      part(brass, 0.4, `C4 - . C4 G4 - - - | F4 - Eb4 - D4 - . . | ${rest(16)}| C4 - . C4 Ab4 - - - | G4 - F4 - G4 - - . | ${rest(16)}`),
      part(recite({ ...SCIFI_VOICES.mariner, range: 2, speed: 1.05 }, ['a bus', 'a cone', 'hold fast', 'at ease']), 0.8, `${rest(16)}| C3 . . . . . . . | . . . . D3 . . . | ${rest(16)}| C#3 . . . . . . . | . . . . D#3 . . .`),
      part(timpani, 0.5, 'C3 . . . G2 . . . | C3 . . . G2 . G2 . | C3 . . . . . . . | G2 . . . . . . .'),
      part(boots, 0.3, 'x . . . x . . .'),
    ],
  },
  /** Ours. It's what they play in lifts. The tapping's his finger, on the wheel, and he's very nearly in time. */
  driverGuy: {
    step: 0.2,
    swing: 0.16,
    parts: [
      part(flute, 0.36, `E5 - . D5 C5 - A4 . | C5 - - - . . . . | D5 - . C5 A4 - G4 . | A4 - - - . . . . | F5 - . E5 D5 - C5 . | E5 - C5 - A4 - . . | D5 - . C5 B4 - D5 . | C5 - - - - - . .`),
      part(keys, 0.24, comp('C4+E4+B4 | A3+E4+G4 | D4+F4+C5 | F3+A3+E4 | D4+F4+A4 | A3+C4+G4 | F3+B3+E4 | C4+E4+G4', 'x . . x . . x .')),
      part(bass, 0.5, 'C3 . . G2 C3 . . . | A2 . . E2 A2 . . . | D3 . . A2 D3 . . . | F2 . . C3 F2 . . . | D3 . . A2 D3 . . . | A2 . . E2 A2 . . . | G2 . . D3 G2 . . . | C3 . . G2 C3 . . .'),
      part(shaker, 0.2, 'x . x x x . x x'),
      part(finger, 0.42, '. . . . x . . . | . . . . x . . x'),
    ],
  },
  /** Ours. It's her own ship. It landed years ago, and somebody still reads out who's on it. */
  flockhart: {
    step: 0.22,
    parts: [
      part(strings, 0.16, `Bb3+D4+F4 - - - - - - - | Bb3+D4+G4 - - - - - - - | Bb3+Eb4+G4 - - - - - - - | A3+C4+F4 - - - - - . .`),
      part(recite({ ...SCIFI_VOICES.flockhart, speed: 1.08 }, ['all well', 'one aboard', 'all here', 'good night']), 0.85, `. . C3 . . . . . | ${rest(8)}| . . C#3 . . . . . | ${rest(8)}| . . D3 . . . . . | ${rest(8)}| . . D#3 . . . . . | ${rest(8)}`),
      part(one, 0.24, `${rest(8)}| . . . . F5 . . . | ${rest(8)}| . . . . F5 . . . | ${rest(8)}| . . . . F5 . . . | ${rest(8)}| . . . . Bb5 . . .`),
      part(beep, 0.05, '. . . . . . F6 .'),
      part(bass, 0.4, 'Bb2 . . . . . F2 . | G2 . . . . . D2 . | Eb2 . . . . . Bb2 . | F2 . . . . . C3 .'),
    ],
  },
  /** Ours. It's between two stations. She likes it there. */
  una: {
    step: 0.28,
    parts: [
      part(piano, 0.32, `E4 . . G4 . F#4 . . | . . . . . . . . | B3 . . D4 . C#4 . . | . . . . . . . .`),
      part(static_, 0.05, `${rest(8)}| x - - - - . . . | ${rest(8)}| . . x - - - - .`),
      part(hum, 0.18, 'E3 - - - - - - - | E3 - - - - - . . | B2 - - - - - - - | B2 - - - - - . .'),
      part(recite({ ...SCIFI_VOICES.una, speed: 0.9 }, ['later', 'not here']), 0.5, `${rest(24)}| . . . . C3 . . . | ${rest(24)}| . . . . C#3 . . .`),
    ],
  },
  /** Ours. A programme where people ring up with the thing they did once. */
  wally: {
    step: 0.17,
    parts: [
      part(brass, 0.3, 'G4 . C5 . E5 - G5 - | A5 - - - G5 - - - | G4 . C5 . E5 - G5 - | C6 - - - - - . .'),
      part(bass, 0.4, 'C2 . G2 . C2 . G2 . | F2 . C3 . C2 . G2 . | C2 . G2 . C2 . G2 . | G2 . D3 . C2 . . .'),
    ],
  },
  /** Ours. A language lesson. It's on the chapter about the weather. */
  anthropomorph: {
    step: 0.3,
    parts: [
      part(piano, 0.24, 'F4 . A4 . C5 . | Bb4 . G4 . E4 . | F4 . A4 . C5 . | F5 - . . . .'),
      part(bass, 0.35, 'F2 . . . . . | C3 . . . . . | F2 . . . . . | F2 . . . . .'),
    ],
  },
  /** Ours. Police descriptions, read out over a slow guitar. */
  anita: {
    step: 0.24,
    parts: [
      part(keys, 0.2, 'D4+F4+A4 . . . . . . . | A3+C#4+E4 . . . . . . . | G3+A#3+D4 . . . . . . . | D4+F4+A4 . . . . . . .'),
      part(bass, 0.4, 'D2 . . . A2 . . . | A1 . . . E2 . . . | G1 . . . D2 . . . | D2 . . . . . . .'),
      part(shaker, 0.14, '. . x . . . x .'),
    ],
  },
  /** Ours. A gardening phone-in. She's on hold about greenfly. */
  queen: {
    step: 0.32,
    parts: [
      part(strings, 0.2, 'E3+G3+B3 - - - - - - - | C3+E3+A3 - - - - - - - | E3+G3+B3 - - - - - - - | E3+G3+B3 - - - - - . .'),
      part(flute, 0.2, `${rest(8)}| . . E5 D5 E5 . . . | ${rest(8)}| . . G5 F#5 E5 . . .`),
    ],
  },
} satisfies Partial<Record<DriverId, Tune>>;

/* What's in the road */

/** A lorry, ticking over. A pigeon, getting comfortable. Somebody's waiting for somebody to salute. */
const statue: Sound = (k, t) => {
  engine(k, t, { revs: [[0, 34], [1.8, 34]], vol: [[0.1, 0.34], [1.6, 0.3], [1.9, 0]], top: 900 });
  coo(k, t + 0.35, 420, 0.55);
  plate(k, t + 0.9, 0.7, 150);
  for (const [at, note, seconds] of [[1.15, 'G4', 0.14], [1.32, 'G4', 0.1], [1.45, 'C5', 0.5]] as const) brass(k, t + at, pitch(note), seconds, 0.34);
  coo(k, t + 1.95, 390, 0.45);
  return 2.4;
};

/** It hums. He leans in, and it hums a bit more. */
const bigSwitch: Sound = (k, t) => {
  tone(k, t, { wave: 'sawtooth', hz: [[0, 98], [1.1, 98], [1.9, 110]], vol: [[0.2, 0.24], [1.1, 0.28], [1.8, 0.42], [1.95, 0]], to: judder(k, t, 2, 50, 0.4, through(k, t, [['highpass', 160], ['peaking', 640, 1.5, 9], ['lowpass', 2600]])) });
  servo(k, t + 0.75, 0.5, 0.8, 150, 290);
  plate(k, t + 1.28, 0.6);
  hiss(k, t + 1.6, { vol: knocks([[0, 0.5], [0.05, 0.3], [0.13, 0.6], [0.16, 0.4], [0.26, 0.5]], 0.012), pass: [['highpass', 3200]] });
  return 2.05;
};

/** Sixty people, being very quiet so that they can hear you. Then all of them at once. */
const searchParty: Sound = (k, t) => {
  for (const at of [0, 0.22]) tone(k, t + at, { hz: [[0, 2350], [0.05, 2600], [0.16, 2500]], wobble: [32, 0.5], vol: [[0.01, 0.34], [0.14, 0.3], [0.17, 0]] });
  crowd(k, t + 0.6, { seconds: 0.75, loud: 0.8, says: ['e', 'o', 'o'], hz: 236, slide: 3, many: 9 });
  // The dog's having a wonderful time.
  for (const at of [1.5, 1.68]) mouth(k, t + at, { hz: [[0, 330], [0.05, 460], [0.11, 260]], vol: [[0.01, 0.9], [0.07, 0.6], [0.12, 0]], says: [[0, 'u'], [0.04, 'a'], [0.12, 'u']], size: 0.72, breath: 0.4 });
  return 1.95;
};

/** Some wind. Something that might be a bus, and isn't. */
const closedStop: Sound = (k, t) => {
  whoosh(k, t, 1.1, 0.3, 380, 760);
  engine(k, t + 0.35, { revs: [[0, 42], [0.7, 54], [1.5, 38]], vol: [[0.6, 0.3], [0.9, 0.26], [1.5, 0]], top: 700 });
  // The bench.
  tone(k, t + 1.6, { wave: [1, 0.6, 0.4, 0.2], hz: [[0, 300], [0.12, 420], [0.3, 260]], shake: 1.2, vol: [[0.03, 0.16], [0.24, 0.12], [0.32, 0]] });
  playLine(k, t + 1.75, piano, 'E4 . F#4', 0.24, 0.34);
  return 2.6;
};

export const SCIFI_SCENES = { statue, bigSwitch, searchParty, closedStop } satisfies Partial<Record<SceneId, Sound>>;
