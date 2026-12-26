import type { DriverId } from '../../game/types.ts';
import { brass, chip, harp, pitch, playLine, timpani } from '../band.ts';
import { evelynHorn, gloopkinsHorn } from '../eldritch.ts';
import { about, crunch, hiss, judder, type Kit, knocks, level, mouth, type Points, type Sound, struck, through, tone, up } from '../kit.ts';
import { bubbles, clang, crowd, ding, engine, hoot, skid, thud, whoosh } from '../props.ts';
import { LODGE_HORNS } from './lodge.ts';
import { ONAIR_HORNS } from './onair.ts';
import { MOVIE_HORNS } from './movie.ts';
import { SCIFI_HORNS } from './scifi.ts';

/** What the newer drivers have got instead of a horn. */

/** How a hooter's made, for the ones that don't work properly. */
const REED = [0.5, 0.8, 1, 0.9, 0.75, 0.6, 0.5, 0.4, 0.3, 0.22];

/** The next street, or the one after. */
const away = (k: Kit, t: number, loud: number): Kit => ({ ...k, out: through(k, t, [['lowpass', 1500], ['highpass', 320]], level(k, loud, k.hall)) });

/* From round here */

/** It starts all right. He has to do the rest himself. */
const cardboard: Sound = (k, t) => {
  const box = through(k, t, [['highpass', 240], ['lowpass', [[0, 4200], [0.62, 700]]]]);
  for (const note of [330, 392]) tone(k, t, { wave: REED, hz: [[0, note], [0.16, note], [0.62, note * 0.42]], wobble: [[[0, 6], [0.6, 17]], [[0, 0.1], [0.6, 1.6]]], vol: [[0.012, 0.24], [0.3, 0.2], [0.64, 0]], to: box });
  for (const at of [0.86, 1.18]) mouth(k, t + at, { hz: [[0, 205], [0.05, 232], [0.2, 214]], vol: [[0.012, 1], [0.17, 0.9], [0.22, 0]], says: [[0, 'm'], [0.035, 'i'], [0.22, 'i']], breath: 0.15 });
  return 1.45;
};

/** Once, quietly. Then three knuckles, in case it's still not clear. */
const vito: Sound = (k, t) => {
  hoot(k, t, [175, 220], 0.36, 0.42);
  for (const [i, at] of [0.72, 0.9, 1.14].entries()) {
    hiss(k, t + at, { vol: [[0.001, 0.7], [0.012, 0]], pass: [['bandpass', 1500 - i * 170, 2.5]] });
    struck(k, t + at, 520 - i * 60, [[1, 0.5, 0.03], [2.3, 0.3, 0.015]]);
  }
  return 1.3;
};

/** He honks, and everybody he knows honks back. */
const stavros: Sound = (k, t) => {
  hoot(k, t, [349, 440], 0.11, 0.55);
  hoot(k, t + 0.17, [349, 440], 0.2, 0.55);
  for (const [at, notes, seconds, loud] of [[0.58, [294, 370], 0.12, 1.5], [0.76, [294, 370], 0.2, 1.5], [0.94, [440, 523], 0.09, 1], [1.05, [440, 523], 0.24, 1], [1.3, [208, 262], 0.5, 1.3]] as const) hoot(away(k, t + at, loud), t + at, notes, seconds, 0.8);
  return 1.95;
};

/** The fan opens. That's your cue. */
const missBehave: Sound = (k, t) => {
  hiss(k, t, { vol: knocks([...Array(13)].map((_, i) => [i * 0.011, 0.4 + i * 0.035] as const), 0.012), pass: [['highpass', 1500], ['peaking', 3600, 1, 8]] });
  hiss(k, t + 0.15, { vol: [[0.001, 1], [0.05, 0]], pass: [['bandpass', 2300, 0.8]] });
  for (const [i, note] of ['C5', 'E5', 'G5', 'Bb5', 'C6', 'E6', 'G6'].entries()) harp(k, t + 0.24 + i * 0.045, pitch(note), 1, 0.35);
  for (const note of ['Bb3', 'E4', 'G4', 'C5', 'E5']) brass(k, t + 0.6, pitch(note), 0.62, 0.34);
  timpani(k, t + 0.6, pitch('C3'), 0, 0.6);
  crowd(k, t + 0.78, { seconds: 0.7, loud: 0.5, says: ['u', 'u', 'i'], hz: 390, slide: 5, many: 5, size: 0.82 });
  return 1.6;
};

