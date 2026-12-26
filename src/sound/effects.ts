import { brass, chip, cymbal, flute, harp, kazoo, keys, kick, musicBox, pitch, playLine, snare, strings, timpani, tom, tuba } from './band.ts';
import { FEEL } from '../feel.ts';
import { pursued } from './inspector.ts';
import { about, crunch, hiss, judder, knocks, level, mouth, type Points, type Sound, struck, through, tone, up, volume } from './kit.ts';
import { fanfare, flatFanfare } from './march.ts';
import { applause, bubbles, clang, coins, crowd, ding, door, engine, glass, hoot, hubcap, raspberry, settling, shutter, skid, thud } from './props.ts';

/** What the app does, how a roll went, and how the day's going. `n` is explained where it's used. */

/* The app */

const tap: Sound = (k, t) => {
  struck(k, t, about(640), [[1, 0.5, 0.05], [2.76, 0.3, 0.03]]);
  return 0.06;
};

/** `n` is semitones: the more you offer, the higher it goes. */
const pip: Sound = (k, t, n = 0) => {
  tone(k, t, { wave: [1, 0.35, 0.2, 0.1], hz: up(392, n), vol: [[0.004, 0.4], [0.075, 0]] });
  return 0.09;
};

/** A nice corporate chime, and then the cab turns up. */
const logo: Sound = (k, t) => {
  for (const [i, note] of ['G4', 'C5', 'E5', 'G5'].entries()) {
    keys(k, t + i * 0.13, pitch(note), 0.9, 0.4);
    musicBox({ ...k, out: k.hall }, t + i * 0.13, pitch(note) * 2, 1, 0.16);
  }
  hoot(k, t + 0.72, [up(pitch('B4'), 0.45), up(pitch('D5'), 0.3)], 0.11, 0.5);
  hoot(k, t + 0.92, [up(pitch('B4'), 0.45), up(pitch('D5'), 0.3)], 0.3, 0.55);
  return 1.7;
};

/** An old flash, and then it warming up for the next poor soul. */
const photo: Sound = (k, t) => {
  shutter(k, t, 1);
  hiss(k, t + 0.02, { vol: [[0.003, 0.7], [0.16, 0]], pass: [['lowpass', [[0, 7000], [0.16, 900]]]] });
  tone(k, t + 0.1, { hz: [[0, 1100], [0.45, 4600]], vol: [[0.05, 0.07], [0.35, 0.05], [0.5, 0]] });
  return 0.45;
};

/** Two fingers, the way they do it in films. */
const whistle: Sound = (k, t) => {
  const blow = (at: number, hz: Points, vol: Points) => {
    tone(k, t + at, { wave: [1, 0.1, 0.03], hz, vol });
    hiss(k, t + at, { vol: vol.map(([when, value]) => [when, value * 0.3]), pass: [['bandpass', hz, 6]] });
  };
  blow(0, [[0, 1500], [0.05, 2350], [0.13, 2700]], [[0.02, 0.5], [0.11, 0.45], [0.14, 0]]);
  blow(0.19, [[0, 1700], [0.07, 2900], [0.3, 3150], [0.42, 2100]], [[0.02, 0.6], [0.32, 0.6], [0.43, 0]]);
  return 0.64;
};

const shuffle: Sound = (k, t) => {
  const run = (cards: number, from: number, seconds: number, loud: (share: number) => number) =>
    [...Array(cards)].map((_, i) => [from + ((i + Math.random() * 0.6) / cards) * seconds, loud(i / cards) * about(1, 0.35)] as const);
  hiss(k, t, { vol: knocks(run(44, 0, 0.42, (share) => 0.25 + share * 0.45), 0.012), pass: [['highpass', 1100], ['peaking', 3300, 0.9, 8]] });
  hiss(k, t, { vol: knocks(run(38, 0.52, 0.22, (share) => 0.5 - share * 0.3), 0.01), pass: [['highpass', 900], ['peaking', [[0, 4200], [0.5, 4200], [0.74, 1900]], 1, 9]] });
  thud(k, t + 0.84, 0.35, 180);
  return 1;
};

/** Knocking-off time. */
const shift: Sound = (k, t) => {
  const vol: Points = [[0.09, 0.3], [0.75, 0.3], [0.95, 0]];
  for (const hz of [466, 554, 698]) tone(k, t, { wave: [1, 0.4, 0.5, 0.15, 0.2, 0.1], hz: [[0, up(hz, -4)], [0.12, hz], [0.72, hz], [0.95, up(hz, -5)]], vol, wobble: [7, 0.12] });
  hiss(k, t, { vol: [[0.05, 0.35], [0.75, 0.2], [1.05, 0]], pass: [['bandpass', 3200, 0.8]] });
  return 1.05;
};

