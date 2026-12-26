import type { FormId, MoveId } from '../game/types.ts';
import { brass, chip, harp, pitch, playLine, strings, timpani } from './band.ts';
import { latch, munch, servo, zap } from './cast/horns.ts';
import { ONAIR_FORMS } from './cast/onair.ts';
import { bowed, drip, foghorn, wave } from './eldritch.ts';
import { about, crunch, hiss, judder, type Kit, knocks, mouth, type Points, type Sound, struck, through, tone, up, type Vowel } from './kit.ts';
import { purr } from './oddities.ts';
import { bubbles, clang, coins, ding, door, engine, glass, hubcap, splash, thud, whoosh } from './props.ts';

/** What it sounds like when a driver turns into something, and when they do what they've been asked. */

/** Out through the nose. How it goes says how it's going. */
const breath = (k: Kit, t: number, seconds: number, loud: number, hz = 900): void =>
  hiss(k, t, { vol: [[seconds * 0.3, loud], [seconds, 0]], pass: [['bandpass', [[0, hz], [seconds, hz * 0.5]], 1.1]] });

/** A man, getting bigger. */
const roar = (k: Kit, t: number, hz: Points, vol: Points, says: readonly (readonly [at: number, vowel: Vowel])[], amount: number): void =>
  mouth(k, t, { hz, vol, says, shake: 2.2, wobble: [23, 0.8], size: 1.22, breath: 0.3, to: crunch(k, amount) });

/** Something filling up. */
const surge = (k: Kit, t: number, seconds: number, from: number, to: number, loud: number): void => {
  hiss(k, t, { vol: [[seconds * 0.8, loud * 0.5], [seconds, 0]], pass: [['bandpass', [[0, from * 2], [seconds, to * 4]], 1.2]] });
  tone(k, t, { wave: [1, 0.5, 0.3, 0.2], hz: [[0, from], [seconds, to]], vol: [[seconds * 0.8, loud * 0.4], [seconds, 0]] });
};

const chord = (k: Kit, t: number, notes: string, seconds: number, loud: number): void => {
  for (const note of notes.split(' ')) brass(k, t, pitch(note), seconds, loud);
};

/** An empty stomach. `loud` is how empty. */
const rumble = (k: Kit, t: number, seconds: number, loud: number, size = 1): void => {
  const inside = judder(k, t, seconds, [[0, 9], [seconds * 0.4, 21], [seconds, 7]], 0.95, through(k, t, [['peaking', 240 / size, 1.5, 10], ['peaking', 620 / size, 2, 8], ['lowpass', 1500 / size]]));
  tone(k, t, { wave: 'sawtooth', hz: [[0, 74 / size], [seconds * 0.45, 118 / size], [seconds, 62 / size]], shake: 2.5, vol: [[seconds * 0.15, loud], [seconds * 0.6, loud * 0.7], [seconds, 0]], to: inside });
  bubbles(k, t + seconds * 0.5, 4, seconds * 0.45, loud * 0.8, 260 / size);
};

const run = (k: Kit, t: number, notes: string, gap: number, loud: number, seconds = 0.07): void => notes.split(' ').forEach((note, i) => chip(k, t + i * gap, pitch(note), seconds, loud));

/** A music box, doing its best. The last note is as wrong as you like. */
const chime = (k: Kit, t: number, notes: string, loud: number, off = 0): void => {
  const all = notes.split(' ');
  all.forEach((note, i) => {
    const hz = up(pitch(note), i === all.length - 1 ? off : 0);
    for (const [out, share] of [[k.out, 1], [k.hall, 0.5]] as const) ding({ ...k, out }, t + i * 0.13, hz, 0.8, loud * share);
  });
};

