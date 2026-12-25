import type { RED_LIGHT } from '../cues.ts';
import type { Sample } from './samples.ts';
import { forget, has, keep, prepare } from './orchestra.ts';
import { drum, type Drumming } from './rage.ts';
import { shade, type Shading, wantsFor } from './shade.ts';
import { build, type CityId, onceThrough, perform, type Playing, type Theme, wants } from './theme.ts';
import { VOLUMES } from './volumes.ts';

/**
 * Where a driver's band gets ready while you wait for the car. Everybody's theme is a file of its
 * own, so a phone only ever fetches the ones it's been driven by.
 */
const FILES = import.meta.glob<{ theme: Theme }>('./drivers/*.ts');

export interface Band {
  /** How far to turn it up, so that they're all as loud as each other. */
  loud: number;
  /** Who's in it, for anybody who's listening to it on purpose. */
  how: string;
  /** Seconds for all of it, once. */
  long: number;
  /** From the beginning, which is the bit with the tune in it. */
  play(ctx: BaseAudioContext, to: AudioNode, start?: number): Playing;
  /** Whoever's behind them, playing along with what they're playing. Only if somebody's meant to be. */
  shade?(ctx: BaseAudioContext, to: AudioNode, theirs: Playing): Shading;
  /** Drums over the top of it. Only for somebody who turns the lights red. */
  rage?(ctx: BaseAudioContext, to: AudioNode, theirs: Playing, light: typeof RED_LIGHT): Drumming;
}

function hire(): Worker | null {
  try {
    return new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
  } catch {
    return null;
  }
}

/** Null if there can't be one, and then it's done by hand. */
let worker = hire();
/** The notes that somebody's waiting for, and what to do when they've all turned up. */
let waiting: { names: Set<string>; done: () => void } | null = null;

function arrived(name: string): void {
  waiting?.names.delete(name);
  if (waiting?.names.size === 0) {
    waiting.done();
    waiting = null;
  }
}

/** One at a time, with a breath in between. */
async function byHand(names: readonly string[]): Promise<void> {
  for (const name of names) {
    prepare(name);
    arrived(name);
    await new Promise((next) => setTimeout(next, 12));
  }
}

function rehearse(names: readonly string[]): void {
  if (!worker) {
    void byHand(names);
    return;
  }
  worker.onmessage = ({ data: { name, sample } }: MessageEvent<{ name: string; sample: Sample }>) => {
    keep(name, sample);
    arrived(name);
  };
  worker.onerror = () => {
    worker = null;
    void byHand(names);
  };
  worker.postMessage(names);
}

/**
 * Finds somebody's band and gets it ready, for a phone that plays this many samples a second. It's
 * back as soon as it could start, and the rest gets done while it's playing the beginning. Nothing if
 * they haven't got one here. If they're being followed, his music's got ready after theirs, because he isn't close yet.
 */
export async function seat(who: string, city: CityId, rate: number, followed = false): Promise<Band | null> {
  const file = await FILES[`./drivers/${who}.ts`]?.();
  const here = file?.theme.cities[city];
  if (!here) return null;
  const music = here.band();
  const { rage } = here;
  build(city, rate);
  const all = [...new Set([...wants(music), ...(rage ? wants({ open: rage.dark, body: rage.amber, close: [] }) : []), ...(followed ? wantsFor(city, music) : [])])];
  forget(all);
  const first = wants({ open: music.open, body: [], close: [] }).filter((name) => !has(name));
  const ready = new Promise<void>((done) => {
    if (first.length === 0) done();
    else waiting = { names: new Set(first), done };
  });
  rehearse(all.filter((name) => !has(name)));
  await ready;
  const loud = VOLUMES[`${who}/${city}`] ?? 1;
  return {
    loud,
    how: here.how,
    long: onceThrough(music),
    play: (ctx, to, start) => perform(ctx, to, city, music, start),
    ...(followed && { shade: (ctx: BaseAudioContext, to: AudioNode, theirs: Playing) => shade(ctx, to, city, music, theirs) }),
    ...(rage && { rage: (ctx: BaseAudioContext, to: AudioNode, theirs: Playing, light: typeof RED_LIGHT) => drum(ctx, to, rage, music, theirs, light, loud) }),
  };
}