/** A gong. Nobody's ever been told to hurry up by a gong. */
const alex: Sound = (k, t) => {
  for (const to of [k.out, k.hall]) struck(k, t, 146.8, [[1, 0.5, 1.8], [1.007, 0.45, 1.8], [2.02, 0.35, 1.5], [2.76, 0.3, 1.1], [3.9, 0.2, 0.8], [5.3, 0.12, 0.5]], 0.7, to);
  hiss(k, t, { vol: [[0.04, 0.05], [0.5, 0.1], [1.6, 0]], pass: [['bandpass', [[0, 1200], [0.6, 3600]], 1.4]] });
  mouth(k, t + 0.55, { hz: [[0, 146.8], [1.1, 146.8]], vol: [[0.25, 0.4], [0.9, 0.35], [1.2, 0]], says: [[0, 'o'], [0.5, 'm'], [1.2, 'm']], breath: 0.35, size: 0.95 });
  return 1.8;
};

/** Honk honk. There, there. */
const teddy: Sound = (k, t) => {
  const rubber = through(k, t, [['highpass', 200], ['peaking', 820, 2, 9], ['lowpass', 3400]]);
  for (const at of [0, 0.26]) tone(k, t + at, { wave: REED, hz: [[0, 262], [0.03, 311], [0.12, 300], [0.18, 233]], vol: [[0.014, 0.42], [0.12, 0.34], [0.19, 0]], to: rubber });
  for (const at of [0.68, 0.9]) thud(k, t + at, 0.42, 150);
  mouth(k, t + 1.06, { hz: [[0, 112], [0.4, 84]], vol: [[0.08, 0.5], [0.25, 0.42], [0.46, 0]], says: [[0, 'm'], [0.46, 'm']], size: 1.2 });
  return 1.5;
};

/** Off a lorry. She's never said which. */
const roxie: Sound = (k, t) => {
  const stack = crunch(k, 3, through(k, t, [['highpass', 130], ['peaking', 1200, 1, 8], ['lowpass', 5600]], level(k, 0.42)));
  const blast = (at: number, seconds: number) => {
    for (const hz of [185, 233, 277]) tone(k, t + at, { wave: 'sawtooth', hz: [[0, hz * 0.8], [0.05, hz], [seconds, hz * 0.99], [seconds + 0.12, hz * 0.82]], vol: [[0.03, 0.4], [seconds, 0.4], [seconds + 0.12, 0]], to: stack });
    hiss(k, t + at + seconds + 0.02, { vol: [[0.01, 0.3], [0.25, 0]], pass: [['bandpass', 4200, 0.7]] });
  };
  blast(0, 0.2);
  blast(0.36, 0.95);
  return 1.6;
};

/** At the last stroke, she'll be outside. */
const tanaka: Sound = (k, t) => {
  for (const at of [0, 0.38, 0.76]) tone(k, t + at, { wave: [1, 0.06], hz: 1000, vol: [[0.004, 0.45], [0.09, 0.45], [0.1, 0]] });
  tone(k, t + 1.14, { wave: [1, 0.06], hz: 1000, vol: [[0.004, 0.45], [0.46, 0.45], [0.47, 0]] });
  return 1.62;
};

/** She's calling somebody about it. */
const priya: Sound = (k, t) => {
  const line = through(k, t, [['highpass', 400], ['lowpass', 3400]]);
  for (const [i, [low, high]] of [[697, 1477], [770, 1209], [852, 1336], [770, 1477], [697, 1209], [852, 1477]].entries()) {
    for (const hz of [low, high] as number[]) tone(k, t + i * 0.1, { hz, vol: [[0.004, 0.3], [0.065, 0.3], [0.075, 0]], to: line });
  }
  for (const [at, hz] of [[0.7, 880], [0.79, 1318]] as const) tone(k, t + at, { wave: [1, 0.2], hz, vol: [[0.005, 0.4], [0.09, 0]] });
  mouth(k, t + 0.98, { hz: [[0, 215], [0.12, 262], [0.2, 330]], vol: [[0.015, 0.9], [0.16, 0.8], [0.22, 0]], says: [[0, 'i'], [0.05, 'e'], [0.2, 'e']], size: 0.86, breath: 0.15, to: line });
  return 1.25;
};

