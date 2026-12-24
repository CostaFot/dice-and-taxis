/**
 * Instruments that are too much trouble to do live: a string that's been plucked, a bar that's been
 * hit, a room full of violins. Each note is worked out once, a sample at a time, and kept. It's
 * cheaper than doing it with oscillators, and it sounds more like somebody's playing it.
 *
 * Nothing in here knows about a browser.
 */
export const RATE = 32000;

export interface Sample {
  /** One channel, or two for anything wide. */
  data: Float32Array<ArrayBuffer>[];
  /** The bit in the middle that can go round for as long as it's needed, in seconds. */
  loop?: readonly [from: number, to: number];
}

const make = (seconds: number) => new Float32Array(Math.ceil(seconds * RATE));

/** So the same note comes out the same every time. */
function dice(seed: number): () => number {
  let state = Math.floor(seed * 7919) | 1;
  return () => {
    state = Math.imul(state ^ (state >>> 15), 0x2c1b3c6d);
    state = Math.imul(state ^ (state >>> 12), 0x297a2d39);
    state ^= state >>> 15;
    return ((state >>> 0) / 2 ** 31) - 1;
  };
}

/* Filters */

type Taps = readonly [b0: number, b1: number, b2: number, a1: number, a2: number];

/** [Hz, how sharp, how many dB]. */
export type Bump = readonly [hz: number, q: number, gain: number];

function peak([hz, q, gain]: Bump): Taps {
  const a = 10 ** (gain / 40);
  const w = (2 * Math.PI * Math.min(hz, RATE * 0.45)) / RATE;
  const alpha = Math.sin(w) / (2 * q);
  const a0 = 1 + alpha / a;
  return [(1 + alpha * a) / a0, (-2 * Math.cos(w)) / a0, (1 - alpha * a) / a0, (-2 * Math.cos(w)) / a0, (1 - alpha / a) / a0];
}

function pass(kind: 'low' | 'high' | 'band', hz: number, q = 0.707): Taps {
  const w = (2 * Math.PI * Math.min(hz, RATE * 0.45)) / RATE;
  const alpha = Math.sin(w) / (2 * q);
  const cos = Math.cos(w);
  const a0 = 1 + alpha;
  const rest = [(-2 * cos) / a0, (1 - alpha) / a0] as const;
  if (kind === 'band') return [alpha / a0, 0, -alpha / a0, ...rest];
  const edge = kind === 'low' ? 1 - cos : 1 + cos;
  return [edge / 2 / a0, (kind === 'low' ? edge : -edge) / a0, edge / 2 / a0, ...rest];
}

function run(data: Float32Array, filters: readonly Taps[]): void {
  for (const [b0, b1, b2, a1, a2] of filters) {
    let x1 = 0;
    let x2 = 0;
    let y1 = 0;
    let y2 = 0;
    for (let i = 0; i < data.length; i++) {
      const x = data[i] as number;
      const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      x2 = x1;
      x1 = x;
      y2 = y1;
      y1 = y;
      data[i] = y;
    }
  }
}

/**
 * Turns every note up or down until it's as loud as the next one, as far as ears are concerned. It
 * goes by the first third of a second, because that's the bit anybody notices.
 */
function even(channels: Float32Array<ArrayBuffer>[], loud = 0.11, over = 0.33): void {
  let sum = 0;
  let top = 0;
  for (const data of channels) {
    const heard = data.slice(0, Math.floor(over * RATE));
    run(heard, [pass('high', 90), peak([4200, 0.5, 4])]);
    for (const value of heard) sum += value * value;
    for (const value of data) top = Math.max(top, Math.abs(value));
  }
  const by = Math.min(loud / Math.sqrt(sum / channels.length / (over * RATE) + 1e-12), 0.98 / (top + 1e-9));
  for (const data of channels) for (let i = 0; i < data.length; i++) data[i] = (data[i] as number) * by;
}

/** Lets go of the end, so it never stops with a click. */
function tidy(data: Float32Array, seconds = 0.05): void {
  const fade = Math.min(data.length, Math.floor(seconds * RATE));
  for (let i = 0; i < fade; i++) data[data.length - 1 - i] = (data[data.length - 1 - i] as number) * (i / fade);
}

