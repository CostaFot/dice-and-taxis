import type { Player } from './band.ts';
import { crunch, hiss, judder, level, mouth, struck, through, tone, up } from './kit.ts';
import { crowd, door, skid, thud, whoosh } from './props.ts';
import { speak, type Voice } from './speech.ts';

/** Things in the band that aren't instruments. Some of them are weather. */

/* Voices */

export const hum: Player = (k, t, hz, seconds, loud) =>
  mouth(k, t, { hz: [[0, up(hz, -0.8)], [0.12, up(hz, -0.15)], [seconds, up(hz, -0.25)]], shake: 0.7, wobble: [5, 0.3], vol: [[0.08, loud], [seconds * 0.85, loud * 0.8], [seconds + 0.08, 0]], says: [[0, 'm'], [seconds, 'm']], size: 1.2 });

/** Two men and a very cold room. */
export const monks: Player = (k, t, hz, seconds, loud) => {
  for (const [off, to] of [[-0.08, k.out], [0.07, k.hall]] as const) {
    mouth(k, t, { hz: [[0, up(hz, off - 0.5)], [Math.min(0.15, seconds * 0.4), up(hz, off)], [seconds + 0.14, up(hz, off)]], wobble: [4.4, 0.15], vol: [[Math.min(0.12, seconds * 0.3), loud], [seconds * 0.9, loud * 0.85], [seconds + 0.14, 0]], says: [[0, 'o'], [seconds * 0.5, 'a'], [seconds + 0.14, 'u']], size: 1.12, breath: 0.15, to });
  }
};

/** Says one of these on the beat: the first on C3, the next on C#3, and so on up. */
export const recite =
  (voice: Voice, words: readonly string[]): Player =>
  (k, t, hz, _seconds, loud) =>
    void speak(k, t, words[Math.round(12 * Math.log2(hz / 130.81))] ?? words[0] ?? '', { ...voice, loud });

/** Everybody who came to watch. */
export const fans: Player = (k, t, _hz, seconds, loud) => crowd(k, t, { seconds: Math.max(0.5, seconds), loud, says: ['e', 'a', 'a'], hz: 262, slide: 2, many: 5, size: 0.9 });

/* Things with a plug */

/** A guitar, with everything turned up. */
export const lead: Player = (k, t, hz, seconds, loud) => {
  const amp = crunch(k, 4, through(k, t, [['highpass', 180], ['peaking', 1400, 1, 5], ['lowpass', 4600]], level(k, loud * 0.45)));
  tone(k, t, { wave: 'sawtooth', hz: [[0, up(hz, -0.4)], [Math.min(0.05, seconds * 0.5), hz], [seconds + 0.06, hz]], wobble: [5.6, [[0, 0], [seconds * 0.4, 0.04], [seconds, 0.32]]], vol: [[0.008, 0.6], [seconds * 0.9, 0.45], [seconds + 0.06, 0]], to: amp });
};

/** The same guitar, with a hand on it. */
export const chug: Player = (k, t, hz, seconds, loud) => {
  const amp = crunch(k, 6, through(k, t, [['highpass', 120], ['peaking', 950, 0.8, 7], ['lowpass', [[0, 3900], [seconds, seconds > 0.12 ? 3000 : 1000]]]], level(k, loud * 0.4)));
  for (const times of [1, 1.5, 2]) tone(k, t, { wave: 'sawtooth', hz: hz * times, vol: [[0.003, 0.42], [seconds * 0.8, 0.28], [seconds + 0.02, 0]], to: amp });
};

/** The wiring. */
export const mains: Player = (k, t, hz, seconds, loud) =>
  tone(k, t, { wave: 'sawtooth', hz, vol: [[0.006, loud], [seconds * 0.8, loud * 0.7], [seconds + 0.02, 0]], to: judder(k, t, seconds + 0.02, 50, 0.4, through(k, t, [['highpass', 200], ['peaking', 700, 1.5, 9], ['lowpass', [[0, 3600], [seconds, 900]]]])) });

export const beep: Player = (k, t, hz, seconds, loud) => tone(k, t, { wave: [1, 0.08], hz, vol: [[0.006, loud], [Math.max(0.02, seconds - 0.01), loud], [seconds + 0.01, 0]] });

export const static_: Player = (k, t, _hz, seconds, loud) => {
  hiss(k, t, { vol: [[0.02, loud], [seconds, loud * 0.8], [seconds + 0.02, 0]], pass: [['bandpass', [[0, 900], [seconds, 3400]], 0.8]] });
  tone(k, t, { hz: [[0, 3200], [seconds * 0.6, 420], [seconds, 1500]], vol: [[0.01, loud * 0.3], [seconds, 0]] });
};

