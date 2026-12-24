import { brass, flute, harp, kazoo, musicBox, pitch, playLine, snare, timpani } from './band.ts';
import { grind, stamp } from './future.ts';
import { about, crunch, hiss, judder, type Kit, knocks, level, mouth, type Points, type Sound, struck, through, tone, up, type Vowel } from './kit.ts';
import { applause, bell, bubbles, clang, crowd, ding, hoot, quack, settling, thud, whoosh } from './props.ts';

/** What Fantasy City sounds like: what's in the road, and what's on the news. How it works is in `scenes.ts`. */

const between = (low: number, high: number) => low + Math.random() * (high - low);

/* What more than one of them needs */

const splat = (k: Kit, t: number, loud: number) => {
  hiss(k, t, { vol: [[0.003, loud * 0.8], [0.05, loud * 0.25], [0.16, 0]], pass: [['lowpass', [[0, 2600], [0.14, 600]]], ['peaking', 900, 1, 7]] });
  tone(k, t, { hz: [[0, 330], [0.05, 120], [0.1, 170]], vol: [[0.003, loud * 0.7], [0.12, 0]] });
};

/** The second half goes up, as if it's asking. */
const ribbit = (k: Kit, t: number, hz: number, loud: number) => {
  for (const [at, seconds, higher, vowel] of [[0, 0.11, 1, 'e'], [0.15, 0.18, 1.35, 'i']] as const) {
    mouth(k, t + at, { hz: [[0, hz * higher * 0.86], [seconds, hz * higher * 1.16]], vol: [[0.012, loud], [seconds * 0.8, loud * 0.9], [seconds, 0]], says: [[0, vowel], [seconds, vowel]], size: 0.7, breath: 0.1, shake: 0.8, to: judder(k, t + at, seconds, 43, 0.85, undefined, 'square') });
  }
};

const SPARKS = ['C7', 'D7', 'E7', 'G7', 'A7', 'C8', 'D8', 'E8'].map(pitch);

/** Magic, or something that's fallen off it. */
const sparkle = (k: Kit, t: number, many: number, over: number, loud: number) => {
  for (let i = 0; i < many; i++) {
    const hz = SPARKS[Math.floor(between(0, SPARKS.length))] ?? 2093;
    struck(k, t + between(0, over), about(hz, 0.006), [[1, 0.3, between(0.12, 0.4)], [2.76, 0.12, 0.09]], loud * between(0.4, 1));
  }
};

/** Leaves the end of a wand, and goes where it was pointed. */
const spell = (k: Kit, t: number, from: number, to: number, seconds: number, loud: number) => {
  tone(k, t, { wave: [1, 0.4, 0.55, 0.2, 0.3, 0.12], hz: [[0, from], [seconds, to]], wobble: [24, 1.3], vol: [[0.008, loud * 0.4], [seconds * 0.7, loud * 0.28], [seconds, 0]] });
  hiss(k, t, { vol: [[0.01, loud * 0.3], [seconds, 0]], pass: [['bandpass', [[0, from * 2.4], [seconds, to * 2.4]], 2.4]] });
  sparkle(k, t + seconds * 0.6, 5, 0.25, loud * 0.5);
};

const boom = (k: Kit, t: number, loud: number) => {
  for (const [to, share] of [[k.out, 1], [k.hall, 0.6]] as const) hiss(k, t, { vol: [[0.003, loud * share], [0.12, loud * share * 0.4], [0.7, 0]], pass: [['lowpass', [[0, 3400], [0.6, 260]]], ['peaking', 190, 1, 8]], to });
  thud(k, t, loud * 0.8, 62);
};

/** Wood, giving it some thought. */
const creak = (k: Kit, t: number, seconds: number, loud: number, hz = 58) =>
  tone(k, t, { wave: 'sawtooth', hz: [[0, hz * 0.7], [seconds * 0.6, hz * 1.5], [seconds, hz]], shake: 2.4, vol: [[0.03, loud * 0.8], [seconds * 0.9, loud * 0.6], [seconds, 0]], to: through(k, t, [['highpass', 380], ['peaking', 820, 3, 12], ['peaking', 1750, 3, 9], ['lowpass', 3600]]) });

const knock = (k: Kit, t: number, hz: number, loud: number, to?: AudioNode) => struck(k, t, hz, [[1, 0.7, 0.06], [2.2, 0.45, 0.035], [4.3, 0.2, 0.018]], loud, to);

/** Twigs, all at once. */
const swish = (k: Kit, t: number, seconds: number, loud: number) =>
  hiss(k, t, { vol: [[seconds * 0.35, loud * 0.7], [seconds, 0]], pass: [['bandpass', [[0, 2300], [seconds * 0.5, 4600], [seconds, 2700]], 0.9]], to: judder(k, t, seconds, 57, 0.6) });

/** One flap, from close enough to need a hat. */
const flap = (k: Kit, t: number, loud: number) => {
  hiss(k, t, { vol: [[0.09, loud], [0.34, 0]], pass: [['bandpass', [[0, 170], [0.1, 420], [0.34, 130]], 0.8]] });
  hiss(k, t + 0.06, { vol: [[0.03, loud * 0.22], [0.16, 0]], pass: [['bandpass', 1500, 0.8]] });
};

