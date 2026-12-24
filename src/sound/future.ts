import { brass, harp, keys, pitch, playLine, wah } from './band.ts';
import { about, hiss, judder, type Kit, knocks, level, mouth, type Points, type Sound, struck, through, tone, up } from './kit.ts';
import { applause, bubbles, coins, crowd, ding, skid, splash, thud, whoosh } from './props.ts';

/** What Future City sounds like: what's in the road, and what's on the news. How it works is in `scenes.ts`. */

const between = (low: number, high: number) => low + Math.random() * (high - low);

/* What more than one of them needs */

/** It comes down like rain, and it doesn't stop there. */
const drips = (k: Kit, t: number, many: number, over: number, loud: number) => {
  for (let i = 0; i < many; i++) {
    const at = t + between(0, over);
    tone(k, at, { hz: [[0, between(700, 1300)], [0.03, between(1500, 2300)]], vol: [[0.003, loud * 0.4], [0.035, 0]] });
    hiss(k, at + 0.03, { vol: [[0.006, loud * between(0.2, 0.55)], [between(0.1, 0.35), 0]], pass: [['highpass', 3800], ['peaking', 6200, 1, 6]] });
  }
};

const rain = (k: Kit, t: number, seconds: number, loud: number, to?: AudioNode) => {
  const vol: Points = [[0.05, loud * 0.4], [seconds - 0.02, loud * 0.4], [seconds, 0]];
  hiss(k, t, { vol, pass: [['highpass', 1500], ['lowpass', 7800]], to });
  for (let i = 0; i < seconds * 22; i++) struck(k, t + between(0, seconds - 0.05), between(1700, 4800), [[1, 0.12 * loud, 0.025]], 1, to);
};

const wind = (k: Kit, t: number, seconds: number, loud: number) => {
  for (const [hz, q, share] of [[420, 3, 0.8], [760, 5, 0.6]] as const) {
    hiss(k, t, { vol: [[seconds * 0.35, loud * share], [seconds * 0.7, loud * share * 0.8], [seconds, 0]], pass: [['bandpass', [[0, hz * 0.7], [seconds * 0.4, hz * 1.5], [seconds * 0.7, hz], [seconds, hz * 0.6]], q]] });
  }
  // The sand, on everything.
  hiss(k, t + 0.1, { vol: [[seconds * 0.4, loud * 0.34], [seconds * 0.9, 0]], pass: [['highpass', 4600]], to: judder(k, t + 0.1, seconds, 11, 0.5) });
};

const zap = (k: Kit, t: number, loud: number) => {
  hiss(k, t, { vol: knocks([[0, loud], [0.018, loud * 0.6], [0.03, loud], [0.055, loud * 0.5], [0.07, loud * 0.8]], 0.016), pass: [['highpass', 1700]] });
  tone(k, t, { wave: 'sawtooth', hz: [[0, 2400], [0.09, 180]], vol: [[0.002, loud * 0.35], [0.1, 0]] });
};

/** Mains, near enough. It's out of tune with itself. */
const mains = (k: Kit, t: number, seconds: number, loud: number) => {
  for (const hz of [100, 100.9, 200]) tone(k, t, { wave: [1, 0.7, 0.5, 0.35, 0.3, 0.2, 0.18, 0.12], hz, vol: [[0.05, loud * 0.3], [seconds - 0.04, loud * 0.3], [seconds, 0]] });
};

/** Small propellers. */
const buzz = (k: Kit, t: number, hz: number, seconds: number, loud: number, slide = 0) =>
  tone(k, t, { wave: [1, 0.8, 0.55, 0.45, 0.3, 0.25, 0.2, 0.12], hz: [[0, hz * 0.9], [0.05, hz], [seconds * 0.8, up(hz, slide)], [seconds, up(hz, slide - 1)]], shake: 0.4, wobble: [between(9, 14), 0.3], vol: [[0.03, loud * 0.3], [seconds * 0.85, loud * 0.28], [seconds, 0]] });

