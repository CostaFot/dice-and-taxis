import { place, type Sound } from '../src/sound/kit.ts';
import { SOUNDS } from '../src/sound/all.ts';

/** Runs in the page, for `npm run sounds`: plays a sound into a file instead of a speaker, and measures it. */
export interface Measured {
  id: string;
  /** How long it says it is, and when it really goes quiet. */
  says: number;
  lasts: number;
  peak: number;
  /** The loudest 0.4 seconds, in LUFS, and the same out of a phone's speaker, which has no bottom end. */
  loud: number;
  phone: number;
  wav?: string;
}

const RATE = 48000;
type Biquad = readonly [b0: number, b1: number, b2: number, a1: number, a2: number];

/** What makes loudness match ears instead of meters (ITU-R BS.1770, at 48 kHz). */
const EARS: Biquad[] = [
  [1.53512485958697, -2.69169618940638, 1.19839281085285, -1.69065929318241, 0.73248077421585],
  [1, -2, 1, -1.99004745483398, 0.99007225036621],
];

/** Fourth-order, so there's nothing much left under 450 Hz. */
export const SPEAKER: Biquad[] = [0.5412, 1.3066].map((q) => {
  const w = (2 * Math.PI * 450) / RATE;
  const alpha = Math.sin(w) / (2 * q);
  const cos = Math.cos(w);
  const a0 = 1 + alpha;
  return [(1 + cos) / 2 / a0, -(1 + cos) / a0, (1 + cos) / 2 / a0, (-2 * cos) / a0, (1 - alpha) / a0];
});

export function filtered(data: Float32Array, filters: Biquad[]): Float32Array {
  let from = data;
  for (const [b0, b1, b2, a1, a2] of filters) {
    const to = new Float32Array(from.length);
    let x1 = 0;
    let x2 = 0;
    let y1 = 0;
    let y2 = 0;
    for (let i = 0; i < from.length; i++) {
      const x = from[i] as number;
      const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      x2 = x1;
      x1 = x;
      y2 = y1;
      y1 = y;
      to[i] = y;
    }
    from = to;
  }
  return from;
}

/** All of it, on average. */
export function loudness(data: Float32Array): number {
  let sum = 0;
  for (const value of filtered(data, EARS)) sum += value * value;
  return -0.691 + 10 * Math.log10(sum / data.length + 1e-12);
}

/** On average again, but only the parts where something's playing, so a tune with holes in it isn't called quiet. */
export function gated(data: Float32Array): number {
  const heard = filtered(data, EARS);
  const size = 0.4 * RATE;
  const blocks: number[] = [];
  for (let at = 0; at + size <= heard.length; at += size / 4) {
    let sum = 0;
    for (let i = at; i < at + size; i++) sum += (heard[i] as number) ** 2;
    blocks.push(sum / size);
  }
  const mean = (some: readonly number[]) => some.reduce((sum, value) => sum + value, 0) / Math.max(1, some.length);
  const audible = blocks.filter((value) => -0.691 + 10 * Math.log10(value + 1e-12) > -70);
  const most = mean(audible) / 10;
  return -0.691 + 10 * Math.log10(mean(audible.filter((value) => value > most)) + 1e-12);
}

/** The loudest 0.4 seconds. Shorter sounds count as quieter, which is how they're heard. */
export function loudest(data: Float32Array): number {
  const heard = filtered(data, EARS);
  const size = 0.4 * RATE;
  let most = 0;
  let sum = 0;
  for (let i = 0; i < heard.length + size; i++) {
    sum += (heard[i] ?? 0) ** 2 - (heard[i - size] ?? 0) ** 2;
    most = Math.max(most, sum / size);
  }
  return -0.691 + 10 * Math.log10(most + 1e-12);
}

export function toWav(data: Float32Array): string {
  const bytes = new DataView(new ArrayBuffer(44 + data.length * 2));
  const text = (at: number, value: string) => [...value].forEach((letter, i) => bytes.setUint8(at + i, letter.charCodeAt(0)));
  text(0, 'RIFF');
  bytes.setUint32(4, 36 + data.length * 2, true);
  text(8, 'WAVEfmt ');
  bytes.setUint32(16, 16, true);
  bytes.setUint16(20, 1, true);
  bytes.setUint16(22, 1, true);
  bytes.setUint32(24, RATE, true);
  bytes.setUint32(28, RATE * 2, true);
  bytes.setUint16(32, 2, true);
  bytes.setUint16(34, 16, true);
  text(36, 'data');
  bytes.setUint32(40, data.length * 2, true);
  data.forEach((value, i) => bytes.setInt16(44 + i * 2, Math.max(-1, Math.min(1, value)) * 32767, true));
  let out = '';
  const raw = new Uint8Array(bytes.buffer);
  for (let i = 0; i < raw.length; i += 0x8000) out += String.fromCharCode(...raw.subarray(i, i + 0x8000));
  return btoa(out);
}

export async function render(sound: Sound, room: number, n?: number): Promise<{ data: Float32Array; says: number }> {
  const ctx = new OfflineAudioContext(1, RATE * room, RATE);
  const says = sound(place(ctx, ctx.destination), 0.05, n);
  return { data: (await ctx.startRendering()).getChannelData(0), says };
}

export async function measure(id: string, save: boolean, n?: number): Promise<Measured> {
  const sound = SOUNDS[id];
  if (!sound) throw new Error(`No sound called ${id}`);
  // Once to find out how long it is, then again with room for the echo.
  const { says } = await render(sound, 0.2, n);
  const { data } = await render(sound, Math.ceil(says + 2.2), n);
  let peak = 0;
  for (const value of data) peak = Math.max(peak, Math.abs(value));
  let end = data.length - 1;
  while (end > 0 && Math.abs(data[end] as number) < 0.004) end -= 1;
  const cut = data.subarray(0, Math.min(data.length, end + RATE * 0.1));
  return {
    id,
    says,
    lasts: end / RATE - 0.05,
    peak,
    loud: loudest(data),
    phone: loudest(filtered(data, SPEAKER)),
    ...(save ? { wav: toWav(cut) } : {}),
  };
}

export const names = (): string[] => Object.keys(SOUNDS);
