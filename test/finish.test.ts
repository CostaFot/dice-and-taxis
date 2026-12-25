import { describe, expect, it } from 'vitest';
import { FEEL } from '../src/feel.ts';
import { advance } from '../src/game/engine.ts';
import { newSave } from '../src/game/progress.ts';
import { timeLeft } from '../src/game/time.ts';
import type { Ride, Run } from '../src/game/types.ts';
import { cuesFor } from '../src/sound/cues.ts';
import { speedOf } from '../src/ui/driving.ts';
import type { State } from '../src/ui/store.ts';
import { riding } from './helpers.ts';

const { close, road, speed, silence } = FEEL.finish;

/** On the road with this many minutes to spare. */
function sparing(spare: number, stops: number[] = [], seed = 1): Run {
  const run = riding('gloria', { seed, conditions: [], firstDay: false });
  (run.ride as Ride).stops = [...stops];
  run.journey.deadline += spare - timeLeft(run).spare;
  return run;
}

/** Drives it a phone's frame at a time, and says how many seconds that took. */
function drive(run: Run, feel: { brakes?: boolean; finish?: boolean }): number {
  let since = 0;
  for (let n = 0; run.phase === 'ride'; n++) {
    if (n > 60 * 120) throw new Error('Still driving');
    const seconds = n % 3 ? 0.0167 : 0.0166;
    const pace = speedOf(run, since, feel);
    since += seconds;
    advance(run, seconds * pace);
  }
  return since;
}

describe('a close finish', () => {
  const extra = (spare: number, stops?: number[]) => drive(sparing(spare, stops), { finish: true }) - drive(sparing(spare, stops), {});

  it('goes in slow motion for the last bit of road, whichever side of it they’ll be', () => {
    for (const spare of [0.1, -0.1, close - 0.1, 0.1 - close]) expect(extra(spare), `${spare}`).toBeCloseTo(road / speed - road, 1);
  });

  it('is only for when it’s close', () => {
    for (const spare of [close + 0.5, -close - 0.5, 12]) expect(extra(spare), `${spare}`).toBeCloseTo(0, 5);
  });

  it('isn’t for something happening on the way, which could change it', () => {
    expect(extra(0.5, [0.5])).toBeCloseTo(0, 5);
  });

  it('gets there on the same minute, brakes or no brakes', () => {
    for (const brakes of [false, true]) {
      for (let seed = 1; seed <= 20; seed++) {
        const run = sparing(seed % 2 ? 0.4 : -0.4, [], seed);
        const there = run.clock + (run.ride as Ride).left;
        drive(run, { brakes, finish: true });
        expect(run.phase).toBe('results');
        expect(run.results[0]?.onTime).toBe(seed % 2 === 1);
        expect(run.clock).toBeCloseTo(there, 5);
      }
    }
  });
});

describe('a miss', () => {
  const state = (run: Run, finish: boolean): State => ({ who: 0, save: newSave(), run, screen: 'day', finished: null, dossier: null, sound: { on: true, music: true }, feel: { finish }, next: null });

  /** Arrives late, with this many misses left before the day's over. */
  const missing = (lives: number, finish = true) => {
    const was = sparing(-4);
    was.misses = was.loadout.lives - lives;
    const run = structuredClone(was);
    drive(run, {});
    expect(run.results[0]?.onTime).toBe(false);
    return cuesFor(state(was, finish), state(run, finish));
  };

  it('that ends the day has a moment of silence before it, and everything else is that much later', () => {
    const [first, ...rest] = missing(1);
    expect(first).toEqual({ silence });
    expect(rest).toEqual(missing(1, false).map((cue) => (cue.at === undefined ? cue : { ...cue, at: cue.at + silence })));
  });

  it('that doesn’t is the same as ever', () => {
    expect(missing(2)).toEqual(missing(2, false));
    expect(missing(2).some((cue) => 'silence' in cue)).toBe(false);
  });
});