const swarm = (k: Kit, t: number, seconds: number, loud: number) => {
  for (let i = 0; i < 9; i++) buzz(k, t + between(0, 0.12), between(165, 390), seconds * between(0.85, 1), loud * 0.42, between(-2, 2));
};

/** What do we want? */
const chant = (k: Kit, t: number, loud: number) => {
  for (const at of [0, 0.2, 0.4, 0.51, 0.62]) for (const hz of [196, 233, 294]) buzz(k, t + at, hz, at > 0.3 && at < 0.6 ? 0.09 : 0.15, loud);
};

/** Out of the ceiling. */
const chime = (k: Kit, t: number, notes: readonly string[], gap: number, loud: number) => {
  for (const [i, note] of notes.entries()) for (const to of [k.out, k.hall]) struck(k, t + i * gap, pitch(note), [[1, 0.5, 0.9], [2, 0.18, 0.5], [3.01, 0.1, 0.25]], to === k.out ? loud : loud * 0.5, to);
};

const print = (k: Kit, t: number, seconds: number, loud: number) => {
  hiss(k, t, { vol: [[0.01, loud * 0.6], [seconds - 0.02, loud * 0.6], [seconds, 0]], pass: [['bandpass', 2300, 1.6]], to: judder(k, t, seconds, 34, 0.9, undefined, 'square') });
  tone(k, t, { wave: 'square', hz: 212, vol: [[0.01, loud * 0.14], [seconds, 0]] });
};

export const stamp = (k: Kit, t: number, loud: number) => {
  thud(k, t, loud, 92);
  struck(k, t, 300, [[1, 0.4, 0.08], [2.4, 0.25, 0.05]], loud);
};

/** A small motor, moving something it's proud of. */
const servo = (k: Kit, t: number, from: number, to: number, seconds: number, loud: number) =>
  tone(k, t, { wave: [1, 0.35, 0.5, 0.2, 0.15], hz: [[0, from], [seconds, to]], vol: [[0.015, loud * 0.3], [seconds * 0.85, loud * 0.26], [seconds, 0]], to: judder(k, t, seconds, 47, 0.3) });

/** A great many tonnes of concrete, popping out for a bit. */
export const grind = (k: Kit, t: number, seconds: number, loud: number) => {
  const vol: Points = [[0.15, loud], [seconds * 0.85, loud * 0.9], [seconds, 0]];
  hiss(k, t, { vol, pass: [['lowpass', 620], ['peaking', 170, 1, 9]], to: judder(k, t, seconds, 13, 0.6) });
  tone(k, t, { wave: 'sawtooth', hz: [[0, 41], [seconds, 53]], shake: 1.4, vol: [[0.15, loud * 0.5], [seconds, 0]], to: through(k, t, [['lowpass', 520]]) });
  hiss(k, t + 0.1, { vol: [[seconds * 0.5, loud * 0.16], [seconds * 0.9, 0]], pass: [['bandpass', 2500, 1.4]], to: judder(k, t + 0.1, seconds, 21, 0.9) });
};

const arrived = (k: Kit, t: number, loud: number) => ding(k, t, 1568, 1.1, loud);

/* What's in the road */

/** The jingle's a mile up. The springs are down here. */
const skyAd: Sound = (k, t) => {
  const sky = level(k, 0.3);
  sky.connect(level(k, 0.9, k.hall));
  playLine({ ...k, out: sky }, t, wah, 'E5 . G5 . C6 - B5 G5 | A5 - - - . .', 0.12, 0.7);
  playLine({ ...k, out: sky }, t, harp, 'C5+E5+G5 . . . F5+A5 . . . | C5+F5+A5 . . . . .', 0.12, 0.5);
  for (const [at, hz] of [[1.35, 150], [1.62, 190]] as const) tone(k, t + at, { wave: [1, 0.6, 0.4, 0.3, 0.2], hz: [[0, hz], [0.04, hz * 2.1], [0.4, hz * 1.5]], wobble: [[[0, 34], [0.4, 14]], [[0, 5], [0.4, 0.5]]], vol: [[0.004, 0.5], [0.42, 0]] });
  return 2.1;
};

