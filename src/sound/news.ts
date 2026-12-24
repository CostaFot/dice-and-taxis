import type { ConditionId } from '../game/types.ts';
import { brass, harp, pitch, playLine } from './band.ts';
import { about, crunch, hiss, judder, type Kit, mouth, type Sound, struck, through, tone, volume } from './kit.ts';
import { applause, bell, coins, crowd, hoot, hubcap, thud } from './props.ts';
import { flood, fog, groan, lid, roadworks, siren, tentacle, ufo } from './scenes.ts';

/** What you hear when something new starts in the city, over the card that says so. */

const between = (low: number, high: number) => low + Math.random() * (high - low);

const thunder: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.01, 1], [0.12, 0.5], [0.3, 0.8], [0.7, 0.35], [0.95, 0.45], [2, 0]], pass: [['lowpass', [[0, 3800], [0.25, 900], [2, 260]]], ['peaking', 340, 1, 8]] });
  hiss(k, t + 0.4, { vol: [[0.5, 0.16], [1.3, 0.16], [2, 0]], pass: [['highpass', 2400]] });
  for (let i = 0; i < 30; i++) struck(k, t + 0.5 + between(0, 1.6), between(1800, 5200), [[1, 0.09, 0.025]]);
  return 2.4;
};

/** The sort with a pea in it. */
const referee: Sound = (k, t) => {
  for (const [at, seconds] of [[0, 0.16], [0.24, 0.55]] as const) {
    const pea = judder(k, t + at, seconds, 34, 0.75);
    for (const hz of [2280, 2440, 3050]) tone(k, t + at, { wave: [1, 0.15], hz: [[0, hz * 0.92], [0.03, hz], [seconds, hz * 0.97]], vol: [[0.012, 0.24], [seconds * 0.9, 0.24], [seconds, 0]], to: pea });
  }
  crowd(k, t + 0.6, { seconds: 1.4, loud: 0.6, says: ['o', 'a', 'a', 'e'], hz: 280, spread: 14, slide: 3, many: 12, breath: 0.6, late: 0.3 });
  hiss(k, t + 0.6, { vol: [[0.4, 0.2], [1, 0.16], [1.6, 0]], pass: [['bandpass', 1100, 0.6]] });
  return 2.2;
};

const picket: Sound = (k, t) => {
  const shout = (at: number, hz: number) => {
    const loudhailer = crunch(k, 6, through(k, t + at, [['highpass', 600], ['peaking', 1600, 1.4, 9], ['lowpass', 3400]], volume(k, t + at, [[0.01, 0.6], [0.5, 0.6], [0.52, 0]])));
    for (const [i, vowel] of (['o', 'u', 'i', 'o'] as const).entries()) mouth(k, t + at + i * 0.12, { hz: [[0, hz], [0.1, hz * 0.92]], vol: [[0.015, 0.8], [0.08, 0.7], [0.11, 0]], says: [[0, vowel], [0.1, 'er']], to: loudhailer });
  };
  shout(0, 220);
  crowd(k, t + 0.55, { seconds: 0.55, loud: 0.8, says: ['a', 'e', 'i'], hz: 210, many: 10, breath: 0.4 });
  shout(1.15, 235);
  crowd(k, t + 1.7, { seconds: 0.5, loud: 0.9, says: ['a', 'o'], hz: 215, slide: -2, many: 10, breath: 0.4 });
  return 2.3;
};

/** One bird, twice, and a harp nobody asked for. */
const sunshine: Sound = (k, t) => {
  for (const [at, hz] of [[0, 3100], [0.13, 3700], [0.26, 3300], [1, 3400], [1.12, 4000], [1.24, 3500]] as const) tone(k, t + at, { wave: [1, 0.1], hz: [[0, hz], [0.05, hz * 1.25], [0.1, hz * 0.9]], vol: [[0.01, 0.3], [0.1, 0]] });
  for (const [i, note] of ['F4', 'A4', 'C5', 'E5', 'F5', 'A5', 'C6'].entries()) for (const to of [k.out, k.hall]) harp({ ...k, out: to }, t + 0.3 + i * 0.075, pitch(note), 1.2, 0.4);
  return 1.9;
};

