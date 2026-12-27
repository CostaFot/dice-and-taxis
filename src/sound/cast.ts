import type { DriverId } from '../game/types.ts';
import { pitch } from './band.ts';
import { CAST_HORNS } from './cast/horns.ts';
import { armour, breathing, purrs, screams } from './cast/scifi.ts';
import { CAST_VOICES, echo } from './cast/voices.ts';
import { EFFECTS } from './effects.ts';
import { snore } from './fantasy.ts';
import { crunch, hiss, judder, type Kit, level, mouth, type Points, type Sound, struck, through, tone } from './kit.ts';
import { bell, clang, crowd, ding, hoot, raspberry, shutter, slurp } from './props.ts';
import { breaksIntoSong } from './singing.ts';
import { speak, type Voice } from './speech.ts';

/** What each driver sounds like: how they talk, and what they've got instead of a horn. */

/** Two of them in one car. Keith goes first, and Marge has the last word. */
const MARGE: Voice = { hz: 218, range: 6, speed: 1.25, size: 0.87, breath: 0.25 };

/** Everybody's but Driver Guy's. He hasn't got one, so it's his armour that you hear. */
export const VOICES: Record<Exclude<DriverId, 'driverGuy' | 'anthropomorph'>, Voice> = {
  doris: { hz: 214, range: 6.5, speed: 1.02, size: 0.83, breath: 0.13, shake: 0.4, wobble: [6.1, 0.3] },
  kev: { hz: 152, range: 6, speed: 1.5, size: 0.95, breath: 0.16 },
  // Nothing but air. He thinks it helps.
  norman: { hz: 110, range: 3, speed: 1.2, breath: 1, loud: 1.9 },
  bernadette: { hz: 184, range: 6, speed: 1.05, size: 0.84, breath: 0.11, shake: 0.3, via: echo },
  // With his mouth full.
  barry: { hz: 106, range: 3.5, speed: 0.85, size: 1.12, breath: 0.2, loud: 1.4, via: (k, t) => through(k, t, [['lowpass', 1050, 1], ['peaking', 420, 1.5, 6]]) },
  gloria: { hz: 198, range: 8, speed: 1.28, size: 0.83, breath: 0.12, shake: 0.5 },
  handbrake: {
    hz: 124, range: 4.5, speed: 1.05, breath: 0.15,
    // Through the club's own speakers, and back again.
    via: (k, t) => {
      const mic = through(k, t, [['highpass', 260], ['peaking', 1800, 1, 6], ['lowpass', 4200]]);
      const wall = k.ctx.createDelay(1);
      wall.delayTime.value = 0.19;
      mic.connect(wall);
      wall.connect(level(k, 0.4));
      wall.connect(level(k, 0.25, k.hall));
      return mic;
    },
  },
  steve: {
    hz: 116, range: 1.6, speed: 1.1, breath: 0.12, loud: 0.75,
    // He's not on the radio. He just sounds like that.
    via: (k, t, seconds) => {
      for (const at of [0, seconds]) hiss(k, t + at, { vol: [[0.004, 0.32], [0.07, 0.2], [0.09, 0]], pass: [['bandpass', 1900, 0.7]] });
      return crunch(k, 3, through(k, t, [['highpass', 480], ['peaking', 1400, 1.2, 7], ['lowpass', 2700]]));
    },
  },
  tiny: { hz: 76, range: 4.5, speed: 0.92, size: 1.2, breath: 0.24, loud: 1.25 },
  voss: { hz: 176, range: 3.5, speed: 1.35, size: 0.84, breath: 0.1, shake: 0.35 },
  dunmores: { hz: 112, range: 4.5, speed: 1.2, size: 1.05, breath: 0.2 },
  cabby: { hz: 165, range: 0, speed: 1.05, size: 0.95, wave: 'square', robot: true, loud: 0.8, via: (k, t, seconds) => judder(k, t, seconds, 62, 0.55) },
  vesper: { hz: 84, range: 7, speed: 0.74, size: 1.12, breath: 0.24, wobble: [4.6, 0.5], via: echo },
  brenda: { hz: 204, range: 2.2, speed: 1.48, size: 0.86, breath: 0.08 },
  gary: {
    hz: 134, range: 6, speed: 1.3, breath: 0.15,
    // You're on speaker.
    via: (k, t) => {
      const both = level(k, 0.85);
      const line = k.ctx.createDelay(1);
      line.delayTime.value = 0.15;
      both.connect(line);
      line.connect(through(k, t, [['highpass', 700], ['peaking', 1700, 1.4, 8], ['lowpass', 3000]], level(k, 0.4)));
      return both;
    },
  },
  unit404: {
    hz: 98, range: 3, speed: 0.9, size: 1.12, breath: 0.05, wave: 'sawtooth', robot: true, loud: 0.9,
    // Out of a loudhailer, and then off the building opposite. One of the wires is loose.
    via: (k, t, seconds) => {
      const horn = crunch(k, 3, judder(k, t, seconds, 7.5, 0.3, through(k, t, [['highpass', 420], ['peaking', 1150, 1.3, 9], ['lowpass', 3000]])));
      const opposite = k.ctx.createDelay(1);
      opposite.delayTime.value = 0.13;
      const both = level(k, 1, horn);
      both.connect(opposite);
      opposite.connect(through(k, t, [['highpass', 600], ['lowpass', 2200]], level(k, 0.3)));
      return both;
    },
  },
  nyx: {
    hz: 170, range: 2.6, speed: 1.42, size: 0.88, breath: 0.16,
    // Half of it comes out of the collar.
    via: (k, t) => {
      const both = level(k, 0.8);
      const collar = k.ctx.createDelay(0.1);
      collar.delayTime.value = 0.006;
      both.connect(collar);
      collar.connect(through(k, t, [['highpass', 500], ['peaking', 2600, 1.6, 7]], level(k, 0.55)));
      return both;
    },
  },
  hester: {
    hz: 158, range: 2.3, speed: 0.92, size: 0.91, breath: 0.26,
    // Dennis, on her shoulder.
    via: (k, t, seconds) => {
      snore(k, t + seconds * 0.45, 1);
      return k.out;
    },
  },
  pouncealot: {
    hz: 138, range: 8.8, speed: 0.98, size: 1.02, breath: 0.1, wobble: [5, 0.25], loud: 1.1,
    // The visor comes down halfway through. He carries on.
    via: (k, t, seconds) => {
      const shuts = t + seconds * 0.55;
      const both = k.ctx.createGain();
      both.gain.value = 0.3;
      const open = level(k, 1);
      const visor = level(k, 0, through(k, t, [['peaking', 520, 3, 9], ['lowpass', 1050, 1], ['lowpass', 1300]], level(k, 0.42)));
      open.gain.setValueAtTime(0.015, shuts);
      visor.gain.setValueAtTime(1, shuts);
      both.connect(open);
      both.connect(visor);
      clang(k, shuts, 330, 0.14, 0.5);
      return both;
    },
  },
  ...CAST_VOICES,
};

