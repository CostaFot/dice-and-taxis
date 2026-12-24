import { describe, expect, it } from 'vitest';
import { play, STYLES, type Style } from '../scripts/bot.ts';
import { CITIES } from '../src/content/cities.ts';
import { ENCOUNTERS, encounter as encounterById } from '../src/content/encounters.ts';
import { AGAIN, INSPECTOR } from '../src/content/inspector.ts';
import { PRESSES } from '../src/content/papers/index.ts';
import { PERK_LIST, PERKS } from '../src/content/perks.ts';
import { behindBy, gapAfter, isChased, journeyFor, losing, whereHeCatches } from '../src/game/chase.ts';
import { perform } from '../src/game/engine.ts';
import { kindOf } from '../src/game/paper.ts';
import { atFirst } from '../src/game/powers.ts';
import { bank, chaseFor, loadoutFor, newSave, perkChoices, type Save } from '../src/game/progress.ts';
import { canChoose, oddsFor, refusalOf, tale } from '../src/game/ride.ts';
import { cityFor, startRun } from '../src/game/run.ts';
import { CHASE, JOURNEYS } from '../src/game/tuning.ts';
import type { CityId, DriverId, Highlight, PerkId, Run } from '../src/game/types.ts';
import { meet, outcomesOf, riding, until } from './helpers.ts';

const HERE = Object.keys(CITIES) as CityId[];
/** Drives everywhere, and does nothing to anybody's dice. */
const PLAIN: DriverId = 'norman';
const him = encounterById(INSPECTOR.id);
const human = STYLES[0] as Style;

/** In the car, with him behind it. */
/** The three that he leaves something behind in. Eldritch City hasn't got one, and it isn't to be given one without asking. */
const LEAVES = HERE.filter((city) => INSPECTOR.cities[city].perk);
const chased = (city: CityId = 'normal', seed = 1, id: DriverId = PLAIN, options = {}): Run => riding(id, { seed, city, firstDay: false, chase: { again: false, on: 0 }, ...options });

/** Some of them won't hear of some of it, and some of it costs money. */
function couldPick(run: Run, choice: number): boolean {
  const { choices } = encounterById(run.encounter?.id ?? him.id);
  const option = choices?.[choice];
  return !choices || (option !== undefined && canChoose(run, option) && refusalOf(run, choice) === null);
}

/** As far as wherever he gets to them. Something else might come first. */
function met(run: Run): Run {
  for (let i = 0; i < 40 && run.phase !== 'results' && !run.chase?.ended; i++) {
    until(run, () => run.phase !== 'ride' || run.chase?.ended !== undefined);
    if (run.phase !== 'encounter' || run.encounter?.id === INSPECTOR.id) break;
    perform(run, { type: 'choose', choice: [0, 1, 2].find((choice) => couldPick(run, choice)) ?? 0 });
    until(run, () => run.encounter?.stage === 'result');
    perform(run, { type: 'continue' });
  }
  return run;
}

/** The first of these days that ends up like this. */
function ending(how: 'away' | 'caught', city: CityId = 'normal', options = {}): Run {
  for (let seed = 1; seed < 80; seed++) {
    const run = met(chased(city, seed, PLAIN, options));
    if (run.chase?.ended === how) return run;
  }
  throw new Error(`Never ${how} in ${city}`);
}

/** Through his encounter with these dice. */
function settled(run: Run, dice: number[], choice = 0): Run {
  if (!run.encounter) throw new Error('He isn’t here');
  run.encounter.dice = dice;
  perform(run, { type: 'choose', choice });
  until(run, () => run.encounter?.stage === 'result');
  return run;
}

const days = (save: Save, many: number, city: CityId = 'normal') => {
  const seen: number[] = [];
  let now = save;
  for (let i = 0; i < many; i++) {
    const run = startRun({ seed: i * 7907 + 3, city, loadout: loadoutFor(now), firstDay: now.days === 0, ...chaseFor(now) });
    play(run, human);
    now = bank(now, run);
    if (run.chase?.ended) seen.push(now.days);
  }
  return { seen, save: now };
};