/** He hasn't used the horn since 1978. You can hear him coming. */
const kenji: Sound = (k, t) => {
  engine(k, t, { revs: [[0, 90], [0.24, 260], [0.3, 130], [0.52, 280], [0.58, 150], [1.1, 90], [1.5, 60]], vol: [[0.03, 0.55], [0.55, 0.6], [1.1, 0.4], [1.5, 0]] });
  skid(k, t + 0.6, 0.62, 0.32, 1180);
  return 1.55;
};

/** One long note, to clear the mind. Then two more, because you're late. */
const singh: Sound = (k, t) => {
  for (const to of [k.out, k.hall]) struck(k, t, 261.6, [[1, 0.55, 1.6], [1.004, 0.5, 1.6], [2.72, 0.4, 1.1], [5.1, 0.2, 0.6]], 0.7, to);
  hoot(k, t + 1.2, [392, 494], 0.08, 0.5);
  hoot(k, t + 1.34, [392, 494], 0.08, 0.5);
  return 1.65;
};

/** Player two has entered the car. */
const jiyoon: Sound = (k, t) => {
  for (const [i, note] of ['A4', 'E5', 'A5', 'C6', 'E6', 'A6'].entries()) chip(k, t + i * 0.045, pitch(note), 0.05, 0.6);
  for (const [at, note] of [[0.34, 'F6'], [0.44, 'E6'], [0.54, 'A6']] as const) chip(k, t + at, pitch(note), at === 0.54 ? 0.3 : 0.08, 0.7);
  hiss(k, t + 0.54, { vol: [[0.002, 0.4], [0.09, 0]], pass: [['highpass', 2600]] });
  return 0.95;
};

/** You're live. */
const influencer: Sound = (k, t) => {
  const pops = [0, 0.13, 0.23, 0.31, 0.37, 0.42, 0.46, 0.5];
  for (const [i, at] of pops.entries()) tone(k, t + at, { wave: [1, 0.15], hz: [[0, up(420, i * 1.5)], [0.05, up(980, i * 1.5)]], vol: [[0.004, 0.5], [0.065, 0]] });
  ding(k, t + 0.6, 1568, 0.6, 0.55);
  ding(k, t + 0.68, 2093, 0.7, 0.5);
  mouth(k, t + 0.72, { hz: [[0, 262], [0.2, 330], [0.55, 415], [0.75, 300]], vol: [[0.03, 0.9], [0.6, 0.8], [0.78, 0]], says: [[0, 'er'], [0.08, 'a'], [0.32, 'i'], [0.78, 'i']], size: 0.82, breath: 0.2, shake: 0.9 });
  return 1.55;
};

/** Pigeons, up to something. */
export const coo = (k: Kit, t: number, hz: number, seconds: number, loud: number): void =>
  mouth(k, t, { hz: [[0, hz * 0.88], [seconds * 0.35, hz], [seconds, hz * 0.8]], wobble: [27, 0.7], vol: [[0.05, loud], [seconds * 0.7, loud * 0.8], [seconds, 0]], says: [[0, 'u'], [seconds * 0.4, 'o'], [seconds, 'u']], size: 0.7, breath: 0.2, wave: [1, 0.4, 0.12] });

/** It's Morse. It says “coo”. */
const cassandra: Sound = (k, t) => {
  const set = through(k, t, [['highpass', 420], ['lowpass', 3000]]);
  hiss(k, t, { vol: [[0.03, 0.12], [1.55, 0.1], [1.62, 0]], pass: [['bandpass', [[0, 900], [0.8, 2500], [1.6, 1400]], 0.8]], to: set });
  let at = 0.06;
  for (const letter of ['-.-.', '---', '---']) {
    for (const sign of letter) {
      const long = sign === '-' ? 0.12 : 0.04;
      tone(k, t + at, { wave: [1, 0.1], hz: 780, vol: [[0.004, 0.42], [long, 0.42], [long + 0.006, 0]], to: set });
      at += long + 0.04;
    }
    at += 0.08;
  }
  coo(k, t + at, 410, 0.5, 0.9);
  return at + 0.52;
};

