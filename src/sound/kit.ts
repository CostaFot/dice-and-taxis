/**
 * What every sound is made of: waves and hiss, the way the drawings are made of circles and
 * lines. There are no recordings, so there's nothing to download and nobody's rights to check.
 *
 * A sound is a function. It's given a kit and a time, sets up everything that happens from then
 * on, and says how many seconds that takes. It can't tell a phone from a file.
 */
export interface Kit {
  ctx: BaseAudioContext;
  /** Where the sound goes. */
  out: AudioNode;
  /** The same, heard from the back of an empty church. */
  hall: AudioNode;
}

/** Some sounds take a number: which rung of the ladder, how big an offer. */
export type Sound = (k: Kit, t: number, n?: number) => number;

/** [seconds from the start, value] pairs, in order. */
export type Points = readonly (readonly [at: number, value: number])[];
/** One number, or where it goes over time. */
export type Knob = number | Points;
/** One of the plain ones, or how loud each harmonic is. */
export type Wave = OscillatorType | readonly number[];
export type Filter = readonly [type: BiquadFilterType, hz: Knob, q?: number, gain?: number];

/** As good as silent, and still something a curve can get to. */
const SILENT = 0.0006;

const endOf = (points: Points): number => points[points.length - 1]?.[0] ?? 0;

/** Give or take a bit, so it isn't quite the same every time. */
export const about = (value: number, by = 0.04): number => value * (1 + (Math.random() * 2 - 1) * by);

export const anyOf = <T>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)] as T;

/** This many semitones higher. */
export const up = (hz: number, semitones: number): number => hz * 2 ** (semitones / 12);

/** Something kept for as long as its context is. */
function kept<T>(make: (ctx: BaseAudioContext, key: string) => T): (ctx: BaseAudioContext, key?: string) => T {
  const all = new WeakMap<BaseAudioContext, Map<string, T>>();
  return (ctx, key = '') => {
    const mine = all.get(ctx) ?? new Map<string, T>();
    all.set(ctx, mine);
    const found = mine.get(key) ?? make(ctx, key);
    mine.set(key, found);
    return found;
  };
}

const HISS_SECONDS = 2;

const white = kept((ctx) => {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * HISS_SECONDS, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
});

const harmonics = kept((ctx, key) => {
  const loud = JSON.parse(key) as number[];
  return ctx.createPeriodicWave(new Float32Array(loud.length + 1), new Float32Array([0, ...loud]));
});

const overdrive = kept((_, key) => {
  const amount = Number(key);
  return Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * amount) / Math.tanh(amount));
});

/** The echo off some walls. The top end goes first. */
function walls(ctx: BaseAudioContext, to: AudioNode, seconds: number, soft: number): AudioNode {
  const buffer = ctx.createBuffer(2, ctx.sampleRate * seconds, ctx.sampleRate);
  for (const channel of [0, 1]) {
    const data = buffer.getChannelData(channel);
    let dull = 0;
    for (let i = 0; i < data.length; i++) {
      const gone = i / data.length;
      dull += (Math.random() * 2 - 1 - dull) * (0.75 - 0.6 * gone);
      data[i] = dull * (1 - gone) ** soft * Math.min(1, i / 200);
    }
  }
  const node = ctx.createConvolver();
  node.buffer = buffer;
  node.connect(to);
  return node;
}

/**
 * Somewhere for sounds to happen. They all get a bit of a small room, or it sounds like they're
 * coming from inside a calculator.
 */
export function place(ctx: BaseAudioContext, to: AudioNode): Kit {
  const out = ctx.createGain();
  out.connect(to);
  const room = ctx.createGain();
  room.gain.value = 0.4;
  out.connect(room);
  room.connect(walls(ctx, to, 0.35, 2.6));
  return { ctx, out, hall: walls(ctx, to, 1.9, 3.2) };
}

