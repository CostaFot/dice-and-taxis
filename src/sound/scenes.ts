import type { ConditionId, SceneId } from '../game/types.ts';
import { clap, harp, kazoo, kick, organ, pitch, pizzicato, playLine, snare, tuba } from './band.ts';
import { about, crunch, hiss, judder, type Kit, knocks, mouth, type Points, type Sound, struck, through, tone, up, volume, type Wave } from './kit.ts';
import { bell, bubbles, clang, coins, crowd, door, engine, hoot, shutter, skid, slurp, splash, thud, whoosh } from './props.ts';

/**
 * What you hear when something happens to the taxi, before anybody's said anything. A second or
 * two each. A scene that isn't here gets `surprise`, so a new one is never silent.
 */

const between = (low: number, high: number) => low + Math.random() * (high - low);

/** For anything that hasn't got a sound of its own. */
export const surprise: Sound = (k, t) => {
  playLine(k, t, pizzicato, 'E3 G3 Bb3 C#4 . E4+Bb4 . . C#3', 0.09, 0.7);
  return 1;
};

/** Nee naw nee naw, and then it's parking. */
const siren = (k: Kit, t: number, loud = 0.4) => {
  const [nee, naw] = [622, 466];
  const hz: Points = [[0, nee], [0.27, nee], [0.29, naw], [0.55, naw], [0.57, nee], [0.83, nee], [0.85, naw], [1.1, naw], [1.45, 150]];
  const roof = through(k, t, [['highpass', 300], ['peaking', 1500, 1, 8], ['lowpass', 5200]]);
  tone(k, t, { wave: [1, 0.6, 0.7, 0.35, 0.4, 0.2, 0.2, 0.1], hz, vol: [[0.02, loud], [1.1, loud], [1.45, 0]], to: roof });
};

const police: Sound = (k, t) => {
  siren(k, t);
  door(k, t + 1.55, 0.5);
  return 1.85;
};

const camera: Sound = (k, t) => {
  tone(k, t, { wave: [1, 0.1], hz: [[0, 2200], [0.32, 6400]], vol: [[0.3, 0.09], [0.34, 0]] });
  for (const at of [0.36, 0.6]) {
    shutter(k, t + at, 0.9);
    hiss(k, t + at + 0.01, { vol: [[0.004, 0.7], [0.16, 0]], pass: [['highpass', 1800]] });
  }
  return 0.85;
};

const roadworks: Sound = (k, t) => {
  const hits = [...Array(17)].map((_, i) => [0.02 + i * 0.056, 0.7 + (i % 2) * 0.2] as const);
  hiss(k, t, { vol: knocks(hits, 0.05), pass: [['peaking', 1300, 0.9, 10], ['lowpass', 5200], ['highpass', 180]] });
  for (const [at, hard] of hits) {
    struck(k, t + at, about(1420, 0.02), [[1, 0.22, 0.04], [2.3, 0.14, 0.02]], hard);
    tone(k, t + at, { wave: [1, 0.6, 0.3], hz: [[0, 180], [0.04, 80]], vol: [[0.002, hard * 0.6], [0.05, 0]] });
  }
  for (const at of [1.1, 1.42, 1.74]) tone(k, t + at, { wave: [1, 0.1, 0.25], hz: 1240, vol: [[0.006, 0.22], [0.16, 0.22], [0.17, 0]] });
  return 1.95;
};

/** What comes out of a goose, a gull and a cow before it's been through the front end. */
const THROAT: Wave = Array.from({ length: 30 }, (_, i) => 1 / (i + 1));
const HONK: Wave = Array.from({ length: 30 }, (_, i) => 1 / (i + 1) ** 0.02);
const COW: Wave = Array.from({ length: 30 }, (_, i) => 1 / (i + 1) ** 1.35);