const flames = (k: Kit, t: number, seconds: number, loud: number) => {
  hiss(k, t, { vol: [[seconds * 0.15, loud * 0.9], [seconds * 0.7, loud * 0.6], [seconds, 0]], pass: [['lowpass', [[0, 500], [seconds * 0.2, 1900], [seconds, 380]]], ['peaking', 240, 1, 8]], to: judder(k, t, seconds, 17, 0.4) });
  for (let i = 0; i < seconds * 16; i++) hiss(k, t + between(0.05, seconds), { vol: [[0.001, loud * between(0.2, 0.6)], [0.012, 0]], pass: [['bandpass', between(1600, 5200), 2]] });
};

/** Somebody would like your attention. They're far too polite to say so. */
const ahem = (k: Kit, t: number, hz: number, loud: number, breath = 0.45) => {
  mouth(k, t, { hz: [[0, hz * 0.9], [0.1, hz * 0.8]], vol: [[0.008, loud], [0.05, loud * 0.5], [0.11, 0]], says: [[0, 'er'], [0.1, 'er']], breath, shake: 2 });
  mouth(k, t + 0.17, { hz: [[0, hz], [0.12, hz * 1.12], [0.34, hz * 0.8]], vol: [[0.01, loud], [0.2, loud * 0.7], [0.36, 0]], says: [[0, 'e'], [0.13, 'm'], [0.34, 'm']], breath, shake: 1.6 });
};

/** One long note, from somebody who's been told not to raise their voice any more. */
const moan = (k: Kit, t: number, hz: number, seconds: number, loud: number, slide: number, says: readonly Vowel[] = ['m', 'o', 'er']) => {
  for (const [to, share] of [[k.out, 0.7], [k.hall, 0.6]] as const) {
    mouth(k, t, { hz: [[0, hz * 0.92], [seconds * 0.5, hz], [seconds, up(hz, slide)]], vol: [[0.12, loud * share], [seconds * 0.75, loud * share * 0.9], [seconds, 0]], says: says.map((vowel, i) => [(i / says.length) * seconds, vowel] as const), size: 1.12, breath: 0.4, shake: 1.5, to });
  }
};

const bones = (k: Kit, t: number, many: number, over: number, loud: number) => {
  for (let i = 0; i < many; i++) struck(k, t + (i / many) * over + between(0, 0.03), between(760, 1900), [[1, 0.6, 0.035], [2.7, 0.3, 0.018]], loud * between(0.5, 1));
};

/** The sort with a pea in it, and a clipboard. */
const whistle = (k: Kit, t: number, seconds: number, loud: number) => {
  const pea = judder(k, t, seconds, 31, 0.7);
  for (const hz of [2210, 2360, 2950]) tone(k, t, { wave: [1, 0.12], hz: [[0, hz * 0.9], [0.03, hz], [seconds, hz * 0.97]], vol: [[0.012, loud * 0.26], [seconds * 0.88, loud * 0.24], [seconds, 0]], to: pea });
};

const pencil = (k: Kit, t: number, strokes: Points, loud: number) =>
  hiss(k, t, { vol: knocks(strokes.map(([at, hard]) => [at, hard * loud] as const), 0.08), pass: [['bandpass', 4100, 1.4]] });

/** In, and then out. He's a very small hedgehog. */
export const snore = (k: Kit, t: number, loud: number): number => {
  hiss(k, t, { vol: [[0.16, loud * 0.7], [0.3, 0]], pass: [['bandpass', [[0, 900], [0.3, 1500]], 3]], to: judder(k, t, 0.32, 29, 0.85) });
  tone(k, t + 0.42, { wave: [1, 0.15], hz: [[0, 1900], [0.1, 2150], [0.34, 1500]], vol: [[0.05, loud * 0.16], [0.36, 0]] });
  return 0.8;
};

/* What's in the road */

/** Several on the roof, and one on the windscreen. He slides. */
const frogs: Sound = (k, t) => {
  for (const at of [0, 0.13, 0.21, 0.4, 0.52]) splat(k, t + at, between(0.35, 0.75));
  splat(k, t + 0.7, 1);
  tone(k, t + 0.82, { wave: [1, 0.5, 0.25], hz: [[0, 1450], [0.42, 860]], shake: 1.2, vol: [[0.04, 0.15], [0.36, 0.12], [0.43, 0]] });
  ribbit(k, t + 1.36, 104, 1.1);
  return 1.75;
};

/** Crack. It's a vegetable. */
const pumpkin: Sound = (k, t) => {
  hiss(k, t, { vol: knocks([[0, 1], [0.03, 0.6], [0.05, 0.9]], 0.05), pass: [['highpass', 900]] });
  boom(k, t + 0.03, 0.8);
  spell(k, t + 0.22, 420, 1500, 0.5, 0.9);
  // You can tell it's hollow.
  for (const at of [0.95, 1.16]) struck(k, t + at, 158, [[1, 0.9, 0.17], [1.9, 0.4, 0.09], [3.3, 0.18, 0.04]]);
  // The meter.
  for (let i = 0; i < 5; i++) knock(k, t + 1.4 + i * 0.12, 2300, 0.8);
  return 1.95;
};

