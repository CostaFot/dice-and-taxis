import { clap, clarinet, kazoo, pitch, playLine, squeezebox } from './band.ts';
import { about, crunch, hiss, judder, knocks, mouth, type Sound, struck, through, tone, volume } from './kit.ts';
import { bell, coo, crowd, glass, quack, siren, splash, thud } from './props.ts';

/** What Normal City's own encounters sound like. How it works is in `scenes.ts`. */

const between = (low: number, high: number) => low + Math.random() * (high - low);

/** Two glasses, a spoon and somebody’s cousin on the accordion. */
const cafe: Sound = (k, t) => {
  for (const [at, hz] of [[0, 2350], [0.03, 2610], [0.42, 1900]] as const) struck(k, t + at, hz, [[1, 0.5, 0.5], [2.76, 0.25, 0.25], [5.4, 0.12, 0.1]], 0.8);
  playLine(k, t + 0.3, squeezebox, 'E4 . A4 B4 C5 - B4 A4 | G#4 - - - . .', 0.12, 0.6);
  playLine(k, t + 0.3, squeezebox, 'A2 . C3+E3 . A2 . C3+E3 . | E2 . B2+D3 . . .', 0.12, 0.35);
  return 2;
};

/** Two of them, a semitone apart, with nobody giving way. */
const blowers: Sound = (k, t) => {
  for (const [at, hz, to] of [[0, 196, 232], [0.35, 208, 247]] as const) {
    tone(k, t + at, { wave: [1, 0.8, 0.6, 0.5, 0.35, 0.25, 0.15], hz: [[0, 80], [0.25, hz], [0.8, hz * 1.02], [1.3, to]], vol: [[0.12, 0.4], [1.1, 0.42], [1.45, 0]], to: judder(k, t + at, 1.5, 43, 0.5) });
    hiss(k, t + at, { vol: [[0.2, 0.4], [1.1, 0.4], [1.45, 0]], pass: [['bandpass', hz * 9, 0.7]] });
  }
  for (let i = 0; i < 24; i++) hiss(k, t + between(0.3, 1.7), { vol: [[0.004, between(0.15, 0.5)], [0.03, 0]], pass: [['bandpass', between(2600, 6000), 1.6]] });
  return 1.95;
};

/** Three boots in the snow, and a clipboard. */
const snowman: Sound = (k, t) => {
  for (const at of [0, 0.34, 0.68]) hiss(k, t + at, { vol: knocks([[0, 0.5], [0.03, 0.8], [0.07, 0.6], [0.11, 0.35]], 0.05), pass: [['bandpass', 2100, 0.8], ['peaking', 640, 1, 7]] });
  hiss(k, t + 1.02, { vol: [[0.002, 0.8], [0.05, 0]], pass: [['bandpass', 1500, 1]] });
  for (const [i, note] of ['C6', 'G5', 'E5'].entries()) struck(k, t + 1.2 + i * 0.15, pitch(note), [[1, 0.4, 0.5], [2.98, 0.14, 0.2]], 0.7);
  return 1.9;
};

/** Is this on? */
const keynote: Sound = (k, t) => {
  const speakers = through(k, t, [['highpass', 320], ['peaking', 1400, 1, 8], ['lowpass', 3600]]);
  for (const at of [0, 0.19]) thud({ ...k, out: speakers }, t + at, 1.2, 170);
  tone(k, t + 0.42, { wave: [1, 0.2], hz: [[0, 2150], [0.3, 2330], [0.42, 2330]], vol: [[0.2, 0.18], [0.34, 0.2], [0.42, 0]], to: speakers });
  coo({ ...k, out: speakers }, t + 0.9, 370, 1.2);
  coo({ ...k, out: k.hall }, t + 0.93, 370, 0.5);
  hiss(k, t + 1.75, { vol: [[0.05, 0.6], [0.4, 0.5], [0.6, 0]], pass: [['bandpass', 1500, 0.8]], to: judder(k, t + 1.75, 0.65, 15, 0.95) });
  return 2.35;
};

