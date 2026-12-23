import { describe, expect, it } from 'vitest';
import { BITS } from '../src/art/bits.ts';
import { type Bit, drift, MOST, shown, toss } from '../src/fx/air.ts';
import { type BurstId, BURSTS } from '../src/fx/bursts.ts';

const BOX = { x: 100, y: 200, width: 80, height: 40 };
const ids = Object.keys(BURSTS) as BurstId[];

/** The same numbers every time. */
function dice(seed = 1): () => number {
  let at = seed;
  return () => {
    at = (at * 16807) % 2147483647;
    return at / 2147483647;
  };
}

/** Everything a burst throws, in the air. */
function burst(id: BurstId, share?: number): Bit[] {
  const air: Bit[] = [];
  for (const thrown of BURSTS[id]) toss(air, thrown, BOX, share, dice());
  return air;
}

describe('bursts', () => {
  it.each(ids)('%s throws things that exist, and gets them all down again', (id) => {
    const air = burst(id);
    expect(air.length).toBeGreaterThan(0);
    for (const bit of air) if (bit.look !== 'ring') expect(BITS).toHaveProperty(bit.look);
    let seconds = 0;
    for (; air.length > 0 && seconds < 10; seconds += 1 / 60) {
      drift(air, 1 / 60);
      for (const bit of air) {
        expect(Number.isFinite(bit.x + bit.y + bit.turn)).toBe(true);
        if (bit.age >= 0) expect(shown(bit).size).toBeGreaterThanOrEqual(0);
      }
    }
    // Longer than this and it's still going when you've moved on.
    expect(seconds).toBeLessThan(5);
  });

  it.each(ids)('%s fits in the air on its own, twice over', (id) => {
    expect(burst(id).length * 2).toBeLessThanOrEqual(MOST);
  });

  it('throws half as much on a phone that can’t keep up, but always something', () => {
    for (const id of ids) {
      expect(burst(id, 0.5).length).toBeLessThanOrEqual(burst(id).length);
      expect(burst(id, 0.01).length).toBe(BURSTS[id].length);
    }
  });

  it('drops the oldest when there’s too much', () => {
    const air: Bit[] = [];
    for (let i = 0; i < 20; i++) for (const thrown of BURSTS.perfect) toss(air, thrown, BOX, 1, dice(i + 1));
    expect(air.length).toBe(MOST);
  });

  it('survives a frame that took for ever', () => {
    for (const id of ids) {
      const air = burst(id);
      drift(air, 60);
      expect(air).toEqual([]);
    }
  });

  it('brings coins in to whatever they’re for', () => {
    const [thrown] = BURSTS.earn;
    const air: Bit[] = [];
    toss(air, thrown as (typeof BURSTS.earn)[number], BOX, 1, dice());
    const away = (bit: Bit) => Math.hypot(bit.x - BOX.x - BOX.width / 2, bit.y - BOX.y - BOX.height / 2);
    const before = air.map(away);
    // Until just before each of them gets there.
    for (const bit of [...air]) drift([bit], bit.life - bit.age - 0.001);
    air.forEach((bit, i) => expect(away(bit)).toBeLessThan((before[i] as number) * 0.1));
  });
});