/** Something between two sizes, depending on how high the note is: the first at C2, the second at C6. */
const between = ([low, high]: readonly [number, number], hz: number): number => {
  const share = Math.max(0, Math.min(1, Math.log2(hz / 65.4) / 4));
  return low * (high / low) ** share;
};

/* Strings */

export interface Plucked {
  /** How long it is before it's gone, in seconds: a C2, and a C6. */
  ring: readonly [low: number, high: number];
  /** The same for the bright part of it, up at 3 kHz. */
  shine: readonly [low: number, high: number];
  /** What it's plucked with, as the highest pitch that gets out, in Hz. A thumb is 1500 and a quill is 9000. */
  nail: number;
  /** How far along the string. Halfway is hollow and near the end is thin. */
  at: number;
  /** How far apart the strings are, in cents, when there's more than one to a note. */
  strings?: readonly number[];
  /** What it's strung across. */
  body?: readonly Bump[];
  /** The knock of a finger, on wood. */
  knock?: number;
  seconds?: number;
}

/** Karplus and Strong's string, 1983: a short noise that goes round and round, losing a bit every time. */
export function plucked(hz: number, { ring, shine, nail, at, strings = [0], body = [], knock = 0, seconds = 1.9 }: Plucked): Sample {
  const out = make(Math.min(seconds, between(ring, hz) * 0.95));
  const chance = dice(hz);
  strings.forEach((cents, which) => {
    const period = RATE / (hz * 2 ** (cents / 1200));
    const keeps = 10 ** ((-3 * period) / (RATE * between(ring, hz)));
    // Averaging a sample with its neighbour is what takes the top off. This is how much, for the shine asked for.
    const lost = (10 ** ((-3 * period) / (RATE * Math.min(between(shine, hz), between(ring, hz)))) / keeps) ** 2;
    const mix = Math.min(0.249, (1 - lost) / (2 * (1 - Math.cos((2 * Math.PI * 3000) / RATE))));
    const soft = (1 - Math.sqrt(1 - 4 * Math.max(0, mix))) / 2;
    const whole = Math.max(2, Math.floor(period - soft - 0.3));
    const part = period - soft - whole;
    const nudge = (1 - part) / (1 + part);
    // Pulled to one side at one place, then let go.
    const line = new Float32Array(whole);
    const place = Math.max(1, Math.round(whole * at));
    for (let i = 0; i < whole; i++) line[i] = (i < place ? 1 - at : -at) + chance() * 0.12;
    const edge = 1 - Math.exp((-2 * Math.PI * Math.min(nail, RATE * 0.4)) / RATE);
    let held = 0;
    for (let round = 0; round < 3; round++) for (let i = 0; i < whole; i++) line[i] = held += edge * ((line[i] as number) - held);
    let mean = 0;
    for (const value of line) mean += value / whole;
    const late = Math.round(which * 0.0035 * RATE);
    let before = 0;
    let wasIn = 0;
    let wasOut = 0;
    for (let i = 0, spot = 0; i + late < out.length; i++) {
      const now = (line[spot] as number) - (i < whole ? mean : 0);
      out[i + late] = (out[i + late] as number) + now;
      const damped = keeps * ((1 - soft) * now + soft * before);
      before = now;
      const shifted = nudge * damped + wasIn - nudge * wasOut;
      wasIn = damped;
      wasOut = shifted;
      line[spot] = shifted;
      spot = spot + 1 === whole ? 0 : spot + 1;
    }
  });
  run(out, [pass('high', Math.min(70, hz * 0.7)), ...body.map(peak)]);
  if (knock > 0) {
    let level = 0;
    for (const value of out.subarray(0, 3000)) level = Math.max(level, Math.abs(value));
    const thump = make(0.06);
    for (let i = 0; i < thump.length; i++) thump[i] = chance() * Math.exp(-i / (0.009 * RATE));
    run(thump, [pass('low', 700), peak([210, 1.5, 9])]);
    for (let i = 0; i < thump.length; i++) out[i] = (out[i] as number) + (thump[i] as number) * knock * level * 2;
  }
  tidy(out, out.length / RATE / 4);
  even([out]);
  return { data: [out] };
}

