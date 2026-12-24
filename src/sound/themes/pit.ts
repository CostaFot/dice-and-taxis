import type { Sample } from './samples.ts';
import { forget, has, keep, prepare } from './orchestra.ts';
import { type Arrangement, build, type CityId, type Theme, wants } from './theme.ts';
import { VOLUMES } from './volumes.ts';

/**
 * Where a driver's band gets ready while you wait for the car. Everybody's theme is a file of its
 * own, so a phone only ever fetches the ones it's been driven by.
 */
const FILES = import.meta.glob<{ theme: Theme }>('./drivers/*.ts');

export interface Band {
  music: Arrangement;
  city: CityId;
  /** How far to turn it up, so that they're all as loud as each other. */
  loud: number;
}

/** Null once it's turned out there can't be one. */
let worker: Worker | null | undefined;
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
  if (worker === undefined) {
    try {
      worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    } catch {
      worker = null;
    }
  }
  if (!worker) return void byHand(names);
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
 * they haven't got one here.
 */
export async function seat(who: string, city: CityId, rate: number): Promise<Band | null> {
  const file = await FILES[`./drivers/${who}.ts`]?.();
  const music = file?.theme.cities[city]?.band();
  if (!music) return null;
  build(city, rate);
  const all = wants(music);
  forget(all);
  const first = wants({ open: music.open, body: [], close: [] }).filter((name) => !has(name));
  const ready = new Promise<void>((done) => {
    if (first.length === 0) done();
    else waiting = { names: new Set(first), done };
  });
  rehearse(all.filter((name) => !has(name)));
  await ready;
  return { music, city, loud: VOLUMES[`${who}/${city}`] ?? 1 };
}