/** Reads out a line the way this driver would. Quotes take turns when there are two of them. */
export function says(k: Kit, t: number, id: DriverId, line: string, singing = true): number {
  if (id === 'driverGuy') return armour(k, t, line);
  if (id === 'anthropomorph') return screams(k, t, line);
  if (singing) return breaksIntoSong(k, t, id, line, (at, said) => says(k, at, id, said, false));
  const turns = id === 'dunmores' ? (line.match(/“[^”]*”/g) ?? [line]) : [line];
  let at = 0;
  turns.slice(0, 4).forEach((turn, i) => {
    at += speak(k, t + at, turn, i % 2 ? MARGE : VOICES[id]) * 0.96;
  });
  return at;
}

/** Thinking it over, for as long as it takes. */
export function hums(k: Kit, t: number, id: DriverId, seconds: number): number {
  if (id === 'driverGuy') return breathing(k, t, seconds);
  if (id === 'anthropomorph') return purrs(k, t, seconds);
  const { hz, size, via, loud = 1, wave, robot } = VOICES[id];
  const out = via?.(k, t, seconds) ?? k.out;
  if (robot) {
    for (let at = 0; at < seconds - 0.05; at += 0.11) tone(k, t + at, { wave: 'square', hz: hz * [2, 3, 4, 6][Math.floor(Math.random() * 4)]!, vol: [[0.005, 0.14], [0.07, 0]], to: out });
    return seconds;
  }
  const end = Math.max(0.3, seconds);
  mouth(k, t, {
    hz: [[0, hz * 0.95], [end * 0.35, hz * 0.86], [end, hz * 1.35]],
    vol: [[0.05, loud], [end * 0.85, loud * 0.8], [end, 0]],
    says: [[0, 'er'], [0.08, 'm'], [end, 'm']],
    size, wave, shake: 0.3, breath: id === 'norman' ? 0.95 : 0.12, to: out,
  });
  return end;
}

/* Horns */