/** `n` is how much money, near enough. */
const kaching: Sound = (k, t, n = 10) => {
  // Key, ratchet, bell, drawer, and the drawer finding out how long it is.
  thud(k, t, 0.4, 170);
  hiss(k, t, { vol: knocks([[0, 0.8], [0.03, 0.4], [0.048, 0.45], [0.066, 0.5], [0.084, 0.8]], 0.022), pass: [['highpass', 700], ['peaking', 2300, 1, 9]] });
  ding(k, t + 0.1, 2217, 1.1, 0.7);
  ding(k, t + 0.1, 2230, 0.9, 0.3);
  ding(k, t + 0.104, 3322, 0.6, 0.35);
  hiss(k, t + 0.13, { vol: [[0.04, 0.2], [0.2, 0.26], [0.23, 0]], pass: [['bandpass', [[0, 700], [0.22, 1600]], 1.1]] });
  coins(k, t + 0.16, 4, 0.2, 0.35);
  thud(k, t + 0.35, 0.45, 140);
  coins(k, t + 0.355, Math.max(4, Math.min(12, Math.round(n / 2))), 0.2, 0.6);
  return 1.1;
};

const coin: Sound = (k, t) => {
  const hz = about(3350);
  const drop = [[0, 0.7], [0.17, 0.5], [0.29, 0.38], ...settling(0.38, 0.062, 0.86, 0.3)] as const;
  for (const [at, hard] of drop) struck(k, t + at, hz, [[1, 0.5, 0.15], [1.48, 0.4, 0.1], [2.1, 0.25, 0.06], [2.6, 0.15, 0.04]], hard);
  return 0.95;
};

/** Wrong. */
const buzzer: Sound = (k, t) => {
  const box = through(k, t, [['lowpass', 2600], ['peaking', 950, 1, 7]]);
  for (const hz of [98, 103.5, 147]) tone(k, t, { wave: 'square', hz, vol: [[0.008, 0.3], [0.46, 0.3], [0.5, 0]], to: box });
  return 0.5;
};

const drivesOff: Sound = (k, t) => {
  skid(k, t, 0.56, 0.09, 711);
  engine(k, t, { revs: [[0, 43], [0.85, 220], [0.95, 187], [1.62, 113]], vol: [[0.03, 0.5], [0.85, 0.5], [1.62, 0]] });
  return 1.65;
};

/** Gone. Round on the spot, flat out the other way, and two notes to say that's that. */
const bolt: Sound = (k, t) => {
  skid(k, t, 0.45, 0.3, 900);
  engine(k, t + 0.12, { revs: [[0, 50], [0.55, 210], [1.1, 260]], vol: [[0.03, 0.6], [0.55, 0.55], [1.15, 0]], top: [[0, 4700], [1.15, 900]] });
  for (const [at, hz, long] of [[0.95, 233, 0.22], [1.2, 156, 0.55]] as const) {
    tone(k, t + at, { wave: 'sawtooth', hz: [[0, hz], [long, hz * 0.9]], vol: [[0.02, 0.3], [long * 0.8, 0.24], [long, 0]], to: through(k, t + at, [['lowpass', 900]]) });
  }
  return 1.8;
};

const engineStart: Sound = (k, t) => {
  // Three goes and a cough, like every taxi.
  const heave: Points = [0.02, 0.13, 0.24, 0.35, 0.46].flatMap((at) => [[at, 0.12], [at + 0.035, 0.5], [at + 0.1, 0.12]] as const);
  const starter = judder(k, t, 0.6, 9.1, 0.7, through(k, t, [['bandpass', 900, 0.6]]));
  tone(k, t, { wave: 'sawtooth', hz: [[0, 150], [0.57, 172]], wobble: [9.1, 1.4], vol: [...heave, [0.6, 0]], to: starter });
  hiss(k, t, { vol: [...heave, [0.6, 0]].map(([at, loud]) => [at as number, (loud as number) * 0.7] as const), pass: [['bandpass', 1700, 0.8]] });
  engine(k, t + 0.56, { revs: [[0, 30], [0.05, 60], [0.28, 125], [0.75, 48], [1.3, 34]], vol: [[0.05, 0.65], [0.3, 0.6], [0.8, 0.36], [1.3, 0]], top: [[0, 4500], [1.3, 1500]] });
  return 1.9;
};

const cardoor: Sound = (k, t) => {
  door(k, t, 0.9);
  return 0.25;
};

/** Something's about to happen, and the driver's seen it first. It's as long as the warning is. */
const squeal: Sound = (k, t) => {
  skid(k, t, FEEL.brakes.warning, 0.4, about(840));
  return FEEL.brakes.warning;
};