/** On a scale of one to five. */
const survey: Sound = (k, t) => {
  drips(k, t, 16, 1.5, 0.8);
  for (const at of [0.35, 0.46]) struck(k, t + at, 2700, [[1, 0.5, 0.02], [1.9, 0.3, 0.012]]);
  hiss(k, t + 0.7, { vol: knocks([[0, 0.5], [0.11, 0.7], [0.2, 0.5], [0.33, 0.8], [0.42, 0.5]], 0.09), pass: [['bandpass', 4300, 1.4]] });
  return 1.8;
};

/** Everybody waiting, politely, next to a transformer. */
const purple: Sound = (k, t) => {
  mains(k, t, 1.9, 0.9);
  for (const at of [0.1, 0.62, 1.4]) zap(k, t + at, at === 0.62 ? 0.7 : 0.4);
  for (const [i, note] of ['A4', 'F#4', 'A4', 'D#4'].entries()) tone(k, t + 0.3 + i * 0.34, { wave: 'square', hz: pitch(note), vol: [[0.005, 0.2], [0.1, 0.18], [0.12, 0]] });
  return 1.95;
};

/** With its hazards on. */
const dune: Sound = (k, t) => {
  wind(k, t, 1.9, 0.9);
  for (let i = 0; i < 5; i++) for (const [at, hz] of [[0, 1500], [0.17, 1080]] as const) struck(k, t + 0.2 + i * 0.34 + at, hz, [[1, 0.6, 0.03], [2.2, 0.3, 0.015]], 0.9);
  return 1.95;
};

/** It stops. Next door, it hasn't. */
const freeTrial: Sound = (k, t) => {
  rain(k, t, 0.6, 1);
  chime(k, t + 0.72, ['E5', 'C5', 'G4'], 0.16, 0.8);
  rain(k, t + 0.95, 1.1, 0.8, through(k, t, [['lowpass', 900]]));
  return 2.1;
};

/** A coin, a think, a sigh. */
const machine: Sound = (k, t) => {
  coins(k, t, 1, 0.01, 1);
  for (const at of [0.2, 0.31, 0.38]) struck(k, t + at, about(420), [[1, 0.6, 0.08], [2.3, 0.4, 0.05], [4.4, 0.2, 0.03]], 0.9);
  for (const [i, hz] of [880, 660].entries()) tone(k, t + 0.62 + i * 0.16, { wave: 'square', hz, vol: [[0.005, 0.24], [0.11, 0.2], [0.13, 0]] });
  servo(k, t + 1, 520, 170, 0.75, 1);
  hiss(k, t + 1, { vol: [[0.2, 0.3], [0.8, 0]], pass: [['bandpass', [[0, 1300], [0.8, 500]], 1]] });
  return 1.85;
};

/** Knock knock knock. Sold. */
const acquired: Sound = (k, t) => {
  for (const at of [0, 0.15, 0.3]) struck(k, t + at, 640, [[1, 0.7, 0.05], [2.1, 0.5, 0.03], [4.6, 0.25, 0.02]]);
  stamp(k, t + 0.62, 1);
  coins(k, t + 0.86, 7, 0.22, 0.6);
  ding(k, t + 0.84, 2093, 0.9, 0.6);
  playLine(k, t + 1.02, brass, 'C4+E4 C4+E4 C4+E4 G4+C5 - - -', 0.1, 0.5);
  return 1.95;
};

