import { describe, expect, it } from 'vitest';
import { FEEL } from '../src/feel.ts';
import { advance } from '../src/game/engine.ts';
import { untilNext } from '../src/game/time.ts';
import { LULL } from '../src/game/tuning.ts';
import type { Ride, Run } from '../src/game/types.ts';
import { isWarned, speedAt, stopsIn } from '../src/ui/driving.ts';
import { riding } from './helpers.ts';

const { stopping, starting, warning } = FEEL.brakes;

/** Drives a run the way the app does, with the brakes on or off, a phone's frame at a time. Says how many seconds it took, and for how many of them there was a warning. */
function drive(run: Run, brakes: boolean, frame = 0): { seconds: number; warned: number; warnings: number } {
  let [now, since, warned, warnings] = [1000 + frame * 0.3, 0, 0, 0];
  const began = now;
  for (let n = frame; run.phase === 'ride'; n++) {
    if (n - frame > 60 * 120) throw new Error('Still driving');
    const last = now;
    now = Math.round((now + (n % 3 ? 16.7 : 16.6)) * 10) / 10;
    const seconds = (now - last) / 1000;
    const was = isWarned(run);
    const speed = brakes ? speedAt(untilNext(run, run.ride as Ride), since) : 1;
    since += seconds;
    advance(run, seconds * speed);
    if (isWarned(run)) {
      warned += seconds;
      if (!was) warnings++;
    }
  }
  return { seconds: (now - began) / 1000, warned, warnings };
}

/** On the road with one thing in the way, or none. */
function road(stops: number[], seed = 1): Run {
  const run = riding('gloria', { seed, conditions: [], firstDay: false });
  (run.ride as Ride).stops = [...stops];
  return run;
}

describe('the brakes', () => {
  it('take as long as they say to stop, and to get going again', () => {
    const extra = stopping.takes - stopping.road + starting.takes - starting.road;
    for (const stops of [[0.5], []]) {
      const slow = drive(road(stops), true).seconds - drive(road(stops), false).seconds;
      expect(slow).toBeGreaterThan(extra - 0.05);
      expect(slow).toBeLessThan(extra + 0.05);
    }
  });

  it('never stop it, or send it any faster', () => {
    for (let until = 0; until < 2; until += 0.01) {
      for (const since of [0, 0.2, 1, Infinity]) {
        expect(speedAt(until, since)).toBeGreaterThan(0.1);
        expect(speedAt(until, since)).toBeLessThanOrEqual(1);
      }
    }
    expect(speedAt(5, Infinity)).toBe(1);
  });

  it('don’t cost anybody a minute', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const run = road([], seed);
      const there = run.clock + (run.ride as Ride).left;
      drive(run, true, seed);
      expect(run.phase).toBe('results');
      expect(run.clock).toBeCloseTo(there, 5);
    }
  });

  it('always let it get there, however little road there is', () => {
    // What froze in v0.34.1 was a phone's frames, a pause and hardly any road (COS-661).
    for (let seed = 1; seed <= 20; seed++) {
      const start = road([], seed);
      const { left } = start.ride as Ride;
      for (let i = 0; i < 25; i++) {
        const run = structuredClone(start);
        const done = 0.5 + i * 0.0193;
        Object.assign(run.ride as Ride, { done, left: Math.min(2, left * (1 - done) * 0.05 * (1 + (i % 7))), lull: LULL.least });
        const there = run.clock + (run.ride as Ride).left;
        drive(run, true, i);
        expect(run.phase, `${seed}, ${i}`).toBe('results');
        expect(run.clock).toBeCloseTo(there, 5);
      }
    }
  });
});

describe('the warning', () => {
  it('comes once, just before something happens, for as long as it says', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const { warned, warnings } = drive(road([0.4], seed), true, seed);
      expect(warnings).toBe(1);
      expect(warned).toBeGreaterThan(warning - 0.05);
      expect(warned).toBeLessThan(warning + 0.05);
    }
  });

  it('isn’t there for arriving, or for anybody who’s stopped already', () => {
    expect(drive(road([]), true).warnings).toBe(0);
    const run = road([0.4]);
    drive(run, true);
    expect(run.phase).toBe('encounter');
    expect(isWarned(run)).toBe(false);
  });

  it('knows how long the brakes take', () => {
    expect(stopsIn(stopping.road)).toBeCloseTo(stopping.takes);
    expect(stopsIn(stopping.road + 2)).toBeCloseTo(stopping.takes + 2);
    expect(stopsIn(0)).toBeCloseTo(0);
  });
});