/* Strings, through an amplifier that's been turned all the way up */

export interface Amped {
  /** What's held down, in semitones above the note. The amplifier hears it all at once, which is what makes it growl. */
  frets: readonly number[];
  /** How far up it's been turned. 2 is warm and 30 is a building site. */
  gain: number;
  /** Seconds before the side of a hand stops the strings. 0 is not at all. */
  palm?: number;
  /** How long the strings go on for, in seconds: a C2, and a C6. */
  ring?: readonly [low: number, high: number];
  /** How far apart two people playing the same thing are, in cents, with one in each ear. 0 is one person. */
  twice?: number;
  seconds?: number;
}

/** A string, squashed flat twice over, and then a wooden box with a big speaker in it. */
export function amped(hz: number, { frets, gain, palm = 0, ring = [9, 5], twice = 0, seconds = 2.6 }: Amped): Sample {
  const takes = (twice ? [-twice, twice] : [0]).map((cents, side) => {
    const out = make(seconds);
    for (const fret of frets) {
      const [string] = plucked(hz * 2 ** ((fret + cents / 100) / 12), { ring, shine: [1.6, 1.2], nail: 7000, at: side ? 0.1 : 0.13, seconds }).data;
      string?.forEach((value, i) => { out[i] = (out[i] as number) + value; });
    }
    if (palm) for (let i = 0; i < out.length; i++) out[i] = (out[i] as number) * Math.exp(-i / RATE / (palm / 3));
    // Less at the bottom going in, or it turns to mud, and it gets it back from the box.
    run(out, [pass('high', 130), peak([850, 0.7, 5])]);
    let top = 1e-9;
    for (const value of out) top = Math.max(top, Math.abs(value));
    let before = 0;
    for (let i = 0; i < out.length; i++) {
      const now = ((out[i] as number) / top) * gain;
      // Twice for every sample, or the very top of it folds back down and whistles.
      const flat = [(before + now) / 2, now].map((x) => Math.tanh(Math.tanh(x * 1.4 + 0.12) * 2.2));
      out[i] = ((flat[0] as number) + (flat[1] as number)) / 2;
      before = now;
    }
    run(out, [pass('high', 70), peak([115, 1, 6]), peak([430, 1.1, -5]), peak([2300, 1.1, 5]), pass('low', 4600), pass('low', 5200)]);
    // Turned up this far it hisses as well, once the strings have finished. So somebody's got a foot on it.
    if (palm) for (let i = 0; i < out.length; i++) out[i] = (out[i] as number) * Math.min(1, Math.exp(-(i / RATE - palm) / 0.03));
    tidy(out, seconds / 5);
    return out;
  });
  even(takes);
  return { data: takes };
}

/* Things that ring */

export interface Struck {
  /** [times the pitch, how loud, how many seconds it lasts at middle C]. */
  rings: readonly (readonly [times: number, loud: number, seconds: number])[];
  /** How much longer low ones last. 0 is not at all and 1 is twice as long for every octave down. */
  lower?: number;
  /** What it's hit with: [Hz, how loud, how many seconds]. */
  stick?: readonly [hz: number, loud: number, seconds: number];
  /** Two of everything, this many cents apart. */
  apart?: number;
  seconds?: number;
}

function sine(out: Float32Array, hz: number, loud: number, seconds: number, from = 0, rise = 0.0012): void {
  if (hz > RATE * 0.46) return;
  const w = (2 * Math.PI * hz) / RATE;
  const keeps = 10 ** (-3 / (seconds * RATE));
  const turn = 2 * keeps * Math.cos(w);
  const back = keeps * keeps;
  let one = 0;
  let two = -Math.sin(w) / keeps;
  const start = Math.floor(from * RATE);
  const end = Math.min(out.length, start + Math.ceil(seconds * 1.15 * RATE));
  const soft = Math.max(1, rise * RATE);
  for (let i = start; i < end; i++) {
    out[i] = (out[i] as number) + one * loud * Math.min(1, (i - start) / soft);
    const next = turn * one - back * two;
    two = one;
    one = next;
  }
}