export function goose(k: Kit, t: number, hz: number, loud: number): void {
  const seconds = between(0.19, 0.24);
  mouth(k, t, {
    hz: [[0, hz * 0.85], [seconds * 0.2, hz], [seconds * 0.6, hz * 1.1], [seconds, hz * 0.62]],
    vol: [[0.012, loud], [seconds * 0.7, loud * 0.8], [seconds, 0]],
    says: [[0, 'o'], [seconds, 'e']],
    size: 0.72,
    breath: 0.5,
    shake: 1.2,
    wave: THROAT,
  });
}

const geese: Sound = (k, t) => {
  for (const [at, hz, loud] of [[0, 260, 0.9], [0.34, 390, 0.8], [0.58, 185, 0.9], [0.95, 310, 0.8], [1.2, 400, 0.6], [1.38, 230, 0.9]] as const) goose(k, t + at, about(hz), loud * 0.7);
  return 1.65;
};

/** It's ticking. It also has feelings. */
const parcel: Sound = (k, t) => {
  for (let i = 0; i < 7; i++) struck(k, t + i * 0.17, i % 2 ? 1700 : 2100, [[1, 0.5, 0.03], [2.1, 0.3, 0.02]]);
  const box = through(k, t, [['lowpass', 900], ['peaking', 420, 2, 9]]);
  mouth(k, t + 0.62, { hz: [[0, 190], [0.1, 260], [0.32, 170]], vol: [[0.03, 1], [0.22, 0.8], [0.34, 0]], says: [[0, 'm'], [0.12, 'u'], [0.3, 'm']], to: box });
  thud(k, t + 1.05, 0.4, 130);
  return 1.3;
};

const celebrity: Sound = (k, t) => {
  crowd(k, t, { seconds: 1.3, loud: 0.5, says: ['a', 'a', 'i'], hz: 520, spread: 12, slide: 3, many: 9, size: 0.72, breath: 0.3 });
  for (let i = 0; i < 9; i++) shutter(k, t + 0.1 + i * 0.13 + between(0, 0.07), between(0.4, 0.8));
  return 1.5;
};

const noise: Sound = (k, t) => {
  for (const [at, hz, hard] of [[0, 330, 0.7], [0.2, 300, 0.8], [0.42, 345, 0.7], [0.58, 250, 1]] as const) {
    clang(k, t + at, hz, 0.22, hard * 0.7);
    thud(k, t + at, hard * 0.5, 110);
  }
  hiss(k, t + 0.75, { vol: [[0.05, 0.4], [0.35, 0.25], [0.8, 0]], pass: [['bandpass', [[0, 5200], [0.8, 2600]], 0.9]] });
  tone(k, t + 0.75, { wave: [1, 0.6, 0.4, 0.25], hz: [[0, 420], [0.7, 190]], wobble: [13, 2.4], vol: [[0.005, 0.4], [0.7, 0]] });
  return 1.6;
};

function moo(k: Kit, t: number, loud: number): void {
  const seconds = 1.35;
  mouth(k, t, {
    hz: [[0, 139], [seconds * 0.56, 197], [seconds, 98]],
    vol: [[0.12, loud], [seconds * 0.75, loud * 0.9], [seconds, 0]],
    says: [[0, 'er'], [seconds * 0.56, 'u'], [seconds, 'a']],
    size: 1.23,
    breath: 0.03,
    wave: COW,
  });
}

const field: Sound = (k, t) => {
  for (const [at, hard] of [[0, 0.5], [0.2, 0.35], [0.42, 0.55]] as const) {
    thud(k, t + at, hard, 110);
    tone(k, t + at, { wave: [1, 0.5, 0.3], hz: [[0, 210], [0.2, 330]], wobble: [17, 2], vol: [[0.004, hard * 0.5], [0.22, 0]] });
  }
  moo(k, t + 0.72, 1.4);
  return 2.1;
};

const lid = (k: Kit, t: number, hz: number, loud: number) => {
  struck(k, t, hz, [[1, 0.35, 0.5], [1.58, 0.35, 0.4], [2.24, 0.3, 0.3], [2.92, 0.25, 0.25], [4.6, 0.2, 0.12]], loud);
  hiss(k, t, { vol: [[0.001, loud * 0.5], [0.09, 0]], pass: [['highpass', 2600]] });
};

