import { brass, harp, musicBox, pitch, pizzicato, playLine } from './band.ts';
import { stamp } from './future.ts';
import { hiss, judder, type Kit, knocks, mouth, type Points, type Sound, struck, through, tone, up, type Vowel, volume } from './kit.ts';
import { applause, bell, bubbles, clang, coins, crowd, ding, door, hoot, quack, splash, thud, whoosh } from './props.ts';

/**
 * What Eldritch City sounds like: what's in the road, and what's on the news. It's wet, it's a long way off and
 * it's in no hurry. Nothing in here jumps out at anybody. How it works is in `scenes.ts`.
 */

const between = (low: number, high: number) => low + Math.random() * (high - low);

const near = (k: Kit) => [[k.out, 1], [k.hall, 0.6]] as const;

/* What more than one of them needs */

/** Somebody's finger, round the top of a glass. */
export const bowed = (k: Kit, t: number, hz: number, seconds: number, loud: number): void => {
  for (const [to, share] of near(k)) for (const off of [-0.05, 0.06]) tone(k, t, { wave: [1, 0.04, 0.22, 0.02, 0.08], hz: up(hz, off), wobble: [4.6, 0.12], vol: [[seconds * 0.35, loud * share * 0.4], [seconds * 0.75, loud * share * 0.3], [seconds, 0]], to });
};

/** A long way out, and it's only asking. */
export const foghorn = (k: Kit, t: number, hz: number, seconds: number, loud: number): void => {
  for (const [to, share] of near(k)) {
    const bay = through(k, t, [['peaking', 420, 1.2, 8], ['lowpass', 1500]], to);
    for (const off of [0, 0.12, 7.03]) tone(k, t, { wave: [1, 0.8, 0.7, 0.5, 0.35, 0.2, 0.12], hz: [[0, up(hz, off - 0.7)], [0.16, up(hz, off)], [seconds * 0.85, up(hz, off)], [seconds, up(hz, off - 1.4)]], vol: [[0.12, loud * share * 0.34], [seconds * 0.8, loud * share * 0.3], [seconds, 0]], to: bay });
  }
};

/** Off the ceiling, into a bucket. Upside down, it's the other way round. */
export const drip = (k: Kit, t: number, loud: number, hz = 900, falls = true): void => {
  for (const [to, share] of near(k)) tone(k, t, { wave: [1, 0.1], hz: falls ? [[0, hz * 1.3], [0.03, hz * 0.8], [0.09, hz * 1.7]] : [[0, hz * 0.7], [0.12, hz * 2.4]], vol: [[0.004, loud * share], [0.1, 0]], to });
};

/** It comes up, it has a look, it goes back. */
export const wave = (k: Kit, t: number, seconds: number, loud: number): void => {
  hiss(k, t, { vol: [[seconds * 0.4, loud], [seconds * 0.55, loud * 0.6], [seconds, 0]], pass: [['bandpass', [[0, 420], [seconds * 0.42, 1900], [seconds, 700]], 0.5]] });
  hiss(k, t + seconds * 0.4, { vol: [[seconds * 0.12, loud * 0.35], [seconds * 0.6, 0]], pass: [['highpass', 3600]] });
};

/** Timber that's been wet for longer than it's been dry. */
const groaning = (k: Kit, t: number, seconds: number, loud: number, hz = 64): void =>
  tone(k, t, { wave: 'sawtooth', hz: [[0, hz * 0.8], [seconds * 0.55, hz * 1.4], [seconds, hz * 0.9]], shake: 2, vol: [[seconds * 0.2, loud * 0.8], [seconds * 0.8, loud * 0.6], [seconds, 0]], to: through(k, t, [['highpass', 340], ['peaking', 700, 3, 12], ['peaking', 1500, 3, 9], ['lowpass', 3000]]) });

const tap = (k: Kit, t: number, hz: number, loud: number): void => struck(k, t, hz, [[1, 0.7, 0.06], [2.3, 0.4, 0.03], [4.1, 0.2, 0.015]], loud);

/** Sheets of it. */
const paper = (k: Kit, t: number, seconds: number, loud: number, hz = 2600): void => {
  const many = Math.round(seconds * 26);
  hiss(k, t, { vol: knocks(Array.from({ length: many }, (_, i) => [(i / many) * seconds + between(0, 0.012), loud * between(0.35, 1)] as const), 0.03), pass: [['bandpass', hz, 0.7]] });
};

const pen = (k: Kit, t: number, strokes: Points, loud: number): void =>
  hiss(k, t, { vol: knocks(strokes.map(([at, hard]) => [at, hard * loud] as const), 0.08), pass: [['bandpass', 3900, 1.3]] });