/** It's behind you. It'd like a word. */
const breeze: Sound = (k, t) => {
  for (const [size, loud] of [[1.2, 0.9], [0.8, 0.5]] as const) mouth(k, t, { hz: 100, vol: [[0.5, loud], [0.8, loud * 0.8], [1.1, 0]], says: [[0, 'u'], [0.4, 'o'], [0.75, 'a'], [1.1, 'u']], size, breath: 1 });
  hiss(k, t, { vol: [[0.5, 0.16], [1.1, 0]], pass: [['highpass', 3200]] });
  ahem(k, t + 1.28, 104, 1.5, 0.85);
  return 1.85;
};

/** Up there, it's a rainbow. Down here, it's a form. */
const wishForm: Sound = (k, t) => {
  for (const [i, note] of ['C5', 'D5', 'E5', 'G5', 'A5', 'C6', 'D6', 'E6', 'G6'].entries()) for (const [to, loud] of [[k.out, 0.45], [k.hall, 0.3]] as const) harp({ ...k, out: to }, t + i * 0.055, pitch(note), 1, loud);
  pencil(k, t + 0.68, [[0, 0.5], [0.1, 0.8], [0.19, 0.5], [0.3, 0.9]], 1.9);
  stamp(k, t + 1.16, 0.9);
  // Granted.
  playLine(k, t + 1.42, kazoo, 'E5', 0.17, 0.4);
  return 1.75;
};

const glitter: Sound = (k, t) => {
  thud(k, t, 1, 105);
  hiss(k, t, { vol: [[0.002, 0.8], [0.14, 0]], pass: [['bandpass', 1500, 0.7]] });
  // It bounces, once, on the seat.
  thud(k, t + 0.3, 0.5, 130);
  sparkle(k, t + 0.04, 34, 1.3, 0.75);
  for (const note of ['G5', 'B5', 'D6', 'G6']) musicBox(k, t + 0.72, pitch(note), 1, 0.34);
  return 1.9;
};

/** They're both saying it wrong. */
const hex: Sound = (k, t) => {
  const said = (at: number, hz: number, vowel: Vowel) => {
    hiss(k, t + at, { vol: [[0.02, 0.3], [0.05, 0]], pass: [['bandpass', 1500, 0.8]] });
    mouth(k, t + at + 0.03, { hz: [[0, hz * 0.9], [0.05, hz * 1.18], [0.17, hz]], vol: [[0.015, 0.62], [0.13, 0.5], [0.17, 0]], says: [[0, vowel], [0.17, vowel]], breath: 0.15 });
    hiss(k, t + at + 0.21, { vol: knocks([[0, 0.6], [0.03, 0.75]], 0.17), pass: [['highpass', 3900]] });
  };
  said(0, 118, 'e');
  spell(k, t + 0.3, 1500, 520, 0.3, 0.9);
  said(0.72, 205, 'i');
  spell(k, t + 1.02, 480, 1900, 0.3, 0.9);
  boom(k, t + 1.36, 0.75);
  return 2;
};

/** It's only being friendly. The roof doesn't know that. */
const youngDragon: Sound = (k, t) => {
  thud(k, t, 1.1, 70);
  hiss(k, t, { vol: [[0.002, 0.5], [0.1, 0]], pass: [['bandpass', 800, 0.8]] });
  for (const at of [0.26, 0.38, 0.5]) hiss(k, t + at, { vol: [[0.03, 2.2], [0.09, 0]], pass: [['bandpass', [[0, 2100], [0.09, 3500]], 4]], to: judder(k, t + at, 0.1, 90, 0.7) });
  mouth(k, t + 0.74, { hz: [[0, 150], [0.18, 190], [0.42, 330]], vol: [[0.03, 1], [0.34, 0.9], [0.43, 0]], says: [[0, 'm'], [0.12, 'er'], [0.42, 'a']], size: 0.92, breath: 0.2, shake: 1, to: judder(k, t + 0.74, 0.45, 27, 0.7) });
  // Pardon.
  mouth(k, t + 1.32, { hz: [[0, 260], [0.06, 420]], vol: [[0.006, 0.9], [0.07, 0]], says: [[0, 'i'], [0.07, 'i']], size: 0.85 });
  flames(k, t + 1.36, 0.42, 0.9);
  return 1.85;
};

/** They've both practised. Not together. */
const twoProcessions: Sound = (k, t) => {
  playLine(k, t, brass, 'C4+E4 - C4+E4 D4+F4 E4+G4 - C4+E4 - | F4+A4 - E4+G4 - D4+F4 - - .', 0.115, 0.42);
  playLine(k, t, snare, 'X . x x X . x . | X . x x X . x .', 0.115, 0.4);
  playLine(k, t + 0.34, flute, 'F#5 F#5 G#5 A#5 . F#5 . C#6 . A#5 F#5 - -', 0.127, 0.34);
  playLine(k, t + 0.34, timpani, 'F#2 . F#2 . C#3 . F#2 . F#2 . C#3 . .', 0.127, 0.42);
  // They've met.
  clang(k, t + 1.86, 410, 0.4, 0.5);
  return 2.2;
};