const parade: Sound = (k, t) => {
  const step = 0.155;
  for (const [i, hz] of [[0, 640], [2, 820], [4, 640], [5, 820], [6, 910], [8, 640], [10, 1050]] as const) lid(k, t + i * step, about(hz, 0.01), 0.55);
  playLine(k, t, tuba, 'C3 . G2 . C3 . G2 . C3 . .', step, 0.6);
  playLine(k, t, kazoo, 'E4 . E4 F4 G4 . E4 . C4 - .', step, 0.55);
  return 11 * step + 0.2;
};

const stranger: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.002, 0.7], [0.03, 0]], pass: [['bandpass', 2000, 1]] });
  tone(k, t + 0.06, { wave: 'sawtooth', hz: [[0, 190], [0.3, 330]], wobble: [27, 1], vol: [[0.05, 0.12], [0.3, 0]], to: through(k, t, [['bandpass', 1100, 3]]) });
  door(k, t + 0.45, 0.9);
  // Ahem.
  for (const [at, seconds] of [[0.85, 0.13], [1.05, 0.26]] as const) mouth(k, t + at, { hz: [[0, 118], [seconds, 92]], vol: [[0.02, 0.9], [seconds, 0]], says: [[0, 'er'], [seconds * 0.6, 'm']], breath: 0.3 });
  return 1.4;
};

const loot: Sound = (k, t) => {
  const rings = [...Array(20)].map((_, i) => [i * 0.052, 0.6 - i * 0.012] as const);
  for (const [at, hard] of rings) struck(k, t + at, 1950, [[1, 0.3, 0.12], [1.47, 0.3, 0.1], [2.63, 0.2, 0.06]], hard);
  for (let i = 0; i < 8; i++) thud(k, t + 0.35 + i * 0.13, 0.5 - i * 0.03, i % 2 ? 150 : 170);
  coins(k, t + 0.5, 9, 0.8, 0.4);
  return 1.5;
};

/** A big one and a small one, on the same three notes, and then they crack their knuckles. */
const suits: Sound = (k, t) => {
  playLine(k, t, tuba, 'G2 . Bb2 . F2 . .', 0.13, 0.75);
  playLine(k, t + 0.26, pizzicato, 'G4 . Bb4 . F4 . .', 0.13, 0.5);
  for (const [i, at] of [1.12, 1.19, 1.24, 1.32, 1.36].entries()) struck(k, t + at, 2100 + i * 170, [[1, 0.5, 0.014], [2.3, 0.3, 0.01]], 0.8);
  return 1.5;
};

/** An alarm nobody's in a hurry about, and hazard lights. */
const getaway: Sound = (k, t) => {
  const street = through(k, t, [['bandpass', 2100, 1.2]]);
  for (let i = 0; i < 9; i++) struck(k, t + i * 0.19, 1720, [[1, 0.4, 0.15], [1.5, 0.3, 0.1], [2.7, 0.2, 0.06]], 0.55, street);
  for (let i = 0; i < 5; i++) {
    struck(k, t + 0.1 + i * 0.36, 940, [[1, 0.7, 0.02], [2.6, 0.4, 0.012]]);
    struck(k, t + 0.28 + i * 0.36, 720, [[1, 0.6, 0.02], [2.6, 0.3, 0.012]]);
  }
  return 1.9;
};

/** Hooves, which on inspection are half a coconut each. It's pleased with itself. */
const horse: Sound = (k, t) => {
  for (const [i, at] of [0, 0.13, 0.32, 0.45, 0.64, 0.77].entries()) struck(k, t + at, i % 2 ? 640 : 820, [[1, 0.9, 0.05], [2.4, 0.4, 0.025]]);
  mouth(k, t + 1, {
    hz: [[0, 520], [0.12, 880], [0.75, 330]],
    wobble: [13, 1.7],
    vol: [[0.05, 0.6], [0.5, 0.5], [0.8, 0]],
    says: [[0, 'i'], [0.3, 'e'], [0.75, 'er']],
    size: 0.9,
    breath: 0.35,
  });
  return 1.85;
};