/** Excuse me. */
const ahem = (k: Kit, t: number, hz: number, loud: number, breath = 0.4): void => {
  mouth(k, t, { hz: [[0, hz * 0.9], [0.1, hz * 0.8]], vol: [[0.01, loud], [0.05, loud * 0.5], [0.11, 0]], says: [[0, 'er'], [0.1, 'er']], breath, shake: 1.6 });
  mouth(k, t + 0.17, { hz: [[0, hz], [0.12, hz * 1.1], [0.32, hz * 0.84]], vol: [[0.015, loud], [0.2, loud * 0.7], [0.34, 0]], says: [[0, 'e'], [0.13, 'm'], [0.32, 'm']], breath, shake: 1.2 });
};

const shush = (k: Kit, t: number, seconds: number, loud: number): void =>
  hiss(k, t, { vol: [[0.05, loud], [seconds * 0.8, loud * 0.8], [seconds, 0]], pass: [['bandpass', 3100, 0.9], ['peaking', 5200, 1, 5]] });

/** Something with its mouth shut that knows the tune. */
const humming = (k: Kit, t: number, notes: string, gap: number, loud: number, size = 1.35): void => {
  for (const [i, note] of notes.split(' ').entries()) {
    if (note === '.') continue;
    const hz = pitch(note);
    for (const [to, share] of near(k)) mouth(k, t + i * gap, { hz: [[0, up(hz, -1)], [0.1, hz], [gap * 1.1, hz]], wobble: [4.2, 0.2], vol: [[0.1, loud * share], [gap * 0.85, loud * share * 0.85], [gap * 1.15, 0]], says: [[0, 'm'], [gap * 0.5, 'u'], [gap * 1.1, 'm']], size, breath: 0.12, to });
  }
};

/** One word, from the other side of something. */
const muffled = (k: Kit, t: number, hz: number, says: readonly Vowel[], seconds: number, loud: number): void => {
  const wall = through(k, t, [['lowpass', 720, 1], ['peaking', 380, 1.4, 6]], volume(k, t, [[0.02, loud], [seconds, loud], [seconds + 0.08, 0]]));
  for (const [i, vowel] of says.entries()) {
    const long = seconds / says.length;
    mouth(k, t + i * long, { hz: [[0, hz * (1 + i * 0.09)], [long, hz * (1.02 + i * 0.09)]], vol: [[0.03, 1.5], [long * 0.8, 1.2], [long, 0]], says: [[0, vowel], [long, 'er']], to: wall });
  }
};

const latch = (k: Kit, t: number, loud: number, hz = 1500): void => struck(k, t, hz, [[1, 0.5, 0.03], [2.2, 0.35, 0.02], [3.9, 0.2, 0.012]], loud);

/** Small brass things, on a rail. */
const jingle = (k: Kit, t: number, many: number, over: number, loud: number, low = 2100, high = 4600): void => {
  for (let i = 0; i < many; i++) struck(k, t + (i / many) * over + between(0, 0.03), between(low, high), [[1, 0.35, 0.08], [2.7, 0.18, 0.04]], loud * between(0.5, 1));
};

const doorbell = (k: Kit, t: number, loud: number, note = 'E5'): void => {
  ding(k, t, pitch(note), 0.9, loud);
  ding(k, t + 0.34, up(pitch(note), -4), 1, loud);
};

/** On a ladder. */
const rungs = (k: Kit, t: number, many: number, gap: number, loud: number, hz = 420): void => {
  for (let i = 0; i < many; i++) struck(k, t + i * gap, up(hz, i), [[1, 0.5, 0.12], [2.76, 0.35, 0.08], [5.4, 0.2, 0.04]], loud);
};

/* What's in the road */

/** A horn, a long way off. Two catches on a briefcase, a good deal nearer. */
const fogGuest: Sound = (k, t) => {
  foghorn(k, t, 98, 0.8, 0.9);
  hiss(k, t, { vol: [[0.5, 0.18], [1.5, 0.12], [2, 0]], pass: [['bandpass', 900, 0.5]] });
  latch(k, t + 0.95, 1);
  latch(k, t + 1.08, 1, 1650);
  ahem(k, t + 1.36, 122, 1.1, 0.9);
  return 1.95;
};

/** Two notes that are nearly one note. It's nice to have company. */
const twoMoons: Sound = (k, t) => {
  bowed(k, t, 523, 1.7, 0.45);
  bowed(k, t + 0.4, 540, 1.5, 0.45);
  // It's rolled up to the bonnet, and stopped very gently.
  hiss(k, t + 0.2, { vol: [[0.7, 1.4], [1, 0]], pass: [['lowpass', 900], ['peaking', 520, 1, 9]], to: judder(k, t + 0.2, 1.1, [[0, 5], [1, 2.4]], 0.7) });
  struck(k, t + 1.28, 196, [[1, 0.8, 0.5], [2.01, 0.5, 0.34], [3.02, 0.4, 0.26], [5.1, 0.2, 0.12]], 0.8);
  return 2;
};