const whirl = (k: Kit, t: number, seconds: number, loud: number) => {
  const mouthOf = judder(k, t, seconds, [[0, 3], [seconds, 13]], 0.6, through(k, t, [['lowpass', [[0, 300], [seconds * 0.7, 2400], [seconds, 700]], 3]]));
  for (const hz of [55, 82.6, 110.4]) tone(k, t, { wave: 'sawtooth', hz: [[0, hz * 0.8], [seconds, hz * 1.12]], vol: [[seconds * 0.4, loud * 0.4], [seconds * 0.85, loud * 0.36], [seconds, 0]], to: mouthOf });
  hiss(k, t, { vol: [[seconds * 0.6, loud * 0.3], [seconds, 0]], pass: [['bandpass', [[0, 500], [seconds * 0.6, 2300], [seconds, 700]], 1.6]] });
};

/** That's your horn. You haven't pressed it yet. */
const portal: Sound = (k, t) => {
  whirl(k, t, 1.75, 1);
  const inside = through(k, t, [['lowpass', 1700]], level(k, 0.8, k.hall));
  for (const hz of [349, 440]) tone(k, t + 0.5, { wave: [0.5, 0.8, 1, 0.9, 0.7, 0.5, 0.35], hz, vol: [[0.27, 0.05], [0.33, 0.5], [0.34, 0]], to: inside });
  hoot(k, t + 1.16, [349, 440], 0.3, 0.55);
  sparkle(k, t + 1.3, 8, 0.6, 0.4);
  return 2.05;
};

/** All he wants is for you to think about it. */
const trollBridge: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.2, 0.09], [1.7, 0.08], [2, 0]], pass: [['bandpass', 900, 0.6]], to: judder(k, t, 2, 3.4, 0.5) });
  bubbles(k, t, 12, 1.9, 0.13, 420);
  knock(k, t + 0.05, 210, 1);
  thud(k, t + 0.05, 0.5, 80);
  mouth(k, t + 0.4, { hz: [[0, 58], [0.25, 74], [1.2, 43]], vol: [[0.12, 1.3], [0.7, 1.1], [1.25, 0]], says: [[0, 'er'], [0.3, 'a'], [0.8, 'o'], [1.25, 'u']], size: 1.36, breath: 0.42, shake: 1.2 });
  return 1.95;
};

/** Sixty of them. Nobody's giving way, and everybody's right. */
const broomKnot: Sound = (k, t) => {
  for (const hz of [138, 147, 185]) tone(k, t, { wave: [1, 0.4, 0.3, 0.15], hz, wobble: [between(3, 6), 0.8], vol: [[0.2, 0.12], [1.6, 0.11], [1.9, 0]] });
  for (const at of [0, 0.22, 0.5, 0.95, 1.3]) swish(k, t + at, between(0.2, 0.32), between(0.5, 0.9));
  for (const [at, hz] of [[0.16, 620], [0.42, 760], [0.48, 560], [0.82, 700]] as const) knock(k, t + at, hz, 0.7);
  for (const at of [0.62, 0.7]) ding(k, t + at, 2217, 0.35, 0.5);
  // Tut.
  for (const at of [1.12, 1.3, 1.48]) hiss(k, t + at, { vol: [[0.001, 2.2], [0.014, 0.7], [0.04, 0]], pass: [['bandpass', 2500, 2.6], ['peaking', 1300, 2, 8]] });
  crowd(k, t + 0.85, { seconds: 0.95, loud: 0.45, says: ['er', 'o', 'u'], hz: 190, spread: 14, slide: -2, many: 7 });
  return 1.95;
};

/** Item one. */
const deadMeeting: Sound = (k, t) => {
  for (const at of [0, 0.2]) for (const [to, loud] of [[k.out, 1.5], [k.hall, 1]] as const) knock(k, t + at, 430, loud, to);
  creak(k, t + 0.48, 0.3, 0.7, 84);
  bones(k, t + 0.8, 5, 0.18, 0.6);
  // Everybody's in favour.
  for (const [at, hz] of [[0.98, 82], [1.04, 110], [1.1, 98]] as const) moan(k, t + at, hz, 0.85, 0.5, 2.5, ['m', 'm', 'm']);
  return 2.3;
};

/** It's four wheels and no bristles. He's checked. */
const broomCheck: Sound = (k, t) => {
  whistle(k, t, 0.3, 1);
  // A thumb, along the edge of something that isn't bristles.
  hiss(k, t + 0.5, { vol: knocks(Array.from({ length: 22 }, (_, i) => [i * 0.019, 1.1 + i * 0.07] as const), 0.014), pass: [['bandpass', [[0, 2100], [0.42, 4200]], 2.4]] });
  pencil(k, t + 1.08, [[0, 0.6], [0.09, 0.9], [0.17, 0.6], [0.29, 0.8]], 1.6);
  stamp(k, t + 1.56, 0.9);
  return 1.85;
};