/** A big sheet of paper, two people who've each got a pen, and one line. */
const border: Sound = (k, t) => {
  hiss(k, t, { vol: knocks([[0, 0.7], [0.07, 0.5], [0.15, 0.8], [0.26, 0.5], [0.33, 0.7]], 0.06), pass: [['highpass', 1700], ['peaking', 3200, 1, 6]] });
  for (const at of [0.62, 0.74]) struck(k, t + at, 2500, [[1, 0.5, 0.02], [1.7, 0.4, 0.014]]);
  tone(k, t + 0.95, { wave: [1, 0.5, 0.3], hz: [[0, 1500], [0.2, 2050], [0.35, 1700], [0.7, 2400]], vol: [[0.03, 0.12], [0.6, 0.12], [0.72, 0]], to: judder(k, t + 0.95, 0.75, 58, 0.6) });
  return 1.75;
};

/** Hot off the press, and into a till that isn't sure. */
const notes: Sound = (k, t) => {
  for (let i = 0; i < 4; i++) {
    thud(k, t + i * 0.24, 0.6, 120);
    hiss(k, t + 0.09 + i * 0.24, { vol: [[0.02, 0.5], [0.11, 0]], pass: [['bandpass', [[0, 1800], [0.1, 3600]], 1]] });
  }
  bell(k, t + 1.06, 1480, 0.5, 0.5);
  coins(k, t + 1.12, 6, 0.4, 0.4);
  return 1.75;
};

const van: Sound = (k, t) => {
  hoot(k, t, [349, 440], 0.16, 0.8);
  hoot(k, t + 0.24, [349, 440], 0.75, 0.9);
  const window = crunch(k, 3, through(k, t, [['highpass', 300], ['lowpass', 2600]], volume(k, t + 0.95, [[0.01, 0.7], [0.8, 0.7], [0.82, 0]])));
  for (const [at, hz, seconds] of [[0.95, 170, 0.16], [1.13, 200, 0.13], [1.28, 235, 0.34]] as const) {
    mouth(k, t + at, { hz: [[0, hz * 0.85], [0.05, hz], [seconds, hz * 0.75]], vol: [[0.02, 0.9], [seconds * 0.8, 0.8], [seconds, 0]], says: [[0, 'o'], [seconds * 0.4, 'a'], [seconds, 'r']], breath: 0.2, to: window });
  }
  return 1.7;
};

const toll: Sound = (k, t) => {
  const cave = crunch(k, 3, through(k, t, [['lowpass', 1900]], volume(k, t, [[0.1, 0.8], [0.9, 0.7], [1.05, 0]])));
  mouth(k, t, { hz: [[0, 52], [0.35, 74], [1.05, 44]], vol: [[0.08, 1.2], [0.8, 1.1], [1.05, 0]], says: [[0, 'r'], [0.3, 'o'], [0.7, 'a'], [1.05, 'm']], size: 1.45, breath: 0.35, wobble: [21, 1.4], to: cave });
  coins(k, t + 1.05, 3, 0.15, 0.8);
  return 1.45;
};

const briefcase: Sound = (k, t) => {
  for (const at of [0, 0.22]) {
    struck(k, t + at, 1650, [[1, 0.7, 0.04], [2.4, 0.4, 0.03]]);
    hiss(k, t + at, { vol: [[0.001, 0.6], [0.02, 0]], pass: [['bandpass', 3000, 1]] });
  }
  for (const [i, note] of ['F5', 'A5', 'C6', 'E6', 'G6', 'B6'].entries()) for (const to of [k.out, k.hall]) harp({ ...k, out: to }, t + 0.5 + i * 0.06, pitch(note), 1, 0.3);
  hiss(k, t + 0.5, { vol: [[0.3, 0.1], [1.1, 0]], pass: [['bandpass', 7000, 2]], to: k.hall });
  return 1.7;
};