/** Feet, a recorder, and the pole coming down. */
const lollipop: Sound = (k, t) => {
  for (let i = 0; i < 12; i++) thud(k, t + i * 0.1 + between(0, 0.03), between(0.15, 0.35), between(140, 200));
  for (const [at, hz, seconds] of [[0.15, 1175, 0.14], [0.33, 1480, 0.12], [0.48, 1320, 0.2], [0.72, 1660, 0.3]] as const) {
    tone(k, t + at, { wave: [1, 0.25, 0.12], hz: [[0, hz * 0.97], [seconds * 0.6, hz], [seconds, hz * (at > 0.6 ? 1.32 : 1)]], shake: 0.25, vol: [[0.02, 0.3], [seconds * 0.9, 0.28], [seconds, 0]] });
  }
  struck(k, t + 1.2, 340, [[1, 0.8, 0.12], [2.3, 0.5, 0.06], [4.1, 0.25, 0.03]]);
  thud(k, t + 1.2, 1, 105);
  return 1.6;
};

/** Down, and then hello. */
const basement: Sound = (k, t) => {
  thud(k, t, 1.2, 62);
  struck(k, t + 0.02, 270, [[1, 0.6, 0.2], [1.7, 0.5, 0.14], [3.2, 0.3, 0.07]]);
  glass(k, t + 0.1, 0.35);
  const hole = through(k, t, [['lowpass', 1500], ['peaking', 500, 1.2, 8]]);
  for (const to of [hole, k.hall]) {
    mouth(k, t + 0.72, { hz: [[0, 175], [0.12, 210]], vol: [[0.02, 0.9], [0.12, 0]], says: [[0, 'e'], [0.12, 'er']], breath: 0.2, to });
    mouth(k, t + 0.86, { hz: [[0, 225], [0.3, 165]], vol: [[0.03, 1], [0.24, 0.8], [0.34, 0]], says: [[0, 'o'], [0.3, 'u']], breath: 0.15, to });
  }
  return 1.7;
};

/** A sign, turning round to look. */
const diversion: Sound = (k, t) => {
  for (const [at, from, to, seconds] of [[0, 640, 980, 0.36], [0.5, 900, 560, 0.32], [0.95, 610, 1120, 0.5]] as const) {
    tone(k, t + at, { wave: [1, 0.6, 0.5, 0.3, 0.2], hz: [[0, from], [seconds, to]], wobble: [31, 0.7], shake: 0.6, vol: [[0.03, 0.26], [seconds * 0.8, 0.3], [seconds, 0]], to: through(k, t, [['bandpass', 1900, 0.9]]) });
  }
  for (const at of [0.37, 0.83, 1.47]) struck(k, t + at, 410, [[1, 0.5, 0.2], [2.7, 0.35, 0.1], [5.1, 0.2, 0.05]], 0.7);
  return 1.8;
};

/** The market’s bell, and then the vegetable. */
const marrow: Sound = (k, t) => {
  for (let i = 0; i < 6; i++) bell({ ...k, hall: k.out }, t + i * 0.11, i % 2 ? 1180 : 1320, 0.25, 0.3);
  crowd(k, t + 0.3, { seconds: 0.7, loud: 0.5, says: ['o', 'a', 'i'], hz: 210, spread: 14, many: 6, breath: 0.4 });
  thud(k, t + 1.05, 1.4, 68);
  hiss(k, t + 1.05, { vol: [[0.003, 0.6], [0.16, 0]], pass: [['lowpass', 1300], ['peaking', 480, 1.4, 9]] });
  for (const at of [1.32, 1.46, 1.56]) thud(k, t + at, 0.45, 96);
  return 1.75;
};

/** Everybody important, going past slowly. */
const motorcade: Sound = (k, t) => {
  siren({ ...k, out: volume(k, t, [[0.01, 0.5], [1.4, 0.35], [1.5, 0]]) }, t, 0.4);
  playLine(k, t + 0.35, kazoo, 'C4 . C4 C4 G4 - E4 C4 G4 - - .', 0.115, 0.7);
  for (let i = 0; i < 14; i++) clap(k, t + 0.9 + between(0, 0.9), 0, 0, 0.2);
  return 1.95;
};