/** Hello. Hello. Hello. */
const gate: Sound = (k, t) => {
  for (const [i, notes] of [['C6', 'E6'], ['C6', 'E6'], ['C5', 'F#5']].entries()) {
    const at = t + i * 0.62;
    tone(k, at, { wave: [1, 0.3], hz: [[0, 500], [0.2, 1900], [0.38, 600]], vol: [[0.04, 0.2], [0.3, 0.18], [0.4, 0]] });
    for (const [n, note] of notes.entries()) for (const to of i === 2 ? [k.out, k.hall] : [k.out]) tone(k, at + 0.4 + n * 0.09, { wave: [1, 0.15], hz: pitch(note), vol: [[0.006, 0.4], [i === 2 ? 0.5 : 0.12, 0]], to });
  }
  return 2.1;
};

/** Going down. Not talking about it. */
const lift: Sound = (k, t) => {
  arrived(k, t, 0.9);
  hiss(k, t + 0.3, { vol: [[0.12, 0.45], [0.42, 0.4], [0.5, 0]], pass: [['bandpass', [[0, 600], [0.5, 1500]], 1]] });
  thud(k, t + 0.8, 0.5, 130);
  const ceiling = { ...k, out: through(k, t, [['highpass', 420], ['lowpass', 3200]]) };
  playLine(ceiling, t + 0.72, keys, 'E5 . D5 . C5 - A4 C5 | - . B4 - - - . .', 0.125, 0.7);
  playLine(ceiling, t + 0.72, keys, '. C4+E4 . C4+E4 . . F3+A3 . | . G3+B3 . . . . . .', 0.125, 0.35);
  return 2.6;
};

/** Everybody can hear it. */
const fountain: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.1, 0.32], [1.6, 0.3], [1.9, 0]], pass: [['bandpass', 1500, 0.6]], to: judder(k, t, 1.9, 5.5, 0.35) });
  bubbles(k, t, 26, 1.7, 0.5, 620);
  // Somebody's swallowed.
  for (const at of [0.7, 1.28]) mouth(k, t + at, { hz: [[0, 120], [0.09, 190], [0.16, 90]], vol: [[0.02, 1], [0.1, 0.7], [0.17, 0]], says: [[0, 'u'], [0.16, 'er']], breath: 0.2 });
  return 1.95;
};

/** Fewer parcels. More snacks. */
const drones: Sound = (k, t) => {
  swarm(k, t, 0.75, 1);
  chant(k, t + 0.9, 1);
  thud(k, t + 1.72, 0.4, 180);
  return 1.85;
};

/** It’s stopped. A window opens. */
const lobby: Sound = (k, t) => {
  grind(k, t, 0.95, 1);
  thud(k, t + 0.95, 0.75, 58);
  hiss(k, t + 1.3, { vol: [[0.03, 0.4], [0.16, 0]], pass: [['bandpass', [[0, 700], [0.16, 1700]], 2]] });
  mouth(k, t + 1.55, { hz: [[0, 262], [0.12, 330], [0.42, 294]], vol: [[0.03, 0.8], [0.3, 0.7], [0.42, 0]], says: [[0, 'e'], [0.14, 'o'], [0.42, 'u']], size: 0.85, breath: 0.2, to: k.hall });
  return 2.1;
};

/** The same storm, but it fits in a car. */
const smallCloud: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.006, 0.8], [0.06, 0.4], [0.14, 0.6], [0.5, 0]], pass: [['bandpass', [[0, 1700], [0.5, 700]], 0.9]] });
  rain(k, t + 0.35, 1.5, 0.6);
  // One wiper. On the inside.
  for (const [at, from, to] of [[0.7, 900, 1500], [1.15, 1400, 850], [1.6, 900, 1450]] as const) tone(k, t + at, { wave: [1, 0.5, 0.3], hz: [[0, from], [0.22, to]], shake: 0.9, vol: [[0.03, 0.12], [0.2, 0.1], [0.24, 0]] });
  return 1.95;
};

/** One for the bollard. */
const bollard: Sound = (k, t) => {
  servo(k, t, 300, 460, 0.28, 0.9);
  servo(k, t + 0.32, 430, 330, 0.18, 0.8);
  print(k, t + 0.62, 0.55, 0.9);
  hiss(k, t + 1.2, { vol: [[0.006, 0.9], [0.12, 0]], pass: [['bandpass', [[0, 1800], [0.12, 4300]], 1.2]] });
  stamp(k, t + 1.45, 0.45);
  return 1.8;
};

