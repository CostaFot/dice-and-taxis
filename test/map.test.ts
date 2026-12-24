import { describe, expect, it } from 'vitest';
import { buildingsOf } from '../src/art/buildings.ts';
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
});