describe('who he is', () => {
  it('is one man, with something different to get about in in every city', () => {
    expect(Object.keys(INSPECTOR.cities).sort()).toEqual([...HERE].sort());
    for (const key of ['vehicle', 'scene', 'blurb', 'quote', 'behind'] as const) expect(new Set(HERE.map((city) => INSPECTOR.cities[city][key])).size, key).toBe(HERE.length);
    expect(ENCOUNTERS.filter(({ chases }) => chases)).toEqual([him]);
  });

  it.each(HERE)('turns up in the right thing in %s, and says so', (city) => {
    const run = ending('caught', city);
    const item = tale(run, run.encounter ?? { id: him.id, conditions: [] });
    expect(item.scene).toBe(INSPECTOR.cities[city].scene);
    expect(item.title).toBe(INSPECTOR.name);
    expect(item.setup).not.toBe(AGAIN[city]);
    expect(tale({ ...run, chase: { on: 0, again: true } }, { id: him.id, conditions: [] }).setup).toBe(AGAIN[city]);
  });

  it('has something short enough for a phone to say everywhere', () => {
    for (const city of HERE) {
      const { notice, behind, away, blurb, quote } = INSPECTOR.cities[city];
      for (const text of [notice.first, notice.again, behind, blurb, quote, AGAIN[city]]) {
        expect(text.length, text).toBeLessThanOrEqual(150);
        expect(text, text).not.toContain('{');
      }
      expect(away.text.length).toBeLessThanOrEqual(150);
      expect(away.news.length).toBeLessThanOrEqual(38);
    }
  });
});

describe('when he turns up', () => {
  it('is every nine to eleven days, and not on any day in particular', () => {
    const gaps = Array.from({ length: 300 }, (_, seed) => gapAfter(seed * 104729));
    expect([...new Set(gaps)].sort((a, b) => a - b)).toEqual([9, 10, 11]);
    for (const gap of [9, 10, 11]) expect(gaps.filter((it) => it === gap).length, `${gap} days`).toBeGreaterThan(60);
  });

  it('is on a journey with one before it and one after it', () => {
    const on = new Set(Array.from({ length: 200 }, (_, seed) => journeyFor(seed * 7907)));
    expect([...on].sort()).toEqual([1, 2, 3]);
    expect(CHASE.journeys[0]).toBeGreaterThan(0);
    expect(CHASE.journeys[1]).toBeLessThan(JOURNEYS - 1);
  });

  it('is about one day in ten, never the first, and never soon after the last time', () => {
    const { seen } = days(newSave(), 120);
    expect(seen.length).toBeGreaterThanOrEqual(8);
    expect(seen.length).toBeLessThanOrEqual(13);
    expect(seen[0]).toBeGreaterThanOrEqual(1 + CHASE.every[0]);
    for (const [i, day] of seen.slice(1).entries()) expect(day - (seen[i] ?? 0)).toBeGreaterThanOrEqual(CHASE.every[0]);
  });

  it('is only ever once in a day, and only on the journey he said', () => {
    for (let seed = 1; seed <= 60; seed++) {
      const run = startRun({ seed, loadout: loadoutFor(newSave()), chase: { again: false } });
      play(run, human);
      const visits = run.results.flatMap(({ highlights }, journey) => highlights.filter(({ encounter }) => encounter?.id === him.id).map(() => journey));
      expect(visits.length).toBeLessThanOrEqual(1);
      expect(visits.length === 1).toBe(run.chase?.ended !== undefined);
      if (visits.length) expect(visits[0]).toBe(run.chase?.on);
    }
  });

  it('doesn’t change a day he isn’t in, or how much happens on one he is', () => {
    let [without, withHim] = [0, 0];
    for (let seed = 1; seed <= 150; seed++) {
      const plain = riding(PLAIN, { seed, firstDay: false });
      const after = chased('normal', seed);
      expect(after.ride?.stops).toEqual(plain.ride?.stops);
      without += plain.ride?.stops.length ?? 0;
      withHim += after.ride?.stops.length ?? 0;
      if (after.ride?.stops.length) expect(after.ride.stops).toContain(after.ride.catches);
      expect(plain.ride?.catches).toBeUndefined();
    }
    expect(withHim).toBe(without);
  });

  it('leaves whatever’s in the road alone, if there’s anywhere else to catch up', () => {
    const run = chased();
    expect(whereHeCatches(run, [0.2, 0.7], null)).toBe(0.7);
    expect(whereHeCatches(run, [0.4], null)).toBe(0.4);
    expect(whereHeCatches(run, [], null)).toBeUndefined();
  });

  it('is still true if somebody cancels, and over once they’ve got there', () => {
    const run = chased();
    expect(isChased(run)).toBe(true);
    run.phase = 'cancelled';
    run.ride = null;
    perform(run, { type: 'continue' });
    expect(run.phase).toBe('booking');
    expect(isChased(run)).toBe(true);
    expect(isChased({ ...run, index: 1 })).toBe(false);
  });
});