const phone: Sound = (k, t) => {
  for (const at of [0, 0.42]) {
    for (const hz of [840, 1010]) tone(k, t + at, { wave: [1, 0.3, 0.2], hz, vol: [[0.006, 0.3], [0.28, 0.3], [0.31, 0]], to: judder(k, t + at, 0.32, 22, 0.8) });
  }
  // It's always on speaker.
  const speaker = through(k, t, [['highpass', 480], ['peaking', 1500, 1.4, 9], ['lowpass', 2900]]);
  for (const [at, hz, seconds] of [[0.92, 300, 0.12], [1.06, 350, 0.1], [1.2, 390, 0.17], [1.42, 330, 0.12], [1.56, 260, 0.22]] as const) {
    mouth(k, t + at, { hz: [[0, hz], [seconds, hz * 0.85]], vol: [[0.015, 0.9], [seconds * 0.8, 0.7], [seconds, 0]], says: [[0, 'u'], [seconds * 0.5, 'a'], [seconds, 'er']], size: 0.85, to: speaker });
  }
  return 1.85;
};

/** Something's going round, and it isn't only the car. */
const roundabout: Sound = (k, t) => {
  const seconds = 1.9;
  const orbit = [...Array(39)].map((_, i) => [(i / 38) * seconds, up(620, 5 * Math.sin((i / 38) * Math.PI * 5) + i * 0.12)] as const);
  for (const to of [k.out, k.hall]) tone(k, t, { wave: [1, 0.25, 0.08], hz: orbit, wobble: [6.5, 0.35], vol: [[0.12, 0.3], [1.5, 0.3], [seconds, 0]], to });
  return seconds;
};

const hearse: Sound = (k, t) => {
  bell(k, t, 220, 1.7, 0.7);
  bell(k, t + 1.05, 220, 1.7, 0.6);
  for (const note of ['A2', 'E3', 'C4']) organ({ ...k, out: k.hall }, t, pitch(note), 1.7, 0.22);
  return 2.3;
};

const arrow: Sound = (k, t) => {
  whoosh(k, t, 0.16, 0.7, 1200, 5200);
  thud(k, t + 0.15, 0.9, 170);
  struck(k, t + 0.15, 780, [[1, 0.6, 0.06], [2.2, 0.4, 0.03]]);
  tone(k, t + 0.16, { wave: [1, 0.8, 0.6, 0.4, 0.3, 0.2], hz: [[0, 150], [0.9, 172]], vol: [[0.004, 0.7], [0.95, 0]], to: judder(k, t + 0.16, 1, [[0, 26], [0.9, 15]], 0.95) });
  return 1.15;
};

/** Two machines introducing themselves. */
const update: Sound = (k, t) => {
  const line = through(k, t, [['highpass', 380], ['lowpass', 3400]]);
  const say = (at: number, seconds: number, hz: Points | number, loud = 0.28) => tone(k, t + at, { wave: [1, 0.2, 0.1], hz, vol: [[0.005, loud], [seconds, loud], [seconds + 0.01, 0]], to: line });
  say(0, 0.09, 1070);
  say(0.1, 0.09, 1270);
  say(0.22, 0.24, 2100);
  say(0.5, 0.22, [[0, 1180], [0.05, 980], [0.1, 1650], [0.15, 1200], [0.22, 1850]]);
  hiss(k, t + 0.74, { vol: [[0.01, 0.4], [0.5, 0.35], [0.52, 0]], pass: [['bandpass', 1750, 0.9]], to: judder(k, t + 0.74, 0.55, [[0, 34], [0.5, 61]], 0.7, line, 'square') });
  for (const [i, note] of ['E5', 'B4', 'G4', 'C4'].entries()) tone(k, t + 1.36 + i * 0.13, { wave: [1, 0.3, 0.15], hz: pitch(note), vol: [[0.006, 0.4], [0.4, 0]] });
  return 2.1;
};