/** All of it, going home. */
const rainUp: Sound = (k, t) => {
  for (let i = 0; i < 26; i++) drip(k, t + (i / 26) * 1.4 + between(0, 0.05), between(0.14, 0.4), 420 * 2 ** ((i / 26) * 1.5) * between(0.85, 1.2), false);
  // An umbrella. It opens downwards.
  hiss(k, t + 1.3, { vol: [[0.13, 0.9], [0.17, 0]], pass: [['bandpass', [[0, 600], [0.15, 1900]], 1]] });
  latch(k, t + 1.48, 0.7, 900);
  return 1.75;
};

/** Everything's lined up. Then somebody remembers that they don't remember. */
const starRobes: Sound = (k, t) => {
  for (const [i, note] of ['D5', 'A5', 'D6', 'F#6'].entries()) for (const [to, share] of near(k)) struck({ ...k, out: to }, t + i * 0.16, pitch(note), [[1, 0.6, 1.2], [2.76, 0.2, 0.5], [5.4, 0.08, 0.2]], 0.7 * share);
  crowd(k, t + 0.5, { seconds: 0.85, loud: 0.9, says: ['m', 'o', 'a'], hz: 165, spread: 12, slide: 2, many: 9, breath: 0.25, late: 0.05 });
  crowd(k, t + 1.42, { seconds: 0.42, loud: 0.75, says: ['er', 'm'], hz: 170, spread: 10, slide: 4, many: 6, breath: 0.4, late: 0.22 });
  return 2.1;
};

/** The sea's nowhere near here. They've all brought it with them. */
const greenBeach: Sound = (k, t) => {
  wave(k, t, 1.5, 0.5);
  playLine(k, t + 0.1, pizzicato, 'C4+G4 . E5 C4+G4 . E5 | F4+A4 . C5 G4+B4 . D5 | C4+G4+E5 . .', 0.105, 0.6);
  // Up goes the deckchair. Down goes the deckchair.
  for (const [at, hz, loud] of [[1.42, 640, 0.6], [1.52, 520, 0.7], [1.68, 300, 1]] as const) tap(k, t + at, hz, loud);
  thud(k, t + 1.7, 0.6, 105);
  return 1.95;
};

/** It's let itself in. It's having a look in your bag. */
const tideGuest: Sound = (k, t) => {
  wave(k, t, 0.9, 0.7);
  splash(k, t + 0.5, 0.4, 0.5);
  bubbles(k, t + 0.6, 8, 0.7, 0.45, 300);
  // The zip.
  tone(k, t + 1.18, { wave: 'sawtooth', hz: [[0, 190], [0.32, 620]], vol: [[0.02, 0.35], [0.3, 0.3], [0.34, 0]], to: through(k, t, [['bandpass', 2600, 0.8]]) });
  jingle(k, t + 1.56, 5, 0.22, 0.7);
  drip(k, t + 1.86, 0.7);
  return 2.05;
};

/** One big sheet, along the crease. Then the traffic, from upstairs. */
const streetFold: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.35, 0.8], [0.46, 0]], pass: [['bandpass', [[0, 500], [0.42, 2400]], 0.8]], to: judder(k, t, 0.5, 31, 0.5) });
  thud(k, t + 0.46, 0.9, 80);
  paper(k, t + 0.46, 0.3, 0.6, 1800);
  hoot({ ...k, out: k.hall }, t + 0.9, [587, 740], 0.14, 0.8);
  hoot({ ...k, out: k.hall }, t + 1.12, [587, 740], 0.3, 0.8);
  // The hat.
  whoosh(k, t + 1.3, 0.3, 0.5, 700, 1800);
  thud(k, t + 1.6, 0.4, 190);
  return 1.85;
};

/** The springs go first. Then it says what it came to say. */
const armchair: Sound = (k, t) => {
  for (const [at, hz, loud] of [[0, 170, 0.7], [0.12, 205, 0.5], [0.22, 150, 0.4]] as const) tone(k, t + at, { wave: [1, 0.5, 0.35, 0.2], hz: [[0, hz], [0.05, hz * 2.1], [0.5, hz * 1.7]], wobble: [[[0, 22], [0.5, 9]], [[0, 2.6], [0.5, 0.2]]], vol: [[0.004, loud * 0.6], [0.5, 0]] });
  mouth(k, t + 0.55, { hz: [[0, 88], [0.16, 104], [0.6, 70]], vol: [[0.05, 1.3], [0.4, 1.1], [0.62, 0]], says: [[0, 'm'], [0.12, 'o'], [0.4, 'er'], [0.6, 'm']], size: 1.3, breath: 0.3, shake: 1.4 });
  // It's kept the receipt.
  paper(k, t + 1.22, 0.24, 0.8, 3400);
  ding(k, t + 1.52, 1568, 0.5, 0.45);
  return 1.85;
};

