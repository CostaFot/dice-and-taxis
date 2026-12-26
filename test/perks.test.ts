import { describe, expect, it } from 'vitest';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { DISTRICTS_IN, forDistrict } from '../src/content/districts.ts';
import { PERK_LIST, PERKS } from '../src/content/perks.ts';
import { canWait, couldWait } from '../src/game/booking.ts';
import { advance, perform } from '../src/game/engine.ts';
import { levelFor, loadoutFor, newSave, perkChoices, perksLeft, perksOwed, type Save } from '../src/game/progress.ts';
import { oddsFor } from '../src/game/ride.ts';
import { CHEAPEST_RIDE, JOURNEYS, MARKET } from '../src/game/tuning.ts';
import type { ActiveEncounter, ConditionId, PerkId, Run, Title } from '../src/game/types.ts';
import { booking, called, meet, riding, until } from './helpers.ts';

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
      const worth = titles.map(({ mods, when, places, tips, early }) => (mods?.crime ?? 0) + Object.values(places ?? {}).length + (when?.weather ?? 0) + (when?.event ?? 0) + (when?.chased ?? 0) + (tips?.bad ?? 0) + (early ? early.pays / early.every : 0));
      expect(worth, id).toEqual([...worth].sort((a, b) => a - b));
      expect(new Set(worth).size, id).toBe(ranks);
    }
  });

  it('say what they really do', () => {
    for (const { blurb, mods, when, places, tips, early } of titled.flatMap(({ titles = [] }) => titles)) {
      const added = mods?.crime ?? when?.event ?? when?.chased ?? when?.weather ?? Object.values(places ?? {})[0];
      if (added) expect(blurb).toMatch(new RegExp(`^Adds ${added} to (rolls|every roll) `));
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

describe('having a driver wait', () => {
  /** Gets there with this much money, and with whoever this is. */
  const there = (money = 100, options: Parameters<typeof having>[0] = { meter: 1 }): Run => {
    const run = riding('gloria', having(options));
    if (run.ride) run.ride.stops = [];
    run.money = money;
    run.journey.pay = 0;
    until(run, () => run.phase === 'results');
    return run;
  };
  const next = (run: Run): Run => {
    perform(run, { type: 'continue' });
    perform(run, { type: 'start' });
    return run;
  };
  const about = (run: Run) => run.market.slots.flatMap((offer) => (offer ? [offer.driver] : []));

  it('puts them on the next list, as one of the usual number, for money that’s on the receipt', () => {
    const run = there();
    const had = run.money;
    expect(couldWait(run)).toBe('gloria');
    perform(run, { type: 'wait' });
    // Once is enough.
    perform(run, { type: 'wait' });
    expect(run.money).toBe(had - MARKET.waitCost);
    const result = run.results.at(-1);
    expect(result?.moneyAfter).toBe(run.money);
    expect(result?.ledger.at(-1)).toEqual({ kind: 'cost', label: 'Keeping Gloria', amount: -MARKET.waitCost });
    next(run);
    expect(about(run)[0]).toBe('gloria');
    expect(about(run)).toHaveLength(MARKET.atStart);
    expect(new Set(about(run)).size).toBe(MARKET.atStart);
    expect(run.market.slots[0]?.ask).toBeGreaterThan(0);
    expect(run.waiting).toBeUndefined();
  });

  it('is only for the one list', () => {
    const run = there();
    perform(run, { type: 'wait' });
    next(run);
    perform(run, { type: 'refresh' });
    expect(about(run)).not.toContain('gloria');
  });

  it('leaves everybody else’s day as it was', () => {
    const [without, unpaid] = [next(there(100, {})), next(there())];
    expect(unpaid.market).toEqual(without.market);
  });

  it('isn’t there without the perk, on the last journey, or if nobody got you there', () => {
    expect(couldWait(there(100, {}))).toBeNull();
    const last = riding('gloria', having({ meter: 1 }));
    last.index = JOURNEYS - 1;
    if (last.ride) last.ride.stops = [];
    until(last, () => last.phase === 'results');
    expect(couldWait(last)).toBeNull();
    const skipped = booking(having({ meter: 1 }));
    perform(skipped, { type: 'skip' });
    expect(skipped.phase).toBe('results');
    expect(couldWait(skipped)).toBeNull();
  });

  it('won’t take the money for the next ride', () => {
    const run = there();
    run.money = MARKET.waitCost + CHEAPEST_RIDE - 5;
    expect(canWait(run)).toBe(false);
    perform(run, { type: 'wait' });
    expect(run.waiting).toBeUndefined();
    expect(run.money).toBe(MARKET.waitCost + CHEAPEST_RIDE - 5);
    run.money += 5;
    perform(run, { type: 'wait' });
    expect(run.waiting).toBe('gloria');
  });
});

describe('the weather and the cities', () => {
  const bonus = (run: Run, name: string, conditions: ConditionId[] = []) => take(run, 'geese', GOOD, conditions).roll?.steps.find(({ label }) => label === name)?.value;

  it('adds to any roll in weather, and not for anything else going on', () => {
    for (const [i, { name }] of titlesFor('weatherEye').entries()) {
      const run = riding('gloria', having({ weatherEye: i + 1 }));
      expect(bonus(run, name, ['rain'])).toBe(i + 1);
      run.money = 100;
      expect(bonus(run, name, ['festival'])).toBeUndefined();
    }
  });

  it('adds in its own city and no other', () => {
    for (const [id, city] of [['lanyard', 'future'], ['guildCard', 'fantasy'], ['tideTable', 'eldritch']] as const) {
      const places = titlesFor(id)[0]?.places ?? {};
      expect(PERKS[id].city).toBe(city);
      expect(Object.keys(places), id).toEqual(DISTRICTS_IN[city].map((district) => district.id));
      for (const district of Object.values(DISTRICTS_IN).flat()) expect(forDistrict(places, district.id), district.id).toBe(DISTRICTS_IN[city].includes(district) ? 1 : undefined);
    }
  });

  const at = (level: number): Save => {
    let points = 0;
    while (levelFor(points).number < level) points += 100;
    return { ...newSave(), points };
  };

  /** The city perks that turn up in the three on offer, over plenty of days. */
  const offered = (start: Save): PerkId[] => {
    const seen = new Set<PerkId>();
    for (let days = 0; days < 300; days += 1) for (const { id, city } of perkChoices({ ...start, days })) if (city) seen.add(id);
    return [...seen].sort();
  };

  it('is only offered once its city is open', () => {
    expect(offered(at(4))).toEqual([]);
    expect(offered(at(5))).toEqual(['lanyard']);
    expect(offered(at(6))).toEqual(['guildCard', 'lanyard']);
    expect(offered(at(7))).toEqual(['guildCard', 'lanyard', 'tideTable']);
  });

  it('is still something to play for before then, and never an empty choice', () => {
    const rest = Object.fromEntries(PERK_LIST.filter(({ city }) => !city).map(({ id, ranks }) => [id, ranks]));
    const save = { ...at(4), perks: rest };
    expect(perksLeft(save)).toBe(true);
    expect(perksOwed(save)).toBe(0);
  });
});