/** It's coming. It's definitely coming. */
export const riser: Player = (k, t, hz, seconds, loud) => {
  hiss(k, t, { vol: [[seconds * 0.98, loud], [seconds, 0]], pass: [['bandpass', [[0, 500], [seconds, 7200]], 1.2]] });
  tone(k, t, { wave: 'sawtooth', hz: [[0, hz], [seconds, hz * 4]], vol: [[seconds * 0.98, loud * 0.24], [seconds, 0]], to: through(k, t, [['lowpass', [[0, 700], [seconds, 5200]]]]) });
};

/** On to the next one. */
export const swipe: Player = (k, t, _hz, _seconds, loud) => whoosh(k, t, 0.19, loud, 700, 4200);

/* Things with a clock in */

/** Tick on a high one and tock on a low one. */
export const clockwork: Player = (k, t, hz, _seconds, loud) => struck(k, t, hz, [[1, 0.6, 0.04], [1.8, 0.35, 0.025], [0.21, 0.4, 0.05]], loud);

/* Weather, and other rooms */

export const rain: Player = (k, t, _hz, seconds, loud) => {
  hiss(k, t, { vol: [[0.2, loud], [seconds, loud], [seconds + 0.2, 0]], pass: [['highpass', 900], ['peaking', 3400, 0.6, 5], ['lowpass', 7600]] });
  for (let i = 0; i < seconds * 5; i++) struck(k, t + Math.random() * seconds, 1700 + Math.random() * 2600, [[1, 0.5, 0.012]], loud * (0.6 + Math.random()));
};

export const thunder: Player = (k, t, _hz, seconds, loud) => {
  const long = Math.max(1.2, seconds);
  for (const to of [k.out, k.hall]) hiss(k, t, { vol: [[0.02, loud], [long * 0.3, loud * 0.35], [long * 0.45, loud * 0.6], [long, 0]], pass: [['lowpass', [[0, 1100], [long, 220]]], ['peaking', 190, 1, 10]], to });
};

/** Thirty thousand feet of it. */
export const cabin: Player = (k, t, _hz, seconds, loud) => {
  hiss(k, t, { vol: [[0.3, loud], [seconds, loud], [seconds + 0.2, 0]], pass: [['bandpass', 420, 0.6]] });
  for (const hz of [232, 235]) tone(k, t, { wave: [1, 0.3, 0.15], hz, vol: [[0.3, loud * 0.12], [seconds, loud * 0.12], [seconds + 0.2, 0]] });
};

export const purr: Player = (k, t, _hz, seconds, loud) => {
  const throat = judder(k, t, seconds, 24, 0.9, through(k, t, [['peaking', 300, 1.4, 11], ['peaking', 900, 1.4, 7], ['lowpass', 1900]]));
  hiss(k, t, { vol: [[seconds * 0.3, loud], [seconds * 0.8, loud * 0.8], [seconds, 0]], pass: [['bandpass', 520, 0.8]], to: throat });
  tone(k, t, { wave: 'sawtooth', hz: 48, shake: 0.6, vol: [[seconds * 0.3, loud * 0.5], [seconds * 0.8, loud * 0.4], [seconds, 0]], to: throat });
};

/* Things being hit, or hitting things */

export const slam: Player = (k, t, _hz, _seconds, loud) => door(k, t, loud);

/** A boot closing, a street away. */
export const boot: Player = (k, t, _hz, _seconds, loud) => thud(k, t, loud, 82);

/** Sandals. Several hundred of them. */
export const march: Player = (k, t, _hz, _seconds, loud) => {
  thud(k, t, loud, 96);
  hiss(k, t, { vol: [[0.006, loud * 0.5], [0.07, 0]], pass: [['bandpass', 1500, 0.7]] });
  struck(k, t + 0.012, 2300, [[1, 0.12, 0.06], [1.41, 0.1, 0.05]], loud);
};

/** Tyres, on their way round something. */
export const squeal: Player = (k, t, hz, seconds, loud) => skid(k, t, seconds, loud, hz);

/** A wall, briefly. */
export const smash: Player = (k, t, _hz, _seconds, loud) => {
  hiss(k, t, { vol: [[0.002, loud], [0.08, loud * 0.45], [0.42, 0]], pass: [['lowpass', [[0, 5600], [0.4, 600]]]] });
  thud(k, t, loud, 98);
  for (const at of [0.12, 0.2, 0.31]) struck(k, t + at, 380 + at * 900, [[1, 0.5, 0.04], [2.3, 0.3, 0.02]], loud);
};