/** It's on the chorus. */
const longThing: Sound = (k, t) => {
  for (const at of [0, 0.62, 1.24, 1.86]) {
    thud(k, t + at, 1, 92);
    hiss(k, t + at, { vol: [[0.12, 0.3], [0.5, 0]], pass: [['bandpass', [[0, 260], [0.4, 520]], 0.7]] });
  }
  // The far end of it's humming as well, and that's the part that gets out of a phone.
  humming(k, t + 0.05, 'E3 G3 A3 G3 E3 D3 E3', 0.31, 0.2);
  humming(k, t + 0.05, 'E4 G4 A4 G4 E4 D4 E4', 0.31, 0.26, 1);
  for (const at of [0.3, 0.92, 1.54]) tone(k, t + at, { wave: [1, 0.1], hz: 1180, vol: [[0.006, 0.2], [0.07, 0.2], [0.08, 0]] });
  return 2.4;
};

/** Both doors, all of the hangers, and nobody at the front. */
const wardrobeRace: Sound = (k, t) => {
  hoot({ ...k, out: k.hall }, t, [523], 0.4, 1.1);
  for (const [at, loud] of [[0.42, 0.8], [0.84, 0.9], [1.26, 1]] as const) {
    splash(k, t + at, loud * 0.45, 0.36);
    door(k, t + at + 0.06, loud * 0.5);
    jingle(k, t + at + 0.1, 5, 0.16, loud * 0.55, 1700, 3200);
  }
  crowd(k, t + 1.3, { seconds: 0.62, loud: 0.7, says: ['e', 'e', 'a'], hz: 270, slide: 3, many: 9, late: 0.1 });
  return 2;
};

/** That one was for the engine. */
const librarians: Sound = (k, t) => {
  shush(k, t, 0.5, 0.5);
  shush(k, t + 0.42, 0.42, 0.36);
  paper(k, t + 0.95, 0.42, 1.1, 2300);
  // Eighty years, one page at a time. This is the page.
  hiss(k, t + 1.34, { vol: [[0.09, 0.7], [0.2, 0]], pass: [['bandpass', [[0, 1300], [0.2, 3000]], 0.9]] });
  stamp(k, t + 1.64, 0.85);
  return 1.9;
};

const streetDoor: Sound = (k, t) => {
  doorbell(k, t, 0.8);
  muffled(k, t + 0.86, 158, ['i', 'o', 'e'], 0.5, 0.26);
  latch(k, t + 1.42, 0.9, 800);
  groaning(k, t + 1.46, 0.5, 0.7, 88);
  return 2;
};

/** Up he goes. One. Two. And the one on yours says something. */
const roofCount: Sound = (k, t) => {
  rungs(k, t, 5, 0.12, 0.6);
  for (const at of [0.74, 0.96, 1.18]) latch(k, t + at, 1, 2400);
  mouth(k, t + 1.4, { hz: [[0, 240], [0.18, 260], [0.42, 400]], vol: [[0.05, 0.45], [0.3, 0.4], [0.44, 0]], says: [[0, 'm'], [0.2, 'u'], [0.42, 'm']], size: 0.8, breath: 0.2 });
  return 1.9;
};

/** It isn't talking to you. */
const greenDuck: Sound = (k, t) => {
  thud(k, t, 0.5, 160);
  quack(k, t + 0.14, 300, 1);
  bowed(k, t + 0.4, 1175, 1.3, 0.34);
  bowed(k, t + 0.55, 1244, 1.2, 0.3);
  // Just behind you.
  quack({ ...k, out: k.hall }, t + 1.5, 285, 1);
  return 1.95;
};

/** Curtains, a brush, and somebody whistling so that you'll know that he's only painting. */
const nothingToSee: Sound = (k, t) => {
  for (const [at, loud] of [[0, 0.8], [0.13, 0.6], [0.31, 0.7]] as const) jingle(k, t + at, 7, 0.13, loud * 0.6, 1500, 2700);
  for (const at of [0.62, 0.86, 1.1]) hiss(k, t + at, { vol: [[0.08, 0.55], [0.21, 0]], pass: [['bandpass', at === 0.86 ? 1500 : 1900, 0.8]] });
  for (const [i, note] of ['G5', 'E5', 'G5', 'A5', 'G5'].entries()) tone(k, t + 0.72 + i * 0.21, { wave: [1, 0.04], hz: [[0, up(pitch(note), -0.8)], [0.05, pitch(note)], [0.19, pitch(note)]], wobble: [6, 0.2], vol: [[0.03, 0.22], [0.15, 0.2], [0.2, 0]] });
  return 1.85;
};