/** It's stopped rattling. */
const daisies: Sound = (k, t) => {
  for (let i = 0; i < 11; i++) struck(k, t + i * 0.066 + between(0, 0.015), about(980, 0.08), [[1, 0.5, 0.05], [2.4, 0.35, 0.03], [3.9, 0.2, 0.02]], i % 3 ? 0.55 : 0.9);
  splat(k, t + 0.78, 0.8);
  bubbles(k, t + 0.8, 3, 0.12, 0.3, 300);
  // Pop.
  for (const [i, note] of ['C5', 'E5', 'G5', 'A5', 'C6', 'E6'].entries()) {
    const at = 1.12 + i * 0.13;
    tone(k, t + at, { hz: [[0, 380 + i * 60], [0.035, 1000 + i * 130]], vol: [[0.003, 0.45], [0.05, 0]] });
    harp(k, t + at, pitch(note), 0.6, 0.42);
  }
  return 2.1;
};

/** A man in armour, and a sign with one thing to say. */
const giveWay: Sound = (k, t) => {
  for (const [at, hz] of [[0, 260], [0.2, 235], [0.4, 262]] as const) {
    clang(k, t + at, hz, 0.14, 0.42);
    thud(k, t + at, 0.4, 100);
  }
  // Out it comes.
  hiss(k, t + 0.72, { vol: [[0.2, 0.95], [0.34, 0]], pass: [['bandpass', [[0, 2600], [0.3, 7600]], 2.6]] });
  struck(k, t + 0.98, 2790, [[1, 0.4, 0.7], [1.51, 0.3, 0.5], [2.34, 0.2, 0.3]], 0.6);
  // The sign.
  for (const off of [1, 1.013]) struck(k, t + 1.48, 415 * off, [[1, 0.6, 0.6], [2.3, 0.45, 0.35], [3.7, 0.3, 0.2]], 0.42);
  return 2;
};

/** That isn't it either. */
const shyStreet: Sound = (k, t) => {
  const letters = (at: number, many: number) => {
    for (let i = 0; i < many; i++) knock(k, t + at + i * 0.035 + between(0, 0.01), between(1150, 1800), between(0.4, 0.8));
  };
  letters(0, 13);
  mouth(k, t + 0.62, { hz: [[0, 330], [0.08, 350], [0.3, 262]], vol: [[0.03, 0.7], [0.2, 0.6], [0.31, 0]], says: [[0, 'o'], [0.3, 'u']], size: 0.72, breath: 0.45, to: k.hall });
  letters(1, 17);
  mouth(k, t + 1.72, { hz: [[0, 300], [0.12, 280], [0.3, 330]], vol: [[0.03, 0.6], [0.2, 0.5], [0.31, 0]], says: [[0, 'm'], [0.3, 'm']], size: 0.72, breath: 0.45, to: k.hall });
  return 2.4;
};

/** Next. */
const swordStone: Sound = (k, t) => {
  mouth(k, t, { hz: [[0, 104], [0.6, 172], [0.92, 186]], vol: [[0.08, 0.45], [0.8, 0.7], [0.95, 0]], says: [[0, 'm'], [0.25, 'er'], [0.9, 'i']], breath: 0.25, shake: 2.6, to: judder(k, t, 0.95, 21, 0.4) });
  // It gave a bit. It's gone back.
  const wobbling: Points = [[0, 34], [0.7, 15]];
  for (const [hz, loud] of [[196, 0.7], [392, 0.42], [1046, 0.24]] as const) tone(k, t + 1, { wave: [1, 0.5, 0.6, 0.3], hz, wobble: [wobbling, [[0, 2.4], [0.8, 0.2]]], vol: [[0.003, loud], [0.85, 0]] });
  crowd(k, t + 1.18, { seconds: 0.65, loud: 0.6, says: ['a', 'o', 'u'], hz: 240, slide: -4, many: 6 });
  return 1.95;
};

/** That's the moustache. */
const potions: Sound = (k, t) => {
  tone(k, t, { hz: [[0, 260], [0.03, 900]], vol: [[0.002, 1], [0.05, 0]] });
  hiss(k, t + 0.01, { vol: [[0.002, 0.5], [0.05, 0]], pass: [['bandpass', 1700, 1]] });
  for (const [i, hz] of [250, 215, 185].entries()) tone(k, t + 0.3 + i * 0.2, { wave: [1, 0.3], hz: [[0, hz], [0.05, hz * 0.7], [0.15, hz * 1.5]], vol: [[0.015, 0.8], [0.16, 0]] });
  bubbles(k, t + 0.92, 14, 0.5, 0.42, 700);
  hiss(k, t + 0.92, { vol: [[0.06, 0.2], [0.6, 0]], pass: [['highpass', 5200]] });
  for (const [at, from] of [[1.42, 190], [1.6, 250]] as const) tone(k, t + at, { wave: [1, 0.6, 0.4, 0.25], hz: [[0, from], [0.05, from * 2.1], [0.34, from * 1.6]], wobble: [[[0, 32], [0.34, 15]], [[0, 4], [0.34, 0.4]]], vol: [[0.004, 0.45], [0.36, 0]] });
  return 2;
};