export function struck(hz: number, { rings, lower = 0.4, stick, apart = 0, seconds = 2.4 }: Struck): Sample {
  const longer = (262 / hz) ** lower;
  const longest = Math.max(...rings.map(([, , long]) => long)) * longer;
  const out = make(Math.min(seconds, longest * 1.05));
  for (const [times, loud, long] of rings) {
    if (!apart) sine(out, hz * times, loud, long * longer);
    else for (const cents of [-apart, apart]) sine(out, hz * times * 2 ** (cents / 1200), loud / 2, long * longer);
  }
  if (stick) {
    const [at, loud, long] = stick;
    const chance = dice(hz);
    const tap = make(long * 4);
    for (let i = 0; i < tap.length; i++) tap[i] = chance() * Math.exp(-i / (long * RATE)) * loud * 3;
    run(tap, [pass('band', at, 0.8)]);
    for (let i = 0; i < Math.min(tap.length, out.length); i++) out[i] = (out[i] as number) + (tap[i] as number);
  }
  tidy(out, Math.min(0.4, out.length / RATE / 3));
  even([out]);
  return { data: [out] };
}

export interface Hammered {
  /** How hard the hammer is, as the pitch where it starts to run out, in Hz. Felt is 900 and a pub is 4000. */
  hammer: number;
  /** How far out the strings of each note are, in cents. */
  apart: number;
  /** 1 is a good one. */
  ring?: number;
  thunk?: number;
  body?: readonly Bump[];
  seconds?: number;
}

/** Wire that's too stiff to ring true, which is why a piano sounds like a piano. */
export function hammered(hz: number, { hammer, apart, ring = 1, thunk = 0.3, body = [], seconds = 2.8 }: Hammered): Sample {
  const out = make(seconds);
  const stiff = 0.00018 * (hz / 131) ** 1.55;
  const most = Math.min(26, Math.floor(8800 / hz));
  const base = ring * 7 * (262 / hz) ** 0.62;
  for (let n = 1; n <= most; n++) {
    const at = hz * n * Math.sqrt(1 + stiff * n * n);
    const loud = (Math.abs(Math.sin((n * Math.PI) / 7.7)) + 0.06) * Math.exp(-at / hammer) * n ** -0.35;
    if (loud < 0.0012) continue;
    const long = base / (1 + (at / 1300) ** 0.95);
    // It drops quickly, then hangs on.
    sine(out, at * 2 ** (apart / 1200), loud * 0.72, long * 0.42, 0, 0.0018);
    sine(out, at * 2 ** (-apart / 1200), loud * 0.34, long * 1.25, 0, 0.0018);
  }
  const chance = dice(hz);
  const knock = make(0.09);
  let level = 0;
  for (const value of out.subarray(0, 4000)) level = Math.max(level, Math.abs(value));
  for (let i = 0; i < knock.length; i++) knock[i] = chance() * Math.exp(-i / (0.012 * RATE));
  run(knock, [pass('low', 1300), peak([170, 1.2, 10]), pass('high', 90)]);
  for (let i = 0; i < knock.length; i++) out[i] = (out[i] as number) + (knock[i] as number) * thunk * level;
  run(out, body.map(peak));
  tidy(out, 0.5);
  even([out]);
  return { data: [out] };
}

export interface Wired {
  /** One wave bending another: [times the pitch, times that for the one doing the bending, how much, how soon it stops, how loud, how long]. */
  pairs: readonly { times: number; by: number; much: number; dulls: number; loud: number; ring: number }[];
  lower?: number;
  seconds?: number;
}