/** Down. Round and round. Up again. */
const reboot: Sound = (k, t) => {
  tone(k, t, { wave: 'sawtooth', hz: [[0, 440], [0.65, 45]], vol: [[0.01, 0.34], [0.55, 0.26], [0.68, 0]], to: through(k, t, [['lowpass', [[0, 3000], [0.65, 260]], 2]]) });
  for (let i = 0; i < 5; i++) tone(k, t + 0.8 + i * 0.13, { wave: [1, 0.1], hz: 1175, vol: [[0.005, 0.16], [0.05, 0]] });
  for (const [i, note] of ['E4', 'B4', 'E5', 'G#5'].entries()) tone(k, t + 1.5 + i * 0.05, { wave: [1, 0.4, 0.2, 0.1], hz: pitch(note), vol: [[0.02, 0.26], [0.5, 0]] });
  return 2.1;
};

/** Naw nee, naw nee. You haven't done it yet. */
const thursday: Sound = (k, t) => {
  const [nee, naw] = [622, 466];
  const roof = through(k, t, [['highpass', 300], ['peaking', 1500, 1, 8], ['lowpass', 5200]]);
  // Backwards, so it gets louder until it stops.
  tone(k, t, { wave: [1, 0.6, 0.7, 0.35, 0.4, 0.2, 0.2, 0.1], hz: [[0, 150], [0.35, naw], [0.6, naw], [0.62, nee], [0.88, nee], [0.9, naw], [1.16, naw], [1.18, nee], [1.42, nee]], vol: [[0.4, 0.16], [1.4, 0.44], [1.42, 0]], to: roof });
  for (const at of [1.52, 1.7, 1.88]) struck(k, t + at, at === 1.7 ? 2050 : 2450, [[1, 0.6, 0.03], [1.72, 0.35, 0.02]], 0.9);
  return 2;
};

/** Blink. Ker-ching. */
const blink: Sound = (k, t) => {
  mains(k, t, 1.3, 0.55);
  servo(k, t + 0.1, 240, 380, 0.35, 0.7);
  servo(k, t + 0.6, 380, 280, 0.25, 0.7);
  for (const at of [0.98, 1.06]) tone(k, t + at, { hz: [[0, 900], [0.03, 260]], vol: [[0.003, 0.7], [0.05, 0]] });
  ding(k, t + 1.3, 2349, 0.8, 0.8);
  coins(k, t + 1.32, 6, 0.2, 0.6);
  return 1.95;
};

/** All the lamps, one at a time. It's a good likeness. */
const billboard: Sound = (k, t) => {
  for (const at of [0, 0.26, 0.52]) {
    thud(k, t + at, 0.8, 75);
    struck(k, t + at, 210, [[1, 0.5, 0.35], [2.7, 0.35, 0.2], [5.2, 0.2, 0.1]]);
  }
  mains(k, t + 0.52, 1.35, 0.5);
  crowd(k, t + 0.72, { seconds: 0.75, loud: 0.6, says: ['u', 'o'], hz: 300, slide: -3, many: 6, size: 0.85 });
  // The foot cream.
  hiss(k, t + 1.5, { vol: [[0.08, 0.7], [0.28, 0]], pass: [['bandpass', [[0, 500], [0.28, 1500]], 3]], to: judder(k, t + 1.5, 0.3, 38, 0.9) });
  return 1.95;
};