describe('losing him', () => {
  const chance = (run: Run, id: DriverId) => losing(run, { driver: id, ...atFirst(run, id) }, true);

  it('is likelier in a quicker taxi, and never certain either way', () => {
    const run = chased();
    for (const id of ['doris', 'gloria', 'zip'] as const) {
      expect(chance(run, id), id).toBeGreaterThanOrEqual(CHASE.losing.least);
      expect(chance(run, id), id).toBeLessThanOrEqual(CHASE.losing.most);
    }
    expect(chance(run, 'zip')).toBeGreaterThan(chance(run, 'gloria'));
    expect(chance(run, 'gloria')).toBeGreaterThan(chance(run, 'doris'));
  });

  it('is as likely as it says', () => {
    let [lost, expected] = [0, 0];
    const many = 400;
    for (let seed = 1; seed <= many; seed++) {
      const run = chased('normal', seed, 'zip');
      if (run.ride?.catches === undefined) continue;
      expected += losing(run, run.ride, true);
      if (met(run).chase?.ended === 'away') lost++;
    }
    expect(expected).toBeGreaterThan(many * 0.2);
    expect(Math.abs(lost - expected)).toBeLessThan(many * 0.08);
  });

  it.each(HERE)('pays nothing, costs nothing and stops nothing in %s', (city) => {
    const run = ending('away', city);
    const last = run.highlights.at(-1) as Highlight;
    expect(last).toMatchObject({ title: INSPECTOR.name, minutes: 0, money: 0, good: true, news: INSPECTOR.cities[city].away.news });
    expect(last.text).not.toContain('{');
    expect(run.phase).toBe('ride');
    expect(run.encounter).toBeNull();
    expect(run.seen).not.toContain(him.id);
    expect(isChased(run)).toBe(false);
  });

  it('shows him getting nearer, until he isn’t there', () => {
    const run = chased();
    const { ride } = run;
    if (!ride) throw new Error('Nobody’s driving');
    ride.catches = 0.8;
    const gaps = [0, 0.3, 0.6, 0.8].map((done) => behindBy(run, { ...ride, done }) ?? 0);
    expect(gaps).toEqual([...gaps].sort((a, b) => b - a));
    expect(gaps.at(-1)).toBeGreaterThan(0);
    delete ride.catches;
    expect(behindBy(run, ride)).toBeNull();
  });
});

describe('being caught', () => {
  it.each(HERE)('costs about a quarter of an hour and never the day in %s', (city) => {
    for (const dice of [[1, 1], [3, 4]]) {
      const run = settled(ending('caught', city), dice);
      const { outcome, good } = run.encounter ?? {};
      expect(good).toBe(false);
      expect(outcome?.minutes).toBeGreaterThanOrEqual(14);
      expect(outcome?.minutes).toBeLessThanOrEqual(16);
      expect(outcome?.stranded).toBeUndefined();
      const clock = run.clock;
      perform(run, { type: 'continue' });
      expect(run.clock - clock).toBeCloseTo(outcome?.minutes ?? 0, 5);
      expect(run.ending).toBeNull();
      expect(['ride', 'results']).toContain(run.phase);
    }
  });

  it.each(HERE)('pays when it goes well in %s, and more than once', (city) => {
    for (const [dice, pays] of [[[4, 5], 50], [[6, 6], 75]] as const) {
      const run = settled(ending('caught', city), [...dice]);
      const { money } = run;
      expect(run.encounter?.outcome).toMatchObject({ money: pays, label: 'His mistake' });
      perform(run, { type: 'continue' });
      expect(run.money - money).toBeGreaterThanOrEqual(pays);
      expect(run.highlights.at(-1)?.encounter?.id).toBe(him.id);
    }
  });

  it('can be won with nothing to help, and more easily with a fee', () => {
    const run = ending('caught');
    const [free, paid] = [0, 1].map((choice) => oddsFor(run, choice).good) as [number, number];
    expect(free).toBeGreaterThan(0.4);
    expect(paid).toBeGreaterThan(free + 0.2);
  });

  it('is somebody’s fault on the front page, and in both of the other papers', async () => {
    const highlight = { encounter: { id: him.id, band: null, because: null, conditions: [] } } as unknown as Highlight;
    expect(kindOf(highlight)).toBe('strange');
    for (const city of HERE) {
      const { covers } = await PRESSES[city]();
      const { outcomes } = tale({ city }, { id: him.id, conditions: [] });
      for (const news of [...Object.values(outcomes).map((outcome) => outcome.news), INSPECTOR.cities[city].away.news]) expect(covers[news], news).toHaveLength(2);
    }
    expect(outcomesOf(him)).toHaveLength(HERE.length * 4);
  });
});