/** There. And there. And there. */
const lowTidePlumber: Sound = (k, t) => {
  for (const [at, hz] of [[0, 820], [0.2, 1040], [0.36, 700], [0.5, 930]] as const) drip(k, t + at, 0.8, hz);
  clang(k, t + 0.72, 260, 0.4, 0.45);
  clang(k, t + 0.94, 290, 0.35, 0.4);
  // It's the whole city.
  hiss(k, t + 1.12, { vol: [[0.1, 0.6], [0.6, 0.35], [0.75, 0]], pass: [['bandpass', [[0, 500], [0.7, 260]], 1.4]], to: judder(k, t + 1.12, 0.8, [[0, 11], [0.75, 5]], 0.9) });
  bubbles(k, t + 1.2, 7, 0.6, 0.6, 260);
  return 2;
};

/** Sign here. You didn't. */
const noSuchForm: Sound = (k, t) => {
  for (const at of [0, 0.19, 0.38, 0.57]) tap(k, t + at, 760, 0.55);
  paper(k, t + 0.74, 0.18, 0.7, 3000);
  // Out goes your name.
  tone(k, t + 1, { wave: [1, 0.3, 0.15], hz: [[0, 1700], [0.12, 2100], [0.34, 1850]], shake: 1.4, vol: [[0.02, 0.16], [0.3, 0.14], [0.34, 0]] });
  hiss(k, t + 1, { vol: [[0.02, 0.4], [0.3, 0.35], [0.35, 0]], pass: [['bandpass', 2800, 1.2]] });
  stamp(k, t + 1.5, 0.9);
  return 1.75;
};

/** Two knuckles, and then a tray with a little weather on it. */
const swapTray: Sound = (k, t) => {
  tap(k, t, 1250, 0.8);
  tap(k, t + 0.15, 1250, 0.9);
  jingle(k, t + 0.4, 9, 0.4, 0.6, 1300, 3800);
  // It's only small.
  hiss(k, t + 0.86, { vol: [[0.02, 0.7], [0.12, 0.3], [0.25, 0.45], [0.6, 0]], pass: [['bandpass', [[0, 900], [0.6, 380]], 0.9]] });
  for (const [i, note] of ['B5', 'F6', 'E6'].entries()) musicBox(k, t + 1.3 + i * 0.13, pitch(note), 0.4, 0.45);
  return 1.95;
};

/** All hands on deck. There's a hedge. */
const inlandShip: Sound = (k, t) => {
  foghorn(k, t, 116, 0.75, 1);
  groaning(k, t + 0.55, 0.8, 0.8, 52);
  bell(k, t + 1.05, 880, 0.6, 0.6);
  bell(k, t + 1.25, 880, 0.8, 0.6);
  paper(k, t + 1.5, 0.4, 0.45, 3400);
  return 2.1;
};

/** That's one arm. */
const curtainPerson: Sound = (k, t) => {
  jingle(k, t, 8, 0.24, 0.6, 1500, 2700);
  mouth(k, t + 0.34, { hz: [[0, 520], [0.1, 640], [0.3, 470]], vol: [[0.03, 0.7], [0.2, 0.55], [0.3, 0]], says: [[0, 'o'], [0.3, 'u']], size: 0.6, breath: 0.35 });
  hiss(k, t + 0.68, { vol: [[0.05, 0.6], [0.8, 0.5], [0.9, 0]], pass: [['bandpass', [[0, 1500], [0.85, 3600]], 1.4]], to: judder(k, t + 0.68, 0.95, [[0, 13], [0.85, 46]], 0.9) });
  // It's come to the end of the reel.
  tone(k, t + 1.58, { wave: [1, 0.3], hz: [[0, 700], [0.05, 1150], [0.12, 980]], vol: [[0.004, 0.45], [0.14, 0]] });
  return 1.8;
};

/** They never stop going up. He isn't any higher. */
const endlessStairs: Sound = (k, t) => {
  for (let i = 0; i < 12; i++) {
    const at = i * 0.15;
    for (const octave of [0, 1, 2, 3]) {
      const place = octave + (i % 6) / 6;
      const loud = Math.sin((place / 4) * Math.PI) ** 2;
      if (loud > 0.02) struck(k, t + at, 165 * 2 ** place, [[1, 0.7, 0.16], [2.7, 0.2, 0.06]], loud * 0.55);
    }
    thud(k, t + at, 0.28, 128);
  }
  for (const at of [1.1, 1.5]) hiss(k, t + at, { vol: [[0.13, 0.45], [0.32, 0]], pass: [['bandpass', [[0, 1300], [0.3, 700]], 1.2]] });
  return 1.95;
};