const soup: Sound = (k, t) => {
  slurp(k, t, 0.75, 0.8);
  bubbles(k, t + 0.8, 5, 0.4, 0.5, 300);
  // Ahh.
  mouth(k, t + 1.15, { hz: [[0, 150], [0.35, 105]], vol: [[0.04, 0.6], [0.35, 0]], says: [[0, 'a'], [0.35, 'er']], breath: 0.65 });
  return 1.6;
};

/** It's a rally. New balls, please. */
const argument: Sound = (k, t) => {
  for (const [i, at] of [0, 0.3, 0.56, 0.78, 0.95, 1.08].entries()) {
    struck(k, t + at, i % 2 ? 460 : 610, [[1, 0.8, 0.07], [2.1, 0.4, 0.04]]);
    hiss(k, t + at, { vol: [[0.001, 0.5], [0.02, 0]], pass: [['bandpass', 2200, 1]] });
  }
  crowd(k, t + 1.15, { seconds: 0.8, loud: 0.5, says: ['u', 'u', 'o'], hz: 230, slide: -4, many: 8, breath: 0.4 });
  return 2;
};

const race: Sound = (k, t) => {
  engine(k, t, { revs: [[0, 45], [0.22, 150], [0.45, 60], [0.68, 175], [0.95, 65], [1.2, 80], [1.9, 200]], vol: [[0.04, 0.5], [0.5, 0.3], [0.68, 0.5], [0.95, 0.25], [1.3, 0.5], [1.9, 0]] });
  for (const [at, hz, seconds] of [[0.1, 700, 0.12], [0.5, 700, 0.12], [0.9, 700, 0.12], [1.3, 1400, 0.4]] as const) tone(k, t + at, { wave: [1, 0.2, 0.3], hz, vol: [[0.005, 0.3], [seconds, 0.3], [seconds + 0.02, 0]] });
  skid(k, t + 1.32, 0.4, 0.3);
  return 1.9;
};

const flood: Sound = (k, t) => {
  splash(k, t, 0.9, 1);
  bubbles(k, t + 0.6, 9, 0.9, 0.7, 330);
  return 1.7;
};

/** A ship. Then, further off, something that would like to be a ship. */
const fog: Sound = (k, t) => {
  for (const [to, loud] of [[k.out, 0.45], [k.hall, 0.6]] as const) {
    tone(k, t, { wave: [0.7, 1, 0.8, 0.9, 0.6, 0.55, 0.4, 0.35, 0.25, 0.2, 0.15, 0.1], hz: [[0, 98], [0.12, 110], [1.1, 110], [1.25, 84]], vol: [[0.12, loud], [1.1, loud * 0.9], [1.3, 0]], to });
  }
  hoot(k, t + 1.6, [698], 0.16, 0.22, k.hall);
  return 2.1;
};

const fans: Sound = (k, t) => {
  const beat = 0.15;
  for (const at of [0, 2, 4, 5, 6, 8, 9, 10, 11]) for (let i = 0; i < 4; i++) clap(k, t + at * beat + between(0, 0.02), 0, 0, 0.35);
  for (const at of [13, 15]) crowd(k, t + at * beat, { seconds: 0.26, loud: 0.8, says: ['o', 'i'], hz: 200, slide: -1, many: 9, late: 0.03 });
  return 17 * beat + 0.1;
};

const busStop: Sound = (k, t) => {
  for (let i = 0; i < 9; i++) {
    const hz = between(95, 230);
    const seconds = between(0.25, 0.5);
    mouth(k, t + between(0, 1), { hz: [[0, hz], [seconds * 0.5, hz * 1.12], [seconds, hz * 0.85]], vol: [[0.05, 0.3], [seconds * 0.7, 0.25], [seconds, 0]], says: [[0, 'm'], [seconds * 0.3, 'er'], [seconds * 0.6, 'o'], [seconds, 'm']], breath: 0.2 });
  }
  hiss(k, t + 1.2, { vol: [[0.03, 0.5], [0.4, 0]], pass: [['bandpass', [[0, 4600], [0.4, 2600]], 1]] });
  return 1.7;
};

