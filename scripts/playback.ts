import { pitch } from '../src/sound/band.ts';
import type { Kit } from '../src/sound/kit.ts';
import { type InstrumentId, ORCHESTRA, prepare } from '../src/sound/themes/orchestra.ts';
import { LOUD, shade, wantsFor } from '../src/sound/themes/shade.ts';
import { type Arrangement, type CityId, perform, readSection, wants } from '../src/sound/themes/theme.ts';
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
  wants(music).forEach(prepare);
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

/** The opening twice: once with only whoever's got the tune, and once with only everybody else. In LUFS, and then the same out of a phone. */
export async function against(music: Arrangement, city: CityId, tune: readonly number[]): Promise<{ tune: [number, number]; band: [number, number] }> {
  const { steps } = readSection(music.open);
  const seconds = steps * music.step;
  // Somebody has to count, so that it's as long as it was.
  const counting = { by: 'clock', line: `.*${steps}`, loud: 0 } as const;
  const hear = async (keep: boolean): Promise<[number, number]> => {
    const only: Arrangement = { ...music, open: [...music.open.filter((_, i) => tune.includes(i) === keep), counting], body: [counting], close: [] };
    wants(only).forEach(prepare);
    const ctx = new OfflineAudioContext(2, Math.ceil(RATE * (seconds + 0.5)), RATE);
    const playing = perform(ctx, ctx.destination, city, only, 0.05);
    playing.tick();
    for (let t = 0.1; t < seconds; t += 0.1) void ctx.suspend(t).then(() => (playing.tick(), void ctx.resume()));
    const data = mono(await ctx.startRendering());
    return [gated(data), gated(filtered(data, SPEAKER))];
  };
  return { tune: await hear(true), band: await hear(false) };
}

/** Nobody at all, at an ordinary speed. */
const NOBODY: Arrangement = { step: 0.27, bar: 8, beat: 2, open: [{ by: 'cello', line: 'D3*8', loud: 0 }], body: [{ by: 'cello', line: '.*8', loud: 0 }], close: [] };

/**
 * Being followed by the inspector: he creeps up for this long, he's got them for this long, and then he's gone. With no
 * music it's only him. Then `creeps` is him right behind them, at whatever level he'd be at if he was a driver.
 */
export async function pursuit(city: CityId, music: Arrangement | null, [creeps, talks, after]: readonly [number, number, number], theirs = 1, save = false): Promise<Heard> {
  const under = music ?? NOBODY;
  const began = performance.now();
  [...wants(under), ...wantsFor(city, under)].forEach(prepare);
  const ready = performance.now() - began;
  const total = creeps + talks + after;
  const ctx = new OfflineAudioContext(2, Math.ceil(RATE * total), RATE);
  // The same knobs as the desk has, and `scoreFor` turns.
  const top = ctx.createBiquadFilter();
  top.type = 'lowpass';
  top.frequency.automationRate = 'k-rate';
  top.frequency.value = 18000;
  const loud = ctx.createGain();
  loud.gain.value = music ? theirs : 0;
  top.connect(loud);
  loud.connect(ctx.destination);
  const playing = perform(ctx, top, city, under, 0.05);
  const his = shade(ctx, ctx.destination, city, under, playing);
  let was = '';
  const tick = () => {
    const t = ctx.currentTime;
    const now = t < creeps ? 'behind' : t < creeps + talks ? 'stopped' : 'gone';
    if (now !== was && music) {
      loud.gain.setTargetAtTime(theirs * (now === 'stopped' ? 0.14 : 1), t, now === 'behind' ? 0.3 : 0.6);
      top.frequency.setTargetAtTime(now === 'stopped' ? 480 : 18000, t, 0.48);
    }
    was = now;
    playing.tick();
    his.tick(now === 'gone' ? undefined : { close: music ? Math.min(1, t / creeps) : 1, stopped: now === 'stopped', loud: music ? 1 : 1 / LOUD[now] });
  };
  tick();
  for (let t = 0.1; t < total - 0.1; t += 0.1) void ctx.suspend(t).then(() => (tick(), void ctx.resume()));
  const start = performance.now();
  const buffer = await ctx.startRendering();
  const data = mono(buffer);
  return {
    whole: gated(data),
    loudest: loudest(data),
    phone: gated(filtered(data, SPEAKER)),
    peak: data.reduce((most, value) => Math.max(most, Math.abs(value)), 0),
    shape: Array.from({ length: Math.floor(total) }, (_, i) => loudness(data.subarray(i * RATE, (i + 1) * RATE))),
    ready,
    busy: (performance.now() - start) / 1000 / total,
    ...(save ? { wav: toWav(data) } : {}),
  };
}

/** One player, a line of music and a room. */
export async function solo(by: InstrumentId, line: string, step: number, city: CityId): Promise<string> {
  const music: Arrangement = { step, bar: 8, beat: 2, open: [{ by, line, loud: 1 }], body: [{ by, line: '.*8', loud: 1 }], close: [] };
  wants(music).forEach(prepare);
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
  wants(music).forEach(prepare);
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