/** Pond to pond. */
const duck: Sound = (k, t) => {
  splash(k, t, 0.7, 0.7);
  for (const [at, hz, loud] of [[0.4, 300, 1], [0.72, 285, 0.9], [0.98, 272, 0.8], [1.2, 260, 0.65]] as const) quack(k, t + at, about(hz, 0.02), loud);
  return 1.6;
};

/** A lot of trainers, one of them in a teapot. */
const runners: Sound = (k, t) => {
  for (let i = 0; i < 26; i++) thud(k, t + i * 0.07 + between(0, 0.03), between(0.2, 0.45), between(110, 170));
  for (const [i, at] of [0.2, 0.62, 1.04, 1.46].entries()) mouth(k, t + at, { hz: i % 2 ? 140 : 165, vol: [[0.05, 0.4], [0.2, 0]], says: [[0, i % 2 ? 'u' : 'a'], [0.2, 'er']], breath: 1.4 });
  for (const at of [0.35, 0.77, 1.19, 1.61]) struck(k, t + at, 1240, [[1, 0.4, 0.14], [1.58, 0.3, 0.1], [2.9, 0.2, 0.05]], 0.7);
  crowd(k, t + 1, { seconds: 0.9, loud: 0.5, says: ['e', 'a'], hz: 260, spread: 12, slide: 2, many: 8, breath: 0.5, late: 0.2 });
  return 2;
};

/** Eleven seconds, starting now. */
const stopwatch: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.001, 0.7], [0.015, 0]], pass: [['bandpass', 2700, 1.2]] });
  for (let i = 0; i < 8; i++) struck(k, t + 0.14 + i * 0.16, i % 2 ? 2100 : 2450, [[1, 0.55, 0.03], [1.72, 0.3, 0.02], [3.1, 0.2, 0.01]], 0.5 + i * 0.06);
  playLine(k, t + 0.14, clarinet, 'A3 . . . A#3 . . . B3 - - .', 0.08, 0.35);
  hiss(k, t + 1.45, { vol: [[0.001, 1], [0.015, 0]], pass: [['bandpass', 2300, 1.2]] });
  struck(k, t + 1.45, 1900, [[1, 0.6, 0.05], [2.4, 0.3, 0.03]]);
  return 1.6;
};

/** Both of them, and then the wrong one gets answered. */
const phones: Sound = (k, t) => {
  for (const [start, low, high] of [[0, 1318, 1661], [0.62, 1318, 1661]] as const) {
    for (let i = 0; i < 8; i++) tone(k, t + start + i * 0.055, { wave: [1, 0.25, 0.3], hz: i % 2 ? low : high, vol: [[0.005, 0.28], [0.045, 0.24], [0.054, 0]] });
  }
  for (const [i, note] of ['A4', 'C#5', 'E5', 'C#5', 'A4', 'C#5', 'E5', 'A5'].entries()) tone(k, t + 0.28 + i * 0.13, { wave: 'square', hz: pitch(note), vol: [[0.005, 0.14], [0.1, 0.12], [0.12, 0]], to: through(k, t, [['lowpass', 4200]]) });
  const speaker = crunch(k, 2, through(k, t, [['highpass', 480], ['peaking', 1500, 1.4, 9], ['lowpass', 2900]]));
  for (const [at, hz, seconds] of [[1.4, 150, 0.12], [1.54, 190, 0.22]] as const) mouth(k, t + at, { hz: [[0, hz], [seconds, hz * 0.82]], vol: [[0.02, 0.8], [seconds * 0.8, 0.7], [seconds, 0]], says: [[0, 'a'], [seconds, 'o']], to: speaker });
  return 1.95;
};

/** For the ones that stop a car. */
export const NORMAL_SOUNDS = { cafe, blowers, snowman, keynote, lollipop, basement, diversion, marrow, motorcade, duck, runners, stopwatch, phones };
