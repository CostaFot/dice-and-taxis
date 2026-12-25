import { describe, expect, it, vi } from 'vitest';
import { buildingsOf, buildSome, crosses } from '../src/art/buildings.ts';
import { OPEN } from '../src/content/cities.ts';
import { cityOf } from '../src/game/city.ts';

/** The corners of everything in a path that's made of lines and round things, which is what buildings are made of. */
function reach(d: string) {
  const [xs, ys]: [number[], number[]] = [[], []];
  let [x, y] = [0, 0];
  for (const [, command, rest = ''] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const n = (rest.match(/-?[\d.]+/g) ?? []).map(Number) as [number, number, number, number, number, number, number];
    if (command === 'M' || command === 'L') [x, y] = n;
    else if (command === 'h') x += n[0];
    else if (command === 'v') y += n[0];
    else if (command === 'a') {
      ys.push(y - n[1], y + n[1]);
      [x, y] = [x + n[5], y + n[6]];
    } else if (command !== 'z') throw new Error(`There's a ${command} in it`);
    xs.push(x);
    ys.push(y);
  }
  return { left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) };
}

describe('the map', () => {
  // A square of the map only draws the blocks that say they're in it, so one that's lying gets cut off.
  it.each(OPEN)('knows how far its buildings reach in %s', (id) => {
    for (const { box, shapes } of buildingsOf(cityOf(id))) {
      for (const { d } of shapes) {
        const real = reach(d);
        expect(real.left).toBeGreaterThanOrEqual(box.left);
        expect(real.right).toBeLessThanOrEqual(box.right);
        expect(real.top).toBeGreaterThanOrEqual(box.top);
        expect(real.bottom).toBeLessThanOrEqual(box.bottom);
      }
    }
  });

  // Home does it a few rows at a time while nobody's waiting, and it might not get to the end before somebody is.
  it.each(OPEN)('comes out the same in %s, however much of it was built early', async (id) => {
    const all = JSON.stringify(buildingsOf(cityOf(id)));
    for (const early of [1, 9, 40, Infinity]) {
      vi.resetModules();
      const fresh = await import('../src/art/buildings.ts');
      let goes = 0;
      while (goes < early && !fresh.buildSome(cityOf(id))) goes++;
      expect(goes).toBeGreaterThan(0);
      expect(JSON.stringify(fresh.buildingsOf(cityOf(id))) === all, `${early} goes first`).toBe(true);
    }
    expect(buildSome(cityOf(id))).toBe(true);
  });

  it('knows which names a route goes through', () => {
    const box = { left: 0, right: 10, top: 0, bottom: 4 };
    const goes = (ax: number, ay: number, bx: number, by: number) => crosses({ x: ax, y: ay }, { x: bx, y: by }, box);
    expect(goes(-5, 2, 15, 2)).toBe(true);
    expect(goes(5, -9, 5, 9)).toBe(true);
    expect(goes(-2, -2, 6, 6)).toBe(true);
    expect(goes(4, 1, 6, 3)).toBe(true);
    // Past it, short of it, and round the corner of it.
    expect(goes(-5, 6, 15, 6)).toBe(false);
    expect(goes(-9, 2, -1, 2)).toBe(false);
    expect(goes(-4, 2, 2, 8)).toBe(false);
  });
});