/** What a 1983 keyboard did instead of owning a piano. */
export function wired(hz: number, { pairs, lower = 0.3, seconds = 2.6 }: Wired): Sample {
  const longer = (262 / hz) ** lower;
  const out = make(Math.min(seconds, Math.max(...pairs.map(({ ring }) => ring)) * longer * 1.05));
  for (const { times, by, much, dulls, loud, ring } of pairs) {
    const w = (2 * Math.PI * hz * times) / RATE;
    // Bright ones up high turn into a mess, so they're bent less.
    const most = Math.min(much, Math.max(0, (RATE * 0.42 - hz * times) / (hz * times * by) - 1));
    const fades = 10 ** (-3 / (ring * longer * RATE));
    const settles = 10 ** (-3 / (dulls * longer * 3 * RATE));
    let left = loud;
    let bend = most;
    for (let i = 0; i < out.length; i++) {
      out[i] = (out[i] as number) + Math.sin(w * i + bend * Math.sin(w * by * i)) * left * Math.min(1, i / 40);
      left *= fades;
      bend *= settles;
    }
  }
  tidy(out, 0.3);
  even([out]);
  return { data: [out] };
}

/* Lots of people at once */

export interface Crowd {
  /** How loud something is at this pitch, for whatever shape they're singing or bowing through. */
  shape: (hz: number, times: number) => number;
  /** How many on each side. */
  each: number;
  /** How far out of tune they are with each other, in cents. */
  apart: number;
  /** Vibrato, all of them at different times: [times a second, cents]. */
  wobble?: readonly [hz: number, cents: number];
  /** Air. */
  breath?: number;
  /** Where the air is, as times the pitch. */
  air?: number;
  /** One of them starts late, and so on. */
  seconds?: number;
}

const TABLE = 2048;

export function crowd(hz: number, { shape, each, apart, wobble = [5, 0], breath = 0, air = 3, seconds = 2.6 }: Crowd): Sample {
  const table = new Float32Array(TABLE + 1);
  const chance = dice(hz);
  const most = Math.min(60, Math.floor(11000 / hz));
  for (let n = 1; n <= most; n++) {
    const loud = shape(hz * n, n);
    if (loud < 0.0004) continue;
    const from = chance() * Math.PI;
    for (let i = 0; i < TABLE; i++) table[i] = (table[i] as number) + loud * Math.sin((2 * Math.PI * n * i) / TABLE + from);
  }
  table[TABLE] = table[0] as number;
  const lap = 0.45;
  const size = Math.ceil((seconds + lap) * RATE);
  const data = [0, 1].map((side) => {
    const out = new Float32Array(size);
    // One person's in the middle, with somebody quieter either side. Otherwise they'd cancel out on a phone.
    const alone = each === 1;
    for (let v = 0; v < (alone ? 2 : each); v++) {
      const middle = alone && v === 0;
      const roll = middle ? dice(hz * 3) : chance;
      const cents = middle ? 0 : alone ? (side ? 1 : -1) * apart : ((v / (each - 1)) * 2 - 1) * apart + roll() * apart * 0.3;
      const speed = wobble[0] * (1 + roll() * 0.14);
      const deep = wobble[1] * (1 + roll() * 0.3);
      const strays = 0.23 + Math.abs(roll()) * 0.4;
      let at = (roll() * 0.5 + 0.5) * TABLE;
      const phase = roll() * Math.PI;
      for (let i = 0; i < size; i += 32) {
        const t = i / RATE;
        const off = cents + deep * Math.sin(2 * Math.PI * speed * t + phase) + (middle ? 0 : apart * 0.35 * Math.sin(2 * Math.PI * strays * t + phase * 2));
        const step = (hz * 2 ** (off / 1200) * TABLE) / RATE;
        const loud = (alone && !middle ? 0.35 : 1) * (1 + 0.16 * Math.sin(2 * Math.PI * strays * 1.7 * t + phase));
        for (let j = i; j < Math.min(size, i + 32); j++) {
          const low = Math.floor(at);
          const share = at - low;
          out[j] = (out[j] as number) + loud * ((table[low] as number) * (1 - share) + (table[low + 1] as number) * share);
          at += step;
          if (at >= TABLE) at -= TABLE;
        }
      }
    }
    if (breath > 0) {
      const puff = new Float32Array(size);
      for (let i = 0; i < size; i++) puff[i] = chance();
      run(puff, [pass('band', Math.min(hz * air, 9000), 0.9)]);
      let level = 0;
      for (const value of out) level = Math.max(level, Math.abs(value));
      for (let i = 0; i < size; i++) out[i] = (out[i] as number) + (puff[i] as number) * breath * level;
    }
    return out;
  });
  // The end fades into the beginning, so it can go round without anybody noticing.
  const over = Math.floor(lap * RATE);
  const round = size - over;
  const looped = data.map((out) => {
    for (let i = 0; i < over; i++) {
      const share = i / over;
      out[round + i] = (out[round + i] as number) * Math.cos((share * Math.PI) / 2) + (out[i] as number) * Math.sin((share * Math.PI) / 2);
    }
    return out;
  });
  even(looped, 0.11, seconds);
  return { data: looped, loop: [lap, size / RATE] };
}