/** Paper, and not carefully. */
const rip: Sound = (k, t) => {
  const threads = [...Array(75)].map((_, i) => [(i + Math.random() * 0.8) * 0.0052, (0.3 + Math.random() * 0.7) * Math.min(1, 0.4 + i / 30)] as const);
  hiss(k, t, { vol: knocks(threads, 0.02), pass: [['highpass', 1400], ['peaking', [[0, 2600], [0.4, 5200]], 0.8, 8]] });
  return 0.42;
};

/** Cabin crew, take your seats. */
const bingbong: Sound = (k, t) => {
  const cabin = through(k, t, [['highpass', 300], ['lowpass', 3800]]);
  for (const [at, note] of [[0, 'G5'], [0.42, 'Eb5']] as const) {
    tone(k, t + at, { wave: [1, 0.25, 0.12, 0.05], hz: pitch(note), vol: [[0.005, 0.55], [1, 0]], to: cabin });
    tone(k, t + at, { wave: [1, 0.2], hz: pitch(note) * 2.01, vol: [[0.004, 0.12], [0.5, 0]], to: cabin });
  }
  return 1.4;
};

/** The world's smallest violin. */
const violin: Sound = (k, t) => {
  const notes = [['A4', 0.42], ['G4', 0.16], ['F4', 0.42], ['E4', 0.16], ['D4', 0.2], ['C#4', 0.34], ['D4', 0.75]] as const;
  const wood = through(k, t, [['highpass', 230], ['peaking', 290, 3, 6], ['peaking', 480, 3, 6], ['peaking', 1150, 1.6, 5], ['peaking', 2700, 1.4, 9], ['lowpass', 7000]]);
  let at = 0;
  let was = pitch('E4');
  for (const [note, seconds] of notes) {
    // An octave up, because it's a very small violin.
    const hz = pitch(note) * 2;
    const vol: Points = [[0.07, 0.3], [seconds * 0.5, 0.38], [seconds * 0.92, 0.2], [seconds + 0.05, 0]];
    tone(k, t + at, { wave: 'sawtooth', hz: [[0, was], [0.06, hz], [seconds + 0.05, hz]], wobble: [5.7, [[0, 0.05], [seconds * 0.4, 0.42], [seconds, 0.5]]], vol, to: wood });
    hiss(k, t + at, { vol: [[0.02, 0.09], [seconds, 0.02], [seconds + 0.04, 0]], pass: [['bandpass', 3400, 1]] });
    was = hz;
    at += seconds;
  }
  return at + 0.1;
};

/** Dun, dun, DUUUN. */
const drama: Sound = (k, t) => {
  const stab = (at: number, notes: readonly string[], seconds: number, loud: number) => {
    for (const note of notes) {
      brass(k, t + at, pitch(note), seconds, loud * 0.42);
      brass({ ...k, out: k.hall }, t + at, pitch(note), seconds, loud * 0.2);
      strings(k, t + at, pitch(note) * 2, seconds, loud * 0.2);
    }
    timpani(k, t + at, pitch(notes[0] as string) / 2, 0, loud * 0.7);
  };
  stab(0, ['C3', 'Eb4', 'Gb4'], 0.17, 0.75);
  stab(0.36, ['C3', 'Eb4', 'Gb4'], 0.17, 0.85);
  stab(0.78, ['F#2', 'A3', 'C4', 'Eb4', 'A4'], 1.15, 1);
  return 2.3;
};

/** From the back seat, through a megaphone. */
const shout: Sound = (k, t) => {
  tone(k, t, { hz: [[0, 1900], [0.2, 2450]], vol: [[0.02, 0.05], [0.2, 0.28], [0.23, 0]] });
  const horn = through(k, t, [['highpass', 600], ['peaking', 1500, 1.2, 9], ['lowpass', 3600]], level(k, 0.8));
  mouth(k, t + 0.24, {
    hz: [[0, 190], [0.08, 285], [0.3, 260], [0.42, 170]],
    vol: [[0.02, 1], [0.32, 0.9], [0.44, 0]],
    says: [[0, 'o'], [0.13, 'o'], [0.26, 'i'], [0.44, 'i']],
    breath: 0.1,
    to: crunch(k, 6, horn),
  });
  return 0.72;
};

const cuckoo: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.002, 0.5], [0.04, 0]], pass: [['bandpass', 1500, 1]] });
  for (const at of [0.08, 0.66]) {
    flute(k, t + at, pitch('A5'), 0.13, 0.62);
    flute(k, t + at + 0.24, pitch('F5'), 0.2, 0.62);
  }
  return 1.25;
};

/** Every other one is lower. */
const tick: Sound = (k, t, n = 0) => {
  struck(k, t, n % 2 ? 1500 : 2050, [[1, 0.5, 0.035], [1.8, 0.35, 0.02]]);
  struck(k, t, 310, [[1, 0.25, 0.04]]);
  return 0.05;
};

