import { describe, expect, it } from 'vitest';
import { RED_LIGHT } from '../src/sound/cues.ts';
import { atRedLight, redFor, turnRed } from '../src/ui/lights.ts';

const LONG = RED_LIGHT.starts + RED_LIGHT.lasts;

describe('waiting at a red light', () => {
  it('is for as long as there’s one to look at', () => {
    expect(atRedLight()).toBe(false);
    const gone = turnRed(1000);
    expect(redFor(1000)).toBeCloseTo(LONG);
    expect(redFor(1000 + RED_LIGHT.amber * 1000)).toBeGreaterThan(1);
    // Nobody's taken it away, and everybody's off anyway.
    expect(redFor(1000 + LONG * 1000)).toBe(0);
    gone();
  });

  it('stops as soon as it’s taken away', () => {
    const gone = turnRed();
    expect(atRedLight()).toBe(true);
    gone();
    expect(atRedLight()).toBe(false);
  });
});
