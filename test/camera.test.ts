import { describe, expect, it } from 'vitest';
import { FEEL } from '../src/feel.ts';
import { alongRoute } from '../src/game/city.ts';
import type { Ride } from '../src/game/types.ts';
import { CLOSE_UP, lookAhead } from '../src/ui/camera.ts';
import { riding } from './helpers.ts';

const { across, along, chased } = FEEL.ahead;
const PHONE = { width: 390, height: 560 };
const routes = Array.from({ length: 20 }, (_, i) => (riding('steve', { seed: i + 1, firstDay: false }).ride as Ride).route);

describe('looking ahead', () => {
  it('is never further than it says, whichever way the road goes', () => {
    for (const route of routes) {
      for (let done = 0; done <= 1; done += 0.01) {
        const { x, y } = lookAhead(route, done, PHONE, false);
        expect(Math.hypot(x / (CLOSE_UP * across), y / (CLOSE_UP * (PHONE.height / PHONE.width) * along))).toBeLessThanOrEqual(1 + 1e-9);
      }
    }
  });

  it('is the way the car’s going', () => {
    for (const route of routes) {
      const { angle } = alongRoute(route, 0.001);
      const { x, y } = lookAhead(route, 0, PHONE, false);
      const turn = (angle * Math.PI) / 180;
      expect(x * Math.cos(turn) + y * Math.sin(turn)).toBeGreaterThan(0);
    }
  });

  it('comes back to the car as it gets there', () => {
    for (const route of routes) {
      const { x, y } = lookAhead(route, 1, PHONE, false);
      expect(Math.hypot(x, y)).toBeCloseTo(0);
    }
  });

  it('looks half as far with somebody behind them', () => {
    const [route] = routes as [Ride['route']];
    const [alone, followed] = [lookAhead(route, 0.2, PHONE, false), lookAhead(route, 0.2, PHONE, true)];
    expect(followed.x).toBeCloseTo(alone.x * chased);
    expect(followed.y).toBeCloseTo(alone.y * chased);
  });
});