/** It's a very small sword. */
const chosen: Sound = (k, t) => {
  for (const [i, note] of ['D3', 'A3', 'D4', 'F#4', 'A4'].entries()) {
    const hz = pitch(note);
    for (const [to, loud] of [[k.out, 0.24], [k.hall, 0.5]] as const) mouth(k, t + i * 0.03, { hz, wobble: [5.4, 0.3], vol: [[0.3, loud], [0.95, loud * 1.1], [1.25, 0]], says: [[0, 'u'], [0.4, 'a'], [1.25, 'a']], size: i > 2 ? 0.85 : 1, breath: 0.3, to });
  }
  playLine(k, t, timpani, 'D3 . . . A2 . D3', 0.13, 0.6);
  // Tink.
  ding(k, t + 1.62, 3520, 0.35, 0.8);
  return 2;
};

/** She's doing it herself. The horse only does the walking. */
const lantern: Sound = (k, t) => {
  for (let i = 0; i < 4; i++) {
    const [hz, vowel] = i % 2 ? ([311, 'o'] as const) : ([415, 'i'] as const);
    mouth(k, t + i * 0.31, { hz: [[0, hz * 0.97], [0.05, hz]], vol: [[0.03, 0.9], [0.24, 0.75], [0.3, 0]], says: [[0, 'm'], [0.06, vowel], [0.28, vowel]], size: 0.85, breath: 0.12 });
  }
  for (const [i, hz] of [780, 560, 780].entries()) knock(k, t + 1.3 + i * 0.15, hz, 1.6);
  return 1.75;
};

/** He'd like a fanfare, and he'd like nobody to hear it. */
const king: Sound = (k, t) => {
  playLine({ ...k, out: through(k, t, [['lowpass', 1100], ['peaking', 700, 1, 5]]) }, t, brass, 'C4 . C4 C4 F4 . . A4', 0.1, 1);
  hiss(k, t + 0.92, { vol: [[0.05, 0.42], [0.36, 0.3], [0.52, 0]], pass: [['bandpass', 3300, 0.9]] });
  for (const at of [1.5, 1.62]) ding(k, t + at, 2637, 0.2, 0.5);
  return 1.85;
};

/** After you. No. After you. */
const guildMen: Sound = (k, t) => {
  ahem(k, t, 98, 1.1, 0.3);
  ahem(k, t + 0.58, 142, 1.2, 0.3);
  for (const [at, loud] of [[1.12, 0.7], [1.3, 0.85], [1.46, 1], [1.58, 1.1], [1.68, 1.2]] as const) stamp(k, t + at, loud);
  return 1.95;
};

/** It's come down to ask. It's never been down before. */
const gargoyle: Sound = (k, t) => {
  grind(k, t, 0.62, 0.9);
  thud(k, t + 0.7, 1.2, 60);
  for (const at of [0.72, 0.79, 0.88]) struck(k, t + at, about(760, 0.1), [[1, 0.4, 0.05], [2.3, 0.3, 0.03]]);
  // On the window.
  for (const at of [1.1, 1.24, 1.38]) struck(k, t + at, 1480, [[1, 0.6, 0.05], [2.6, 0.45, 0.04], [4.1, 0.2, 0.02]], 0.9);
  mouth(k, t + 1.5, { hz: [[0, 66], [0.15, 78], [0.5, 60]], vol: [[0.04, 1.1], [0.35, 0.9], [0.52, 0]], says: [[0, 'a'], [0.5, 'o']], size: 1.2, breath: 0.35, shake: 2, to: crunch(k, 2, level(k, 0.8)) });
  return 2.05;
};

/** One of them's hungry. It might be the cabbage. */
const cabbage: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.2, 0.08], [1.7, 0.08], [1.95, 0]], pass: [['bandpass', 800, 0.6]], to: judder(k, t, 1.95, 2.6, 0.6) });
  mouth(k, t, { hz: [[0, 330], [0.08, 372], [0.66, 318]], wobble: [9.5, 1.7], vol: [[0.02, 0.42], [0.55, 0.38], [0.68, 0]], says: [[0, 'm'], [0.05, 'e'], [0.66, 'a']], size: 0.74, breath: 0.14 });
  mouth(k, t + 0.74, { hz: [[0, 62], [0.5, 74]], vol: [[0.14, 1.3], [0.46, 1.2], [0.58, 0]], says: [[0, 'r'], [0.55, 'o']], size: 1.1, breath: 0.3, shake: 2.5, to: judder(k, t + 0.74, 0.6, 26, 0.8) });
  for (const [at, loud] of [[1.42, 1.9], [1.6, 1.5], [1.74, 1.3]] as const) hiss(k, t + at, { vol: knocks([[0, loud], [0.018, loud * 0.6], [0.034, loud * 0.8], [0.055, loud * 0.4]], 0.02), pass: [['bandpass', 1900, 0.8], ['highpass', 700]] });
  return 1.95;
};