const drum: Sound = (k, t) => {
  const beat = 0.17;
  for (const [at, hard] of [[0, 1], [2, 1], [4, 0.8], [5, 0.8], [6, 1]] as const) {
    kick(k, t + at * beat, 0, 0, hard);
    thud(k, t + at * beat, hard * 0.7, 75);
  }
  playLine(k, t, snare, '. x . x . . . x x X', beat, 0.45);
  crowd(k, t + 8 * beat, { seconds: 0.3, loud: 0.9, says: ['e', 'i'], hz: 260, slide: -2, many: 9, late: 0.02 });
  return 10 * beat + 0.1;
};

function groan(k: Kit, t: number, hz: number, seconds: number, loud: number): void {
  for (const [to, share] of [[k.out, 0.8], [k.hall, 0.6]] as const) {
    mouth(k, t, { hz: [[0, hz * 0.85], [seconds * 0.35, hz * 1.12], [seconds, hz * 0.7]], wobble: [7, 0.5], vol: [[seconds * 0.25, loud * share], [seconds * 0.7, loud * share * 0.8], [seconds, 0]], says: [[0, 'u'], [seconds * 0.35, 'er'], [seconds * 0.6, 'a'], [seconds, 'o']], size: 1.12, breath: 0.4, to });
  }
}

const zombie: Sound = (k, t) => {
  groan(k, t, 92, 1.2, 0.9);
  groan(k, t + 0.7, 128, 0.9, 0.6);
  hiss(k, t + 0.2, { vol: [[0.2, 0.12], [0.45, 0]], pass: [['bandpass', 1600, 1]] });
  hiss(k, t + 0.95, { vol: [[0.2, 0.12], [0.45, 0]], pass: [['bandpass', 1500, 1]] });
  return 1.8;
};

const ufo: Sound = (k, t) => {
  for (const to of [k.out, k.hall]) {
    tone(k, t, { wave: [1, 0.18, 0.06], hz: [[0, 420], [0.5, 1050], [0.9, 760], [1.3, 1250], [1.9, 520]], wobble: [[[0, 7], [1.9, 12]], [[0, 0.8], [1, 1.6], [1.9, 0.7]]], vol: [[0.15, 0.3], [1.4, 0.3], [1.9, 0]], to });
  }
  tone(k, t + 0.2, { wave: [1, 0.7, 0.5, 0.4, 0.3, 0.2], hz: 116, vol: [[0.4, 0.22], [1.2, 0.2], [1.7, 0]], to: judder(k, t + 0.2, 1.8, [[0, 9], [1.7, 17]], 0.9) });
  return 2;
};

const tentacle: Sound = (k, t) => {
  const deep = crunch(k, 4, through(k, t, [['lowpass', 1300], ['peaking', 520, 1, 6]], volume(k, t, [[0.25, 0.7], [1, 0.6], [1.35, 0]])));
  tone(k, t, { wave: [1, 0.8, 0.7, 0.5, 0.4, 0.3, 0.2, 0.15], hz: [[0, 38], [0.5, 62], [1.35, 34]], wobble: [11, 1.2], vol: [[0.1, 0.9], [1.35, 0.9]], to: deep });
  splash(k, t + 0.3, 0.6, 0.9);
  // Suckers.
  for (const [at, hz] of [[1.2, 300], [1.34, 360], [1.45, 420], [1.55, 500]] as const) bubbles(k, t + at, 1, 0.02, 0.9, hz);
  return 1.75;
};