/** A lid, going down respectfully. */
const mortimer: Sound = (k, t) => {
  const hinge = through(k, t, [['highpass', 260], ['peaking', 900, 3, 11], ['peaking', 2100, 3, 8], ['lowpass', 4200]]);
  tone(k, t, { wave: 'sawtooth', hz: [[0, 92], [0.35, 150], [0.6, 118], [0.95, 205]], shake: 1.6, vol: [[0.08, 0.34], [0.5, 0.2], [0.85, 0.32], [0.98, 0]], to: judder(k, t, 1, [[0, 34], [0.4, 19], [0.98, 47]], 0.9, hinge) });
  thud(k, t + 1.12, 0.9, 74);
  hiss(k, t + 1.13, { vol: [[0.02, 0.2], [0.4, 0]], pass: [['lowpass', 900]] });
  // He's sorry for your wait.
  mouth(k, t + 1.5, { hz: [[0, 96], [0.13, 78], [0.16, 88], [0.32, 70]], vol: [[0.02, 0.6], [0.1, 0.4], [0.13, 0.05], [0.18, 0.6], [0.33, 0]], says: [[0, 'er'], [0.14, 'm'], [0.33, 'm']], size: 1.15, breath: 0.3 });
  return 1.88;
};

/** Seat belts. */
const altitude: Sound = (k, t) => {
  const cabin = through(k, t, [['highpass', 260], ['lowpass', 4000]]);
  for (const [at, note] of [[0, 'A4'], [0.3, 'E5']] as const) {
    tone(k, t + at, { wave: [1, 0.3, 0.12, 0.05], hz: pitch(note), vol: [[0.005, 0.55], [0.9, 0]], to: cabin });
    tone(k, t + at, { hz: pitch(note) * 3.01, vol: [[0.004, 0.09], [0.35, 0]], to: cabin });
  }
  for (const [at, hz, hard] of [[0.92, 1900, 0.8], [0.985, 2700, 1]] as const) {
    hiss(k, t + at, { vol: [[0.001, hard], [0.02, 0]], pass: [['bandpass', hz, 1.6]] });
    struck(k, t + at, hz, [[1, 0.3, 0.05], [1.6, 0.2, 0.03]], hard);
  }
  return 1.3;
};

/** An alarm clock. He's had it for years, and he's never let it finish. */
const snooze: Sound = (k, t) => {
  for (let i = 0; i < 19; i++) struck(k, t + i * 0.034, i % 2 ? 1890 : 2140, [[1, 0.5, 0.09], [2.4, 0.3, 0.05], [3.9, 0.2, 0.03]], 0.7);
  thud(k, t + 0.67, 0.8, 130);
  struck(k, t + 0.68, 1890, [[1, 0.2, 0.12]], 0.6);
  snore(k, t + 0.95, 0.95, 0.8);
  return 1.95;
};

/** In, and then out with a whistle. */
export const snore = (k: Kit, t: number, seconds: number, loud: number): void => {
  const nose = judder(k, t, seconds * 0.55, [[0, 21], [seconds * 0.5, 31]], 0.92, through(k, t, [['peaking', 420, 1.6, 10], ['peaking', 1250, 1.6, 7], ['lowpass', 2600]]));
  hiss(k, t, { vol: [[seconds * 0.2, loud * 0.7], [seconds * 0.48, loud], [seconds * 0.55, 0]], pass: [['bandpass', [[0, 480], [seconds * 0.5, 820]], 1.1]], to: nose });
  tone(k, t, { wave: 'sawtooth', hz: [[0, 62], [seconds * 0.5, 84]], shake: 1.5, vol: [[seconds * 0.25, loud * 0.35], [seconds * 0.5, loud * 0.4], [seconds * 0.56, 0]], to: nose });
  tone(k, t + seconds * 0.64, { hz: [[0, 1250], [seconds * 0.32, 760]], wobble: [7, 0.3], vol: [[0.05, loud * 0.1], [seconds * 0.34, 0]] });
  hiss(k, t + seconds * 0.62, { vol: [[seconds * 0.12, loud * 0.2], [seconds * 0.38, 0]], pass: [['bandpass', 1500, 1]] });
};

/** Signal, signal, signal. Beep. And a note of how you were standing. */
const examiner: Sound = (k, t) => {
  for (let i = 0; i < 6; i++) struck(k, t + i * 0.16, i % 2 ? 1250 : 1620, [[1, 0.6, 0.02], [0.4, 0.5, 0.03]], 0.9);
  hoot(k, t + 1.02, [440, 554], 0.07, 0.5);
  tick(k, t + 1.32, 0.8);
  return 1.6;
};