/** Sets a knob, or turns it over time. Pitch is heard in ratios, so that's how it slides. */
export function turn(param: AudioParam, t: number, knob: Knob, times = 1): void {
  if (typeof knob === 'number') {
    param.setValueAtTime(knob * times, t);
    return;
  }
  const slides = knob.every(([, value]) => value > 0);
  knob.forEach(([at, value], i) => {
    if (i === 0) {
      param.setValueAtTime(value * times, t);
      if (at > 0) param.setValueAtTime(value * times, t + at);
    } else if (slides) param.exponentialRampToValueAtTime(value * times, t + at);
    else param.linearRampToValueAtTime(value * times, t + at);
  });
}

/** Into a sound, or into one of its knobs. Two calls because there are two kinds of connect(). */
function plug<T extends AudioNode>(node: T, to: AudioNode | AudioParam): T {
  if (to instanceof AudioParam) node.connect(to);
  else node.connect(to);
  return node;
}

/** Loudness over time. It rises in a straight line and dies away in a curve, like most things. */
export function volume(k: Kit, t: number, points: Points, to: AudioNode | AudioParam = k.out): GainNode {
  const node = k.ctx.createGain();
  const { gain } = node;
  gain.setValueAtTime(0, t);
  let was = 0;
  for (const [at, value] of points) {
    if (value >= was) gain.linearRampToValueAtTime(value, t + at);
    else gain.exponentialRampToValueAtTime(Math.max(SILENT, value), t + at);
    was = Math.max(SILENT, value);
  }
  return plug(node, to);
}

/** The same loudness the whole way through. */
export function level(k: Kit, loud: number, to: AudioNode | AudioParam = k.out): GainNode {
  const node = k.ctx.createGain();
  node.gain.value = loud;
  return plug(node, to);
}

/** A row of filters. Hands back the end you plug into. */
export function through(k: Kit, t: number, filters: readonly Filter[], to: AudioNode = k.out): AudioNode {
  return filters.reduceRight<AudioNode>((next, [type, hz, q = 0.7, gain = 0]) => {
    const filter = k.ctx.createBiquadFilter();
    filter.type = type;
    turn(filter.frequency, t, hz);
    filter.Q.value = q;
    filter.gain.value = gain;
    filter.connect(next);
    return filter;
  }, to);
}

/** Too loud for whatever it's coming out of. */
export function crunch(k: Kit, amount: number, to: AudioNode = k.out): AudioNode {
  const node = k.ctx.createWaveShaper();
  node.curve = overdrive(k.ctx, String(amount));
  node.connect(to);
  return node;
}

interface Shape {
  hz: Knob;
  wave?: Wave;
  /** Vibrato: times a second, then semitones either way. */
  wobble?: readonly [hz: Knob, semitones: Knob];
  /** How far the pitch strays by itself, in semitones. Nothing alive holds a note. */
  shake?: number;
}

function oscillator(k: Kit, t: number, seconds: number, { hz, wave = 'sine', wobble, shake }: Shape): OscillatorNode {
  const osc = k.ctx.createOscillator();
  if (typeof wave === 'string') osc.type = wave;
  else osc.setPeriodicWave(harmonics(k.ctx, JSON.stringify(wave)));
  turn(osc.frequency, t, hz);
  if (wobble) {
    const depth = level(k, 0, osc.detune);
    turn(depth.gain, t, wobble[1], 100);
    oscillator(k, t, seconds, { hz: wobble[0] }).connect(depth);
  }
  if (shake) hiss(k, t, { vol: [[0, shake * 3000], [seconds, shake * 3000]], pass: [['lowpass', 18]], to: osc.detune });
  osc.start(t);
  osc.stop(t + seconds + 0.02);
  return osc;
}

/** A plain note. */
export function tone(k: Kit, t: number, { vol, to, ...shape }: Shape & { vol: Points; to?: AudioNode }): void {
  oscillator(k, t, endOf(vol), shape).connect(volume(k, t, vol, to));
}