const baggage: Sound = (k, t) => {
  for (const [i, hz] of [980, 1120, 940].entries()) tone(k, t + i * 0.26, { wave: 'sawtooth', hz: [[0, hz], [0.1, hz * 1.12], [0.2, hz * 0.94]], vol: [[0.04, 0.14], [0.2, 0]], to: through(k, t, [['bandpass', 2300, 2]]) });
  hiss(k, t, { vol: [[0.05, 0.2], [0.8, 0.2], [0.9, 0]], pass: [['bandpass', 420, 1]], to: judder(k, t, 1, 13, 0.8) });
  thud(k, t + 0.95, 1, 88);
  thud(k, t + 1.1, 0.5, 100);
  return 1.35;
};

const oneWay: Sound = (k, t) => {
  skid(k, t, 0.45, 0.35);
  for (const [at, notes, seconds] of [[0.15, [415, 523], 0.35], [0.32, [330, 392], 0.5], [0.5, [494, 622], 0.14], [0.66, [494, 622], 0.4], [0.9, [370, 466], 0.6], [1.05, [784], 0.2], [1.3, [784], 0.2]] as const) hoot(k, t + at, notes, seconds, 0.45);
  return 1.65;
};

/** Mine. Mine. Mine. */
const gull: Sound = (k, t) => {
  for (const [at, hz, loud] of [[0, 1640, 0.8], [0.31, 1560, 0.8], [0.6, 1590, 0.75], [0.87, 1500, 0.7], [1.12, 1460, 0.65], [1.36, 1390, 0.55]] as const) {
    const seconds = about(0.175);
    mouth(k, t + at, {
      hz: [[0, hz], [seconds * 0.19, hz * 1.49], [seconds, hz * 0.8]],
      vol: [[0.02, loud], [seconds * 0.6, loud * 0.8], [seconds, 0]],
      says: [[0, 'o'], [seconds, 'er']],
      size: 0.35,
      breath: 0.2,
      shake: 2,
      wave: HONK,
    });
  }
  return 1.6;
};

/** The green man's beeping. It gets slower, which it isn't supposed to, and then it's looking at you. */
const crossing: Sound = (k, t) => {
  let at = 0;
  for (let i = 0; i < 9; i++) {
    const late = Math.max(0, i - 3);
    tone(k, t + at, { wave: [1, 0.15, 0.25], hz: [[0, up(1480, -late * 0.45)], [0.07, up(1480, -late * 0.6)]], vol: [[0.005, 0.32], [0.06, 0.3], [0.075, 0]] });
    at += 0.13 + late * 0.035;
  }
  for (const off of [0, 1, 6.5]) tone(k, t + 0.9, { wave: [1, 0.3, 0.2], hz: [[0, up(233, off - 0.4)], [1.6, up(233, off)]], vol: [[0.9, 0.05], [1.35, 0.17], [1.6, 0]], to: k.hall });
  mouth(k, t + at + 0.05, { hz: [[0, 370], [0.3, 440], [0.6, 392]], wobble: [5, 0.5], vol: [[0.12, 0.4], [0.4, 0.3], [0.62, 0]], says: [[0, 'm'], [0.62, 'm']], size: 0.75, breath: 0.4 });
  return at + 0.7;
};

export const SCENE_SOUNDS: Partial<Record<SceneId, Sound>> = {
  police, camera, roadworks, geese, parcel, celebrity, engine: noise, field, parade, stranger, loot, suits, getaway, horse, border, notes, van, toll, briefcase, phone, roundabout, hearse,
  arrow, update, soup, argument, race, flood, fog, fans, busStop, drum, zombie, ufo, tentacle, baggage, oneWay, gull, crossing,
};

/* What's new in the city */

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
  deepOne: (k, t) => {
    tentacle(k, t + 0.3);
    for (const [to, loud] of [[k.out, 0.5], [k.hall, 0.8]] as const) {
      for (const hz of [55, 82.5, 110]) tone(k, t, { wave: 'sawtooth', hz: [[0, hz * 0.94], [0.08, hz], [1.3, hz * 0.97]], vol: [[0.03, loud * 0.4], [0.8, loud * 0.3], [1.5, 0]], to: crunch(k, 3, through(k, t, [['lowpass', [[0, 2600], [1.5, 500]]]], to)) });
    }
    return 2.4;
  },
};