/** A pen, making its mind up. */
export function tick(k: Kit, t: number, loud: number): void {
  hiss(k, t, { vol: [[0.01, loud * 0.5], [0.045, loud * 0.5], [0.055, 0]], pass: [['bandpass', [[0, 3600], [0.05, 2600]], 1.6]] });
  hiss(k, t + 0.075, { vol: [[0.01, loud * 0.6], [0.1, loud * 0.7], [0.12, 0]], pass: [['bandpass', [[0, 2400], [0.11, 5200]], 1.6]] });
}

/** He sighs. A moment later, so does the horn. */
const pablo: Sound = (k, t) => {
  mouth(k, t, { hz: [[0, 150], [0.2, 162], [0.75, 98]], vol: [[0.12, 0.9], [0.4, 0.6], [0.78, 0]], says: [[0, 'a'], [0.35, 'a'], [0.78, 'er']], breath: 0.72, size: 1.02 });
  const lament = through(k, t + 0.72, [['lowpass', [[0, 3400], [0.95, 900]]]]);
  for (const note of [220, 262, 330]) tone(k, t + 0.72, { wave: REED, hz: [[0, note], [0.35, note], [0.95, note * 0.79]], wobble: [4.6, [[0, 0], [0.4, 0.2], [0.95, 0.5]]], vol: [[0.05, 0.16], [0.5, 0.14], [0.98, 0]], to: lament });
  return 1.75;
};

/* Champions and warriors */

/** By the time you've looked round. */
const zip: Sound = (k, t) => {
  for (const at of [0, 0.065, 0.13]) tone(k, t + at, { wave: [1, 0.3, 0.2], hz: [[0, 1300], [0.045, 2500]], vol: [[0.004, 0.55], [0.05, 0]] });
  whoosh(k, t + 0.17, 0.3, 0.9, 700, 5200);
  skid(k, t + 0.44, 0.16, 0.22, 1500);
  return 0.66;
};

/** It's been blown at the gates of nine cities, and twice at a pelican crossing. */
const xandria: Sound = (k, t) => {
  for (const [to, loud] of [[k.out, 0.9], [k.hall, 0.6]] as const) {
    const ox = through(k, t, [['peaking', 520, 1.5, 7], ['peaking', 1200, 2, 5], ['lowpass', [[0, 700], [0.4, 2600], [1.2, 3200]]]], level(k, loud, to));
    for (const off of [-0.07, 0.07]) tone(k, t, { wave: 'sawtooth', hz: ([[0, 139], [0.12, 147], [0.52, 147], [0.6, 220], [1.25, 220], [1.4, 196]] as Points).map(([at, hz]) => [at, up(hz, off)] as const), wobble: [5.4, [[0, 0], [0.8, 0.1], [1.3, 0.35]]], vol: [[0.1, 0.3], [0.54, 0.26], [0.7, 0.42], [1.25, 0.4], [1.42, 0]], to: ox });
  }
  clang(k, t + 1.28, 520, 0.5, 0.35);
  return 1.75;
};

/** Halt. Who goes there? You do. */
const maximus: Sound = (k, t) => {
  playLine(k, t, brass, 'C4+G4 . C4+G4 C4+G4 F4+C5 - - -', 0.115, 0.5);
  for (const at of [0.92, 1.18]) {
    thud(k, t + at, 0.9, 88);
    clang(k, t + at + 0.01, 610, 0.18, 0.22);
  }
  return 1.45;
};

/** It ends, and then it starts. */
const chronos: Sound = (k, t) => {
  const soon = 0.62;
  for (const hz of [349, 440]) tone(k, t, { wave: REED, hz: [[0, hz * 0.8], [soon, hz]], vol: [[soon * 0.5, 0.02], [soon - 0.02, 0.26], [soon, 0.0007], [soon + 0.01, 0]] });
  hiss(k, t, { vol: [[soon * 0.6, 0.05], [soon - 0.02, 0.5], [soon, 0]], pass: [['bandpass', [[0, 500], [soon, 3800]], 1]] });
  for (const [i, at] of [0.78, 0.98, 1.18].entries()) struck(k, t + at, i % 2 ? 1500 : 2050, [[1, 0.5, 0.035], [1.8, 0.35, 0.02]], 0.7);
  hoot(k, t + 1.34, [349, 440], 0.16, 0.5);
  return 1.6;
};