/** They hung up. */
const hangUp: Sound = (k, t) => {
  const line = through(k, t, [['highpass', 350], ['lowpass', 3200]]);
  hiss(k, t, { vol: [[0.002, 0.8], [0.03, 0]], pass: [['bandpass', 1300, 1]] });
  for (const at of [0.16, 0.5, 0.84]) for (const hz of [480, 620]) tone(k, t + at, { wave: [1, 0.15, 0.1], hz, vol: [[0.01, 0.26], [0.19, 0.26], [0.2, 0]], to: line });
  return 1.05;
};

/** Everybody stops and looks at you. */
const scratch: Sound = (k, t) => {
  const pull = (at: number, hz: Points, seconds: number, loud: number) => {
    hiss(k, t + at, { vol: [[0.01, loud], [seconds * 0.7, loud], [seconds, 0]], pass: [['bandpass', hz, 3]] });
    tone(k, t + at, { wave: 'sawtooth', hz: hz.map(([when, value]) => [when, value / 4]), vol: [[0.01, loud * 0.5], [seconds * 0.7, loud * 0.4], [seconds, 0]], to: through(k, t + at, [['bandpass', hz, 2]]) });
  };
  pull(0, [[0, 700], [0.07, 3400]], 0.08, 0.9);
  pull(0.09, [[0, 3600], [0.12, 500]], 0.13, 1);
  pull(0.24, [[0, 500], [0.05, 2600], [0.16, 260]], 0.17, 0.9);
  return 0.42;
};

/* Dice */

const rattle: Sound = (k, t) => {
  const hits = [...Array(20)].map((_, i) => [i * 0.028 + Math.random() * 0.016, 0.35 + Math.random() * 0.5] as const);
  hiss(k, t, { vol: knocks(hits, 0.012), pass: [['bandpass', 2500, 1.2]] });
  hits.forEach(([at, hard], i) => i % 2 && struck(k, t + at, about(1450, 0.25), [[1, 0.5, 0.02], [2.3, 0.3, 0.012]], hard));
  return 0.6;
};

/** `n` is how many seconds to keep everybody waiting. */
const drumroll: Sound = (k, t, n = 1) => {
  // Two sticks, so one can still be ringing when the other lands.
  for (const stick of [0, 1]) {
    const hits: [number, number][] = [];
    for (let at = stick * 0.036; at < n; at += 0.072) hits.push([at + Math.random() * 0.006, 0.12 + 0.5 * (at / n) ** 1.6]);
    hiss(k, t, { vol: knocks(hits, 0.13), pass: [['highpass', 700], ['peaking', 2600, 0.7, 6]] });
    hits.forEach(([at, hard]) => tone(k, t + at, { wave: 'triangle', hz: [[0, 250], [0.03, 188]], vol: [[0.001, hard * 0.8], [0.06, 0]] }));
  }
  return n + 0.05;
};

const clack: Sound = (k, t) => {
  for (const [at, hz, hard] of [[0, 1180, 1], [0.055, 1420, 0.8]] as const) {
    struck(k, t + at, about(hz), [[1, 0.7, 0.05], [2.41, 0.5, 0.03], [0.34, 0.5, 0.06]], hard);
    hiss(k, t + at, { vol: [[0.001, hard * 0.5], [0.014, 0]], pass: [['bandpass', 3200, 0.8]] });
  }
  return 0.16;
};

/** Semitones up a ladder with five rungs to an octave, so that whatever lands on it sounds right with whatever landed before. */
const rung = (n: number): number => ([0, 2, 4, 7, 9][n % 5] ?? 0) + 12 * Math.floor(n / 5);

/** `n` is the rung. Each good thing lands one higher. */
const good: Sound = (k, t, n = 0) => {
  ding(k, t, up(1046.5, rung(Math.min(n, 10))), 0.5, 0.6);
  return 0.5;
};

/** And each bad thing one lower. It's a coconut. It's nearly always a coconut. */
const bad: Sound = (k, t, n = 0) => {
  const hz = up(470, -2.5 * n);
  tone(k, t, { wave: [1, 0.25, 0.3, 0.1], hz: [[0, hz * 1.5], [0.03, hz], [0.14, hz * 0.8]], vol: [[0.002, 0.8], [0.17, 0]] });
  struck(k, t, hz * 2.6, [[1, 0.4, 0.04]]);
  return 0.2;
};

/* How it went */

