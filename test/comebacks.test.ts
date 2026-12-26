import { describe, expect, it } from 'vitest';
import { encounter, ENCOUNTERS } from '../src/content/encounters.ts';
import { loadoutFor, tighterAt } from '../src/game/progress.ts';
import { advanceEncounter, choose, encounterWeight } from '../src/game/ride.ts';
import { COMEBACK, OPENS_AT } from '../src/game/tuning.ts';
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
  it('lose a minute every two levels past 12, and six at most', () => {
    expect([1, 12, 13, 14, 18, 24, 40].map(tighterAt)).toEqual([0, 0, 0, 1, 3, 6, 6]);
    expect(loadoutFor(at(18)).extraMinutes).toBe(-3);
  });
});
