/**
 * mulberry32. Its whole state is one number, so it saves with the run and the same seed
 * always plays out the same way.
 */
export interface Rng {
  rng: number;
}

export function random(r: Rng): number {
  r.rng = (r.rng + 0x6d2b79f5) | 0;
  let t = Math.imul(r.rng ^ (r.rng >>> 15), 1 | r.rng);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export const between = (r: Rng, low: number, high: number): number => low + random(r) * (high - low);

/** Whole number from low to high, both included. */
export const whole = (r: Rng, low: number, high: number): number => Math.floor(between(r, low, high + 1));

export const chance = (r: Rng, probability: number): boolean => random(r) < probability;

export function pick<T>(r: Rng, items: readonly T[]): T {
  if (items.length === 0) throw new Error('pick() needs at least one item');
  return items[Math.floor(random(r) * items.length)] as T;
}

/** Picks by weight. Returns null when nothing has any weight. */
export function pickWeighted<T>(r: Rng, items: readonly T[], weight: (item: T) => number): T | null {
  const total = items.reduce((sum, item) => sum + Math.max(0, weight(item)), 0);
  if (total <= 0) return null;
  let roll = random(r) * total;
  for (const item of items) {
    roll -= Math.max(0, weight(item));
    if (roll < 0) return item;
  }
  return items[items.length - 1] as T;
}

export function shuffled<T>(r: Rng, items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random(r) * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}
