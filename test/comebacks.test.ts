import { describe, expect, it } from 'vitest';
import { encounter, ENCOUNTERS } from '../src/content/encounters.ts';
import { loadoutFor, tighterAt } from '../src/game/progress.ts';
import { advanceEncounter, choose, encounterWeight } from '../src/game/ride.ts';
import { CITY_GROWS, CITY_TIGHTER, COMEBACK, OPENS_AT } from '../src/game/tuning.ts';
import { cityTighter } from '../src/game/run.ts';
import type { Ride } from '../src/game/types.ts';
import { play, STYLES } from '../scripts/bot.ts';
import { at, meet, newRun, riding } from './helpers.ts';

const returns = ENCOUNTERS.filter(({ recalls }) => recalls);
const bases = returns.flatMap(({ recalls }) => recalls ?? []);

describe('an old encounter coming back', () => {
  it('only happens from the level it starts at', () => {
    expect(loadoutFor(at(OPENS_AT.comebacks - 1)).comebacks).toBeUndefined();
    expect(loadoutFor(at(OPENS_AT.comebacks)).comebacks).toBe(COMEBACK.chance);
  });

  it('recalls an ordinary encounter that can happen in the same places', () => {
    for (const { id, recalls = '', cities = [] } of returns) {
      const base = encounter(recalls);
      expect(base.recalls, id).toBeUndefined();
      for (const city of cities) expect(base.cities?.includes(city) ?? true, `${id} in ${city}`).toBe(true);
    }
  });

  it('only happens to somebody who’s had the first one, and not on the same day as it', () => {
    const run = riding('steve');
    const ride = run.ride as Ride;
    const geese = encounter('geese-return');
    run.heard = ['geese'];
    expect(encounterWeight(run, ride, geese)).toBe(0);
    run.loadout.comebacks = 1;
    expect(encounterWeight(run, ride, geese)).toBeGreaterThan(0);
    run.seen = ['geese'];
    expect(encounterWeight(run, ride, geese)).toBe(0);
    run.seen = [];
    run.heard = [];
    expect(encounterWeight(run, ride, geese)).toBe(0);
  });

  it('is harder on the dice, and says so', () => {
    const run = riding('steve');
    meet(run, 'geese-return');
    choose(run, 0);
    expect(run.encounter?.roll?.steps).toContainEqual({ label: 'Second time round', value: COMEBACK.dice });
    advanceEncounter(run, 60);
  });

  it('comes no more than once a journey', () => {
    let had = 0;
    for (let seed = 1; seed <= 40; seed++) {
      const run = newRun({ seed, firstDay: false, heard: bases, loadout: { ...loadoutFor(at(OPENS_AT.comebacks)), comebacks: 1 } });
      play(run, STYLES[0]!);
      for (const { highlights } of run.results) {
        const back = highlights.filter((item) => returns.some(({ id }) => id === item.encounter?.id)).length;
        expect(back, `seed ${seed}`).toBeLessThanOrEqual(1);
        had += back;
      }
    }
    expect(had).toBeGreaterThan(40);
  });
});

describe('deadlines at high levels', () => {
  it('lose a minute every three levels past 12, and six at most', () => {
    expect([1, 12, 14, 15, 18, 25, 30, 50].map(tighterAt)).toEqual([0, 0, 0, 1, 2, 4, 6, 6]);
    expect(loadoutFor(at(18)).extraMinutes).toBe(-2);
  });
});

describe('the cities', () => {
  const cities = ['normal', 'future', 'fantasy', 'eldritch'] as const;

  it('give you a little less time, in the order they open', () => {
    // The first and last journeys, which are all there is to a short day.
    const ends = cities.map((city) => CITY_TIGHTER[city][0] + CITY_TIGHTER[city][4]);
    const all = cities.map((city) => CITY_TIGHTER[city].reduce((sum, minutes) => sum + minutes, 0));
    for (const totals of [ends, all]) expect(totals).toEqual([...totals].sort((a, b) => a - b));
  });

  it('take the minutes for the journey it is, on a short day too', () => {
    const run = newRun({ city: 'fantasy' });
    expect(cityTighter(run)).toBe(CITY_TIGHTER.fantasy[0]);
    expect(cityTighter({ ...run, index: 3 })).toBe(CITY_TIGHTER.fantasy[3]);
    expect(cityTighter({ ...run, quick: true, index: 1 })).toBe(CITY_TIGHTER.fantasy[4]);
  });
});

describe('the city ramp at a high level', () => {
  it('doubles from level 18', () => {
    expect(loadoutFor(at(CITY_GROWS.from - 1)).cityRamp).toBeUndefined();
    const run = newRun({ city: 'fantasy', loadout: loadoutFor(at(CITY_GROWS.from)) });
    expect(cityTighter(run)).toBe(CITY_TIGHTER.fantasy[0] * CITY_GROWS.times);
  });
});
