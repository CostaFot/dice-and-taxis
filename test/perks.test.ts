import { describe, expect, it } from 'vitest';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { PERK_LIST, PERKS } from '../src/content/perks.ts';
import { advance, perform } from '../src/game/engine.ts';
import { loadoutFor, newSave } from '../src/game/progress.ts';
import { oddsFor } from '../src/game/ride.ts';
import type { ActiveEncounter, ConditionId, PerkId, Run, Title } from '../src/game/types.ts';
import { called, meet, riding, until } from './helpers.ts';

/** Somebody who's got this far with these. */
const having = (perks: Partial<Record<PerkId, number>>) => ({ loadout: loadoutFor({ ...newSave(), perks }) });

const titled = PERK_LIST.filter(({ titles }) => titles);
const titlesFor = (id: PerkId): readonly Title[] => PERKS[id].titles ?? [];

/** Takes the first option with these dice. Two ones are a disaster, two sixes are brilliant. */
function take(run: Run, id: string, dice: number[], conditions: ConditionId[] = []): ActiveEncounter {
  meet(run, id, conditions);
  const { encounter } = run;
  if (!encounter) throw new Error('No encounter');
  encounter.dice = dice;
  perform(run, { type: 'choose', choice: 0 });
  until(run, () => run.encounter?.stage === 'result', 60);
  return run.encounter ?? encounter;
}

const paidFor = (run: Run, label: string): number => run.ledger.find((line) => line.label === label)?.amount ?? 0;

const [BAD, GOOD] = [[1, 1], [5, 5]];

describe('perks with titles', () => {
  it('have one for every rank, and each does more than the last', () => {
    expect(titled.length).toBeGreaterThan(3);
    for (const { id, ranks, titles = [] } of titled) {
      expect(titles, id).toHaveLength(ranks);
      expect(new Set(titles.map(({ name }) => name)).size, id).toBe(ranks);
      const worth = titles.map(({ mods, when, tips, early }) => (mods?.crime ?? 0) + (when?.event ?? 0) + (when?.chased ?? 0) + (tips?.bad ?? 0) + (early ? early.pays / early.every : 0));
      expect(worth, id).toEqual([...worth].sort((a, b) => a - b));
      expect(new Set(worth).size, id).toBe(ranks);
    }
  });

  it('say what they really do', () => {
    for (const { blurb, mods, when, tips, early } of titled.flatMap(({ titles = [] }) => titles)) {
      const added = mods?.crime ?? when?.event ?? when?.chased;
      if (added) expect(blurb).toMatch(new RegExp(`^Adds ${added} to rolls `));
      if (tips?.bad) expect(blurb).toMatch(new RegExp(`^ƒ${tips.bad} every time it goes badly`));
      if (early) expect(blurb).toMatch(new RegExp(`^ƒ${early.pays} for every ${early.every} minutes`));
    }
  });

  it('put themselves on the dice, on the right encounters and no others', () => {
    const crimes = ENCOUNTERS.filter(({ tags, needs, onlyTrait }) => tags.includes('crime') && !needs && !onlyTrait);
    expect(crimes.length).toBeGreaterThan(4);
    for (const [i, { name }] of titlesFor('godfather').entries()) {
      const run = riding('gloria', having({ godfather: i + 1 }));
      const on = (id: string) => take(run, id, GOOD).roll?.steps.find(({ label }) => label === name)?.value;
      for (const { id } of crimes) {
        run.money = 100;
        expect(on(id), id).toBe(i + 1);
      }
      expect(on('geese')).toBeUndefined();
      expect(on('parade')).toBeUndefined();
    }
    for (const [i, { name }] of titlesFor('interest').entries()) {
      const run = riding('gloria', having({ interest: i + 1 }));
      const on = (id: string) => take(run, id, GOOD, ['festival']).roll?.steps.find(({ label }) => label === name)?.value;
      // Not just anything that happens while it's going on.
      expect(on('parade')).toBe(i + 1);
      expect(on('geese')).toBeUndefined();
    }
  });

  it('count towards what the player’s told before they choose', () => {
    const chances = [0, 1, 2, 3].map((godfather) => {
      const run = riding('gloria', having({ godfather }));
      meet(run, 'two-suits');
      return oddsFor(run, 0).good;
    });
    expect(chances).toEqual([...chances].sort((a, b) => a - b));
    expect(new Set(chances).size).toBe(4);
  });

  it('pay for it going badly, and not for it going well or nothing being rolled', () => {
    for (const [i, { tips }] of titlesFor('letter').entries()) {
      const run = riding('gloria', having({ letter: i + 1 }));
      const { extras } = take(run, 'geese', BAD);
      expect(extras).toEqual([{ label: 'Compensation', amount: tips?.bad }]);
      perform(run, { type: 'continue' });
      expect(paidFor(run, 'Compensation')).toBe(tips?.bad);

      const well = riding('gloria', having({ letter: i + 1 }));
      expect(take(well, 'geese', GOOD).extras).toBeUndefined();
      const safe = riding('gloria', having({ letter: i + 1 }));
      meet(safe, 'roadworks');
      perform(safe, { type: 'choose', choice: 1 });
      expect(safe.encounter?.stage).toBe('result');
      expect(safe.encounter?.extras).toBeUndefined();
    }
  });

  it('pay for a driver who cancels', () => {
    const run = called('gloria', having({ letter: 2 }));
    if (run.ride) run.ride.pickup.cancelAt = 0.5;
    until(run, () => run.phase === 'cancelled');
    expect(paidFor(run, 'Compensation')).toBe(10);
    expect(run.highlights.at(-1)?.money).toBe(10);
  });

  it('pay for whole minutes early, and nothing for being late', () => {
    const arrive = (earlyBird: number, spare: number): Run => {
      const run = riding('gloria', having({ earlyBird }));
      if (!run.ride) throw new Error('Nobody driving');
      run.ride.stops = [];
      run.journey.deadline = run.clock + run.ride.left + spare;
      until(run, () => run.phase === 'results');
      return run;
    };
    const names = titlesFor('earlyBird').map(({ name }) => name);
    const paid = (run: Run) => (run.results[0]?.ledger ?? []).filter(({ label }) => names.includes(label)).map(({ label, amount }) => `${label}, ${amount}`);
    expect(paid(arrive(1, 7.5))).toEqual(['Punctual, 5']);
    expect(paid(arrive(2, 7.5))).toEqual(['Keen, 10']);
    expect(paid(arrive(3, 7.5))).toEqual(['Suspiciously keen, 15']);
    expect(paid(arrive(3, 1.5))).toEqual([]);
    expect(paid(arrive(3, -4))).toEqual([]);
    expect(paid(arrive(0, 7.5))).toEqual([]);
  });

  it('don’t trouble a day that started before there were any', () => {
    const run = riding('gloria');
    delete run.loadout.perks;
    take(run, 'geese', BAD);
    perform(run, { type: 'continue' });
    advance(run, 1);
    expect(paidFor(run, 'Compensation')).toBe(0);
  });
});