/** Forty degrees, with a view of the sea. */
const washer: Sound = (k, t) => {
  for (let i = 0; i < 13; i++) {
    thud(k, t + i * 0.13, i % 3 ? 0.35 : 0.8, i % 3 ? 120 : 82);
    hiss(k, t + i * 0.13, { vol: [[0.03, 0.25], [0.12, 0]], pass: [['bandpass', 700, 0.8]] });
  }
  for (const [at, hz] of [[0.5, 980], [0.78, 1080], [1.02, 940]] as const) mouth(k, t + at, { hz: [[0, hz * 0.8], [0.06, hz], [0.24, hz * 0.7]], vol: [[0.02, 0.5], [0.16, 0.4], [0.25, 0]], says: [[0, 'i'], [0.24, 'a']], size: 0.55, breath: 0.1, to: k.hall });
  return 1.9;
};

/** Ding ding ding ding. It can't be. */
const levelCrossing: Sound = (k, t) => {
  for (let i = 0; i < 10; i++) struck(k, t + i * 0.19, i % 2 ? 1046 : 1175, [[1, 0.5, 0.22], [2.76, 0.3, 0.12], [5.4, 0.12, 0.06]], 0.8);
  for (const to of [k.out, k.hall]) for (const hz of [311, 370, 466]) tone(k, t + 0.7, { wave: [1, 0.6, 0.45, 0.3, 0.2, 0.1], hz: [[0, hz * 0.97], [0.12, hz], [0.9, hz], [1.2, hz * 0.94]], vol: [[0.2, to === k.out ? 0.08 : 0.3], [0.9, to === k.out ? 0.1 : 0.34], [1.25, 0]], to });
  return 2.2;
};

/** Next. */
const permit: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.02, 0.6], [0.16, 0.5], [0.2, 0]], pass: [['bandpass', [[0, 900], [0.2, 2100]], 1.4]] });
  struck(k, t + 0.2, 520, [[1, 0.6, 0.06], [2.6, 0.4, 0.04]]);
  for (const at of [0.5, 0.82, 1.14]) stamp(k, t + at, at === 1.14 ? 1.2 : 0.9);
  ding(k, t + 1.42, 1760, 0.8, 0.8);
  return 2;
};

/** Oh? Oh! */
const personality: Sound = (k, t) => {
  for (const [i, note] of ['C5', 'E5', 'G5', 'B5', 'D6', 'F#6'].entries()) harp(k, t + i * 0.055, pitch(note), 0.5, 0.5);
  mouth(k, t + 0.55, { hz: [[0, 118], [0.25, 140]], vol: [[0.03, 0.8], [0.2, 0.7], [0.27, 0]], says: [[0, 'o'], [0.26, 'u']] });
  hiss(k, t + 0.86, { vol: [[0.1, 0.4], [0.2, 0]], pass: [['bandpass', [[0, 800], [0.2, 4200]], 2]] });
  mouth(k, t + 1.05, { hz: [[0, 240], [0.12, 420], [0.5, 360]], wobble: [6, 0.6], vol: [[0.03, 1], [0.4, 0.9], [0.52, 0]], says: [[0, 'o'], [0.5, 'o']], size: 0.82 });
  return 1.75;
};

/** Remember this? */
const loading: Sound = (k, t) => {
  const line = through(k, t, [['highpass', 420], ['lowpass', 3300]]);
  for (const [i, hz] of [1209, 1477, 1336, 1633].entries()) for (const pair of [hz, 770]) tone(k, t + i * 0.09, { hz: pair, vol: [[0.004, 0.24], [0.06, 0.24], [0.07, 0]], to: line });
  tone(k, t + 0.45, { wave: [1, 0.3], hz: [[0, 2100], [0.3, 2100], [0.31, 1300], [0.45, 1650]], vol: [[0.01, 0.3], [0.44, 0.3], [0.46, 0]], to: line });
  hiss(k, t + 0.92, { vol: [[0.02, 0.5], [0.5, 0.45], [0.55, 0]], pass: [['bandpass', 1900, 0.9]], to: judder(k, t + 0.92, 0.6, 27, 0.7, line) });
  for (let i = 0; i < 3; i++) tone(k, t + 1.6 + i * 0.16, { wave: [1, 0.1], hz: 1046, vol: [[0.005, 0.26], [0.05, 0]] });
  return 2.05;
};

