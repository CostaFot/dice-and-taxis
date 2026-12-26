import { describe, expect, it } from 'vitest';
import { FEEL } from '../src/feel.ts';
import { CLOCK } from '../src/game/tuning.ts';
import { speedOf } from '../src/ui/driving.ts';
import { fleeing } from '../src/ui/getaway.ts';
import { riding } from './helpers.ts';

const { turns, leaves } = FEEL.getaway;

describe('a long wait', () => {
  const waiting = (total: number) => {
    const run = riding('kev');
    run.phase = 'pickup';
    (run.ride as NonNullable<typeof run.ride>).pickup.total = total;
    return run;
  };

  it('is cut short', () => {
    const speed = speedOf(waiting(20), 0, { pickup: true });
    expect(20 / CLOCK.driving / speed).toBeCloseTo(FEEL.pickup.most);
  });

  it('is left alone when it’s short already, or switched off', () => {
    expect(speedOf(waiting(2), 0, { pickup: true })).toBe(1);
    expect(speedOf(waiting(20), 0, {})).toBe(1);
  });
});

describe('a driver making a run for it', () => {
  // Heading east, round a corner.
  const came = [{ x: 0, y: 100 }, { x: 0, y: 0 }, { x: 50, y: 0 }];

  it('spins round where it is first', () => {
    expect(fleeing(came, 0, 500, 0)).toEqual({ x: 50, y: 0, angle: 0 });
    expect(fleeing(came, 0, 500, turns)).toMatchObject({ x: 50, y: 0, angle: 180 });
  });

  it('goes back the way it came and then carries on', () => {
    const gone = fleeing(came, 0, 500, turns + leaves);
    expect(gone.x).toBeCloseTo(0);
    expect(gone.y).toBeCloseTo(600);
  });

  it('gets away even with no road behind it', () => {
    expect(fleeing([{ x: 50, y: 0 }], 0, 500, turns + leaves).x).toBeLessThan(-400);
  });
});