/** Rain, breath, brakes, applause: it depends what you put it through. */
export function hiss(k: Kit, t: number, { vol, pass = [], to }: { vol: Points; pass?: readonly Filter[]; to?: AudioNode | AudioParam }): void {
  const source = k.ctx.createBufferSource();
  source.buffer = white(k.ctx);
  source.loop = true;
  source.connect(through(k, t, pass, volume(k, t, vol, to)));
  source.start(t, Math.random() * HISS_SECONDS);
  source.stop(t + endOf(vol) + 0.02);
}

/** Makes whatever goes through it judder, this many times a second. */
export function judder(k: Kit, t: number, seconds: number, hz: Knob, depth: number, to?: AudioNode, wave?: Wave): AudioNode {
  const node = level(k, 1 - depth / 2, to);
  oscillator(k, t, seconds, { hz, wave }).connect(level(k, depth / 2, node.gain));
  return node;
}

/** What rings when you hit it: [times the pitch, how loud, how long for]. */
export type Rings = readonly (readonly [times: number, loud: number, seconds: number])[];

export function struck(k: Kit, t: number, hz: number, rings: Rings, loud = 1, to?: AudioNode): void {
  for (const [times, share, seconds] of rings) tone(k, t, { hz: hz * times, vol: [[0.002, share * loud], [seconds, 0]], to });
}

/** The volume of a lot of little knocks: when each one lands and how hard. For one hiss to make a drum roll. */
export function knocks(hits: Points, seconds: number): Points {
  return hits.flatMap(([at, loud], i) => {
    const room = (hits[i + 1]?.[0] ?? Infinity) - at - 0.003;
    const end = Math.min(seconds, room);
    return [[at, 0], [at + 0.002, loud], [at + end, end < seconds ? loud * 0.001 ** (end / seconds) : 0]] as const;
  });
}

/** Where the sound rings in a mouth for each vowel: the first four formants, in Hz, for a man. */
const VOWELS = {
  a: [730, 1090, 2440, 3400],
  e: [530, 1840, 2480, 3500],
  i: [290, 2250, 3000, 3650],
  o: [540, 850, 2410, 3300],
  u: [310, 850, 2240, 3250],
  /** The one in the middle, for when nobody's trying. */
  er: [500, 1450, 2450, 3400],
  /** Shut, for m and n. */
  m: [250, 1100, 2200, 3200],
  l: [360, 1200, 2700, 3400],
  r: [420, 1150, 1650, 3100],
} as const;

export type Vowel = keyof typeof VOWELS;

/** How loud each formant is, and how sharp. */
export const FORMANTS: [number, number][] = [[1, 5], [0.92, 10.8], [0.84, 16], [0.29, 4]];

export interface Mouth extends Shape {
  vol: Points;
  /** What shape it's in, and when. It slides from one to the next. */
  says: readonly (readonly [at: number, vowel: Vowel])[];
  /** 1 is a man. A goose is about 0.6. */
  size?: number;
  /** How much of it is air, 0 to 1. */
  breath?: number;
  to?: AudioNode;
}

/** Anything with a throat: drivers, geese, a cow, the dead. */
export function mouth(k: Kit, t: number, { vol, says, size = 1, breath = 0, shake = 0.35, to, wave = 'sawtooth', ...shape }: Mouth): void {
  const seconds = endOf(vol);
  const lips = volume(k, t, vol, to);
  const throat = k.ctx.createGain();
  FORMANTS.forEach(([loud, q], i) => {
    const hz = says.map(([at, vowel]) => [at, VOWELS[vowel][i as 0 | 1 | 2 | 3] / size] as const);
    throat.connect(through(k, t, [['bandpass', hz, q]], level(k, loud * 3.4, lips)));
  });
  if (breath < 1) oscillator(k, t, seconds, { ...shape, wave, shake }).connect(level(k, 1 - breath, throat));
  if (breath > 0) hiss(k, t, { vol: [[0, breath], [seconds, breath]], to: throat });
}

/** The same sound, but this loud. */
export const loud =
  (by: number, sound: Sound): Sound =>
  (k, t, n) =>
    sound({ ...k, out: level(k, by), hall: level(k, by, k.hall) }, t, n);