/** Bonk. */
const wall: Sound = (k, t) => {
  skid(k, t, 0.6, 0.6);
  thud(k, t + 0.62, 1.1, 88);
  for (let i = 0; i < 7; i++) struck(k, t + 0.7 + between(0, 0.45), between(500, 1200), [[1, 0.35, 0.04], [2.3, 0.2, 0.02]]);
  hiss(k, t + 0.66, { vol: [[0.05, 0.3], [0.6, 0]], pass: [['bandpass', 1100, 0.7]] });
  return 1.4;
};

/** For the ones that stop a car. */
export const FUTURE_SOUNDS = {
  skyAd, survey, purple, dune, freeTrial, machine, acquired, gate, lift, fountain, drones, lobby, smallCloud, bollard, reboot, thursday, blink, billboard, washer, levelCrossing, permit, personality, loading, wall,
};

/* What's on the news */

/** The sky, being itself. */
const aurora: Sound = (k, t) => {
  for (const [i, notes] of [['E5', 'B5'], ['F#5', 'C#6'], ['G#5', 'E6']].entries()) {
    for (const note of notes) for (const to of [k.out, k.hall]) tone(k, t + i * 0.45, { wave: [1, 0.2, 0.3, 0.05, 0.1], hz: pitch(note), wobble: [4.2, 0.25], vol: [[0.35, to === k.out ? 0.12 : 0.22], [1, 0.08], [1.3, 0]], to });
  }
  return 2.2;
};

const acidRain: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.02, 0.7], [0.3, 0.4], [1.1, 0]], pass: [['lowpass', [[0, 1700], [1.1, 260]]], ['peaking', 200, 1, 8]] });
  drips(k, t + 0.3, 26, 1.5, 0.9);
  return 2.1;
};

const surgeStorm: Sound = (k, t) => {
  mains(k, t, 1.7, 0.8);
  for (const at of [0, 0.22, 0.31, 0.75, 0.98, 1.05, 1.5]) zap(k, t + at, between(0.5, 1));
  hiss(k, t + 0.4, { vol: [[0.01, 0.9], [0.2, 0.5], [1.4, 0]], pass: [['lowpass', [[0, 3000], [1.4, 260]]], ['peaking', 340, 1, 8]] });
  tone(k, t + 1.72, { wave: 'sawtooth', hz: [[0, 200], [0.35, 40]], vol: [[0.01, 0.3], [0.36, 0]] });
  return 2.1;
};

const sandstorm: Sound = (k, t) => {
  wind(k, t, 2.2, 1.1);
  return 2.25;
};

/** This is a customer announcement. It's wet. */
const paidRain: Sound = (k, t) => {
  chime(k, t, ['G4', 'C5', 'E5'], 0.18, 0.85);
  rain(k, t + 0.7, 1.4, 1);
  return 2.2;
};

/** Out, out, out. They've only got the one note. */
const parkingRevolt: Sound = (k, t) => {
  for (const at of [0, 0.26, 0.52, 0.66, 0.8]) for (const hz of [659, 831, 988]) tone(k, t + at + between(0, 0.015), { wave: 'square', hz, vol: [[0.005, 0.16], [0.09, 0.14], [0.11, 0]] });
  for (const at of [0, 0.26, 0.52, 0.66, 0.8]) thud(k, t + at, 0.6, 100);
  coins(k, t + 1, 18, 0.7, 0.7);
  return 1.95;
};

/** Everybody's delighted. It's in the contract. */
const merger: Sound = (k, t) => {
  playLine(k, t, brass, 'C4+E4+G4 . C4+E4+G4 C4+E4+G4 E4+G4+C5 - - - | F4+A4+C5 - - - G4+B4+D5 - - -', 0.105, 0.55);
  applause(k, t + 0.95, 6, 1.1, 0.5);
  return 2.05;
};

