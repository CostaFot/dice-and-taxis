import { describe, expect, it } from 'vitest';
import { play, STYLES, type Style } from '../scripts/bot.ts';
import { CITIES, OPEN } from '../src/content/cities.ts';
import { ENCOUNTERS, encounter as encounterById } from '../src/content/encounters.ts';
import { AGAIN, INSPECTOR } from '../src/content/inspector.ts';
import { PRESSES } from '../src/content/papers/index.ts';
import { PERK_LIST, PERKS } from '../src/content/perks.ts';
import { behindBy, gapAfter, isChased, isUnusual, journeyFor, losing, whereHeCatches, whereHeIs } from '../src/game/chase.ts';
import { perform } from '../src/game/engine.ts';
import { kindOf } from '../src/game/paper.ts';
import { atFirst } from '../src/game/powers.ts';
import { bank, caughtIn, chaseFor, citiesFor, loadoutFor, markedIn, newSave, perkChoices, type Save } from '../src/game/progress.ts';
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

/** Somebody who can go anywhere. */
const anywhere: Save = { ...newSave(), allOpen: true };

/** Plays this many days, in the marked city if there is one, or wherever they'd rather go. */
const days = (save: Save, many: number, where: (marked: CityId | null, day: number) => CityId = (marked) => marked ?? 'normal', quickly = false) => {
  const seen: number[] = [];
  let again = 0;
  const marks: [day: number, city: CityId][] = [];
  let now = save;
  for (let i = 0; i < many; i++) {
    const marked = markedIn(now);
    if (marked) marks.push([now.days + 1, marked]);
    const city = where(marked, now.days + 1);
    const run = startRun({ seed: i * 7907 + 3, city, loadout: loadoutFor(now), firstDay: now.days === 0, ...chaseFor(now, city) });
    // He always gets there, if there's no need to see how.
    if (!quickly) play(run, human);
    else if (run.chase) run.chase.ended = 'caught';
    // Not counting the days that only happened because of the one before.
    if (run.chase?.ended && !run.chase.back) seen.push(now.days + 1);
    if (run.chase?.ended === 'away') again++;
    now = bank(now, run);
  }
  return { seen, marks, again, save: now };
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
      // Next to “You’ve lost him” on the narrowest phone there is.
      expect(away.now.length, away.now).toBeLessThanOrEqual(36);
      expect(away.now, away.now).toMatch(/^He’s .*[a-z]$/);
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
  it('is every four to six days, and not on any day in particular', () => {
    const gaps = Array.from({ length: 300 }, (_, seed) => gapAfter(seed * 104729));
    expect([...new Set(gaps)].sort((a, b) => a - b)).toEqual([4, 5, 6]);
    for (const gap of [4, 5, 6]) expect(gaps.filter((it) => it === gap).length, `${gap} days`).toBeGreaterThan(60);
  });

  it('is on a journey with one before it and one after it', () => {
    const on = new Set(Array.from({ length: 200 }, (_, seed) => journeyFor(seed * 7907)));
    // Not the second one, which can be over before he's got going.
    expect([...on].sort()).toEqual([2, 3]);
    expect(CHASE.journeys[1]).toBeLessThan(JOURNEYS - 1);
  });

  it('is about one day in five, never the first, and never soon after the last time', () => {
    // Long enough that somebody loses him at least once.
    const { seen, again } = days(newSave(), 200);
    expect(again).toBeGreaterThan(0);
    expect(seen.length).toBeGreaterThanOrEqual(28);
    expect(seen.length).toBeLessThanOrEqual(44);
    expect(seen[0]).toBeGreaterThanOrEqual(CHASE.every[0]);
    for (const [i, day] of seen.slice(1).entries()) expect(day - (seen[i] ?? 0)).toBeGreaterThanOrEqual(CHASE.every[0]);
  });

  it('is in one city at a time, and moves about', () => {
    // Never where he is, so every window runs out.
    const elsewhere = (marked: CityId | null): CityId => HERE.find((city) => city !== marked) ?? 'normal';
    const { seen, marks } = days(anywhere, 60, elsewhere, true);
    expect(seen).toEqual([]);
    const window = (from: number) => [4, 5, 6].map((day) => from + day);
    expect(marks.map(([day]) => day)).toEqual(Array.from({ length: 10 }, (_, i) => i * 6).flatMap(window));
    for (const [i, [day, city]] of marks.slice(1).entries()) if (day === (marks[i]?.[0] ?? 0) + 1) expect(city, `day ${day}`).not.toBe(marks[i]?.[1]);
    expect(new Set(marks.map(([, city]) => city))).toEqual(new Set(OPEN));
  });

  it('is up to them, because they’ve been told where', () => {
    const often = (where?: Parameters<typeof days>[2]) => days(anywhere, 900, where, true).seen.length;
    // As often as he ever came.
    expect(often()).toBeGreaterThanOrEqual(Math.floor(900 / CHASE.every[1]));
    expect(often()).toBeLessThanOrEqual(900 / CHASE.every[0]);
    // Well under half that, for somebody who isn't looking. The days are scrambled so that their picks don't keep step with his.
    const scrambled = (day: number) => Math.imul(Math.imul(day, 0x9e3779b1) ^ (day >>> 3), 0x85ebca6b) >>> 13;
    const byChance = often((_, day) => OPEN[scrambled(day) % OPEN.length] ?? 'normal') / often();
    expect(byChance).toBeGreaterThan(0.25);
    expect(byChance).toBeLessThan(0.55);
  });

  it('starts where they were last, so somebody who never goes anywhere else still meets him', () => {
    for (const city of HERE) {
      const { seen } = days(anywhere, 90, () => city, true);
      expect(seen[0], city).toBeLessThanOrEqual(CHASE.every[1]);
      for (const [i, day] of seen.slice(1).entries()) expect(day - (seen[i] ?? 0), city).toBeLessThanOrEqual(CHASE.every[1]);
      expect(seen.length, city).toBeGreaterThanOrEqual(90 / CHASE.every[1]);
    }
  });

  it('is only ever in a city that’s open', () => {
    /** The three days, for somebody who doesn't earn anything on them, before he's due. */
    const marks = (points: number, inspectorNext: CityId = 'normal') => {
      let save: Save = { ...newSave(), points, days: 3, inspectorSince: 0, inspectorDue: null, inspectorNext };
      return [4, 5, 6].map(() => {
        const marked = markedIn(save);
        save = { ...bank(save, { ...startRun({ seed: 1, loadout: loadoutFor(save) }), money: 0 }), points, inspectorDue: null };
        return marked;
      });
    };
    expect(marks(0)).toEqual(['normal', 'normal', 'normal']);
    // Level 5, then 6, then 7.
    for (const [points, first] of [[1960, 'normal'], [2850, 'normal'], [3900, 'fantasy']] as const) {
      const been = marks(points, first);
      expect(been[0]).toBe(first);
      for (const city of been) expect(citiesFor({ ...newSave(), points, days: 3 })).toContain(city);
      expect(been[1]).not.toBe(been[0]);
      expect(been[2]).not.toBe(been[1]);
    }
    // Nobody's level goes down, but it wouldn't leave him nowhere.
    expect(marks(0, 'eldritch')).toEqual(['normal', 'normal', 'normal']);
  });

  it('doesn’t say he’s there, and stops saying anything once he is', () => {
    const save: Save = { ...newSave(), days: 3, inspectorSince: 0, inspectorDue: 5 };
    expect(chaseFor(save, 'normal')).toEqual({ unusual: true });
    expect(chaseFor(save, 'future')).toEqual({});
    const quiet = startRun({ seed: 3, loadout: loadoutFor(save), ...chaseFor(save, 'normal') });
    expect(isUnusual(quiet)).toBe(true);
    const run = startRun({ seed: 3, loadout: loadoutFor(save), unusual: true, chase: { again: false, on: 2 } });
    expect(isUnusual(run)).toBe(true);
    expect(isUnusual({ ...run, index: 2 })).toBe(false);
    for (const ended of ['away', 'caught'] as const) expect(isUnusual({ ...run, index: 3, chase: { on: 2, again: false, ended } })).toBe(false);
    expect(isUnusual(startRun({ seed: 3, loadout: loadoutFor(save) }))).toBe(false);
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
    expect(whereHeIs(run, ride)).toBeNull();
  });

  it.each(HERE)('leaves him where he stopped in %s, for as long as they’re in the car', (city) => {
    const run = ending('away', city);
    const { lost = -1, done = 0 } = run.ride ?? {};
    expect(lost).toBeGreaterThanOrEqual(0);
    expect(lost).toBeLessThan(done);
    // The strip says so, and it doesn't have to be said twice.
    expect(run.notice?.text ?? '').not.toContain('lost him');
    until(run, () => run.phase !== 'ride');
    if (run.ride) expect(whereHeIs(run, run.ride)).toBe(lost);
    expect(riding(PLAIN).ride?.lost).toBeUndefined();
  });
});