/** Name. Old name. New name. Here it comes. */
const changeForm: Sound = (k, t) => {
  pen(k, t, [[0, 0.6], [0.09, 0.8], [0.17, 0.5], [0.27, 0.9], [0.4, 0.6], [0.48, 0.8]], 1.4);
  ding(k, t + 0.72, 1319, 0.6, 0.4);
  wave(k, t + 0.62, 1.1, 0.7);
  bubbles(k, t + 0.8, 9, 0.7, 0.45, 340);
  // One of them's got shoes on.
  tap(k, t + 1.5, 1100, 0.7);
  splash(k, t + 1.66, 0.4, 0.24);
  stamp(k, t + 1.92, 0.8);
  return 2.15;
};

/** Round, and past the sign, and round, and past the sign. */
const noStopping: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.1, 0.22], [1.7, 0.2], [2, 0]], pass: [['bandpass', 2600, 0.5]] });
  for (const [at, loud] of [[0, 0.7], [0.56, 0.75], [1.12, 0.8]] as const) whoosh(k, t + at, 0.56, loud, 340, 1250);
  tone(k, t, { wave: [1, 0.3, 0.2, 0.1], hz: 262, wobble: [1.8, 3], vol: [[0.1, 0.24], [1.5, 0.22], [1.72, 0]] });
  mouth(k, t + 1.62, { hz: [[0, 74], [0.1, 88], [0.34, 80]], vol: [[0.04, 0.6], [0.24, 0.5], [0.36, 0]], says: [[0, 'm'], [0.2, 'm']], size: 1.34, breath: 0.2 });
  return 2.05;
};

/** Chalk, and then a class of three. One of them's got a question. No, it hasn't. */
const fieldWork: Sound = (k, t) => {
  pen(k, t, [[0, 0.9], [0.13, 0.7], [0.22, 1], [0.42, 0.6], [0.49, 0.9]], 1.3);
  // “Why?”
  for (const at of [0.74, 0.86]) tap(k, t + at, 1750, 0.8);
  bubbles(k, t + 1.08, 3, 0.2, 0.7, 420);
  bubbles(k, t + 1.42, 1, 0.06, 0.7, 640);
  ahem(k, t + 1.6, 150, 0.8, 0.25);
  return 2.1;
};

/** Knock knock. She heard. */
const bootKnock: Sound = (k, t) => {
  for (const [at, loud] of [[0, 0.8], [0.19, 0.9], [0.78, 0.9], [0.97, 1]] as const) {
    thud(k, t + at, loud * 0.8, 128);
    struck(k, t + at, 310, [[1, 0.5, 0.09], [1.7, 0.35, 0.06], [2.9, 0.2, 0.03]], loud);
  }
  // It's the third one today.
  mouth(k, t + 1.24, { hz: [[0, 196], [0.12, 204], [0.55, 142]], vol: [[0.08, 0.55], [0.3, 0.4], [0.58, 0]], says: [[0, 'a'], [0.3, 'er'], [0.56, 'u']], breath: 0.75, size: 0.92 });
  for (const at of [1.78, 1.86]) pen(k, t + at, [[0, 1]], 1.4);
  return 2.1;
};

/** Forty pages, and the road does as it's told. Then something with a beak says so. */
const shortWay: Sound = (k, t) => {
  paper(k, t, 0.4, 0.8, 3000);
  pen(k, t + 0.42, [[0, 0.8], [0.1, 1], [0.24, 0.7]], 1.3);
  for (const [i, note] of ['A5', 'C#6', 'F6', 'A6'].entries()) musicBox(k, t + 0.72 + i * 0.09, pitch(note), 0.5, 0.42);
  whoosh(k, t + 0.86, 0.5, 0.8, 420, 2600);
  thud(k, t + 1.34, 0.6, 96);
  for (const [at, hz] of [[1.56, 270], [1.76, 240]] as const) mouth(k, t + at, { hz: [[0, hz], [0.05, hz * 1.3], [0.16, hz * 0.8]], vol: [[0.012, 0.8], [0.1, 0.5], [0.17, 0]], says: [[0, 'e'], [0.16, 'a']], size: 0.66, breath: 0.5, shake: 3 });
  return 2.05;
};

/** One, two, and. It moved! Tea. */
const moonRope: Sound = (k, t) => {
  tone(k, t, { wave: [1, 0.1], hz: 2080, wobble: [31, 0.8], vol: [[0.012, 0.28], [0.2, 0.24], [0.24, 0]] });
  for (const at of [0.34, 0.86]) {
    crowd(k, t + at, { seconds: 0.4, loud: 0.8, says: ['i', 'e', 'o'], hz: 178, slide: 3, many: 9, late: 0.04 });
    groaning(k, t + at + 0.08, 0.42, 0.8, at > 0.5 ? 84 : 70);
  }
  // From a long way up. It's only surprised.
  for (const [to, share] of near(k)) mouth({ ...k, out: to }, t + 1.4, { hz: [[0, 92], [0.16, 150], [0.5, 112]], vol: [[0.06, 0.9 * share], [0.35, 0.7 * share], [0.55, 0]], says: [[0, 'u'], [0.2, 'o'], [0.5, 'u']], size: 1.4, breath: 0.16 });
  for (const at of [1.72, 1.86]) ding(k, t + at, 2350, 0.3, 0.3);
  return 2.15;
};