/* One person, holding a note */

export interface Held {
  /** How loud something is at this pitch. */
  shape: (hz: number, times: number) => number;
  /** Vibrato: [times a second, cents, seconds before there's any]. */
  wobble?: readonly [hz: number, cents: number, after: number];
  /** How far under the note it starts, in cents, and how long it takes to get there. */
  scoop?: readonly [cents: number, seconds: number];
  /** How far the pitch strays, in cents. */
  strays?: number;
  /** Breath, or a bow: [times the pitch, how narrow, how loud]. */
  air?: readonly [times: number, q: number, loud: number];
  /** The noise at the front of a note: [Hz, how loud, how many seconds]. */
  front?: readonly [hz: number, loud: number, seconds: number];
  /** What it goes through on the way out. The vibrato goes in and out of these. */
  body?: readonly Bump[];
  seconds?: number;
}

export function held(hz: number, { shape, wobble = [5, 0, 0], scoop = [0, 0.05], strays = 3, air, front, body = [], seconds = 2.4 }: Held): Sample {
  const chance = dice(hz);
  const table = new Float32Array(TABLE + 1);
  const most = Math.min(60, Math.floor(14500 / hz));
  for (let n = 1; n <= most; n++) {
    const loud = shape(hz * n, n);
    if (loud < 0.0004) continue;
    const from = chance() * Math.PI;
    for (let i = 0; i < TABLE; i++) table[i] = (table[i] as number) + loud * Math.sin((2 * Math.PI * n * i) / TABLE + from);
  }
  table[TABLE] = table[0] as number;
  let size = 0;
  for (const value of table) size += value * value;
  const scale = 0.25 / Math.sqrt(size / TABLE + 1e-9);
  const lap = 0.5;
  const out = new Float32Array(Math.ceil((seconds + lap) * RATE));
  const puff = new Float32Array(out.length);
  let at = 0;
  let drift = 0;
  let sway = 0;
  let turn = 0;
  for (let i = 0; i < out.length; i += 32) {
    const t = i / RATE;
    drift += (chance() * strays - drift) * 0.03;
    sway += (chance() - sway) * 0.02;
    const deep = wobble[1] * Math.min(1, Math.max(0, (t - wobble[2]) / 0.3));
    turn += (2 * Math.PI * wobble[0] * (1 + sway * 0.25) * 32) / RATE;
    const wave = Math.sin(turn);
    const off = deep * wave + drift * 4 - scoop[0] * Math.exp(-t / (scoop[1] / 2.5));
    const step = (hz * 2 ** (off / 1200) * TABLE) / RATE;
    const loud = scale * (1 + sway * 0.5) * (1 + (deep / 500) * wave);
    for (let j = i; j < Math.min(out.length, i + 32); j++) {
      const low = Math.floor(at);
      const share = at - low;
      out[j] = loud * ((table[low] as number) * (1 - share) + (table[low + 1] as number) * share);
      // Air doesn't come through evenly. It comes through once a cycle, like everything else.
      puff[j] = chance() * (0.35 + 0.65 * (at / TABLE));
      at += step;
      if (at >= TABLE) at -= TABLE;
    }
  }
  if (air) {
    run(puff, [pass('band', Math.min(hz * air[0], 9000), air[1])]);
    for (let i = 0; i < out.length; i++) out[i] = (out[i] as number) + (puff[i] as number) * air[2];
  }
  if (front) {
    const [where, loud, long] = front;
    const spit = make(long * 4);
    for (let i = 0; i < spit.length; i++) spit[i] = chance() * Math.exp(-i / (long * RATE)) * Math.min(1, i / 60);
    run(spit, [pass('band', where, 0.8)]);
    for (let i = 0; i < spit.length; i++) out[i] = (out[i] as number) + (spit[i] as number) * loud;
  }
  run(out, body.map(peak));
  const over = Math.floor(lap * RATE);
  const round = out.length - over;
  for (let i = 0; i < over; i++) {
    const share = i / over;
    out[round + i] = (out[round + i] as number) * Math.cos((share * Math.PI) / 2) + (out[i + over] as number) * Math.sin((share * Math.PI) / 2);
  }
  even([out], 0.11, seconds);
  return { data: [out], loop: [2 * lap, out.length / RATE] };
}