describe('being caught', () => {
  it.each(HERE)('costs about a quarter of an hour and never the day in %s', (city) => {
    for (const dice of [[1, 1], [3, 3]]) {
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

  it('is somebody’s fault on the front page, and both of the other papers have something to say', async () => {
    const highlight = { encounter: { id: him.id, band: null, because: null, conditions: [] } } as unknown as Highlight;
    expect(kindOf(highlight)).toBe('strange');
    for (const city of HERE) {
      const { covers } = await PRESSES[city]();
      const { outcomes } = tale({ city }, { id: him.id, conditions: [] });
      for (const news of [...Object.values(outcomes).map((outcome) => outcome.news), INSPECTOR.cities[city].away.news]) expect(covers[news], news).toHaveLength(3);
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
  /** The end of a day that he was there for, one way or another. */
  const after = (how: 'away' | 'caught', city: CityId, save: Partial<Save> = {}): Save =>
    bank({ ...anywhere, days: 20, inspectorDue: 21, inspectorSince: 12, inspectorNext: city, ...save }, { ...ending(how, city), results: [], ending: 'broke' });
  /** Another one, wherever they like, that ends however this says. */
  const another = (save: Save, city: CityId, ended?: 'away' | 'caught'): Save => {
    const run = startRun({ seed: save.days, city, loadout: loadoutFor(save), ...chaseFor(save, city) });
    if (run.chase && ended) run.chase.ended = ended;
    return bank(save, run);
  };

  it('is where he caught them, and then he’s gone for nine days', () => {
    for (const city of HERE) {
      const save = after('caught', city);
      expect(save.inspector).toEqual({ [city]: 21 });
      expect(caughtIn(save)).toEqual([city]);
      expect(save.inspectorSince).toBe(21);
      expect(save.inspectorDue).toBeGreaterThanOrEqual(21 + CHASE.every[0]);
      expect(save.inspectorDue).toBeLessThanOrEqual(21 + CHASE.every[1]);
      for (const here of HERE) expect(chaseFor(save, here)).toEqual({});
      const last = { ...save, days: 21 + CHASE.every[1] - 1 };
      expect(chaseFor(last, save.inspectorNext)).toEqual({ unusual: true, chase: { again: true } });
    }
  });

  it('is that they got away, which isn’t the same as having met him', () => {
    for (const city of HERE) {
      const save = after('away', city);
      expect(save.inspector).toEqual({ [city]: 21 });
      expect(caughtIn(save)).toEqual([]);
      expect(caughtIn(after('caught', city, { inspector: { normal: 1 }, inspectorCaught: [] }))).toEqual([city]);
      // Losing him somewhere that he's caught them doesn't take it back.
      expect(caughtIn(after('away', city, { inspector: { [city]: 9 }, inspectorCaught: [city] }))).toEqual([city]);
    }
  });

  it('brings him back the next day, somewhere else, for certain', () => {
    for (const city of HERE) {
      const save = after('away', city);
      const next = markedIn(save) as CityId;
      expect(next).not.toBe(city);
      expect(OPEN).toContain(next);
      for (const here of HERE) expect(chaseFor(save, here)).toEqual(here === next ? { unusual: true, chase: { again: false, back: true } } : {});
      const run = startRun({ seed: 3, city: next, loadout: loadoutFor(save), ...chaseFor(save, next) });
      expect(run.chase).toMatchObject({ back: true, on: journeyFor(3) });
      expect(isUnusual(run)).toBe(true);
    }
  });

  it('keeps bringing him back until he’s caught them', () => {
    let save = after('away', 'normal');
    let last: CityId = 'normal';
    for (let i = 0; i < 7; i++) {
      const next = markedIn(save) as CityId;
      expect(next).not.toBe(last);
      save = another(save, next, 'away');
      last = next;
    }
    expect(save.inspectorBack).toBe(true);
    save = another(save, markedIn(save) as CityId, 'caught');
    expect(save.inspectorBack).toBe(false);
    expect(markedIn(save)).toBeNull();
    expect(save.inspectorSince).toBe(save.days);
  });

  it('has him give up if they go somewhere else, and start counting from there', () => {
    let save = another(after('away', 'normal'), 'fantasy');
    expect(save).toMatchObject({ days: 22, inspectorBack: false, inspectorSince: 22 });
    for (let day = 23; day < 22 + CHASE.every[0]; day++) {
      expect(markedIn(save)).toBeNull();
      save = another(save, 'normal');
    }
    expect(save.days + 1).toBe(22 + CHASE.every[0]);
    expect(markedIn(save)).not.toBeNull();
  });

  it('doesn’t have him give up because the day was over before he got there', () => {
    const first = after('away', 'normal');
    const next = markedIn(first) as CityId;
    const save = another(first, next);
    expect(save).toMatchObject({ inspectorBack: true });
    expect(markedIn(save)).not.toBe(next);
  });

  it('looks next where he’s never caught them', () => {
    const save = after('caught', 'normal', { inspectorCaught: ['future', 'fantasy'] });
    expect(save.inspectorNext).toBe('eldritch');
  });

  it('has him come back to the same place if there’s nowhere else, and go to a new one as soon as there is', () => {
    const only = { allOpen: false, points: 0 };
    expect(markedIn(after('away', 'normal', only))).toBe('normal');
    // Ten points short of level 5.
    const nearly = after('away', 'normal', { allOpen: false, points: 1950 });
    expect(citiesFor(nearly)).toEqual(['normal', 'future']);
    expect(markedIn(nearly)).toBe('future');
  });

  it('only knows whether he’s ever caught them, for somebody from before that was kept', () => {
    const old = (heard: string[]): Save => {
      const { inspectorCaught: _, inspectorBack: __, ...rest } = { ...anywhere, days: 20, inspector: { normal: 9, fantasy: 19 }, heard };
      return { ...newSave(), ...(JSON.parse(JSON.stringify(rest)) as Partial<Save>) };
    };
    expect(caughtIn(old(['geese']))).toEqual([]);
    expect(caughtIn(old(['geese', him.id]))).toEqual(['normal', 'fantasy']);
    expect(markedIn(old([him.id]))).toBeNull();
    // From here on it's written down.
    expect(another(old(['geese']), 'normal').inspectorCaught).toEqual([]);
  });

  it('isn’t anything, for somebody who was here before he was', () => {
    const { inspector: _, inspectorDue: __, inspectorSince: ___, inspectorNext: ____, ...old } = { ...newSave(), days: 30, points: 900 };
    const read = { ...newSave(), ...(JSON.parse(JSON.stringify(old)) as Partial<Save>) };
    expect(markedIn(read)).toBeNull();
    const after = bank(read, startRun({ seed: 9, loadout: loadoutFor(read) }));
    expect(after.inspectorSince).toBe(31);
    expect(after.inspectorDue).toBeGreaterThanOrEqual(31 + CHASE.every[0]);
    expect(after.inspector).toEqual({});
  });

  it('is the first of his three days, if all they’d kept was when he’s due', () => {
    const { inspectorSince: _, inspectorNext: __, ...old } = { ...anywhere, days: 20, points: 900, inspectorDue: 24 };
    const read = (days: number): Save => ({ ...anywhere, ...(JSON.parse(JSON.stringify({ ...old, days })) as Partial<Save>) });
    expect([20, 21, 22].map((days) => markedIn(read(days)))).toEqual([null, null, null]);
    // There's a day in between that he doesn't come on, and it's still remembered which one it was.
    const { marks, save } = days(read(20), 6, (marked) => HERE.find((city) => city !== marked) ?? 'normal');
    expect(marks.map(([day]) => day)).toEqual([24, 25, 26]);
    expect(marks[0]?.[1]).toBe('normal');
    expect(save.inspectorSince).toBe(26);
    // He was already late.
    expect(markedIn(read(40))).toBe('normal');
    expect(chaseFor(read(40), 'normal')).toEqual({ unusual: true, chase: { again: false } });
    expect(days(read(40), 3, (marked) => HERE.find((city) => city !== marked) ?? 'normal').marks.map(([day]) => day)).toEqual([41, 42, 43]);
  });

  it('survives being put away in the middle of a chase', () => {
    const run = chased('fantasy', 2);
    const back = JSON.parse(JSON.stringify(run)) as Run;
    expect(isChased(back)).toBe(true);
    expect(cityFor(back).id).toBe('fantasy');
    expect(met(back).chase).toEqual(met(run).chase);
  });
});