/** It wasn't the horse. */
const brokenCart: Sound = (k, t) => {
  creak(k, t, 0.42, 1, 52);
  hiss(k, t + 0.44, { vol: knocks([[0, 1], [0.03, 0.7], [0.05, 0.9]], 0.05), pass: [['bandpass', 1300, 0.7]] });
  thud(k, t + 0.48, 1, 78);
  // The wheel, going on without them.
  for (const [at, loud] of settling(0.62, 0.15, 0.86, 0.75)) knock(k, t + at, about(215, 0.05), loud);
  mouth(k, t + 1.28, { hz: [[0, 640], [0.12, 900], [0.7, 360]], wobble: [11.5, [[0, 0.4], [0.3, 2.2], [0.7, 1.6]]], vol: [[0.04, 0.42], [0.4, 0.38], [0.72, 0]], says: [[0, 'i'], [0.3, 'e'], [0.7, 'er']], size: 0.95, breath: 0.3 });
  return 2.05;
};

/** For the ones that stop a car. */
export const FANTASY_SOUNDS = {
  frogs, pumpkin, breeze, wishForm, glitter, hex, youngDragon, twoProcessions, portal, trollBridge, broomKnot, deadMeeting, broomCheck, daisies, giveWay, shyStreet, swordStone, potions, chosen, king, lantern, guildMen, gargoyle, cabbage, brokenCart,
};

/* What's on the news */

/** Bring a hat. Bring a net. */
const frogfall: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.01, 0.8], [0.25, 0.4], [1.4, 0]], pass: [['lowpass', [[0, 2600], [1.4, 260]]], ['peaking', 300, 1, 8]] });
  for (let i = 0; i < 17; i++) splat(k, t + 0.35 + between(0, 1.5), between(0.25, 0.75));
  for (const [at, hz, loud] of [[0.62, 92, 0.9], [1.08, 138, 0.7], [1.34, 78, 1], [1.76, 118, 0.8]] as const) ribbit(k, t + at, hz, loud);
  return 2.15;
};

/** It's lightning, but it's got ideas. */
const spellstorm: Sound = (k, t) => {
  hiss(k, t, { vol: knocks([[0, 1], [0.04, 0.6], [0.07, 0.9]], 0.06), pass: [['highpass', 800]] });
  boom(k, t + 0.05, 1);
  for (const [at, from, to] of [[0.3, 900, 2100], [0.66, 1700, 420], [0.92, 500, 1300]] as const) spell(k, t + at, from, to, 0.26, 0.8);
  boom(k, t + 1.24, 0.8);
  // That was a lamp post.
  quack(k, t + 1.72, 300, 0.9);
  return 2.05;
};

/** It's going your way, for once. */
const tailwind: Sound = (k, t) => {
  for (const [hz, q, loud] of [[380, 3, 0.9], [820, 5, 0.6]] as const) hiss(k, t, { vol: [[0.6, loud], [1.3, loud * 0.8], [1.95, 0]], pass: [['bandpass', [[0, hz * 0.6], [0.7, hz * 1.7], [1.3, hz * 1.1], [1.95, hz * 0.6]], q]] });
  // Somebody's washing.
  hiss(k, t + 0.25, { vol: [[0.4, 0.3], [1.1, 0.26], [1.4, 0]], pass: [['bandpass', 1300, 0.7]], to: judder(k, t + 0.25, 1.4, [[0, 9], [0.8, 17], [1.4, 10]], 0.95, undefined, 'square') });
  // Somebody's hat.
  tone(k, t + 0.75, { wave: [1, 0.12], hz: [[0, 620], [0.45, 1650], [1.05, 880]], wobble: [7, 0.4], vol: [[0.1, 0.2], [0.8, 0.16], [1.1, 0]] });
  return 2.05;
};

/** One each. Terms apply. */
const wishes: Sound = (k, t) => {
  for (const [i, note] of ['G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5', 'C6', 'D6', 'E6', 'G6', 'A6'].entries()) for (const [to, loud] of [[k.out, 0.42], [k.hall, 0.36]] as const) harp({ ...k, out: to }, t + i * 0.065, pitch(note), 1, loud);
  sparkle(k, t + 0.5, 20, 1.1, 0.5);
  crowd(k, t + 0.75, { seconds: 0.8, loud: 0.5, says: ['u', 'o'], hz: 310, slide: 4, many: 7, size: 0.86 });
  ding(k, t + 1.62, 2093, 0.6, 0.7);
  return 2.15;
};

/** It'll be in the carpets until spring. */
const glitterhail: Sound = (k, t) => {
  sparkle(k, t, 60, 1.75, 0.8);
  for (let i = 0; i < 26; i++) hiss(k, t + between(0, 1.75), { vol: [[0.001, between(0.12, 0.4)], [0.02, 0]], pass: [['bandpass', between(2800, 6200), 2]] });
  hiss(k, t, { vol: [[0.4, 0.09], [1.5, 0.08], [1.95, 0]], pass: [['highpass', 6200]] });
  return 2;
};

/** Mostly administrative. */
const wizardsWar: Sound = (k, t) => {
  for (const [at, from, to] of [[0, 1500, 480], [0.3, 420, 1700], [0.55, 1900, 700], [0.78, 520, 2200]] as const) spell(k, t + at, from, to, 0.27, 0.85);
  boom(k, t + 1.08, 1);
  pencil(k, t + 1.5, [[0, 0.6], [0.08, 0.9], [0.17, 0.6]], 2);
  stamp(k, t + 1.84, 0.9);
  return 2.15;
};

