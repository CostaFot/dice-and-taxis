import { describe, expect, it } from 'vitest';
import { FORMS } from '../src/content/powers.ts';
import { perform } from '../src/game/engine.ts';
import { atWork, gaugeOf } from '../src/game/powers.ts';
import { oddsFor } from '../src/game/ride.ts';
import { stakesFor } from '../src/game/stakes.ts';
import { timeLeft } from '../src/game/time.ts';
import type { ActiveEncounter, Band, DriverId, Ride, Run } from '../src/game/types.ts';
import { meet, riding, until } from './helpers.ts';

/** The rules of the Movie pack. */
const rideOf = (run: Run): Ride => {
  if (!run.ride) throw new Error('Not going anywhere');
  return run.ride;
};
const active = (run: Run): ActiveEncounter => {
  if (!run.encounter) throw new Error('No encounter');
  return run.encounter;
};
const faces = [1, 2, 3, 4, 5, 6];
const pairs = faces.flatMap((a) => faces.map((b) => [a, b]));

function stop(run: Run, dice: number[]): void {
  meet(run, 'geese');
  active(run).dice = dice;
  perform(run, { type: 'choose', choice: 0 });
  until(run, () => active(run).stage === 'result', 60);
}
function past(run: Run, dice: number[]): void {
  stop(run, dice);
  perform(run, { type: 'continue' });
}
const late = (run: Run): void => {
  run.clock = run.journey.deadline + 10;
  expect(timeLeft(run).hurry).toBe('late');
};
/** How many of the 36 throws land in each band. */
function spread(driver: DriverId, ready: (run: Run) => void = () => {}): Partial<Record<Band, number>> {
  const counts: Partial<Record<Band, number>> = {};
  for (const dice of pairs) {
    const run = riding(driver);
    ready(run);
    stop(run, dice);
    const band = active(run).roll!.band;
    counts[band] = (counts[band] ?? 0) + 1;
  }
  return counts;
}

describe('Shelley', () => {
  it('is poor on her first roll, and much better after it', () => {
    expect(spread('shelley')).toEqual({ disaster: 21, rough: 12, fine: 3 });
    const run = riding('shelley');
    past(run, [3, 3]);
    stop(run, [3, 3]);
    expect(active(run).roll!.total).toBe(6 + 2);
  });

  it('gets 2 more at the last stop of the day, and not before', () => {
    const run = riding('shelley');
    run.journeys = run.index + 1;
    rideOf(run).stops = [0.9];
    past(run, [3, 3]);
    rideOf(run).stops = [];
    stop(run, [3, 3]);
    expect(active(run).roll!.total).toBe(6 + 2 + 2);
    const early = riding('shelley');
    early.journeys = early.index + 1;
    rideOf(early).stops = [0.9];
    stop(early, [3, 3]);
    expect(active(early).roll!.total).toBe(6 - 3);
  });
});

describe('Colin', () => {
  it('is rough or fine and nothing else, with doubles always rough', () => {
    expect(spread('colin')).toEqual({ rough: 18, fine: 18 });
    const run = riding('colin');
    meet(run, 'geese');
    expect(oddsFor(run, 0).good).toBeCloseTo(18 / 36);
    expect(oddsFor(run, 0).bands.toSorted()).toEqual(['fine', 'rough']);
  });

  it('owns up to a double that would have been fine, and says so', () => {
    const run = riding('colin');
    stop(run, [6, 6]);
    expect(active(run).because).toBe('neverHits');
    perform(run, { type: 'continue' });
    expect(rideOf(run).says).toBe('Point blank! That’s a personal best.');
  });
});

describe('Dash', () => {
  it('trips on a total over 12 while late, and only then', () => {
    const trips = (ready: (run: Run) => void) =>
      pairs.filter((dice) => {
        const run = riding('dash');
        ready(run);
        stop(run, dice);
        return active(run).roll!.tripped;
      }).length;
    expect(trips(() => {})).toBe(0);
    expect(trips(late)).toBe(10);
  });

  it('drives the rest of the way a quarter slower, once, and pays ƒ10 the once', () => {
    const run = riding('dash');
    late(run);
    const fees = () => (active(run).extras ?? []).filter(({ label }) => label === 'Insurance, to keep quiet');
    stop(run, [6, 6]);
    expect(fees()).toHaveLength(1);
    const before = rideOf(run).left + Math.min(0, active(run).outcome!.minutes ?? 0);
    perform(run, { type: 'continue' });
    expect(rideOf(run).left).toBeCloseTo(before * 1.25);
    expect(gaugeOf(run, rideOf(run))).toBe(1);
    expect(atWork(run, rideOf(run)).some(({ drive }) => drive === FORMS.tripped.drive)).toBe(true);
    expect(rideOf(run).says).toBe(FORMS.tripped.says);
    stop(run, [6, 6]);
    expect(active(run).roll!.tripped).toBeUndefined();
    expect(fees()).toHaveLength(0);
  });

  it('only puts the fee on the button once it’s known', () => {
    const run = riding('dash');
    late(run);
    meet(run, 'geese');
    const unknown = stakesFor(run, 0)!.well!.money[1];
    run.known.push('dash');
    expect(stakesFor(run, 0)!.well!.money[1]).toBe(unknown + 10);
  });
});

describe('Ruby', () => {
  it('spends three minutes on autographs after a brilliant roll', () => {
    const [plain, ruby] = (['val', 'ruby'] as const).map((id) => {
      const run = riding(id);
      stop(run, [6, 6]);
      expect(active(run).roll!.band).toBe('brilliant');
      return active(run).outcome!.minutes!;
    });
    expect(ruby! - plain!).toBe(3);
  });
});

describe('Mr Hush', () => {
  it('adds 3 to every roll once something has gone wrong, until you get out', () => {
    const run = riding('hush');
    stop(run, [1, 1]);
    const first = active(run).roll!.total;
    perform(run, { type: 'continue' });
    expect(rideOf(run).says).toBe('I was retired. I want you to remember that.');
    stop(run, [1, 1]);
    expect(active(run).roll!.total).toBe(first + 3);
  });
});

describe('Gloria', () => {
  it('stops for photos, and isn’t sure who she’s looking at', () => {
    const work = atWork(riding('gloria'), rideOf(riding('gloria')));
    const found = work.find((source) => source.whim);
    expect(found?.whim).toEqual([-1, 0, 1]);
    expect(found?.minutes).toEqual({ stop: 1 });
  });
});

describe('Colin’s stray shots', () => {
  it('cost 10 at every stop', () => {
    const run = riding('colin');
    stop(run, [3, 3]);
    expect(active(run).extras).toContainEqual({ label: 'Stray shot', amount: -10 });
  });
});