/** Here he comes. There he went. */
const rex: Sound = (k, t) => {
  engine(k, t, { revs: [[0, 268], [0.72, 262], [0.86, 190], [1.5, 172]], vol: [[0.4, 0.16], [0.78, 0.85], [1, 0.3], [1.5, 0]], top: [[0, 2600], [0.75, 5600], [1.5, 1500]] });
  crowd(k, t + 0.66, { seconds: 1.05, loud: 0.6, says: ['e', 'a', 'a'], hz: 262, slide: 2, many: 8, size: 0.92 });
  return 1.75;
};

/** That was it. That was it again, from wherever she'd got to. */
const blur: Sound = (k, t) => {
  hoot(k, t, [622, 784], 0.035, 0.6);
  whoosh(k, t + 0.02, 0.36, 0.9, 600, 4600);
  hoot(away(k, t + 0.95, 1.8), t + 0.95, [392, 494], 0.22, 0.8);
  return 1.45;
};

/** No horn, and no brakes. You'll hear her when she arrives, and again when she doesn't stop. */
const momentum: Sound = (k, t) => {
  const squawk = (at: number, hz: Points, vol: Points, to?: AudioNode) => mouth(k, t + at, { hz, vol, says: [[0, 'a'], [0.2, 'e'], [0.6, 'a']], size: 0.6, breath: 0.12, shake: 1.6, to });
  squawk(0, [[0, 420], [0.45, 640]], [[0.1, 0.35], [0.42, 1], [0.46, 0]]);
  hiss(k, t + 0.46, { vol: [[0.002, 1], [0.08, 0.5], [0.5, 0]], pass: [['lowpass', [[0, 6000], [0.45, 600]]]] });
  thud(k, t + 0.46, 1, 96);
  for (const [at, hz] of [[0.6, 420], [0.71, 610], [0.83, 350], [0.97, 700], [1.08, 480]] as const) struck(k, t + at, about(hz, 0.1), [[1, 0.6, 0.04], [2.3, 0.4, 0.025]], 0.7);
  squawk(0.62, [[0, 560], [0.7, 380]], [[0.03, 0.55], [0.7, 0]], through(k, t + 0.62, [['lowpass', [[0, 4000], [0.7, 700]]]]));
  return 1.45;
};

/** It isn't wired to anything. That's just what happens when she thinks about it. */
export const zap = (k: Kit, t: number, seconds: number, loud: number): void => {
  const hits = [...Array(Math.ceil(seconds * 90))].map((_, i) => [i / 90 + Math.random() * 0.006, loud * (0.35 + Math.random() * 0.65)] as const);
  hiss(k, t, { vol: knocks(hits, 0.012), pass: [['highpass', 1700], ['peaking', 4200, 0.8, 7]] });
  tone(k, t, { wave: 'square', hz: 120, vol: [[0.003, loud * 0.4], [seconds * 0.8, loud * 0.3], [seconds, 0]], to: judder(k, t, seconds, 43, 0.9, through(k, t, [['highpass', 900], ['peaking', 2600, 1, 8]]), 'square') });
};

const voltage: Sound = (k, t) => {
  tone(k, t, { wave: 'sawtooth', hz: 100, vol: [[0.5, 0.2], [0.62, 0]], to: through(k, t, [['highpass', 180], ['lowpass', [[0, 500], [0.6, 3000]]]]) });
  tone(k, t, { wave: [1, 0.3, 0.15], hz: [[0, 480], [0.6, 2900]], vol: [[0.4, 0.12], [0.58, 0.2], [0.62, 0]] });
  zap(k, t + 0.6, 0.2, 1);
  zap(k, t + 0.88, 0.09, 0.8);
  zap(k, t + 1.03, 0.26, 0.9);
  return 1.35;
};

/** There isn't one. That was his knee. */
const flashstep: Sound = (k, t) => {
  whoosh(k, t, 0.42, 0.35, 500, 1900);
  for (const [at, hz] of [[0.56, 1350], [0.625, 980]] as const) {
    hiss(k, t + at, { vol: [[0.001, 1], [0.014, 0]], pass: [['bandpass', hz, 2]] });
    struck(k, t + at, hz * 0.6, [[1, 0.6, 0.025], [2.6, 0.4, 0.015]]);
  }
  mouth(k, t + 0.74, { hz: [[0, 118], [0.1, 150], [0.36, 92]], vol: [[0.02, 0.6], [0.14, 0.5], [0.38, 0]], says: [[0, 'er'], [0.12, 'u'], [0.38, 'm']], breath: 0.5 });
  return 1.15;
};

