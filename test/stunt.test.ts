import { driver } from '../src/content/drivers.ts';
import { describe, expect, it } from 'vitest';
import { FORMS } from '../src/content/powers.ts';
import { perform } from '../src/game/engine.ts';
import { atWork, gaugeOf } from '../src/game/powers.ts';
import { handOf, oddsFor } from '../src/game/ride.ts';
import { stakesFor } from '../src/game/stakes.ts';
import { DICE } from '../src/game/tuning.ts';
import type { ActiveEncounter, Ride, Run } from '../src/game/types.ts';
import { meet, riding, until } from './helpers.ts';

/** Val keeps three dice, and a big enough throw sets the car on fire. */
const rideOf = (run: Run): Ride => {
  if (!run.ride) throw new Error('Not going anywhere');
  return run.ride;
};
const active = (run: Run): ActiveEncounter => {
  if (!run.encounter) throw new Error('No encounter');
  return run.encounter;
};
const fire = (run: Run) => gaugeOf(run, rideOf(run));
const hand = (run: Run) => handOf(atWork(run, rideOf(run))).thrown;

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
const fees = (run: Run) => (active(run).extras ?? []).filter(({ label }) => label === 'Stunt fee');

const TWELVE = [6, 5, 1];
const THIRTEEN = [6, 5, 2];

describe('a stunt driver’s car', () => {
  it('rolls three dice and keeps them all', () => {
    const run = riding('val');
    expect(hand(run)).toBe(3);
    stop(run, [1, 2, 3]);
    expect(active(run).roll?.kept).toEqual([0, 1, 2]);
  });

  it('catches fire over 12 on the dice, and not at 12', () => {
    const run = riding('val');
    past(run, TWELVE);
    expect(fire(run)).toBe(0);
    past(run, THIRTEEN);
    expect(fire(run)).toBe(1);
  });

  it('rolls one die next, and then three again', () => {
    const run = riding('val');
    past(run, THIRTEEN);
    expect(hand(run)).toBe(1);
    past(run, [6]);
    expect(fire(run)).toBe(0);
    expect(hand(run)).toBe(3);
  });

  it('stays alight through a choice with no roll', () => {
    const run = riding('val');
    past(run, THIRTEEN);
    meet(run, 'roadworks');
    perform(run, { type: 'choose', choice: 1 });
    perform(run, { type: 'continue' });
    expect(fire(run)).toBe(1);
  });

  it('pays the fee every time, and only says so once it’s known', () => {
    const run = riding('val');
    meet(run, 'geese');
    expect(stakesFor(run, 0)?.well?.money[1]).toBe(0);
    perform(run, { type: 'choose', choice: 0 });
    for (const dice of [THIRTEEN, [1], THIRTEEN]) {
      if (run.encounter) perform(run, { type: 'continue' });
      stop(run, dice);
      expect(fees(run)).toHaveLength(dice.length === 3 ? 1 : 0);
    }
    expect(run.known).toContain('val');
    perform(run, { type: 'continue' });
    past(run, [1]);
    meet(run, 'geese');
    expect(stakesFor(run, 0)?.well?.money[1]).toBe(10);
  });

  it('gives the odds of the dice that are really thrown', () => {
    const run = riding('val');
    meet(run, 'geese');
    const faces = [1, 2, 3, 4, 5, 6];
    const threes = faces.flatMap((a) => faces.flatMap((b) => faces.map((c) => a + b + c + DICE.stars[driver('val').stars])));
    expect(oddsFor(run, 0).good).toBeCloseTo(threes.filter((total) => total >= DICE.fine).length / threes.length);
    active(run).stage = 'setup';
    run.ride!.gauge = 1;
    expect(oddsFor(run, 0).good).toBe(0);
  });

  it('starts the next ride unlit', () => {
    const run = riding('val');
    past(run, THIRTEEN);
    rideOf(run).stops = [];
    until(run, () => run.phase === 'results');
    expect(run.gauges?.val).toBeUndefined();
  });

  it('says so when something starts while it’s still on fire', () => {
    const run = riding('val');
    past(run, THIRTEEN);
    until(run, () => run.phase === 'encounter');
    expect(active(run).says).toBe(FORMS.alight.during);
  });

  it('goes by the dice that stand after a reroll, into a fire and out of one', () => {
    for (const [first, second] of [[TWELVE, THIRTEEN], [THIRTEEN, TWELVE]] as const) {
      const run = riding('val');
      stop(run, [...first]);
      expect(fees(run)).toHaveLength(first === THIRTEEN ? 1 : 0);
      // What `reroll` comes to, with the dice chosen.
      active(run).stage = 'setup';
      active(run).dice = [...second];
      perform(run, { type: 'choose', choice: 0 });
      until(run, () => active(run).stage === 'result', 60);
      expect(fees(run)).toHaveLength(second === THIRTEEN ? 1 : 0);
      perform(run, { type: 'continue' });
      expect(fire(run)).toBe(second === THIRTEEN ? 1 : 0);
    }
  });
});