/** Ah-OO-gah. */
const klaxon: Sound = (k, t) => {
  const throat = through(k, t, [['highpass', 260], ['peaking', 900, 1.3, 10], ['peaking', 2300, 1.5, 6], ['lowpass', 5200]]);
  const hz: Points = [[0, 210], [0.1, 300], [0.22, 330], [0.34, 610], [0.72, 640], [0.8, 380], [1.02, 215]];
  const vol: Points = [[0.03, 0.4], [0.2, 0.42], [0.35, 0.6], [0.72, 0.6], [0.8, 0.42], [1.04, 0]];
  const cog = judder(k, t, 1.05, hz.map(([at, value]) => [at, value / 7] as const), 0.6, throat, 'sawtooth');
  for (const off of [0.994, 1.007]) tone(k, t, { wave: 'sawtooth', hz: hz.map(([at, value]) => [at, value * off] as const), vol, to: cog });
  return 1.05;
};

/** La Cucaracha. It came with the car. */
const cucaracha: Sound = (k, t) => {
  const step = 0.1;
  for (const [at, note, long] of [[0, 'C5', 1], [1, 'C5', 1], [2, 'C5', 1], [3, 'F5', 2.4], [6, 'A5', 1.6], [8, 'C5', 1], [9, 'C5', 1], [10, 'C5', 1], [11, 'F5', 2.4], [14, 'A5', 2.4]] as const) {
    hoot(k, t + at * step, [pitch(note), pitch(note) * 1.004], long * step * 0.85, 0.6);
  }
  return 1.75;
};

/** Psst. Two of them, in case you missed the first one. */
const psst: Sound = (k, t) => {
  for (const [at, loud] of [[0, 0.8], [0.46, 1]] as const) {
    // The p, the sss, and the t.
    hiss(k, t + at, { vol: [[0.004, loud * 0.7], [0.03, 0]], pass: [['lowpass', 1400], ['highpass', 300]] });
    for (const [hz, share] of [[5200, 0.6], [7600, 1], [9800, 0.5]] as const) hiss(k, t + at + 0.035, { vol: [[0.045, loud * 0.5 * share], [0.2, loud * 0.42 * share], [0.235, 0]], pass: [['highpass', 3800], ['bandpass', hz, 2.6]] });
    hiss(k, t + at + 0.285, { vol: [[0.002, loud * 0.8], [0.012, loud * 0.35], [0.05, 0]], pass: [['highpass', 2600], ['peaking', 4300, 1, 6]] });
  }
  return 0.82;
};

const steeple: Sound = (k, t) => {
  for (const [i, note] of ['G4', 'E4', 'D4', 'C4'].entries()) bell(k, t + i * 0.24, pitch(note), i === 3 ? 1.6 : 0.9, 0.55);
  return 1.9;
};

const lunch: Sound = (k, t) => {
  slurp(k, t, 0.4, 0.8);
  // Pardon.
  mouth(k, t + 0.52, { hz: [[0, 74], [0.1, 98], [0.4, 82], [0.62, 58]], vol: [[0.02, 1.2], [0.4, 1.1], [0.64, 0]], says: [[0, 'er'], [0.15, 'a'], [0.4, 'o'], [0.62, 'er']], size: 1.15, breath: 0.15, shake: 3.2, to: judder(k, t + 0.52, 0.66, [[0, 24], [0.6, 17]], 0.7) });
  return 1.25;
};

const flashes: Sound = (k, t) => {
  for (const at of [0, 0.11, 0.2, 0.28, 0.36, 0.52]) {
    shutter(k, t + at, 0.8);
    hiss(k, t + at, { vol: [[0.003, 0.22], [0.09, 0]], pass: [['highpass', 3200]] });
  }
  crowd(k, t + 0.3, { seconds: 0.75, loud: 0.55, says: ['u', 'u', 'a'], hz: 330, slide: 3, many: 5, size: 0.8 });
  return 1.1;
};

/** Whoop whoo— sorry. Just a normal car. */
const undercover: Sound = (k, t) => {
  const roof = through(k, t, [['highpass', 350], ['peaking', 1500, 1, 7], ['lowpass', 5200]]);
  tone(k, t, { wave: [1, 0.6, 0.7, 0.35, 0.4, 0.2, 0.15], hz: [[0, 520], [0.26, 1500], [0.28, 520], [0.42, 1050], [0.5, 240]], vol: [[0.02, 0.42], [0.42, 0.42], [0.5, 0]], to: roof });
  mouth(k, t + 0.62, { hz: [[0, 120], [0.14, 95]], vol: [[0.02, 0.9], [0.15, 0]], says: [[0, 'er'], [0.14, 'm']], breath: 0.3 });
  hoot(k, t + 0.92, [440, 554], 0.09, 0.4);
  hoot(k, t + 1.08, [440, 554], 0.09, 0.4);
  return 1.25;
};

