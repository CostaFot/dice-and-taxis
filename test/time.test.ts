import { describe, expect, it } from 'vitest';
import { arrivalWith } from '../src/game/booking.ts';
import { advance, perform } from '../src/game/engine.ts';
import { wayOf } from '../src/game/run.ts';
import { hurryFor, timeLeft } from '../src/game/time.ts';
import type { Run } from '../src/game/types.ts';
import { arriving, margin, minutesOff } from '../src/ui/format.ts';
import { booking, meet, newRun, riding, until } from './helpers.ts';

/** Gets out of the way of anything that might happen, and rides it out. */
function arrive(run: Run): void {
  if (run.ride) run.ride.stops = [];
  until(run, () => run.phase === 'results');
}

describe('the time you can waste', () => {
  it('starts out as a full bar, or as near as makes no difference', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const { spare, full } = timeLeft(booking({ seed }));
      expect(Math.abs(spare - full)).toBeLessThan(0.75);
    }
  });

  it('runs down while you wait', () => {
    const run = booking();
    const { spare } = timeLeft(run);
    const { clock } = run;
    advance(run, 5);
    expect(timeLeft(run).spare).toBeCloseTo(spare - (run.clock - clock));
  });

  it('goes by the driver you have chosen', () => {
    const run = booking();
    const offer = run.market.slots.find((item) => item !== null);
    if (!offer) throw new Error('Nobody about');
    perform(run, { type: 'select', key: offer.key });
    expect(timeLeft(run).spare).toBeCloseTo(run.journey.deadline - arrivalWith(run, offer));
  });

  it('stays the same on the road until something happens', () => {
    const run = riding('doris');
    if (run.ride) run.ride.stops = [];
    const { spare } = timeLeft(run);
    advance(run, 4);
    expect(run.phase).toBe('ride');
    expect(timeLeft(run).spare).toBeCloseTo(spare);
  });

  it('takes the minutes an encounter costs, once you carry on', () => {
    const run = riding('doris');
    const { spare } = timeLeft(run);
    meet(run, 'geese');
    if (run.encounter) Object.assign(run.encounter, { stage: 'result', outcome: { text: '', minutes: 4 } });
    expect(timeLeft(run).spare).toBeCloseTo(spare);
    perform(run, { type: 'continue' });
    expect(timeLeft(run).spare).toBeCloseTo(spare - 4);
  });

  it('is what decides whether you get there on time', () => {
    for (const spare of [-0.2, 0.2]) {
      const run = riding('doris');
      run.clock += timeLeft(run).spare - spare;
      arrive(run);
      expect(run.results[0]?.onTime).toBe(spare > 0);
    }
  });

  it('forgets the driver who cancelled, and the one from last time', () => {
    const run = riding('doris');
    const ordinary = (day: Run) => day.journey.deadline - day.clock - wayOf(day.journey).minutes - 6;
    run.phase = 'cancelled';
    expect(timeLeft(run).spare).toBeCloseTo(ordinary(run));
    run.phase = 'ride';
    arrive(run);
    perform(run, { type: 'continue' });
    expect(run.phase).toBe('brief');
    expect(timeLeft(run).spare).toBeCloseTo(ordinary(run));
  });
});

describe('how it’s put', () => {
  it('says early, on the limit or late, by the same steps as the countdown', () => {
    expect([11.9, 3, 2.9, 0, -0.1, -4.2].map(margin)).toEqual(['11 min early', '3 min early', 'On the limit', 'On the limit', '1 min late', '5 min late']);
  });

  it('gives a time you can take from the deadline and get the same number', () => {
    const shown = (minutes: number) => {
      const [hours = 0, rest = 0] = arriving(minutes).split(':').map(Number);
      return hours * 60 + rest;
    };
    const deadline = 9 * 60 + 40;
    for (let spare = -30; spare <= 30; spare += 0.07) expect(Math.abs(deadline - shown(deadline - spare)), `${spare}`).toBe(minutesOff(spare));
  });
});

it('gets more worried as it runs out, and gives up once it has', () => {
  expect([20, 4.9, 2.9, 0, -0.1].map(hurryFor)).toEqual(['calm', 'soon', 'last', 'last', 'late']);
  expect(timeLeft(newRun()).hurry).toBe('calm');
});
