import { describe, expect, it } from 'vitest';
import { OPEN } from '../src/content/cities.ts';
import { DRIVERS } from '../src/content/drivers.ts';
import { POWERS } from '../src/content/powers.ts';
import { citiesFor, levelFor, newSave, onBasics, OPENINGS, openedSince, opensNext, type Save } from '../src/game/progress.ts';
import { levelCost, OPENS_AT } from '../src/game/tuning.ts';

/** Somebody new who's got this far, and not a point further. */
const at = (level: number): Save => ({ ...newSave(), points: Array.from({ length: level - 1 }, (_, i) => levelCost(i + 1)).reduce((sum, cost) => sum + cost, 0) });
/** Somebody who was here before anything had to be opened. */
const veteran: Save = { ...newSave(), allOpen: true };

const what = (openings: readonly (typeof OPENINGS)[number][]) => openings.map((opening) => ('city' in opening ? opening.city : 'drivers'));

describe('what opens as you go up a level', () => {
  it('starts with one city, and nobody who needs explaining', () => {
    expect(citiesFor(newSave())).toEqual(['normal']);
    expect(onBasics(newSave())).toBe(true);
    expect(OPENINGS.every(({ level }) => level > 1)).toBe(true);
  });

  it('is one thing at a time, in this order', () => {
    expect(OPENINGS.map((opening) => [opening.level, ...what([opening])])).toEqual([[4, 'drivers'], [5, 'future'], [6, 'fantasy'], [7, 'eldritch']]);
    const cities = [1, 2, 3, 4, 5, 6, 7, 8, 20].map((level) => citiesFor(at(level)).length);
    expect(cities).toEqual([1, 1, 1, 1, 2, 3, 4, 4, 4]);
    expect([1, 2, 3, 4, 5, 20].map((level) => onBasics(at(level)))).toEqual([true, true, true, false, false, false]);
    expect(citiesFor(at(20))).toEqual(OPEN);
  });

  it('is there on the point that gets you the level, and not the one before', () => {
    for (const { level } of OPENINGS) {
      const save = at(level);
      expect(levelFor(save.points).number).toBe(level);
      expect(openedSince({ ...save, points: save.points - 1 }, save)).toHaveLength(1);
      expect(openedSince(save, { ...save, points: save.points + 1 })).toEqual([]);
    }
  });

  it('comes all together after a very good day', () => {
    expect(what(openedSince(at(3), at(6)))).toEqual(['drivers', 'future', 'fantasy']);
    expect(openedSince(at(1), at(3))).toEqual([]);
  });

  it('always has something to look forward to, until there isn’t', () => {
    expect([1, 3, 4, 5, 6].map((level) => opensNext(at(level))?.level)).toEqual([4, 4, 5, 6, 7]);
    expect(opensNext(at(OPENS_AT.cities.eldritch))).toBeUndefined();
  });

  it('is all of it already, for anybody who was here before', () => {
    expect(citiesFor(veteran)).toEqual(OPEN);
    expect(onBasics(veteran)).toBe(false);
    expect(opensNext(veteran)).toBeUndefined();
    expect(openedSince(veteran, { ...veteran, points: 99999 })).toEqual([]);
  });

  it('has everybody with a gauge, favours or debts in it, apart from the ones who come with their city', () => {
    const opened = OPENINGS.flatMap((opening) => ('drivers' in opening ? opening.drivers : []));
    const special = DRIVERS.filter(({ id }) => POWERS[id]);
    expect(special.filter(({ id }) => !opened.includes(id)).every(({ city }) => city && city !== 'normal')).toBe(true);
    expect(opened.every((id) => POWERS[id])).toBe(true);
    // Nobody could learn the game from the ones who are left if there were only a few of them.
    expect(DRIVERS.filter(({ id, city = 'normal' }) => city === 'normal' && !opened.includes(id)).length).toBeGreaterThan(40);
  });
});