describe('his three perks', () => {
  const his = LEAVES.map((city) => INSPECTOR.cities[city].perk as PerkId);
  const having = (perks: PerkId[]) => ({ loadout: loadoutFor({ ...newSave(), perks: Object.fromEntries(perks.map((id) => [id, 1])) }) });
  const steps = (run: Run, id: string) => {
    meet(run, id);
    settled(run, [4, 4]);
    return run.encounter?.roll?.steps.filter(({ label }) => his.some((perk) => PERKS[perk].name === label)) ?? [];
  };

  it('are the only ones, and one from each of the first three cities', () => {
    expect(PERK_LIST.filter(({ after }) => after).map(({ id, after }) => [after, id])).toEqual(LEAVES.map((city) => [city, INSPECTOR.cities[city].perk]));
    expect(PERK_LIST.filter(({ titles }) => titles?.some(({ when }) => when?.chased)).map(({ id }) => id)).toEqual(his);
  });

  it('each add one to his dice by name, wherever they’re from, and to nobody else’s', () => {
    for (const city of HERE) {
      for (const perk of his) {
        expect(steps(chased(city, 1, PLAIN, having([perk])), him.id)).toEqual([{ label: PERKS[perk].name, value: 1 }]);
        expect(steps(chased(city, 1, PLAIN, having([perk])), 'pulled-over')).toEqual([]);
      }
      expect(steps(chased(city, 1, PLAIN, having(his)), him.id)).toHaveLength(3);
      expect(steps(chased(city), him.id)).toEqual([]);
    }
  });

  it('are only offered once he’s been met where they’re from', () => {
    const offered = (save: Partial<Save>) => {
      const all = new Set<PerkId>();
      for (let day = 1; day < 200; day++) for (const { id } of perkChoices({ ...newSave(), points: 5000, days: day, ...save })) all.add(id);
      return his.filter((id) => all.has(id));
    };
    expect(offered({})).toEqual([]);
    expect(offered({ inspector: { future: 3 } })).toEqual(['filingDevice']);
    expect(offered({ inspector: { normal: 1, future: 3, fantasy: 9 } })).toEqual(his);
  });
});

describe('what’s remembered about him', () => {
  it('is where he’s been seen, whether or not he caught anybody', () => {
    for (const how of ['away', 'caught'] as const) {
      for (const city of HERE) {
        const before = { ...newSave(), days: 20, inspectorDue: 21 };
        const run = ending(how, city);
        const after = bank(before, { ...run, results: [], ending: 'broke' });
        expect(after.inspector).toEqual({ [city]: 21 });
        expect(after.inspectorDue).toBeGreaterThanOrEqual(21 + CHASE.every[0]);
        expect(after.inspectorDue).toBeLessThanOrEqual(21 + CHASE.every[1]);
        expect(chaseFor(after)).toEqual({});
        expect(chaseFor({ ...after, days: 40 })).toEqual({ chase: { again: true } });
      }
    }
  });

  it('is that he’s still due, if the day was over before he got there', () => {
    const before = { ...newSave(), days: 20, inspectorDue: 21 };
    expect(chaseFor(before)).toEqual({ chase: { again: false } });
    const run = startRun({ seed: 4, loadout: loadoutFor(before), ...chaseFor(before) });
    const after = bank(before, { ...run, ending: 'broke' });
    expect(after.inspector).toEqual({});
    expect(chaseFor(after)).toEqual({ chase: { again: false } });
  });

  it('isn’t anything, for somebody who was here before he was', () => {
    const { inspector: _, inspectorDue: __, ...old } = { ...newSave(), days: 30, points: 900 };
    const read = { ...newSave(), ...(JSON.parse(JSON.stringify(old)) as Partial<Save>) };
    expect(chaseFor(read)).toEqual({});
    const after = bank(read, startRun({ seed: 9, loadout: loadoutFor(read) }));
    expect(after.inspectorDue).toBeGreaterThanOrEqual(31 + CHASE.every[0]);
    expect(after.inspector).toEqual({});
  });

  it('survives being put away in the middle of a chase', () => {
    const run = chased('fantasy', 2);
    const back = JSON.parse(JSON.stringify(run)) as Run;
    expect(isChased(back)).toBe(true);
    expect(cityFor(back).id).toBe('fantasy');
    expect(met(back).chase).toEqual(met(run).chase);
  });
});