const airhorn: Sound = (k, t) => {
  // One can, a lot of pressure. The buzz is a disc of plastic having the time of its life.
  const plastic = [...Array(28)].map((_, i) => (0.5 + 0.5 * Math.sin(i * 1.7) ** 2) / (1 + i / 9));
  const blast = (at: number, seconds: number) => {
    const can = through(k, t + at, [['highpass', 330], ['peaking', 1450, 1.2, 7], ['peaking', 3100, 1.4, 8], ['lowpass', 8500]], volume(k, t + at, [[0.014, 0.5], [seconds * 0.9, 0.46], [seconds + 0.05, 0]]));
    const press = crunch(k, 2.4, can);
    for (const off of [-0.09, 0.06]) {
      tone(k, t + at, { wave: plastic, hz: [[0, 330], [0.022, up(498, off)], [seconds * 0.9, up(489, off)], [seconds + 0.05, 380]], wobble: [31, 0.12], vol: [[0.004, 0.75], [seconds + 0.05, 0.75]], to: press });
    }
    hiss(k, t + at, { vol: [[0.01, 0.24], [seconds, 0.2], [seconds + 0.05, 0]], pass: [['bandpass', 4300, 0.7]], to: can });
  };
  blast(0, 0.12);
  blast(0.19, 0.12);
  blast(0.38, 0.12);
  blast(0.57, 0.95);
  return 1.6;
};

const tada: Sound = (k, t) => {
  for (const [at, seconds, hard] of [[0, 0.1, 0.8], [0.17, 1.05, 1]] as const) {
    for (const note of ['C4', 'E4', 'G4', 'C5', 'E5']) brass(k, t + at, pitch(note), seconds, 0.34 * hard);
    for (const note of ['G5', 'C6']) strings(k, t + at, pitch(note), seconds, 0.24 * hard);
    timpani(k, t + at, pitch('C3'), 0, 0.6 * hard);
  }
  cymbal(k, t + 0.17, 0, 1.5, 0.6);
  return 1.6;
};

/** The clouds part. */
const heavens: Sound = (k, t) => {
  for (const [i, note] of ['C4', 'G4', 'C5', 'E5', 'G5', 'C5', 'E5'].entries()) {
    const hz = up(pitch(note), (i % 2 ? 1 : -1) * 0.09);
    for (const [to, loud] of [[k.out, 0.16], [k.hall, 0.3]] as const) {
      mouth(k, t + i * 0.012, { hz: [[0, up(hz, -0.6)], [0.18, hz], [2, hz]], wobble: [4.6 + i * 0.27, [[0, 0.05], [0.6, 0.3]]], vol: [[0.24, loud], [1.35, loud], [1.8, 0]], says: [[0, 'u'], [0.26, 'a'], [1.8, 'a']], size: 0.86, breath: 0.2, to });
    }
  }
  for (const [i, note] of ['G5', 'C6', 'E6', 'G6', 'C7'].entries()) harp(k, t + 0.35 + i * 0.07, pitch(note), 1, 0.09);
  return 2;
};

const rimshot: Sound = (k, t) => {
  snare(k, t, 0, 0, 0.7);
  tom(k, t + 0.15, 150, 0, 0.8);
  kick(k, t + 0.42, 0, 0, 0.7);
  cymbal(k, t + 0.42, 0, 0.9, 0.75);
  return 1.3;
};

/** Golf. */
const polite: Sound = (k, t) => {
  applause(k, t, 3, 1.35, 0.5);
  return 1.4;
};

const deskBell: Sound = (k, t) => {
  hiss(k, t, { vol: [[0.001, 0.4], [0.01, 0]], pass: [['highpass', 2500]] });
  ding(k, t, 2349, 1.1, 0.75);
  return 1.1;
};

const slide: Sound = (k, t) => {
  const down: Points = [[0, 1500], [0.08, 1620], [0.75, 330]];
  tone(k, t, { wave: [1, 0.18, 0.12, 0.03], hz: down, wobble: [[[0, 5], [0.75, 13]], [[0, 0.1], [0.75, 0.9]]], vol: [[0.03, 0.5], [0.68, 0.5], [0.76, 0]] });
  hiss(k, t, { vol: [[0.03, 0.05], [0.7, 0.05], [0.76, 0]], pass: [['bandpass', down, 4]] });
  thud(k, t + 0.8, 0.9, 110);
  return 1.05;
};

const boing: Sound = (k, t) => {
  const seconds = 0.95;
  const shape = { wave: [1, 0.7, 0.5, 0.35, 0.25, 0.15], hz: [[0, 165], [0.05, 235], [seconds, 300]], wobble: [[[0, 8], [seconds, 19]], [[0, 5.5], [seconds, 0.5]]] } as const;
  tone(k, t, { ...shape, vol: [[0.004, 0.75], [0.3, 0.45], [seconds, 0]] });
  struck(k, t, 900, [[1, 0.4, 0.05]]);
  return seconds;
};