export const FORM_SOUNDS: Record<FormId, Sound> = {
  /* Dash. Up and running, and then not. */
  upright: (k, t) => {
    ding(k, t, pitch('G5'), 0.3, 0.3);
    ding(k, t + 0.14, pitch('D6'), 0.45, 0.35);
    return 0.65;
  },
  tripped: (k, t) => {
    whoosh(k, t, 0.3, 0.45, 2200, 500);
    for (const at of [0.3, 0.42, 0.51]) hiss(k, t + at, { vol: [[0.003, 0.5], [0.05, 0]], pass: [['bandpass', 1100, 3]] });
    ding(k, t + 0.75, pitch('D6'), 0.4, 0.3);
    return 1.2;
  },
  /* Val. An extinguisher, and then up she goes. */
  unlit: (k, t) => {
    hiss(k, t, { vol: [[0.05, 0.3], [0.45, 0.2], [0.6, 0]], pass: [['highpass', 2600]] });
    return 0.65;
  },
  alight: (k, t) => {
    whoosh(k, t, 0.6, 0.5, 260, 1900);
    for (const at of [0.1, 0.22, 0.31, 0.44, 0.52]) hiss(k, t + at, { vol: [[0.004, 0.35], [0.05, 0]], pass: [['bandpass', 1700, 2]] });
    ding(k, t + 0.6, pitch('D6'), 0.5, 0.35);
    return 1.15;
  },

  /* Ruts */
  calm: (k, t) => {
    breath(k, t, 1, 0.5, 620);
    return 1;
  },
  irritated: (k, t) => {
    roar(k, t, [[0, 58], [0.3, 70], [0.6, 54]], [[0.1, 0.9], [0.4, 0.8], [0.62, 0]], [[0, 'r'], [0.4, 'm'], [0.62, 'm']], 2);
    breath(k, t + 0.5, 0.35, 0.5, 1100);
    return 0.85;
  },
  berserker: (k, t) => {
    clang(k, t, 190, 0.5, 0.4);
    roar(k, t + 0.08, [[0, 84], [0.35, 150], [0.95, 78]], [[0.05, 1], [0.6, 1], [0.98, 0]], [[0, 'r'], [0.2, 'a'], [0.98, 'er']], 4);
    return 1.1;
  },
  // The wheel's come off in his hands. He's going to use it.
  roadRage: (k, t) => {
    hiss(k, t, { vol: [[0.002, 1], [0.12, 0.4], [0.3, 0]], pass: [['lowpass', [[0, 5200], [0.3, 700]]]] });
    clang(k, t, 150, 0.8, 0.6);
    thud(k, t, 1, 70);
    for (const [off, loud] of [[0, 1], [7, 0.5]] as const) roar(k, t + 0.12, ([[0, 82], [0.4, 178], [1.1, 164], [1.5, 70]] as Points).map(([at, hz]) => [at, up(hz, off)] as const), [[0.05, loud], [1.1, loud], [1.52, 0]], [[0, 'r'], [0.2, 'a'], [1.1, 'a'], [1.52, 'er']], 6);
    struck(k, t + 1.3, 940, [[1, 0.4, 0.1], [2.3, 0.3, 0.06]], 0.8);
    return 1.75;
  },

  /* Barry Burst */
  hungryBarry: (k, t) => {
    rumble(k, t, 0.95, 0.9);
    return 1;
  },
  // Like a hairdryer being put away.
  barry: (k, t) => {
    tone(k, t, { wave: [1, 0.5, 0.3], hz: [[0, 700], [0.55, 110]], vol: [[0.01, 0.35], [0.5, 0.12], [0.6, 0]] });
    hiss(k, t, { vol: [[0.02, 0.3], [0.55, 0]], pass: [['bandpass', [[0, 3600], [0.55, 500]], 1]] });
    return 0.65;
  },
  superBarry: (k, t) => {
    surge(k, t, 0.4, 160, 520, 0.7);
    chord(k, t + 0.4, 'E4 G#4 B4 E5', 0.5, 0.34);
    ding(k, t + 0.42, pitch('E6'), 0.7, 0.4);
    return 0.95;
  },
  megaBarry: (k, t) => {
    surge(k, t, 0.5, 120, 700, 0.8);
    zap(k, t + 0.42, 0.22, 0.8);
    thud(k, t + 0.5, 1, 62);
    chord(k, t + 0.5, 'F#3 C#4 F#4 A#4 C#5 F#5', 0.8, 0.32);
    timpani(k, t + 0.5, pitch('F#2'), 0, 0.8);
    zap(k, t + 0.95, 0.1, 0.5);
    return 1.4;
  },
  // Somewhere above him, a roof rack.
  beyondReason: (k, t) => {
    hiss(k, t, { vol: [[0.7, 0.6], [0.86, 0]], pass: [['lowpass', [[0, 160], [0.85, 900]]], ['peaking', 90, 1, 9]] });
    mouth(k, t + 0.1, { hz: [[0, 150], [0.72, 420]], shake: 1.2, vol: [[0.05, 0.6], [0.66, 1.1], [0.74, 0]], says: [[0, 'a'], [0.74, 'a']], size: 0.96, to: crunch(k, 3) });
    hiss(k, t + 0.88, { vol: [[0.002, 1.3], [0.2, 0.7], [1.2, 0]], pass: [['lowpass', [[0, 8000], [0.15, 1800], [1.2, 160]]]] });
    thud(k, t + 0.88, 1.3, 46);
    chord(k, t + 0.9, 'A3 E4 A4 C#5 E5 A5', 1, 0.3);
    zap(k, t + 1.05, 0.3, 0.6);
    hubcap(k, t + 1.5, 0.35);
    return 2.2;
  },

  /* Jiyoon */
  noCombo: (k, t) => {
    run(k, t, 'E5 D#5 D5 C#5', 0.09, 0.6, 0.08);
    chip(k, t + 0.38, pitch('C3'), 0.3, 0.8);
    return 0.72;
  },
  combo: (k, t) => {
    run(k, t, 'C5 E5 G5', 0.06, 0.6);
    return 0.28;
  },
  bigCombo: (k, t) => {
    run(k, t, 'D5 F#5 A5 D6', 0.055, 0.65);
    return 0.32;
  },
  fullCombo: (k, t) => {
    run(k, t, 'E5 G#5 B5 E6 B5 E6 G#6 B6', 0.05, 0.7);
    hiss(k, t + 0.35, { vol: [[0.003, 0.45], [0.25, 0]], pass: [['highpass', 3000]] });
    return 0.6;
  },

  /* Voltage */
  idle: (k, t) => {
    tone(k, t, { wave: 'sawtooth', hz: [[0, 200], [0.7, 50]], vol: [[0.01, 0.4], [0.72, 0]], to: through(k, t, [['highpass', 160], ['lowpass', [[0, 2600], [0.7, 400]]]]) });
    return 0.75;
  },
  charged: (k, t) => {
    tone(k, t, { wave: [1, 0.3, 0.2], hz: [[0, 420], [0.55, 1900]], vol: [[0.45, 0.35], [0.58, 0]] });
    zap(k, t + 0.52, 0.12, 0.7);
    return 0.7;
  },
  overloaded: (k, t) => {
    tone(k, t, { wave: [1, 0.3, 0.2], hz: [[0, 900], [0.4, 3600]], vol: [[0.3, 0.3], [0.42, 0]] });
    zap(k, t + 0.35, 0.45, 1);
    // That was the fuse.
    hiss(k, t + 0.82, { vol: [[0.001, 1], [0.05, 0]], pass: [['bandpass', 1800, 0.8]] });
    glass(k, t + 0.83, 0.35);
    return 1.15;
  },

  /* Clementine */
  smiling: (k, t) => {
    chime(k, t, 'C6 E6 G6 C7', 0.5);
    return 0.95;
  },
  // It's the same tune. It's coming the other way.
  dread: (k, t) => {
    for (const [i, note] of ['C5', 'G5', 'Eb5', 'B4'].entries()) {
      const hz = pitch(note);
      tone(k, t + i * 0.2, { wave: [1, 0.2, 0.35, 0.1], hz: [[0, hz], [0.45, up(hz, -0.7)]], vol: [[0.05, 0.01], [0.4, 0.3], [0.46, 0]] });
    }
    for (const off of [0, 0.6, 6]) strings(k, t + 0.35, up(pitch('F#3'), off), 1.1, 0.2);
    mouth(k, t + 0.75, { hz: [[0, 92], [0.8, 71]], vol: [[0.2, 0.8], [0.6, 0.6], [0.85, 0]], says: [[0, 'u'], [0.4, 'i'], [0.85, 'e']], size: 1.25, breath: 0.95, to: k.hall });
    return 1.75;
  },

  /* Hexa */
  purring: (k, t) => {
    purr(k, t, 0, 1.1, 1);
    mouth(k, t + 0.15, { hz: [[0, 480], [0.14, 640], [0.3, 590]], vol: [[0.03, 0.4], [0.2, 0.35], [0.32, 0]], says: [[0, 'm'], [0.12, 'er'], [0.32, 'm']], size: 0.55 });
    return 1.15;
  },
  // Hmf.
  sulking: (k, t) => {
    mouth(k, t, { hz: [[0, 610], [0.1, 520], [0.24, 380]], vol: [[0.015, 0.8], [0.14, 0.6], [0.26, 0]], says: [[0, 'm'], [0.08, 'er'], [0.2, 'm']], size: 0.55, breath: 0.2 });
    breath(k, t + 0.22, 0.28, 0.5, 2300);
    thud(k, t + 0.5, 0.35, 190);
    return 0.6;
  },

  /* Gearshift */
  taxiMode: (k, t) => {
    servo(k, t, 0.26, 460, 240, 0.8);
    latch(k, t + 0.27, 0.8);
    ding(k, t + 0.42, 1568, 0.5, 0.4);
    return 0.75;
  },
  robotMode: (k, t) => {
    for (const [at, from, to] of [[0, 180, 420], [0.26, 260, 610], [0.5, 340, 820]] as const) servo(k, t + at, 0.2, from, to, 0.8);
    for (const at of [0.22, 0.47, 0.72]) latch(k, t + at, 0.7, 520);
    tone(k, t + 0.86, { wave: [1, 0.2], hz: [[0, 660], [0.1, 660], [0.11, 990], [0.24, 990]], vol: [[0.006, 0.3], [0.24, 0]] });
    return 1.15;
  },
  heavyMode: (k, t) => {
    servo(k, t, 0.5, 90, 170, 1);
    hiss(k, t + 0.1, { vol: [[0.05, 0.5], [0.4, 0]], pass: [['bandpass', [[0, 3000], [0.4, 900]], 0.9]] });
    latch(k, t + 0.52, 1, 190);
    thud(k, t + 0.74, 1.2, 55);
    clang(k, t + 0.74, 120, 0.7, 0.5);
    engine(k, t + 0.8, { revs: [[0, 40], [0.3, 62], [0.6, 45]], vol: [[0.05, 0.5], [0.6, 0]] });
    return 1.4;
  },
  sound: (k, t) => {
    for (let i = 0; i < 6; i++) struck(k, t + i * 0.055, 1500 + i * 60, [[1, 0.6, 0.02], [2.7, 0.3, 0.012]]);
    struck(k, t + 0.42, 1320, [[1, 0.6, 0.35], [2.4, 0.4, 0.2]], 0.9);
    ding(k, t + 0.5, 1976, 0.6, 0.4);
    return 0.95;
  },
  // That's not supposed to be on the outside.
  worn: (k, t) => {
    const hinge = judder(k, t, 0.6, [[0, 26], [0.6, 41]], 0.85, through(k, t, [['peaking', 780, 4, 11], ['lowpass', 3600]]));
    tone(k, t, { wave: 'sawtooth', hz: [[0, 210], [0.35, 150], [0.6, 260]], shake: 2, vol: [[0.05, 0.4], [0.55, 0.3], [0.6, 0]], to: hinge });
    for (const [at, hz] of [[0.7, 2200], [0.92, 2320], [1.08, 2410], [1.19, 2480]] as const) struck(k, t + at, hz, [[1, 0.5, 0.09], [1.6, 0.4, 0.06]], 1.3 - at);
    return 1.4;
  },

  /* Lady Overdrive */
  standby: (k, t) => {
    latch(k, t, 0.6, 620);
    for (const hz of [82, 164, 247]) tone(k, t + 0.06, { wave: [1, 0.4, 0.2], hz: [[0, hz * 0.7], [0.4, hz]], vol: [[0.35, 0.22], [0.75, 0]] });
    return 0.8;
  },
  drained: (k, t) => {
    for (const hz of [494, 247, 124]) tone(k, t, { wave: [1, 0.5, 0.25], hz: [[0, hz], [0.8, hz * 0.42]], vol: [[0.01, 0.25], [0.5, 0.18], [0.85, 0]] });
    latch(k, t + 0.86, 0.4, 420);
    return 1.05;
  },
  mobility: (k, t) => {
    latch(k, t, 0.6, 700);
    engine(k, t + 0.08, { revs: [[0, 70], [0.7, 240]], vol: [[0.05, 0.4], [0.6, 0.55], [0.75, 0]] });
    whoosh(k, t + 0.2, 0.6, 0.8, 500, 5200);
    return 0.85;
  },
  defence: (k, t) => {
    for (const [hz, off] of [[196, -0.1], [294, 0.1], [392, 0]] as const) for (const to of [k.out, k.hall]) tone(k, t, { wave: [1, 0.4, 0.25, 0.1], hz: [[0, up(hz, off - 5)], [0.18, up(hz, off)], [0.9, up(hz, off)]], wobble: [9, 0.2], vol: [[0.16, 0.24], [0.6, 0.16], [0.95, 0]], to });
    hiss(k, t, { vol: [[0.14, 0.3], [0.5, 0]], pass: [['bandpass', [[0, 900], [0.4, 5200]], 2]] });
    return 0.95;
  },
  analysis: (k, t) => {
    for (const [at, hz] of [[0, 1480], [0.12, 1480], [0.24, 1480]] as const) tone(k, t + at, { wave: [1, 0.15], hz, vol: [[0.004, 0.25], [0.05, 0]] });
    for (const to of [k.out, k.hall]) tone(k, t + 0.42, { wave: [1, 0.1], hz: [[0, 1180], [0.6, 1120]], vol: [[0.006, 0.45], [0.7, 0]], to });
    return 1.05;
  },

  /* Dollop */
  // Pardon.
  fed: (k, t) => {
    mouth(k, t, { hz: [[0, 210], [0.09, 330], [0.19, 250]], shake: 2, vol: [[0.012, 0.9], [0.14, 0.8], [0.2, 0]], says: [[0, 'u'], [0.08, 'er'], [0.2, 'm']], size: 0.62, wave: 'sawtooth' });
    ding(k, t + 0.26, 2093, 0.5, 0.35);
    return 0.65;
  },
  peckish: (k, t) => {
    rumble(k, t, 0.5, 0.7, 0.55);
    return 0.55;
  },
  starving: (k, t) => {
    rumble(k, t, 1, 1.1, 0.7);
    mouth(k, t + 0.6, { hz: [[0, 700], [0.18, 880], [0.6, 430]], wobble: [8, 1.1], vol: [[0.04, 0.8], [0.45, 0.6], [0.62, 0]], says: [[0, 'o'], [0.3, 'u'], [0.62, 'm']], size: 0.55 });
    return 1.3;
  },

  /* Evelyn */
  // Heels, a filing cabinet, and nothing dripping.
  lowWater: (k, t) => {
    for (const at of [0, 0.17]) struck(k, t + at, 1250, [[1, 0.6, 0.05], [2.4, 0.3, 0.025]]);
    ding(k, t + 0.4, 2093, 0.5, 0.45);
    drip(k, t + 0.62, 0.25);
    return 0.85;
  },
  halfTide: (k, t) => {
    wave(k, t, 0.9, 0.7);
    for (const [i, at] of [0.3, 0.48, 0.62].entries()) drip(k, t + at, 0.6, 700 + i * 160);
    bubbles(k, t + 0.55, 5, 0.3, 0.45, 320);
    return 1;
  },
  // She's got the afternoon off. The other one hasn't.
  highWater: (k, t) => {
    wave(k, t, 1.3, 1);
    foghorn(k, t + 0.25, 87, 0.75, 0.6);
    bubbles(k, t + 0.5, 10, 0.6, 0.5, 260);
    bowed(k, t + 0.6, 440, 0.8, 0.4);
    return 1.45;
  },
  ...ONAIR_FORMS,
};