const ringside: Sound = (k, t) => {
  for (const at of [0, 0.2, 0.4]) {
    ding(k, t + at, 1180, 1, 0.7);
    ding(k, t + at, 1693, 0.7, 0.3);
    hiss(k, t + at, { vol: [[0.001, 0.4], [0.015, 0]], pass: [['highpass', 1800]] });
  }
  return 1.3;
};

/** Still with us. Still with us. Oh. */
const monitor: Sound = (k, t) => {
  const ward = through(k, t, [['highpass', 300], ['lowpass', 4500]]);
  for (const at of [0, 0.34, 0.62]) tone(k, t + at, { wave: [1, 0.12], hz: 988, vol: [[0.006, 0.42], [0.1, 0.42], [0.115, 0]], to: ward });
  tone(k, t + 0.84, { wave: [1, 0.12], hz: 988, vol: [[0.006, 0.42], [0.95, 0.42], [1, 0]], to: ward });
  return 1.85;
};

/** They've each got one. */
const bickering: Sound = (k, t) => {
  for (const [at, notes, seconds] of [[0, [311, 392], 0.24], [0.3, [587, 740], 0.12], [0.45, [587, 740], 0.12], [0.62, [311, 392], 0.36], [0.86, [587, 740], 0.5]] as const) hoot(k, t + at, notes, seconds, 0.55);
  return 1.45;
};

const chirps: Sound = (k, t) => {
  for (const [at, from, to, seconds] of [[0, 900, 1900, 0.08], [0.1, 2100, 1300, 0.07], [0.2, 1500, 1500, 0.05], [0.28, 1500, 1500, 0.05], [0.38, 700, 2600, 0.16], [0.6, 2400, 500, 0.28]] as const) {
    tone(k, t + at, { wave: [1, 0, 0.35, 0, 0.18], hz: [[0, from], [seconds, to]], wobble: [38, 0.6], vol: [[0.006, 0.4], [seconds * 0.8, 0.36], [seconds, 0]] });
  }
  return 0.95;
};

const howl: Sound = (k, t) => {
  for (const [to, loud] of [[k.out, 0.5], [k.hall, 0.7]] as const) {
    mouth(k, t, { hz: [[0, 250], [0.3, 470], [0.42, 590], [1.1, 570], [1.7, 300]], wobble: [5.2, [[0, 0.1], [0.6, 0.35], [1.7, 0.5]]], vol: [[0.12, loud], [1.15, loud], [1.7, 0]], says: [[0, 'o'], [0.4, 'u'], [1.7, 'u']], size: 0.95, breath: 0.12, wave: [1, 0.75, 0.42, 0.2, 0.12, 0.07, 0.04], to });
  }
  return 1.8;
};

const mobile: Sound = (k, t) => {
  raspberry(k, t, 0.12, 0.3, 120);
  return EFFECTS.airhorn(k, t);
};

/** Tick, tick, tick. Doors closing. */
const guard: Sound = (k, t) => {
  for (const at of [0, 0.2, 0.4]) struck(k, t + at, 2350, [[1, 0.6, 0.03], [1.72, 0.35, 0.018], [3.1, 0.2, 0.01]], 0.9);
  const pea = judder(k, t + 0.62, 0.62, 29, 0.65);
  for (const hz of [2590, 2730, 3380]) tone(k, t + 0.62, { wave: [1, 0.12], hz: [[0, hz * 0.88], [0.04, hz], [0.58, hz * 0.98]], vol: [[0.015, 0.24], [0.52, 0.24], [0.6, 0]], to: pea });
  return 1.3;
};

/** One of them's on silent, on the dashboard, which isn't silent at all. */
const phones: Sound = (k, t) => {
  const dashboard = through(k, t, [['peaking', 420, 1, 10], ['lowpass', 1800]]);
  for (const at of [0, 0.62]) tone(k, t + at, { wave: 'square', hz: 158, vol: [[0.02, 0.4], [0.3, 0.4], [0.34, 0]], to: judder(k, t + at, 0.36, 26, 0.5, dashboard) });
  for (const start of [0.2, 0.72]) {
    for (let i = 0; i < 8; i++) tone(k, t + start + i * 0.055, { wave: [1, 0.25, 0.3], hz: i % 2 ? 1318 : 1661, vol: [[0.005, 0.3], [0.045, 0.26], [0.054, 0]] });
  }
  return 1.35;
};