const whoopee: Sound = (k, t) => {
  raspberry(k, t, about(0.62, 0.15), 0.8, about(92, 0.12));
  return 0.75;
};

/** Womp, womp, womp, wooomp. */
const trombone: Sound = (k, t) => {
  const womp = (at: number, note: string, seconds: number, wobble = 0) => {
    const hz = pitch(note);
    const mute = through(k, t + at, [['lowpass', [[0, 420], [seconds * 0.3, 2300], [seconds, 600]], 3]]);
    for (const off of [-0.05, 0.05]) {
      tone(k, t + at, {
        wave: 'sawtooth',
        hz: [[0, up(hz, -1.5 + off)], [0.07, up(hz, off)], [seconds * 0.7, up(hz, off)], [seconds, up(hz, off - (wobble ? 2.2 : 0.5))]],
        wobble: [5.2, [[0, 0.05], [seconds * 0.3, wobble], [seconds, wobble * 1.8]]],
        vol: [[0.03, 0.42], [seconds * 0.8, 0.34], [seconds, 0]],
        to: mute,
      });
    }
  };
  womp(0, 'D4', 0.3);
  womp(0.34, 'C#4', 0.3);
  womp(0.68, 'C4', 0.3);
  womp(1.02, 'B3', 1.15, 0.7);
  return 2.2;
};

const pipe: Sound = (k, t) => {
  for (const [at, hard] of [[0, 1], [0.16, 0.5], [0.29, 0.36], [0.37, 0.26], [0.42, 0.18], [0.455, 0.12]] as const) {
    clang(k, t + at, at ? about(262, 0.015) : 255, at ? 0.9 : 1.9, hard * 0.6);
    clang(k, t + at, 255, 1.2, hard * 0.35, k.hall);
  }
  return 2.2;
};

/** You know the one. This isn't it, it's a cousin. */
const boom: Sound = (k, t) => {
  for (const [to, hard] of [[k.out, 0.85], [k.hall, 1]] as const) {
    tone(k, t, { wave: [1, 0.7, 0.5, 0.4, 0.3, 0.22, 0.15, 0.1], hz: [[0, 260], [0.05, 92], [0.9, 58]], vol: [[0.004, hard], [0.22, hard * 0.5], [1, 0]], to: crunch(k, 5, through(k, t, [['peaking', 360, 0.7, 9]], to)) });
    hiss(k, t, { vol: [[0.002, hard], [0.05, hard * 0.4], [0.3, 0]], pass: [['lowpass', [[0, 3200], [0.3, 500]]]], to });
  }
  return 1.9;
};

const crash: Sound = (k, t) => {
  skid(k, t, 0.32, 0.4);
  hiss(k, t + 0.33, { vol: [[0.003, 1], [0.1, 0.5], [0.55, 0]], pass: [['lowpass', [[0, 7000], [0.5, 700]]]] });
  thud(k, t + 0.33, 1, 80);
  clang(k, t + 0.35, 310, 0.5, 0.6);
  clang(k, t + 0.42, 520, 0.4, 0.4);
  glass(k, t + 0.4, 0.5);
  return 1 + hubcap(k, t + 0.95, 0.6);
};

/* How the day's going */

const stamp: Sound = (k, t) => {
  thud(k, t, 1, 105);
  hiss(k, t + 0.09, { vol: [[0.002, 0.25], [0.05, 0]], pass: [['bandpass', 2300, 1]] });
  return 0.28;
};

/** `n` is which star, from 0. Each one's higher than the last, and the third has friends. */
const star: Sound = (k, t, n = 0) => {
  const hz = pitch((['C6', 'E6', 'G6'] as const)[Math.min(2, n)] ?? 'G6');
  ding(k, t, hz, 0.75, 0.7);
  ding(k, t + 0.012, hz * 1.5, 0.5, 0.25);
  if (n >= 2) for (const [i, note] of ['C7', 'E7', 'G7'].entries()) ding(k, t + 0.07 + i * 0.055, pitch(note), 0.5, 0.3);
  return 0.85;
};

/** One of the stars somebody's given you, and it's like being paid. `n` is which, from 0. Each is a rung up from the last, and five out of five has a bit extra. */
const tink: Sound = (k, t, n = 0) => {
  const hz = up(pitch('G6'), rung(Math.min(n, 4)));
  ding(k, t, up(hz, -5), 0.07, 0.4);
  struck(k, t + 0.045, hz, [[1, 0.7, 0.3], [2.32, 0.22, 0.12], [4.25, 0.1, 0.05]], 0.8);
  if (n >= 4) for (const [i, note] of ['G7', 'C8', 'E8'].entries()) ding(k, t + 0.12 + i * 0.05, pitch(note), 0.45, 0.2);
  return n >= 4 ? 0.6 : 0.35;
};