/** Every move that doesn't turn them into something, which would have its own. */
export const MOVE_SOUNDS: Partial<Record<MoveId, Sound>> = {
  pasty: (k, t) => {
    hiss(k, t, { vol: knocks([[0, 0.5], [0.06, 0.8], [0.11, 0.4], [0.17, 0.7]], 0.05), pass: [['highpass', 2200]] });
    munch(k, t + 0.3, 3, 0.9, 760);
    return 0.8;
  },
  roast: (k, t) => {
    clang(k, t, 1400, 0.35, 0.25);
    for (const at of [0.14, 0.2]) struck(k, t + at, about(2600, 0.05), [[1, 0.5, 0.1], [1.7, 0.3, 0.07]]);
    // Gravy.
    bubbles(k, t + 0.32, 6, 0.4, 0.7, 240);
    munch(k, t + 0.78, 5, 0.9, 700);
    return 1.6;
  },
  earth: (k, t) => {
    zap(k, t, 0.35, 0.9);
    thud(k, t + 0.36, 1, 66);
    tone(k, t + 0.36, { wave: 'sawtooth', hz: [[0, 120], [0.5, 48]], vol: [[0.004, 0.4], [0.55, 0]], to: through(k, t, [['lowpass', [[0.3, 1800], [0.9, 240]]]]) });
    return 0.95;
  },
  wish: (k, t) => {
    chime(k, t, 'G5 B5 D6 G6 B6', 0.5, -0.6);
    for (const [i, note] of ['G4', 'D5', 'G5', 'A5', 'D6', 'G6'].entries()) harp({ ...k, out: k.hall }, t + 0.3 + i * 0.05, pitch(note), 1, 0.4);
    // Signed for.
    hiss(k, t + 1, { vol: [[0.02, 0.5], [0.12, 0.6], [0.16, 0.2], [0.34, 0.7], [0.36, 0]], pass: [['bandpass', [[0, 2600], [0.35, 4600]], 1.7]] });
    return 1.45;
  },
  quietWord: (k, t) => {
    for (let i = 0; i < 3; i++) thud(k, t + i * 0.3, 0.7, 84);
    // Cracks both hands. He's doing it politely.
    for (const [i, at] of [0.98, 1.05, 1.1, 1.18].entries()) {
      hiss(k, t + at, { vol: [[0.001, 1], [0.016, 0]], pass: [['bandpass', 1200 + i * 210, 2.4]] });
      struck(k, t + at, 640 + i * 90, [[1, 0.5, 0.02]]);
    }
    door(k, t + 1.36, 0.6);
    return 1.65;
  },
  luckyPaw: (k, t) => {
    for (const at of [0, 0.22]) {
      thud(k, t + at, 0.5, 210);
      hiss(k, t + at, { vol: [[0.002, 0.6], [0.05, 0]], pass: [['bandpass', 1900, 1]] });
    }
    chime(k, t + 0.42, 'E6 A6', 0.6);
    return 0.95;
  },
  // One each. Then it's got eight.
  nineLives: (k, t) => {
    for (let i = 0; i < 9; i++) struck(k, t + i * 0.085, up(988, -i * 1.4), [[1, 0.5, 0.2], [2.76, 0.25, 0.09]], i === 8 ? 1.2 : 0.7);
    mouth(k, t + 0.86, { hz: [[0, 620], [0.08, 760], [0.28, 560]], vol: [[0.02, 0.55], [0.2, 0.45], [0.3, 0]], says: [[0, 'm'], [0.05, 'i'], [0.3, 'u']], size: 0.55 });
    return 1.2;
  },
  // The purring comes by itself.
  earRub: (k, t) => {
    hiss(k, t, { vol: knocks([[0, 0.5], [0.13, 0.6], [0.26, 0.5], [0.39, 0.65], [0.52, 0.5]], 0.11), pass: [['bandpass', 2700, 1.1]] });
    mouth(k, t + 0.2, { hz: [[0, 420], [0.2, 520], [0.45, 470]], vol: [[0.05, 0.4], [0.3, 0.35], [0.48, 0]], says: [[0, 'm'], [0.25, 'er'], [0.48, 'm']], size: 0.55, breath: 0.3 });
    return 0.7;
  },
  tinyRewind: (k, t) => {
    const tape = through(k, t, [['highpass', 420], ['lowpass', 5200]]);
    tone(k, t, { wave: 'sawtooth', hz: [[0, 420], [0.15, 1500], [0.62, 2300], [0.74, 300]], wobble: [27, 3.5], vol: [[0.03, 0.24], [0.66, 0.24], [0.76, 0]], to: tape });
    hiss(k, t, { vol: [[0.05, 0.3], [0.68, 0.3], [0.76, 0]], pass: [['bandpass', [[0, 1200], [0.6, 4200]], 1.4]], to: tape });
    latch(k, t + 0.78, 0.6, 700);
    return 0.95;
  },
  service: (k, t) => {
    for (let i = 0; i < 9; i++) struck(k, t + i * 0.05, about(1700, 0.03), [[1, 0.5, 0.018], [2.9, 0.3, 0.012]]);
    for (const [at, hz] of [[0.56, 880], [0.78, 940]] as const) clang(k, t + at, hz, 0.2, 0.4);
    hiss(k, t + 1, { vol: [[0.02, 0.6], [0.35, 0]], pass: [['bandpass', [[0, 5200], [0.35, 2400]], 1]] });
    return 1.35;
  },
  bun: (k, t) => {
    splash(k, t, 0.12, 0.12);
    munch(k, t + 0.06, 3, 0.9, 1250);
    ding(k, t + 0.56, 1760, 0.4, 0.35);
    return 0.8;
  },
  cake: (k, t) => {
    playLine(k, t, harp, 'C5 E5 G5 C6', 0.06, 0.6);
    munch(k, t + 0.34, 7, 1, 1100);
    // There was a coin in it.
    coins(k, t + 1.4, 1, 0.02, 0.5);
    return 1.65;
  },
  towel: (k, t) => {
    hiss(k, t, { vol: knocks([[0, 0.7], [0.13, 0.9], [0.26, 0.7], [0.39, 0.9]], 0.12), pass: [['bandpass', 1700, 0.8]] });
    drip(k, t + 0.6, 0.5);
    return 0.75;
  },
  // All of it, and then the last bit.
  jugOfWater: (k, t) => {
    hiss(k, t, { vol: [[0.06, 0.5], [0.6, 0.4], [0.72, 0]], pass: [['bandpass', [[0, 800], [0.7, 1500]], 1.1]], to: judder(k, t, 0.75, [[0, 9], [0.7, 15]], 0.6) });
    bubbles(k, t + 0.04, 9, 0.62, 0.7, 260);
    drip(k, t + 0.82, 0.6);
    return 0.98;
  },
};