/* Things with a plug on */

export interface Patch {
  /** One wave each: what kind, how many semitones off the note, and how loud. A list is its harmonics. */
  waves: readonly (readonly [wave: 'saw' | 'square' | 'sine' | readonly number[], off: number, loud?: number])[];
  /** The filter: where it starts, where it gets to and where it settles, as times the note. */
  opens: readonly [starts: number, peaks: number, settles: number];
  /** Seconds to its peak, and from there to where it settles. */
  sweep?: readonly [up: number, down: number];
  /** How much it whistles, in dB. */
  q?: number;
  /** Seconds it takes to die away. 0 is not at all. */
  dies?: number;
  wobble?: readonly [hz: number, semitones: number];
}

/** Smooths the corner of a wave, which would whistle otherwise. */
const corner = (at: number, step: number): number => {
  if (at < step) {
    const x = at / step;
    return x + x - x * x - 1;
  }
  if (at > 1 - step) {
    const x = (at - 1) / step;
    return x * x + x + x + 1;
  }
  return 0;
};

export function patched(hz: number, { waves, opens, sweep = [0.01, 0.2], q = 1, dies = 0, wobble = [5, 0] }: Patch): Sample {
  // Once the filter's settled it goes round, and everything in it has to fit into one lap exactly.
  const lap = 1.6;
  const from = sweep[0] + sweep[1] * 1.6 + 0.08;
  const fit = (value: number) => Math.max(1, Math.round(value * lap)) / lap;
  const out = make(dies ? Math.min(2.4, dies * 1.1 + 0.1) : from + lap);
  const sway = fit(wobble[0]);
  for (const [wave, off, loud = 1] of waves) {
    const pitch = fit(hz * 2 ** (off / 12));
    let at = 0.13;
    for (let i = 0; i < out.length; i++) {
      const step = (pitch * (1 + wobble[1] * 0.0578 * Math.sin((2 * Math.PI * sway * i) / RATE))) / RATE;
      let value = 0;
      if (wave === 'sine') value = Math.sin(2 * Math.PI * at);
      else if (wave === 'saw') value = (2 * at - 1 - corner(at, step)) * 0.8;
      else if (wave === 'square') value = ((at < 0.5 ? 1 : -1) + corner(at, step) - corner((at + 0.5) % 1, step)) * 0.7;
      else wave.forEach((share, n) => (value += share && pitch * (n + 1) < 15000 ? share * Math.sin(2 * Math.PI * at * (n + 1)) : 0));
      out[i] = (out[i] as number) + value * loud;
      at += step;
      if (at >= 1) at -= 1;
    }
  }
  const damp = 1 / 10 ** (q / 20);
  let low = 0;
  let band = 0;
  let g = 0;
  for (let i = 0; i < out.length; i++) {
    if (i % 16 === 0) {
      const t = i / RATE;
      const [a, b, c] = opens;
      const times = t < sweep[0] ? a * (b / a) ** (t / sweep[0]) : b * (c / b) ** Math.min(1, (t - sweep[0]) / sweep[1]);
      g = Math.tan((Math.PI * Math.min(14500, Math.max(60, hz * times))) / RATE);
    }
    const x = out[i] as number;
    const mid = (g * (x - low) + band) / (1 + g * (g + damp));
    const next = low + g * mid;
    band = 2 * mid - band;
    low = 2 * next - low;
    out[i] = next;
  }
  if (dies) for (let i = 0; i < out.length; i++) out[i] = (out[i] as number) * 0.001 ** (i / RATE / dies);
  even([out]);
  if (!dies) return { data: [out], loop: [from, from + lap] };
  tidy(out);
  return { data: [out] };
}

