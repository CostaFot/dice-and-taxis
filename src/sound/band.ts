import { hiss, judder, type Kit, knocks, type Points, struck, through, tone, up, volume, type Wave } from './kit.ts';

/** The band. Anybody in it can be given a note, how long to hold it and how loud to be. */
export type Player = (k: Kit, t: number, hz: number, seconds: number, loud: number) => void;

const SEMITONES: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** `A4` is 440, and `Bb3` and `F#5` are what you'd think. */
export function pitch(note: string): number {
  const [, letter = '', sign, octave] = /^([A-G])([#b]?)(\d)$/.exec(note) ?? [];
  const semitones = SEMITONES[letter];
  if (semitones === undefined) throw new Error(`"${note}" isn't a note`);
  return up(440, semitones + (sign === '#' ? 1 : sign === 'b' ? -1 : 0) + (Number(octave) - 4) * 12 - 9);
}

/** Something to play: when, for how long, in steps, and how hard. */
export interface Note {
  at: number;
  steps: number;
  loud: number;
  hz: readonly number[];
  /** How much of its time it's held for, if it's said. */
  held?: number;
  /** Quick ones on the way to it. */
  grace?: readonly number[];
  /** It slides there from the one before. */
  slides?: boolean;
}

/** `'` is short, `_` runs into the next one, `!` is hard and `,` is soft. `~` slides. */
const STEP = /^([^',_!~*]+)([',_!~]*)(?:\*(\d+))?([',_!~]*)$/;

/**
 * Reads a line of music, one step at a time. `C4` is a note and `C4+E4+G4` a chord, `-` holds it
 * and `.` is a rest. For drums, `x` is a hit and `X` a hard one. Bar lines are for people.
 *
 * `C4*6` is six steps of it, and so is `.*6` of nothing. `D4^C4` is a quick D4 on the way to C4.
 * `{0.5}` is how loud from here on, and `{0.5>1}` gets there gradually, by the next one of those.
 */
export function readLine(line: string): { notes: Note[]; steps: number } {
  const notes: Note[] = [];
  let at = 0;
  let loud = 1;
  let swell: { from: number; low: number; high: number; first: number } | null = null;
  const settle = () => {
    if (!swell || at === swell.from) return;
    const { from, low, high, first } = swell;
    for (const note of notes.slice(first)) note.loud *= low + ((high - low) * (note.at - from)) / (at - from);
    swell = null;
  };
  for (const step of line.split(/[\s|]+/)) {
    if (!step) continue;
    if (step.startsWith('{')) {
      settle();
      const [low = 1, high] = step.slice(1, -1).split('>').map(Number);
      loud = high === undefined ? low : 1;
      swell = high === undefined ? null : { from: at, low, high, first: notes.length };
      continue;
    }
    const [, what = '', marks = '', long = '1', more = ''] = STEP.exec(step) ?? [];
    const how = marks + more;
    const steps = Number(long);
    const last = notes[notes.length - 1];
    if (!what) throw new Error(`Nobody can play "${step}"`);
    if (what === '-') {
      if (last && last.at + last.steps === at) last.steps += steps;
    } else if (what !== '.') {
      const hard = loud * (how.includes('!') ? 1.35 : how.includes(',') ? 0.6 : 1);
      if (what === 'x' || what === 'X') notes.push({ at, steps, loud: hard * (what === 'X' ? 1 : 0.6), hz: [220] });
      else {
        const quick = what.split('^');
        const hz = (quick.pop() ?? '').split('+').map(pitch);
        notes.push({
          at,
          steps,
          loud: hard,
          hz,
          ...(how.includes("'") ? { held: 0.4 } : how.includes('_') ? { held: 1.06 } : {}),
          ...(quick.length > 0 ? { grace: quick.map(pitch) } : {}),
          ...(how.includes('~') ? { slides: true } : {}),
        });
      }
    }
    at += steps;
  }
  settle();
  return { notes, steps: at };
}

/** Plays a line once, straight through. Says how long it took. */
export function playLine(k: Kit, t: number, player: Player, line: string, step: number, loud: number): number {
  const { notes, steps } = readLine(line);
  for (const note of notes) for (const hz of note.hz) player(k, t + note.at * step, hz, note.steps * step * 0.94, loud * note.loud);
  return steps * step;
}

/** Held like an organ note, then let go. */
const held = (loud: number, seconds: number, rise: number, fall: number): Points => [
  [Math.min(rise, seconds * 0.5), loud],
  [seconds, loud * 0.9],
  [seconds + fall, 0],
];

/** Dies away from the moment it's hit, and is stopped when the note is over. */
const ringing = (loud: number, seconds: number, ring: number, fall = 0.06): Points => [
  [0.003, loud],
  [seconds, Math.max(0.001, loud * 0.001 ** (seconds / ring))],
  [seconds + fall, 0],
];

const plucked =
  (wave: Wave, ring: number, top = 0): Player =>
  (k, t, hz, seconds, loud) =>
    tone(k, t, { wave, hz, vol: ringing(loud, seconds, ring), to: top ? through(k, t, [['lowpass', top]]) : undefined });

/* Things you blow */

export const flute: Player = (k, t, hz, seconds, loud) => {
  tone(k, t, { wave: [1, 0.2, 0.07, 0.02], hz, vol: held(loud * 0.8, seconds, 0.05, 0.07), wobble: [5.2, [[0, 0], [0.22, 0], [0.5, 0.25]]] });
  hiss(k, t, { vol: held(loud * 0.12, seconds, 0.02, 0.05), pass: [['bandpass', hz * 2, 3]] });
};

export const brass: Player = (k, t, hz, seconds, loud) => {
  const quick = Math.min(0.05, seconds * 0.3);
  const bell = through(k, t, [['lowpass', [[0, hz * 1.5], [quick, hz * 8], [seconds, hz * 4]], 1]], volume(k, t, held(loud * 0.5, seconds, 0.03, 0.06)));
  for (const off of [-0.08, 0.08]) tone(k, t, { wave: 'sawtooth', hz: up(hz, off), vol: [[0, 0.6], [seconds + 0.08, 0.6]], to: bell });
};

export const tuba: Player = (k, t, hz, seconds, loud) => {
  const quick = Math.min(0.05, seconds * 0.3);
  const vol: Points = [[quick, loud], [seconds * 0.8, loud * 0.55], [seconds + 0.05, 0]];
  tone(k, t, { wave: 'sawtooth', hz, vol, to: through(k, t, [['lowpass', [[0, hz * 2], [quick, hz * 9], [seconds, hz * 4]], 1.4]]) });
};

/** Comb, paper, no shame. */
export const kazoo: Player = (k, t, hz, seconds, loud) => {
  const nose = through(k, t, [['highpass', 380], ['peaking', 1150, 1.6, 11], ['peaking', 2900, 2, 9], ['lowpass', 5200]]);
  const scoop: Points = [[0, up(hz, -1.6)], [Math.min(0.07, seconds * 0.4), hz], [seconds + 0.05, up(hz, -0.3)]];
  tone(k, t, { wave: 'sawtooth', hz: scoop, vol: held(loud * 0.3, seconds, 0.03, 0.04), wobble: [5.8, 0.22], to: judder(k, t, seconds + 0.1, 61, 0.35, nose) });
};

export const clarinet: Player = (k, t, hz, seconds, loud) =>
  tone(k, t, { wave: [1, 0.03, 0.55, 0.04, 0.32, 0.03, 0.18, 0, 0.1], hz, vol: held(loud * 0.7, seconds, 0.03, 0.05) });

/** Two reeds that nearly agree. */
export const squeezebox: Player = (k, t, hz, seconds, loud) => {
  for (const off of [-0.09, 0.09]) {
    tone(k, t, { wave: [1, 0.75, 0.6, 0.5, 0.42, 0.33, 0.25, 0.2, 0.15, 0.1], hz: up(hz, off), vol: held(loud * 0.42, seconds, 0.045, 0.05) });
  }
};

export const organ: Player = (k, t, hz, seconds, loud) =>
  tone(k, t, { wave: [1, 0.85, 0.6, 0.45, 0, 0.35, 0, 0.3], hz, vol: held(loud * 0.7, seconds, 0.012, 0.05), wobble: [6.4, 0.07] });

/** The sort with a crypt underneath. */
export const pipes: Player = (k, t, hz, seconds, loud) => {
  for (const to of [k.out, k.hall]) {
    tone(k, t, { wave: [0.8, 1, 0.55, 0.85, 0.25, 0.5, 0.15, 0.6, 0, 0.2, 0, 0.3], hz, vol: held(loud * 0.6, seconds, 0.025, 0.09), to });
  }
};

/* Things you hit or pluck */

export const keys: Player = (k, t, hz, seconds, loud) => {
  tone(k, t, { wave: [1, 0.3, 0.1, 0.05], hz, vol: ringing(loud * 0.8, seconds, 2.6) });
  tone(k, t, { hz: hz * 7, vol: [[0.002, loud * 0.1], [0.1, 0]] });
};

export const piano: Player = (k, t, hz, seconds, loud) => {
  tone(k, t, { wave: [1, 0.6, 0.38, 0.24, 0.16, 0.1, 0.07, 0.05], hz, vol: ringing(loud, seconds, 1.9, 0.09) });
  hiss(k, t, { vol: [[0.001, loud * 0.12], [0.02, 0]], pass: [['bandpass', 2400, 0.8]] });
};

export const harpsichord = plucked([0.5, 1, 0.85, 0.75, 0.6, 0.55, 0.4, 0.4, 0.3, 0.25, 0.2, 0.18, 0.12, 0.1], 1.1);

export const bass = plucked([1, 0.75, 0.5, 0.3, 0.18, 0.1, 0.05], 1.6, 1500);

export const pizzicato = plucked([1, 0.7, 0.55, 0.35, 0.3, 0.2, 0.15, 0.1], 0.32, 2600);

export const guitar = plucked([1, 0.7, 0.45, 0.3, 0.2, 0.12, 0.08, 0.05], 1, 2400);

export const musicBox: Player = (k, t, hz, _, loud) => struck(k, t, hz, [[1, 0.8, 1.3], [2.98, 0.18, 0.5], [6.2, 0.1, 0.2]], loud);

export const harp: Player = (k, t, hz, _, loud) => tone(k, t, { wave: [1, 0.35, 0.15, 0.05], hz, vol: [[0.003, loud * 0.8], [1.1, 0]] });

/** Waka, and also chawaka. */
export const wah: Player = (k, t, hz, seconds, loud) => {
  const pedal = through(k, t, [['bandpass', [[0, 480], [seconds * 0.45, 1900], [seconds + 0.02, 800]], 2.6]]);
  tone(k, t, { wave: 'sawtooth', hz, vol: [[0.003, loud * 1.6], [seconds, loud * 0.2], [seconds + 0.03, 0]], to: pedal });
};

export const strings: Player = (k, t, hz, seconds, loud) => {
  const box = through(k, t, [['lowpass', 3600]]);
  for (const off of [-0.11, 0.11]) tone(k, t, { wave: 'sawtooth', hz: up(hz, off), vol: held(loud * 0.32, seconds, 0.06, 0.14), wobble: [5.5, 0.12], to: box });
};

/* Things you plug in */

export const chip: Player = (k, t, hz, seconds, loud) =>
  tone(k, t, { wave: 'square', hz, vol: [[0.004, loud * 0.36], [seconds * 0.85, loud * 0.28], [seconds * 0.95, 0]], to: through(k, t, [['lowpass', 5200]]) });

export const rave: Player = (k, t, hz, seconds, loud) => {
  const box = through(k, t, [['lowpass', [[0, 6500], [seconds + 0.06, 1800]], 1]]);
  for (const off of [-0.2, 0, 0.2]) tone(k, t, { wave: 'sawtooth', hz: up(hz, off), vol: held(loud * 0.26, seconds, 0.006, 0.05), to: box });
};

/** A bass drum with an opinion. */
export const donk: Player = (k, t, hz, _, loud) =>
  tone(k, t, { wave: [1, 0.5, 0.25, 0.1], hz: [[0, hz * 7], [0.014, hz * 1.7], [0.06, hz]], vol: [[0.002, loud], [0.2, 0]] });

/* Drums. The note is ignored. */

export const kick: Player = (k, t, _hz, _seconds, loud) => {
  tone(k, t, { wave: [1, 0.35, 0.12], hz: [[0, 230], [0.03, 100], [0.13, 52]], vol: [[0.002, loud], [0.28, 0]] });
  hiss(k, t, { vol: [[0.001, loud * 0.3], [0.015, 0]], pass: [['bandpass', 2600, 0.7]] });
};

export const snare: Player = (k, t, _hz, _seconds, loud) => {
  hiss(k, t, { vol: [[0.001, loud * 0.8], [0.17, 0]], pass: [['highpass', 1300], ['peaking', 3200, 0.8, 5]] });
  tone(k, t, { wave: 'triangle', hz: [[0, 260], [0.04, 185]], vol: [[0.001, loud * 0.6], [0.11, 0]] });
};

export const hat: Player = (k, t, _hz, _seconds, loud) => hiss(k, t, { vol: [[0.001, loud * 0.5], [0.045, 0]], pass: [['highpass', 7200]] });

export const openHat: Player = (k, t, _hz, _seconds, loud) => hiss(k, t, { vol: [[0.001, loud * 0.45], [0.24, 0]], pass: [['highpass', 6800]] });

export const clap: Player = (k, t, _hz, _seconds, loud) =>
  hiss(k, t, { vol: knocks([[0, loud * 0.6], [0.011, loud * 0.6], [0.022, loud]], 0.15), pass: [['bandpass', 1500, 0.9]] });

export const rim: Player = (k, t, _hz, _seconds, loud) => struck(k, t, 1720, [[1, 0.6, 0.035], [0.47, 0.6, 0.05]], loud);

export const shaker: Player = (k, t, _hz, _seconds, loud) => hiss(k, t, { vol: [[0.022, loud * 0.4], [0.08, 0]], pass: [['bandpass', 6400, 1]] });

export const tambourine: Player = (k, t, _hz, _seconds, loud) => {
  hiss(k, t, { vol: knocks([[0, loud * 0.45], [0.028, loud * 0.3]], 0.12), pass: [['highpass', 7800]] });
  struck(k, t, 5200, [[1, 0.07, 0.12], [1.37, 0.06, 0.1]], loud);
};

export const cowbell: Player = (k, t, _hz, _seconds, loud) => {
  const box = through(k, t, [['bandpass', 940, 1]]);
  for (const hz of [562, 845]) tone(k, t, { wave: 'square', hz, vol: [[0.002, loud * 0.7], [0.05, loud * 0.28], [0.3, 0]], to: box });
};

export const tom: Player = (k, t, hz, _seconds, loud) => {
  tone(k, t, { wave: [1, 0.4, 0.15], hz: [[0, hz * 1.7], [0.05, hz * 1.1], [0.25, hz * 0.85]], vol: [[0.002, loud], [0.32, 0]] });
  hiss(k, t, { vol: [[0.001, loud * 0.25], [0.03, 0]], pass: [['bandpass', 1800, 0.7]] });
};

export const cymbal: Player = (k, t, _hz, seconds, loud) => {
  const ring = Math.max(0.5, seconds);
  hiss(k, t, { vol: [[0.002, loud * 0.7], [ring * 0.25, loud * 0.22], [ring, 0]], pass: [['highpass', 4200], ['peaking', 7400, 1, 4]] });
  struck(k, t, 3150, [[1, 0.05, ring * 0.6], [1.34, 0.05, ring * 0.5], [1.79, 0.04, ring * 0.5], [2.41, 0.04, ring * 0.4]], loud);
};

export const timpani: Player = (k, t, hz, _seconds, loud) => {
  struck(k, t, hz, [[1, 0.9, 1.1], [1.5, 0.5, 0.7], [1.99, 0.35, 0.5], [2.9, 0.2, 0.25], [4.1, 0.12, 0.12]], loud);
  hiss(k, t, { vol: [[0.001, loud * 0.2], [0.03, 0]], pass: [['bandpass', 900, 0.7]] });
};
