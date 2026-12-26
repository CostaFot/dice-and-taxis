import { describe, expect, it } from 'vitest';
import { PERK_LIST } from '../src/content/perks.ts';
import { bank, goalsPassed, levelFor, nextGoal, newSave, perkChoices, perksOwed, type Save, scoreRun, takePerk } from '../src/game/progress.ts';
import { GOALS, levelCost, RECENT } from '../src/game/tuning.ts';
import { booking } from './helpers.ts';

const takeAll = (save: Save): Save => {
  let next = save;
  while (perksOwed(next) > 0) next = takePerk(next, (perkChoices(next)[0] as { id: Parameters<typeof takePerk>[1] }).id);
  return next;
};

/** Level 3, with both of those picks taken. */
const levelled = (): Save => takeAll({ ...newSave(), points: levelCost(1) + levelCost(2) });

describe('the last few days', () => {
  it('are kept in order, and only so many of them', () => {
    let save = newSave();
    const run = booking();
    for (let day = 0; day < RECENT + 3; day++) save = bank(save, run);
    expect(save.recent.map(({ day }) => day)).toEqual(Array.from({ length: RECENT }, (_, i) => i + 4));
    expect(save.recent.at(-1)?.points).toBe(scoreRun(run).total);
  });
});

describe('goals', () => {
  it('count what the best day has got to', () => {
    expect(goalsPassed(GOALS[0] - 1)).toBe(0);
    expect(goalsPassed(GOALS[0])).toBe(1);
    expect(nextGoal(GOALS[0])).toBe(GOALS[1]);
    expect(nextGoal(GOALS.at(-1) as number)).toBeUndefined();
  });

  it('give one extra pick each, without using up a level’s', () => {
    const save = levelled();
    expect(levelFor(save.points).number).toBe(3);
    expect(perksOwed(save)).toBe(0);
    expect(perksOwed({ ...save, best: GOALS[0] - 1 })).toBe(0);
    expect(perksOwed({ ...save, best: GOALS[0] })).toBe(1);
    expect(perksOwed({ ...save, best: GOALS[1] })).toBe(2);
    expect(perksOwed(takeAll({ ...save, best: GOALS[1] }))).toBe(0);
    const later = { ...takeAll({ ...save, best: GOALS[1] }), points: save.points + levelCost(3) };
    expect(perksOwed(later)).toBe(1);
  });

  it('owe nothing when there’s nothing left to take', () => {
    const perks = Object.fromEntries(PERK_LIST.map((perk) => [perk.id, perk.ranks]));
    expect(perksOwed({ ...levelled(), perks, best: GOALS.at(-1) as number })).toBe(0);
  });
});