/** A leaf blower, moving them from one side to the other. */
const blower: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.2, 0.5], [0.7, 0.35], [1.1, 0.55], [1.7, 0]], pass: [['bandpass', [[0, 1500], [0.7, 2600], [1.1, 1700], [1.7, 2400]], 0.7]] });
  tone(k, t, { wave: [1, 0.8, 0.6, 0.5, 0.35, 0.25, 0.15], hz: [[0, 90], [0.25, 212], [0.7, 178], [1.1, 226], [1.7, 120]], vol: [[0.15, 0.4], [1.2, 0.4], [1.7, 0]], to: judder(k, t, 1.8, 41, 0.5) });
  for (let i = 0; i < 26; i++) hiss(k, t + between(0.1, 1.8), { vol: [[0.004, between(0.15, 0.5)], [0.03, 0]], pass: [['bandpass', between(2600, 6000), 1.6]] });
  return 1.9;
};

const sleigh: Sound = (k, t) => {
  for (let i = 0; i < 10; i++) for (let n = 0; n < 5; n++) struck(k, t + i * 0.17 + between(0, 0.025), between(3600, 6900), [[1, 0.24, 0.12], [1.43, 0.15, 0.08]], i % 2 ? 0.5 : 0.9);
  // And somebody finding out about the ice.
  tone(k, t + 0.95, { wave: [1, 0.15], hz: [[0, 1500], [0.5, 420]], vol: [[0.03, 0.3], [0.5, 0]] });
  thud(k, t + 1.48, 0.9, 95);
  return 1.8;
};

const coo = (k: Kit, t: number, hz: number, loud: number): void => {
  for (const [at, seconds, up] of [[0, 0.16, 1], [0.2, 0.42, 1.16], [0.68, 0.2, 0.94]] as const) mouth(k, t + at, { hz: [[0, hz * up * 0.9], [seconds * 0.4, hz * up], [seconds, hz * up * 0.88]], wobble: [19, 0.9], vol: [[0.03, loud], [seconds * 0.7, loud * 0.8], [seconds, 0]], says: [[0, 'u'], [seconds, 'o']], size: 0.7, breath: 0.25 });
};

const delegates: Sound = (k, t) => {
  coo(k, t, 392, 0.9);
  coo(k, t + 0.35, 466, 0.6);
  coo(k, t + 0.75, 349, 0.7);
  hiss(k, t + 1.35, { vol: [[0.05, 0.7], [0.5, 0.45], [0.9, 0]], pass: [['bandpass', [[0, 900], [0.9, 2100]], 0.8]], to: judder(k, t + 1.35, 0.95, [[0, 13], [0.9, 19]], 0.95) });
  return 2.2;
};

const gates: Sound = (k, t) => {
  for (let i = 0; i < 9; i++) struck(k, t + i * 0.062, 1480, [[1, 0.4, 0.2], [2.4, 0.25, 0.12], [3.9, 0.15, 0.06]], 0.8);
  crowd(k, t + 0.45, { seconds: 1.3, loud: 0.7, says: ['a', 'e', 'i'], hz: 470, spread: 12, slide: 2, many: 10, size: 0.7, breath: 0.3, late: 0.3 });
  for (const [at, notes, seconds] of [[0.7, [415, 523], 0.12], [0.9, [370, 466], 0.5], [1.25, [494, 622], 0.4]] as const) hoot(k, t + at, notes, seconds, 0.4);
  return 1.9;
};

/** It goes in. Something comes off. */
const basement: Sound = (k, t) => {
  thud(k, t, 1, 74);
  struck(k, t + 0.02, 210, [[1, 0.5, 0.3], [2.7, 0.35, 0.18], [5.2, 0.2, 0.1]]);
  thud(k, t + 0.17, 0.7, 100);
  return 0.45 + hubcap(k, t + 0.42, 0.55);
};