/* The rest */

/** The gate's down. It's always down, but he likes to check. */
const grit: Sound = (k, t) => {
  for (let i = 0; i < 15; i++) struck(k, t + i * 0.046 + Math.random() * 0.014, about(1750, 0.2), [[1, 0.3, 0.05], [1.47, 0.3, 0.04], [2.9, 0.2, 0.02]], 0.6);
  hiss(k, t, { vol: [[0.1, 0.12], [0.66, 0.2], [0.72, 0]], pass: [['bandpass', 700, 0.8]] });
  for (const to of [k.out, k.hall]) clang(k, t + 0.74, 148, 1.1, 0.75, to);
  thud(k, t + 0.74, 1, 62);
  hiss(k, t + 1.05, { vol: [[0.2, 0.32], [0.5, 0.2], [1, 0]], pass: [['lowpass', 420], ['peaking', 160, 1, 9]], to: k.hall });
  return 2;
};

/** All of that, and then a perfectly ordinary beep. */
const burst: Sound = (k, t) => {
  mouth(k, t, { hz: [[0, 175], [0.4, 220], [1, 415]], shake: 1, vol: [[0.06, 0.6], [0.9, 1.05], [1.02, 0]], says: [[0, 'er'], [0.2, 'a'], [1.02, 'a']], breath: 0.12, to: crunch(k, 1.8) });
  hiss(k, t, { vol: [[0.3, 0.1], [0.98, 0.42], [1.04, 0]], pass: [['bandpass', [[0, 500], [1, 4600]], 1]], to: judder(k, t, 1.05, 17, 0.5) });
  tone(k, t, { wave: [1, 0.5, 0.3], hz: [[0, 110], [1, 660]], vol: [[0.4, 0.1], [0.98, 0.26], [1.04, 0]] });
  hoot(k, t + 1.28, [494, 622], 0.08, 0.5);
  return 1.5;
};

/** It's a lovely chime. Try not to listen to the end of it. */
const madoria: Sound = (k, t) => {
  for (const [i, note] of ['E5', 'G#5', 'B5', 'E6', 'G#6'].entries()) {
    ding(k, t + i * 0.1, pitch(note), 0.7, 0.5);
    ding({ ...k, out: k.hall }, t + i * 0.1, pitch(note), 0.7, 0.25);
  }
  for (const off of [-1.1, 0, 0.9]) tone(k, t + 0.62, { wave: [1, 0.25, 0.3, 0.1], hz: [[0, up(1319, off)], [0.85, up(1319, off * 1.6)]], wobble: [3.1, 0.2], vol: [[0.45, 0.04], [0.8, 0.2], [0.85, 0]] });
  mouth(k, t + 0.75, { hz: [[0, 74], [0.85, 70]], vol: [[0.4, 0.4], [0.8, 0]], says: [[0, 'u'], [0.85, 'o']], size: 1.3, breath: 0.5, to: k.hall });
  return 1.65;
};

/** Mew. (The sky rings.) */
const hexa: Sound = (k, t) => {
  mouth(k, t, { hz: [[0, 560], [0.1, 830], [0.26, 760], [0.42, 520]], vol: [[0.03, 0.8], [0.28, 0.7], [0.43, 0]], says: [[0, 'm'], [0.06, 'i'], [0.2, 'a'], [0.43, 'u']], size: 0.52, breath: 0.08 });
  for (const to of [k.out, k.hall]) struck(k, t + 0.5, 98, [[1, 0.5, 1.5], [1.51, 0.35, 1.2], [2.76, 0.4, 1], [4.1, 0.25, 0.7], [6.3, 0.14, 0.4]], 0.8, to);
  for (const off of [0, 7, 12]) mouth(k, t + 0.6, { hz: up(98, off), vol: [[0.5, 0.16], [0.9, 0.14], [1.4, 0]], says: [[0, 'o'], [1.4, 'a']], breath: 0.4, to: k.hall });
  return 2;
};

/** A motor, going somewhere. */
export const servo = (k: Kit, t: number, seconds: number, from: number, to: number, loud: number): void => {
  const case_ = through(k, t, [['highpass', 260], ['peaking', 1500, 1.2, 7], ['lowpass', 5200]]);
  tone(k, t, { wave: [1, 0.2, 0.6, 0.15, 0.35, 0.1, 0.2], hz: [[0, from * 0.7], [seconds * 0.15, from], [seconds * 0.85, to], [seconds, to * 0.8]], wobble: [31, 0.25], vol: [[0.02, loud * 0.4], [seconds * 0.9, loud * 0.36], [seconds, 0]], to: case_ });
  hiss(k, t, { vol: [[0.02, loud * 0.12], [seconds * 0.9, loud * 0.12], [seconds, 0]], pass: [['bandpass', [[0, from * 4], [seconds, to * 4]], 2]] });
};