/** `n` is how full the bar is, 0 to 1. */
const level_: Sound = (k, t, n = 0) => {
  tone(k, t, { wave: [1, 0.3, 0.15], hz: up(523, n * 24), vol: [[0.003, 0.32], [0.05, 0]] });
  return 0.06;
};

/** A card turns over: a pop, and a bell. `n` is how many there were before it, and each of them's a rung higher than the last. */
const unlock: Sound = (k, t, n = 0) => {
  const hz = up(pitch('C5'), rung(Math.min(n, 14)));
  tone(k, t, { wave: [1, 0.2], hz: [[0, 260], [0.05, 1000]], vol: [[0.004, 0.5], [0.06, 0]] });
  ding(k, t + 0.04, hz, 0.7, 0.6);
  ding(k, t + 0.05, hz * 2, 0.45, 0.25);
  return 0.75;
};

/** Seconds between one face and the next, when a lot of them turn up at once. */
export const ARRIVE = 0.07;

/** The same pop for each of them, going up. `n` is how many there are. */
const arrivals: Sound = (k, t, n = 12) => {
  for (let i = 0; i < n; i++) {
    const hz = up(pitch('G4'), rung(i));
    tone(k, t + i * ARRIVE, { wave: [1, 0.3, 0.12], hz: [[0, hz * 0.6], [0.025, hz], [0.07, hz * 1.04]], vol: [[0.004, 0.5], [0.075, 0]] });
  }
  return n * ARRIVE + 0.05;
};

/** Ding ding ding! */
const levelUp: Sound = (k, t) => {
  for (const [at, note, seconds] of [[0, 'G5', 0.4], [0.13, 'C6', 0.4], [0.26, 'E6', 1.2]] as const) {
    const hz = pitch(note);
    ding(k, t + at, hz, seconds, 0.75);
    ding(k, t + at, hz * 2, seconds * 0.7, 0.3);
    chip(k, t + at, hz, Math.min(0.3, seconds), 0.12);
  }
  for (const [i, note] of ['G6', 'C7', 'E7', 'G7', 'C8'].entries()) ding(k, t + 0.34 + i * 0.06, pitch(note), 0.5, 0.22);
  crowd(k, t + 0.3, { seconds: 0.9, loud: 0.4, says: ['i', 'e', 'e', 'i'], hz: 400, slide: 3, many: 6, size: 0.72 });
  return 1.5;
};

const power: Sound = (k, t) => {
  for (const [i, note] of ['C5', 'E5', 'G5', 'C6', 'E6', 'G6', 'C7'].entries()) chip(k, t + i * 0.06, pitch(note), 0.09, 0.6);
  tone(k, t + 0.42, { wave: 'square', hz: pitch('C7'), wobble: [14, 0.5], vol: [[0.01, 0.16], [0.35, 0]], to: through(k, t, [['lowpass', 5000]]) });
  return 0.8;
};

/** For the day. It was so young. */
const funeral: Sound = (k, t) => {
  const step = 0.125;
  playLine(k, t, kazoo, 'C4 - - C4 - C4 C4 - - - Eb4 - D4 D4 - C4 C4 - B3 C4 - - - -', step, 0.8);
  playLine(k, t, tuba, 'C2 - - . C2 - C2 - - . G2 - . . . G2 - . . C2 - - - -', step, 0.5);
  return 24 * step + 0.1;
};

const crickets: Sound = (k, t) => {
  // Each chirp is three or four quick scrapes. One's near you, and the rest are glad it isn't them.
  const chirp = (at: number, hz: number, loud: number) => {
    const wing: Points = [0, 0.026, 0.052, 0.078].flatMap((when) => [[when, 0.002], [when + 0.009, loud], [when + 0.022, 0.002]] as const);
    tone(k, t + at, { wave: [1, 0.12], hz: [[0, hz * 1.03], [0.1, hz * 0.97]], vol: [...wing, [0.106, 0]] });
    hiss(k, t + at, { vol: [...wing.map(([when, value]) => [when, value * 0.7] as const), [0.106, 0]], pass: [['bandpass', hz, 9]] });
  };
  for (let i = 0; i < 5; i++) chirp(0.1 + i * 0.44, 4650, 0.5);
  for (let i = 0; i < 6; i++) chirp(0.27 + i * 0.37, 5100, 0.14);
  for (let i = 0; i < 7; i++) chirp(i * 0.33, 4250, 0.08);
  hiss(k, t, { vol: [[0.2, 0.02], [2.1, 0.02], [2.4, 0]], pass: [['bandpass', 4700, 2]] });
  return 2.4;
};