/** This is an announcement. The announcement is a horn. */
const announcement: Sound = (k, t) => {
  const pole = through(k, t, [['highpass', 380], ['peaking', 1300, 1, 6], ['lowpass', 4200]]);
  // The last one's been a bit flat since the budget went.
  for (const [at, hz] of [[0, 659], [0.24, 831], [0.48, 554 * 0.965]] as const) {
    for (const to of [pole, k.hall]) struck(k, t + at, hz, [[1, 0.55, 0.75], [2, 0.2, 0.4], [3.01, 0.12, 0.25]], to === pole ? 1 : 0.35, to);
  }
  for (const at of [0.98, 1.14]) tone(k, t + at, { wave: 'square', hz: 247, vol: [[0.006, 0.4], [0.1, 0.4], [0.115, 0]], to: pole });
  return 1.3;
};

/** It starts, it stops, it starts again from where it should have been. */
const reboot: Sound = (k, t) => {
  const chord = (at: number, seconds: number, loud: number) => {
    const open = through(k, t + at, [['lowpass', [[0, 4200], [seconds, 700]], 3]]);
    for (const [hz, off] of [[110, 0.996], [110, 1.005], [165, 1], [262, 1.003]] as const) tone(k, t + at, { wave: 'sawtooth', hz: hz * off, vol: [[0.004, loud * 0.24], [seconds * 0.8, loud * 0.2], [seconds, 0]], to: open });
  };
  // The arm, then the knee.
  tone(k, t, { wave: [1, 0.5, 0.3], hz: [[0, 420], [0.13, 1650]], vol: [[0.02, 0.24], [0.12, 0.2], [0.14, 0]] });
  struck(k, t + 0.15, 1500, [[1, 0.5, 0.03], [2.3, 0.3, 0.02]]);
  for (const at of [0.2, 0.28, 0.36]) chord(at, 0.06, 1);
  chord(0.62, 0.55, 1.2);
  return 1.2;
};

/** A blade of grass, between her thumbs. Dennis turns over. */
const grass: Sound = (k, t) => {
  const blade = through(k, t, [['highpass', 700], ['peaking', 1900, 1.4, 9], ['peaking', 3300, 2, 6]]);
  for (const [at, seconds, from, to] of [[0, 0.2, 560, 690], [0.28, 0.42, 610, 540]] as const) {
    for (const off of [0.99, 1.012]) tone(k, t + at, { wave: 'sawtooth', hz: [[0, from * off * 0.8], [0.04, from * off], [seconds, to * off]], shake: 1.4, vol: [[0.015, 0.3], [seconds * 0.85, 0.28], [seconds, 0]], to: judder(k, t + at, seconds, 47, 0.35, blade) });
  }
  return 0.86 + snore(k, t + 0.86, 1.7);
};

/** He knocks on his own breastplate. The visor comes down by itself. */
const breastplate: Sound = (k, t) => {
  for (const at of [0, 0.19]) {
    clang(k, t + at, 205, 0.3, 0.55);
    struck(k, t + at, 176, [[1, 0.7, 0.2], [2.1, 0.4, 0.12]]);
  }
  tone(k, t + 0.52, { wave: [1, 0.6, 0.4, 0.2], hz: [[0, 1150], [0.12, 1780], [0.24, 820]], shake: 0.9, vol: [[0.03, 0.2], [0.2, 0.16], [0.25, 0]] });
  clang(k, t + 0.78, 330, 0.24, 0.7);
  // Sorry.
  const visor = through(k, t, [['lowpass', 850, 1], ['peaking', 480, 3, 9]]);
  for (const [at, hz, says] of [[1.02, 150, 'o'], [1.17, 126, 'i']] as const) mouth(k, t + at, { hz: [[0, hz], [0.13, hz * 0.94]], vol: [[0.015, 0.36], [0.1, 0.3], [0.14, 0]], says: [[0, says], [0.13, says]], breath: 0.15, to: visor });
  return 1.4;
};

export const HORNS: Record<DriverId, Sound> = {
  doris: klaxon,
  kev: cucaracha,
  norman: psst,
  bernadette: steeple,
  barry: lunch,
  gloria: flashes,
  handbrake: mobile,
  steve: undercover,
  tiny: ringside,
  voss: monitor,
  dunmores: bickering,
  cabby: chirps,
  vesper: howl,
  brenda: guard,
  gary: phones,
  unit404: announcement,
  nyx: reboot,
  hester: grass,
  pouncealot: breastplate,
  ...CAST_HORNS,
};