/** Something heavy finding the place it's meant to be. */
export const latch = (k: Kit, t: number, loud: number, hz = 420): void => {
  thud(k, t, loud * 0.8, 105);
  clang(k, t, hz, 0.14, loud * 0.4);
  hiss(k, t, { vol: [[0.001, loud * 0.6], [0.03, 0]], pass: [['bandpass', 1900, 1]] });
};

/** Everything goes where it goes. Then he remembers his manners. */
const gearshift: Sound = (k, t) => {
  servo(k, t, 0.3, 210, 460, 0.9);
  latch(k, t + 0.31, 0.8);
  servo(k, t + 0.4, 0.24, 520, 300, 0.8);
  latch(k, t + 0.65, 1, 330);
  hoot(k, t + 0.94, [523, 659], 0.1, 0.5);
  hoot(k, t + 1.1, [523, 659], 0.22, 0.5);
  return 1.4;
};

/** Battle stations. It's a pickup. */
const overdrive: Sound = (k, t) => {
  const deck = crunch(k, 2, through(k, t, [['highpass', 280], ['peaking', 1300, 1, 8], ['lowpass', 5200]], level(k, 0.6)));
  for (const at of [0, 0.5]) for (const off of [0, 5]) tone(k, t + at, { wave: 'sawtooth', hz: [[0, up(330, off)], [0.4, up(698, off)]], vol: [[0.02, 0.3], [0.38, 0.32], [0.42, 0]], to: deck });
  latch(k, t + 1.06, 0.7, 540);
  for (const at of [1.2, 1.3]) tone(k, t + at, { wave: [1, 0.2], hz: 1180, vol: [[0.004, 0.32], [0.06, 0]] });
  return 1.45;
};

/** Something being enjoyed at speed. `hz` is how big the mouth is. */
export const munch = (k: Kit, t: number, bites: number, loud: number, hz = 900): void => {
  for (let i = 0; i < bites; i++) {
    const at = i * 0.15;
    hiss(k, t + at, { vol: knocks([[0, loud], [0.018, loud * 0.5], [0.033, loud * 0.8], [0.055, loud * 0.35]], 0.02), pass: [['bandpass', about(hz, 0.15), 0.9], ['peaking', hz * 2.4, 1.2, 7]] });
    mouth(k, t + at + 0.05, { hz: hz * 0.36, vol: [[0.015, loud * 0.35], [0.07, 0]], says: [[0, 'm'], [0.04, 'o'], [0.08, 'm']], size: 0.75 });
  }
};

/** It's bouncing. It might be round to that as well. */
const pompom: Sound = (k, t) => {
  for (const [i, at] of [0, 0.24, 0.48].entries()) {
    const hz = up(330, i * 4);
    tone(k, t + at, { wave: [1, 0.5, 0.25, 0.1], hz: [[0, hz], [0.05, hz * 1.7], [0.2, hz * 1.25]], wobble: [[[0, 14], [0.2, 26]], [[0, 2.4], [0.2, 0.3]]], vol: [[0.006, 0.6], [0.2, 0]] });
    thud(k, t + at, 0.3, 170);
  }
  munch(k, t + 0.8, 3, 0.8, 1250);
  bubbles(k, t + 1.24, 1, 0.06, 0.6, 330);
  return 1.35;
};

export const CAST_HORNS = {
  cardboard, vito, stavros, missBehave, alex, teddy, roxie, tanaka, priya, kenji, singh, jiyoon, influencer, cassandra, mortimer, altitude, snooze, examiner, pablo,
  zip, xandria, maximus, chronos, rex, blur, momentum, voltage, flashstep,
  grit, burst, madoria, hexa, gearshift, overdrive, pompom,
  evelyn: evelynHorn, shoggoth: gloopkinsHorn,
  ...LODGE_HORNS,
  ...ONAIR_HORNS,
  ...SCIFI_HORNS,
  ...MOVIE_HORNS,
} satisfies Partial<Record<DriverId, Sound>>;