/** A cough at the back, which is somehow worse than booing. */
const cough: Sound = (k, t) => {
  for (const [at, hard] of [[0, 1], [0.3, 0.75]] as const) {
    hiss(k, t + at, { vol: [[0.006, hard], [0.045, hard * 0.55], [0.2, 0]], pass: [['highpass', 260], ['peaking', 620, 1.4, 12], ['peaking', 1500, 1.5, 9], ['lowpass', 4200]] });
    mouth(k, t + at + 0.015, { hz: [[0, 210], [0.05, 160], [0.17, 100]], vol: [[0.01, hard * 0.7], [0.06, hard * 0.45], [0.19, 0]], says: [[0, 'er'], [0.1, 'a'], [0.19, 'er']], breath: 0.4 });
  }
  return 0.55;
};

/** The app stops. So does something underneath it. */
const broken: Sound = (k, t) => {
  engine(k, t, { revs: [[0, 95], [0.5, 60], [1.1, 22]], vol: [[0.03, 0.6], [0.6, 0.55], [1.15, 0]] });
  for (const [at, hard] of [[1.25, 0.9], [1.5, 0.6]] as const) thud(k, t + at, hard, 100);
  hiss(k, t + 1.7, { vol: [[0.04, 0.5], [0.9, 0]], pass: [['bandpass', [[0, 3800], [0.9, 1500]], 1]] });
  hubcap(k, t + 2.1, 0.4);
  return 3.6;
};

const gulp: Sound = (k, t) => {
  bubbles(k, t, 2, 0.16, 0.8, 260);
  return 0.24;
};

/**
 * You, being poked: a grunt, a sigh or a laugh, going by `n`. Nobody says what the player sounds like,
 * so it's in the middle and there are never any words.
 */
const poke: Sound = (k, t, n = 0) => {
  if (n === 1) {
    mouth(k, t, { hz: [[0, about(196)], [0.55, 118]], vol: [[0.07, 0.5], [0.22, 0.4], [0.58, 0]], says: [[0, 'er'], [0.5, 'u']], size: 0.92, breath: 0.86 });
    return 0.58;
  }
  if (n === 2) {
    const hz = about(205);
    for (const [at, loud, off] of [[0, 0.8, 2], [0.14, 0.9, 0], [0.28, 0.65, -2]] as const) {
      mouth(k, t + at, { hz: [[0, up(hz, off + 1)], [0.09, up(hz, off - 2)]], vol: [[0.012, loud], [0.05, loud * 0.6], [0.105, 0]], says: [[0, 'e'], [0.1, 'er']], size: 0.92, breath: 0.42 });
    }
    return 0.39;
  }
  const hz = about(172);
  mouth(k, t, { hz: [[0, hz * 0.92], [0.07, hz * 1.12], [0.2, hz * 0.88]], vol: [[0.02, 0.8], [0.13, 0.6], [0.23, 0]], says: [[0, 'er'], [0.04, 'm'], [0.23, 'm']], size: 0.92, breath: 0.14 });
  return 0.23;
};

/** The taxi on the map. It's a small one from up here. */
const toot: Sound = (k, t) => {
  for (const [at, long] of [[0, 0.07], [0.12, 0.11]] as const) hoot(k, t + at, [pitch('A5'), pitch('C6')], long, 0.4);
  return 0.24;
};

/** A fuzzy die on a bit of string, and the other one getting it a moment later. You hear the string more than the die. */
const bounce: Sound = (k, t) => {
  const hz = about(208);
  tone(k, t, { wave: [1, 0.45, 0.2, 0.08], hz: [[0, hz], [0.05, hz * 1.75], [0.13, hz * 1.2], [0.22, hz * 1.5], [0.32, hz * 1.35]], vol: [[0.006, 0.55], [0.1, 0.3], [0.34, 0]] });
  for (const [at, loud] of [[0, 0.6], [0.085, 0.35]] as const) hiss(k, t + at, { vol: [[0.004, loud], [0.05, 0]], pass: [['bandpass', 620, 0.9]] });
  return 0.34;
};

export const EFFECTS = {
  tap, pip, photo, logo, whistle, shuffle, shift, kaching, coin, buzzer, drivesOff, bolt, engineStart, cardoor, squeal, rip, bingbong, violin, drama, shout, cuckoo, tick, hangUp, scratch, gulp,
  rattle, drumroll, clack, good, bad,
  airhorn, tada, heavens, rimshot, polite, deskBell, slide, boing, whoopee, trombone, pipe, boom, crash,
  poke, toot, bounce,
  stamp, star, tink, level: level_, levelUp, unlock, arrivals, power, fanfare, flatFanfare, funeral, crickets, cough, broken, pursued,
} satisfies Record<string, Sound>;

export type EffectId = keyof typeof EFFECTS;