export const ELDRITCH_SOUNDS = {
  fogGuest, twoMoons, rainUp, starRobes, greenBeach, tideGuest, streetFold, armchair, longThing, wardrobeRace, librarians, streetDoor, roofCount, greenDuck, nothingToSee,
  lowTidePlumber, noSuchForm, swapTray, inlandShip, curtainPerson, endlessStairs, changeForm, noStopping, fieldWork, bootKnock, shortWay, moonRope,
};

/* What's on the news */

/** Mind the gap. It isn't there. */
const visitingFog: Sound = (k, t) => {
  foghorn(k, t, 98, 0.75, 0.9);
  foghorn(k, t + 0.95, 82, 1, 0.7);
  // It's brought a case with wheels on.
  hiss(k, t + 0.5, { vol: [[0.3, 0.35], [1.1, 0.3], [1.4, 0]], pass: [['bandpass', 1300, 0.8]], to: judder(k, t + 0.5, 1.5, 12, 0.8) });
  return 2.1;
};

const secondMoon: Sound = (k, t) => {
  bowed(k, t, 392, 1.6, 0.7);
  bowed(k, t + 0.55, 587, 1.5, 0.7);
  for (const [i, note] of ['D6', 'A6'].entries()) for (const to of [k.out, k.hall]) harp({ ...k, out: to }, t + 0.7 + i * 0.16, pitch(note), 1, 0.4);
  return 2.1;
};

const risingRain: Sound = (k, t) => {
  // A roll of thunder, handed back.
  hiss(k, t, { vol: [[0.9, 0.8], [0.98, 0]], pass: [['lowpass', [[0, 260], [0.95, 2600]]], ['peaking', 340, 1, 7]] });
  for (let i = 0; i < 24; i++) drip(k, t + 0.7 + (i / 24) * 1.1 + between(0, 0.04), between(0.18, 0.45), 460 * 2 ** ((i / 24) * 1.5) * between(0.85, 1.2), false);
  return 2;
};

/** Click. That's them in. */
const starsRight: Sound = (k, t) => {
  for (const [i, note] of ['A5', 'E6', 'C#6', 'A6', 'E7'].entries()) for (const [to, share] of near(k)) struck({ ...k, out: to }, t + i * 0.14, pitch(note), [[1, 0.6, 1.1], [2.76, 0.2, 0.45]], 0.6 * share);
  latch(k, t + 0.86, 1.1, 620);
  humming(k, t + 0.95, 'A2 E3', 0.45, 0.6, 1.2);
  return 2;
};

/** The weather for the time of year, in a different colour. */
const greenSun: Sound = (k, t) => {
  playLine(k, t, pizzicato, 'C4+G4 . E5 C4+G4 . E5 | F4+A4 . C5 G4+B4 . D5 | C4+G4+E5 . . . . .', 0.115, 0.55);
  bowed(k, t + 0.5, 740, 1.3, 0.35);
  wave(k, t + 0.7, 1.2, 0.35);
  return 1.95;
};

/** There's somebody at the door, and it's the sea. */
const highTide: Sound = (k, t) => {
  doorbell(k, t, 0.6, 'G5');
  wave(k, t + 0.45, 1.6, 0.9);
  splash(k, t + 1.05, 0.5, 0.7);
  bubbles(k, t + 1.3, 8, 0.6, 0.75, 460);
  return 2.15;
};

const refolded: Sound = (k, t) => {
  paper(k, t, 0.5, 0.9, 2100);
  for (const [at, hz] of [[0.52, 90], [0.8, 104], [1.08, 82]] as const) {
    hiss(k, t + at, { vol: [[0.14, 0.7], [0.18, 0]], pass: [['bandpass', [[0, 700], [0.16, 2400]], 0.9]] });
    thud(k, t + at + 0.17, 0.6, hz);
  }
  // Which way up?
  ahem(k, t + 1.42, 170, 0.7);
  return 1.9;
};

/** They'd all like to speak to the manager. */
const returnsDay: Sound = (k, t) => {
  for (const at of [0, 0.2, 0.4]) ding(k, t + at, 1760, 0.35, 0.5);
  crowd(k, t + 0.4, { seconds: 1.1, loud: 0.65, says: ['er', 'o', 'a', 'er'], hz: 150, spread: 12, many: 9, breath: 0.3, late: 0.3, size: 1.15 });
  for (const at of [0.7, 1.05, 1.32]) thud(k, t + at, 0.4, 130);
  latch(k, t + 1.55, 1, 900);
  coins(k, t + 1.6, 6, 0.3, 0.6);
  return 2;
};