/** Here it is. There goes a chimney. */
const dragon: Sound = (k, t) => {
  for (const [at, loud] of [[0, 1.4], [0.36, 2.1], [0.72, 2.8]] as const) flap(k, t + at, loud);
  for (const [to, loud] of [[k.out, 0.42], [k.hall, 0.3]] as const) mouth(k, t + 1.02, { hz: [[0, 92], [0.2, 138], [0.85, 66]], vol: [[0.06, loud], [0.55, loud * 0.9], [0.9, 0]], says: [[0, 'o'], [0.25, 'a'], [0.85, 'er']], size: 1.34, breath: 0.4, shake: 3.4, to: crunch(k, 2.5, to) });
  flames(k, t + 1.5, 0.75, 1.8);
  return 2.3;
};

/** Every one of them has got a drum. */
const guildsProcession: Sound = (k, t) => {
  playLine(k, t, brass, 'G4+C5 . G4+C5 G4+C5 C5+E5 - - . | A4+D5 . A4+D5 A4+D5 B4+G5 - - -', 0.115, 0.42);
  playLine(k, t, snare, 'X . x x X . x . | X . x x X x x x', 0.115, 0.42);
  playLine(k, t, timpani, 'C3 . . . G2 . . . | D3 . . . G2 . G2 .', 0.115, 0.5);
  for (let i = 0; i < 9; i++) for (let foot = 0; foot < 3; foot++) thud(k, t + i * 0.23 + between(0, 0.03), 0.2, between(110, 150));
  applause(k, t + 1.1, 5, 0.95, 0.35);
  return 2.1;
};

const portalNews: Sound = (k, t) => {
  whirl(k, t, 1.5, 1.1);
  sparkle(k, t + 0.6, 14, 1, 0.5);
  // Something's arrived.
  tone(k, t + 1.5, { hz: [[0, 180], [0.04, 760]], vol: [[0.003, 1], [0.07, 0]] });
  for (const to of [k.out, k.hall]) thud({ ...k, out: to }, t + 1.52, 0.7, 84);
  return 2;
};

/** What does he want? He'll have to get back to you. */
const trollStrike: Sound = (k, t) => {
  for (const [at, seconds] of [[0, 0.34], [0.52, 0.34], [1.04, 0.7]] as const) {
    mouth(k, t + at, { hz: [[0, 74], [0.08, 88], [seconds, 60]], vol: [[0.02, 1.4], [seconds * 0.7, 1.2], [seconds, 0]], says: [[0, 'a'], [seconds * 0.5, 'o'], [seconds, 'u']], size: 1.36, breath: 0.25, shake: 1.4 });
    hiss(k, t + at + seconds, { vol: [[0.002, 0.4], [0.04, 0]], pass: [['highpass', 2600]] });
    thud(k, t + at, 0.9, 58);
  }
  return 1.95;
};

/** You'll hear the bells first. Then the language. */
const broomJam: Sound = (k, t) => {
  for (const [at, loud] of [[0, 1.5], [0.18, 1.9], [0.4, 1.7]] as const) whoosh(k, t + at, 0.34, loud, 2600, 700);
  for (const [at, hz] of [[0.32, 640], [0.44, 760], [0.55, 590], [0.62, 820], [0.74, 700]] as const) knock(k, t + at, hz, 1.2);
  for (const at of [0.86, 0.94, 1.16, 1.24, 1.32]) ding(k, t + at, at > 1 ? 1976 : 2349, 0.4, 0.6);
  crowd(k, t + 1.02, { seconds: 0.95, loud: 0.75, says: ['o', 'e', 'a'], hz: 215, spread: 15, slide: 2, many: 9 });
  return 2.05;
};

/** They've all got their hands up. One of them's got somebody else's. */
const deadQuestions: Sound = (k, t) => {
  bell(k, t, 196, 1.5, 0.6);
  bones(k, t + 0.42, 7, 0.3, 0.55);
  // It goes up at the end.
  moan(k, t + 0.75, 88, 0.62, 0.9, 6, ['er', 'er', 'o']);
  moan(k, t + 1.36, 118, 0.72, 0.85, 7, ['m', 'a', 'i']);
  return 2.5;
};

/** Pull over. No. Down. */
const broomInspection: Sound = (k, t) => {
  whistle(k, t, 0.16, 1);
  whistle(k, t + 0.24, 0.48, 1);
  whoosh(k, t + 0.74, 0.5, 0.8, 3000, 900);
  swish(k, t + 1.12, 0.3, 0.9);
  knock(k, t + 1.44, 560, 0.7);
  stamp(k, t + 1.72, 0.85);
  return 2;
};

export const FANTASY_NEWS = { frogfall, spellstorm, tailwind, wishes, glitterhail, wizardsWar, dragon, guildsProcession, portal: portalNews, trollStrike, broomJam, deadQuestions, broomInspection };