const stalls: Sound = (k, t) => {
  crowd(k, t, { seconds: 1.9, loud: 0.4, says: ['a', 'er', 'o', 'a'], hz: 220, spread: 14, many: 11, breath: 0.4, late: 0.4 });
  // Two for one. On what, nobody can say.
  for (const [at, hz, long] of [[0.25, 262, 0.14], [0.42, 262, 0.12], [0.58, 349, 0.5]] as const) mouth(k, t + at, { hz: [[0, hz * 0.94], [0.05, hz], [long, hz * 0.86]], vol: [[0.02, 1], [long * 0.8, 0.9], [long, 0]], says: [[0, 'u'], [long * 0.4, 'o'], [long, 'a']], breath: 0.25 });
  coins(k, t + 1.25, 7, 0.5, 0.6);
  return 1.9;
};

const important: Sound = (k, t) => {
  siren(k, t, 0.22);
  playLine(k, t + 0.35, brass, 'C4+E4 . C4+E4 C4+E4 | E4+G4 - - . | G4+C5 - - -', 0.11, 0.8);
  crowd(k, t + 1.5, { seconds: 0.6, loud: 0.4, says: ['er', 'e'], hz: 230, slide: 1, many: 6, breath: 0.5 });
  return 2;
};

const quack = (k: Kit, t: number, hz: number, loud: number): void => {
  mouth(k, t, { hz: [[0, hz * 0.9], [0.04, hz], [0.17, hz * 0.8]], vol: [[0.01, loud], [0.1, loud * 0.7], [0.17, 0]], says: [[0, 'a'], [0.17, 'e']], size: 0.62, breath: 0.45, shake: 1.6, wave: Array.from({ length: 24 }, (_, i) => 1 / (i + 1) ** 0.4) });
};

const ducks: Sound = (k, t) => {
  flood(k, t);
  for (const [at, hz, loud] of [[0.75, 290, 0.9], [0.98, 280, 0.8], [1.2, 265, 0.7], [1.55, 340, 0.6]] as const) quack(k, t + at, about(hz), loud);
  return 1.8;
};

const pistol: Sound = (k, t) => {
  for (const to of [k.out, k.hall]) hiss(k, t, { vol: [[0.001, 1], [0.03, 0.4], [0.3, 0]], pass: [['lowpass', [[0, 6000], [0.3, 900]]]], to });
  for (let i = 0; i < 22; i++) thud(k, t + 0.35 + i * 0.062 + between(0, 0.03), between(0.12, 0.4), between(110, 170));
  applause(k, t + 0.5, 7, 1.3, 0.5);
  return 1.9;
};

export const NEWS_SOUNDS: Record<ConditionId, Sound> = {
  rain: thunder,
  fog,
  festival: (k, t) => {
    for (const [at, hz] of [[0, 700], [0.16, 860], [0.32, 1040]] as const) lid(k, t + at, hz, 0.6);
    crowd(k, t + 0.35, { seconds: 1.1, loud: 0.6, says: ['e', 'e', 'i'], hz: 330, slide: 3, many: 9, size: 0.8 });
    return 1.6;
  },
  derby: referee,
  strike: picket,
  zombies: (k, t) => {
    bell(k, t, 233, 1.6, 0.7);
    groan(k, t + 0.4, 98, 1.3, 0.8);
    groan(k, t + 0.9, 140, 1, 0.55);
    groan(k, t + 1.2, 78, 1.1, 0.7);
    return 2.5;
  },
  aliens: ufo,
  golden: sunshine,
  leaves: blower,
  snow: sleigh,
  pigeons: delegates,
  schoolRun: gates,
  pothole: basement,
  roadworks,
  market: stalls,
  motorcade: important,
  flood: ducks,
  marathon: pistol,
  deepOne: (k, t) => {
    tentacle(k, t + 0.3);
    for (const [to, loud] of [[k.out, 0.5], [k.hall, 0.8]] as const) {
      for (const hz of [55, 82.5, 110]) tone(k, t, { wave: 'sawtooth', hz: [[0, hz * 0.94], [0.08, hz], [1.3, hz * 0.97]], vol: [[0.03, loud * 0.4], [0.8, loud * 0.3], [1.5, 0]], to: crunch(k, 3, through(k, t, [['lowpass', [[0, 2600], [1.5, 500]]]], to)) });
    }
    return 2.4;
  },
};