/** Hold still. */
const calibration: Sound = (k, t) => {
  for (const [at, from, to, seconds] of [[0, 300, 700, 0.35], [0.45, 700, 420, 0.25]] as const) servo(k, t + at, from, to, seconds, 0.9);
  for (const at of [0.85, 1.1, 1.35]) tone(k, t + at, { wave: [1, 0.15], hz: 1760, vol: [[0.005, 0.36], [0.06, 0.34], [0.075, 0]] });
  hiss(k, t + 1.62, { vol: knocks([[0, 1], [0.05, 0.4], [0.08, 0.8]], 0.022), pass: [['bandpass', 3400, 0.9]] });
  tone(k, t + 1.62, { wave: 'square', hz: 196, vol: [[0.005, 0.2], [0.3, 0.18], [0.32, 0]] });
  return 2;
};

/** Ding. Oh. */
const liftFailure: Sound = (k, t) => {
  arrived(k, t, 0.9);
  tone(k, t + 0.4, { wave: [1, 0.4, 0.25, 0.12], hz: [[0, 1250], [1.1, 210]], vol: [[0.05, 0.3], [0.9, 0.2], [1.1, 0]] });
  whoosh(k, t + 0.4, 1.1, 0.5, 1800, 500);
  for (const to of [k.out, k.hall]) {
    hiss(k, t + 1.56, { vol: [[0.003, 0.8], [0.5, 0]], pass: [['lowpass', [[0, 1500], [0.5, 200]]]], to });
    struck(k, t + 1.56, 130, [[1, 0.6, 0.6], [2.7, 0.4, 0.3], [5.1, 0.2, 0.15]], 1, to);
  }
  return 2.2;
};

/** Drip. That was today's. */
const rationing: Sound = (k, t) => {
  servo(k, t, 700, 900, 0.16, 0.6);
  servo(k, t + 0.22, 720, 940, 0.16, 0.6);
  for (const [at, hz] of [[0.62, 900], [1.12, 760]] as const) for (const to of [k.out, k.hall]) tone(k, t + at, { hz: [[0, hz], [0.05, hz * 1.9]], vol: [[0.004, 0.7], [0.07, 0]], to });
  crowd(k, t + 1.32, { seconds: 0.75, loud: 0.65, says: ['o', 'u'], hz: 200, slide: -5, many: 7 });
  return 2.1;
};

const droneNews: Sound = (k, t) => {
  swarm(k, t, 1.05, 1);
  chant(k, t + 1.15, 1);
  return 2;
};

const buildingMoved: Sound = (k, t) => {
  grind(k, t, 1.5, 1.1);
  thud(k, t + 1.5, 0.8, 56);
  hiss(k, t + 1.52, { vol: [[0.03, 0.4], [0.6, 0]], pass: [['lowpass', 1200]] });
  return 2.15;
};

/** Lefty loosey. Oh no. */
const climateWorks: Sound = (k, t) => {
  for (const [at, from, to] of [[0, 640, 980], [0.32, 660, 1060]] as const) tone(k, t + at, { wave: [1, 0.6, 0.5, 0.3, 0.2], hz: [[0, from], [0.24, to]], wobble: [29, 0.7], vol: [[0.02, 0.24], [0.2, 0.22], [0.25, 0]], to: through(k, t, [['bandpass', 1900, 0.9]]) });
  for (const to of [k.out, k.hall]) hiss(k, t + 0.68, { vol: [[0.01, 0.7], [0.15, 0.35], [0.3, 0.5], [1, 0]], pass: [['lowpass', [[0, 2600], [1, 300]]], ['peaking', 340, 1, 8]], to });
  rain(k, t + 0.9, 1.2, 0.8);
  splash(k, t + 1.7, 0.4, 0.4);
  return 2.2;
};

export const FUTURE_NEWS = { aurora, acidRain, surgeStorm, sandstorm, paidRain, parkingRevolt, merger, calibration, liftFailure, rationing, drones: droneNews, buildingMoved, climateWorks };
