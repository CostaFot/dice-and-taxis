import { pitch } from '../src/sound/band.ts';
import type { Kit } from '../src/sound/kit.ts';
import { type InstrumentId, ORCHESTRA } from '../src/sound/themes/orchestra.ts';
import { type Arrangement, type CityId, perform, wants } from '../src/sound/themes/theme.ts';
import { filtered, gated, loudest, loudness, SPEAKER, toWav } from './render.ts';

/** Runs in the page, for `npm run themes`: plays the drivers' themes into files, and measures them. */
const RATE = 48000;

const mono = (buffer: AudioBuffer): Float32Array => {
  const left = buffer.getChannelData(0);
  const right = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : left;
  return left.map((value, i) => (value + (right[i] as number)) / 2);
};

export interface Tried {
  hz: string;
  loud: number;
  phone: number;
  peak: number;
  took: number;
}

/** One instrument, one note at a time. */
export async function tryOut(id: InstrumentId, notes: readonly string[], seconds = 0.6, save = false): Promise<{ notes: Tried[]; wav?: string }> {
  const { play, rig } = ORCHESTRA[id] as { play: (k: Kit, t: number, hz: number, seconds: number, hard: number) => void; rig?: (k: Kit) => AudioNode };
  const tried: Tried[] = [];
  const kept: Float32Array[] = [];
  for (const note of notes) {
    const ctx = new OfflineAudioContext(1, RATE * 1.6, RATE);
    const kit = { ctx, out: ctx.destination, hall: ctx.destination };
    const began = performance.now();
    play(rig ? { ...kit, out: rig(kit) } : kit, 0.05, pitch(note), seconds, 1);
    const data = (await ctx.startRendering()).getChannelData(0);
    kept.push(data);
    tried.push({ hz: note, loud: loudest(data), phone: loudest(filtered(data, SPEAKER)), peak: data.reduce((most, value) => Math.max(most, Math.abs(value)), 0), took: performance.now() - began });
  }
  if (!save) return { notes: tried };
  const all = new Float32Array(kept.reduce((sum, data) => sum + Math.floor(data.length * 0.6), 0));
  let at = 0;
  for (const data of kept) {
    all.set(data.subarray(0, Math.floor(data.length * 0.6)), at);
    at += Math.floor(data.length * 0.6);
  }
  return { notes: tried, wav: toWav(all) };
}

export const instruments = (): { id: InstrumentId; drum: boolean }[] => (Object.keys(ORCHESTRA) as InstrumentId[]).map((id) => ({ id, drum: 'drum' in ORCHESTRA[id] }));

export interface Heard {
  /** All of it that isn't silence, and the loudest 0.4 seconds, in LUFS. The same out of a phone. */
  whole: number;
  loudest: number;
  phone: number;
  peak: number;
  /** One number for every second. */
  shape: number[];
  /** How long it took to work the notes out, and then to play them, as a share of how long it is. */
  ready: number;
  busy: number;
  wav?: string;
}

/** A whole ride: sets off, goes on for this long, and arrives. */
export async function ride(music: Arrangement, city: CityId, seconds: number, save = false, known = 5): Promise<Heard> {
  const began = performance.now();
  for (const job of wants(music)) job();
  const ready = performance.now() - began;
  const total = seconds + 2.5;
  const ctx = new OfflineAudioContext(2, Math.ceil(RATE * total), RATE);
  const playing = perform(ctx, ctx.destination, city, music, 0.05);
  playing.tick();
  for (let t = 0.1; t < total - 0.1; t += 0.1) {
    void ctx.suspend(t).then(() => {
      const left = seconds - ctx.currentTime;
      if (left > -0.5) playing.tick(left < known ? Math.max(0, left) : undefined);
      void ctx.resume();
    });
  }
  const start = performance.now();
  const buffer = await ctx.startRendering();
  const busy = (performance.now() - start) / 1000 / total;
  const data = mono(buffer);
  const shape = Array.from({ length: Math.floor(total) }, (_, i) => loudness(data.subarray(i * RATE, (i + 1) * RATE)));
  return {
    whole: gated(data.subarray(0, Math.floor(seconds * RATE))),
    loudest: loudest(data),
    phone: gated(filtered(data, SPEAKER).subarray(0, Math.floor(seconds * RATE))),
    peak: data.reduce((most, value) => Math.max(most, Math.abs(value)), 0),
    shape,
    ready,
    busy,
    ...(save ? { wav: toWav(data) } : {}),
  };
}

/** One player, a line of music and a room. */
export async function solo(by: InstrumentId, line: string, step: number, city: CityId): Promise<string> {
  const music: Arrangement = { step, bar: 8, beat: 2, open: [{ by, line, loud: 1 }], body: [{ by, line: '.*8', loud: 1 }], close: [] };
  for (const job of wants(music)) job();
  const seconds = 5;
  const ctx = new OfflineAudioContext(2, RATE * seconds, RATE);
  const playing = perform(ctx, ctx.destination, city, music, 0.05);
  playing.tick();
  for (let t = 0.1; t < seconds - 0.1; t += 0.1) void ctx.suspend(t).then(() => (playing.tick(), void ctx.resume()));
  return toWav(mono(await ctx.startRendering()));
}

/** How hard each instrument is on the phone: four notes a second for ten seconds, as a share of ten seconds. */
export async function effort(by: InstrumentId): Promise<number> {
  const seconds = 10;
  const line = 'drum' in ORCHESTRA[by] ? 'x x x x' : 'C4 E4 G4 A4';
  const music: Arrangement = { step: 0.25, bar: 4, beat: 1, open: [], body: [{ by, line, loud: 1 }], close: [] };
  for (const job of wants(music)) job();
  const go = async (parts: Arrangement) => {
    const ctx = new OfflineAudioContext(2, RATE * seconds, RATE);
    const playing = perform(ctx, ctx.destination, 'normal', parts, 0.05);
    playing.tick();
    for (let t = 0.1; t < seconds - 0.1; t += 0.1) void ctx.suspend(t).then(() => (playing.tick(), void ctx.resume()));
    const start = performance.now();
    await ctx.startRendering();
    return (performance.now() - start) / 1000 / seconds;
  };
  return (await go(music)) - (await go({ ...music, body: [{ by, line: '. . . .', loud: 1 }] }));
}