/* Hits */

export interface Hit {
  /** A pitch that drops: [from, to, seconds it takes to get there]. */
  drop?: readonly [from: number, to: number, seconds: number];
  /** How long the pitched part lasts, and how loud it is. */
  skin?: readonly [seconds: number, loud: number];
  /** More pitches in it: [times, loud, seconds]. */
  rings?: readonly (readonly [times: number, loud: number, seconds: number])[];
  /** Noise: [low Hz, high Hz, seconds, loud, seconds to arrive]. */
  noise?: readonly (readonly [low: number, high: number, seconds: number, loud: number, rise?: number])[];
  body?: readonly Bump[];
  seconds: number;
}

/** Drums, sticks, shakers and boxes. */
export function hit({ drop, skin = [0.2, 1], rings = [], noise = [], body = [], seconds }: Hit, seed = 1): Sample {
  const out = make(seconds);
  const chance = dice(seed);
  if (drop) {
    const [from, to, long] = drop;
    let turn = 0;
    for (let i = 0; i < out.length; i++) {
      const t = i / RATE;
      const hz = to + (from - to) * Math.exp(-t / (long / 3));
      turn += (2 * Math.PI * hz) / RATE;
      out[i] = (Math.sin(turn) + 0.18 * Math.sin(turn * 2)) * skin[1] * 10 ** ((-3 * t) / skin[0]) * Math.min(1, t / 0.0012);
    }
  }
  const root = drop?.[1] ?? 400;
  for (const [times, loud, long] of rings) sine(out, root * times, loud, long);
  for (const [low, high, long, loud, rise = 0.0006] of noise) {
    const puff = make(Math.min(seconds, (long + rise) * 1.3));
    for (let i = 0; i < puff.length; i++) {
      const t = i / RATE;
      puff[i] = chance() * loud * (t < rise ? (t / rise) ** 1.5 : 10 ** ((-3 * (t - rise)) / long));
    }
    run(puff, [pass('high', low), pass('low', high)]);
    for (let i = 0; i < puff.length; i++) out[i] = (out[i] as number) + (puff[i] as number);
  }
  run(out, body.map(peak));
  tidy(out, 0.02);
  even([out], 0.075, 0.25);
  return { data: [out] };
}

/* What a machine does to any of them */

/** The same one from the end to the beginning. */
export function reversed({ data }: Sample, seconds: number): Sample {
  const size = Math.floor(seconds * RATE);
  const turned = data.map((from) => {
    const out = new Float32Array(size);
    for (let i = 0; i < size; i++) out[i] = from[size - 1 - i] ?? 0;
    tidy(out, 0.012);
    return out;
  });
  even(turned, 0.11, seconds);
  return { data: turned };
}

/** Fewer numbers, further apart, the way a cheap chip would keep it. */
export function crushed({ data, loop }: Sample, every: number, steps: number): Sample {
  const worse = data.map((from) => {
    const out = new Float32Array(from.length);
    let top = 0;
    for (const value of from) top = Math.max(top, Math.abs(value));
    let kept = 0;
    for (let i = 0; i < from.length; i++) {
      if (i % every === 0) kept = (Math.round(((from[i] as number) / top) * steps) / steps) * top;
      out[i] = kept;
    }
    run(out, [pass('low', Math.min(9000, (RATE / every) * 0.9))]);
    return out;
  });
  even(worse);
  return { data: worse, loop };
}