const longThingNews: Sound = (k, t) => {
  humming(k, t, 'E3 G3 A3 G3 E3', 0.36, 0.2);
  humming(k, t, 'E4 G4 A4 G4 E4', 0.36, 0.26, 1);
  for (const at of [0, 0.72, 1.44]) thud(k, t + at, 1, 92);
  ding(k, t + 1.8, 988, 0.4, 0.35);
  return 2.1;
};

/** They're off. They're not boats. */
const regatta: Sound = (k, t) => {
  brass(k, t, pitch('G4'), 0.14, 0.7);
  brass(k, t + 0.2, pitch('C5'), 0.42, 0.7);
  for (const at of [0.62, 0.84, 1.08]) splash(k, t + at, 0.45, 0.4);
  door(k, t + 0.95, 0.45);
  crowd(k, t + 0.9, { seconds: 1, loud: 0.75, says: ['e', 'a', 'a'], hz: 260, slide: 2, many: 11, late: 0.15 });
  applause(k, t + 1.1, 6, 0.95, 0.4);
  return 2.1;
};

const bookCollection: Sound = (k, t) => {
  for (const [at, seconds, loud] of [[0, 0.42, 0.45], [0.3, 0.36, 0.3], [0.52, 0.5, 0.36]] as const) shush(k, t + at, seconds, loud);
  paper(k, t + 1.05, 0.4, 1, 2300);
  for (const at of [1.5, 1.7]) stamp(k, t + at, 0.7);
  return 1.95;
};

/** Come in. Oh. Come in. Oh. */
const wrongDoors: Sound = (k, t) => {
  for (const [at, note] of [[0, 'E5'], [0.62, 'G5'], [1.24, 'C5']] as const) {
    ding(k, t + at, pitch(note), 0.6, 0.6);
    latch(k, t + at + 0.2, 0.8, 800);
    door(k, t + at + 0.36, 0.7);
  }
  return 1.95;
};

const roofCountNews: Sound = (k, t) => {
  rungs(k, t, 6, 0.11, 0.65);
  for (const at of [0.8, 0.98, 1.16, 1.34]) latch(k, t + at, 1.1, 2400);
  // It's not on the list.
  for (const [at, hz] of [[1.5, 250], [1.66, 330]] as const) mouth(k, t + at, { hz: [[0, hz * 0.9], [0.1, hz], [0.2, hz * 1.1]], vol: [[0.03, 0.45], [0.15, 0.4], [0.22, 0]], says: [[0, 'u'], [0.2, 'u']], size: 0.8, breath: 0.25 });
  return 1.95;
};

export const ELDRITCH_NEWS = { visitingFog, secondMoon, risingRain, starsRight, greenSun, highTide, refolded, returnsDay, longThing: longThingNews, regatta, bookCollection, wrongDoors, roofCount: roofCountNews };

/* What the drivers have got */

/** Reception, and then whatever was under reception. */
export const evelynHorn: Sound = (k, t) => {
  ding(k, t, 2093, 0.7, 0.55);
  hoot(k, t + 0.22, [294, 370], 0.2, 0.32);
  bubbles(k, t + 0.52, 7, 0.4, 0.55, 280);
  return 1.05;
};

/** He was told to sound the horn. He's got hold of it, and he's being gentle. */
export const gloopkinsHorn: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.1, 0.5], [0.2, 0]], pass: [['bandpass', [[0, 420], [0.2, 900]], 1.2]] });
  mouth(k, t + 0.14, { hz: [[0, 118], [0.09, 156], [0.42, 148], [0.6, 196]], wobble: [5, 0.3], vol: [[0.05, 1], [0.45, 0.9], [0.62, 0]], says: [[0, 'm'], [0.07, 'o'], [0.42, 'o'], [0.6, 'm']], size: 1.3, breath: 0.12 });
  bubbles(k, t + 0.74, 2, 0.12, 0.6, 210);
  return 1;
};

/** For the tune he does himself: all of the parts, and he's shy about the high one. */
export const gloop = (k: Kit, t: number, hz: number, seconds: number, loud: number): void => {
  tone(k, t, { wave: [1, 0.45, 0.2, 0.08], hz: [[0, hz * 0.72], [0.07, hz * 1.12], [0.16, hz], [seconds, hz * 0.97]], vol: [[0.02, loud * 0.8], [Math.min(0.3, seconds), loud * 0.35], [seconds + 0.06, 0]] });
  tone(k, t, { hz: [[0, hz * 1.5], [0.06, hz * 3.6]], vol: [[0.006, loud * 0.35], [0.07, 0]] });
};
