import { describe, expect, it } from 'vitest';
import { play, STYLES } from '../scripts/bot.ts';
import { DOSSIERS } from '../src/content/dossiers.ts';
import { DRIVERS, driver } from '../src/content/drivers.ts';
import { TRAITS } from '../src/content/traits.ts';
import { perform } from '../src/game/engine.ts';
import { isOpenBook, knownTraits, knowsTalent, outAfter, traitIdsOf, tripsWith } from '../src/game/familiar.ts';
import { bank, citiesWith, type History, historyWith, newSave, type Save, tripsIn } from '../src/game/progress.ts';
import { oddsFor } from '../src/game/ride.ts';
import { FAMILIAR } from '../src/game/tuning.ts';
import type { DriverId, Run } from '../src/game/types.ts';
import { meet, newRun, riding, until } from './helpers.ts';

/** Gets them there, with nothing happening on the way. */
function arrive(run: Run): Run {
  if (run.ride) run.ride.stops = [];
  until(run, () => run.phase === 'results');
  return run;
}

const talented = DRIVERS.filter((d) => d.talent);

describe('knowing a driver', () => {
  it('goes by journeys finished, and late counts', () => {
    const run = riding('doris', { trips: { doris: 3 } });
    expect(tripsWith(run, 'doris')).toBe(3);
    run.clock = run.journey.deadline + 5;
    arrive(run);
    expect(run.results[0]?.onTime).toBe(false);
    expect(tripsWith(run, 'doris')).toBe(4);
    expect(tripsWith(run, 'kev')).toBe(0);
  });

  it('counts for nothing when they cancel or break down', () => {
    const cancelled = riding('kev');
    cancelled.phase = 'pickup';
    if (cancelled.ride) Object.assign(cancelled.ride.pickup, { left: 5, total: 5, cancelAt: 0 });
    until(cancelled, () => cancelled.phase === 'cancelled');
    expect(tripsWith(cancelled, 'kev')).toBe(0);

    const stranded = riding('kev');
    perform(stranded, { type: 'continue' });
    stranded.clock = stranded.journey.deadline;
    stranded.ride = null;
    stranded.phase = 'booking';
    until(stranded, () => stranded.phase === 'results');
    expect(tripsWith(stranded, 'kev')).toBe(0);
  });

  it('works on a day that started before anybody was counting', () => {
    const run = riding('barry');
    delete run.trips;
    expect(tripsWith(arrive(run), 'barry')).toBe(1);
  });

  it('brings things out in order, one at a time', () => {
    for (const d of DRIVERS) {
      let before = 0;
      for (let trips = 0; trips <= FAMILIAR.talent + 3; trips++) {
        const { all } = outAfter(d.id, trips);
        expect(all - before, `${d.name}, ${trips}`).toBeGreaterThanOrEqual(0);
        expect(all - before, `${d.name}, ${trips}`).toBeLessThanOrEqual(1);
        before = all;
      }
      expect(isOpenBook(d.id, FAMILIAR.talent)).toBe(true);
    }
  });

  it('never brings anything out on the first journey, which has a hidden trait to get through', () => {
    for (const d of DRIVERS) expect(outAfter(d.id, 1).all).toBe(0);
  });
});

describe('where they’ve driven you', () => {
  it('is every city you’ve finished a journey in, once each', () => {
    let save = newSave();
    for (const city of ['future', 'normal', 'future'] as const) save = bank(save, arrive(riding('doris', { city })));
    expect(save.history.doris).toMatchObject({ trips: 3, cities: ['future', 'normal'] });
  });

  it('is Normal City for journeys from before anybody kept track, unless they’ve only ever been in another one', () => {
    const save = bank(bank(newSave(), arrive(riding('kev'))), arrive(riding('evelyn', { city: 'eldritch' })));
    for (const history of Object.values(save.history)) delete history.cities;
    expect(citiesWith('kev', save.history.kev as History)).toEqual(['normal']);
    expect(citiesWith('evelyn', save.history.evelyn as History)).toEqual(['eldritch']);
    expect(bank(save, arrive(riding('kev', { city: 'fantasy' }))).history.kev).toMatchObject({ trips: 2, cities: ['normal', 'fantasy'] });
  });

  it('is nowhere for somebody who’s been in the paper and never got you there', () => {
    expect(citiesWith('kev', { trips: 0, first: null, last: null, review: null, news: null })).toEqual([]);
  });
});

describe('a talent', () => {
  it('is always at work, whether or not they know about it', () => {
    for (const d of talented) {
      const [tag] = Object.keys(TRAITS[d.talent as keyof typeof TRAITS].mods ?? {});
      expect(tag, d.name).toBeTruthy();
      expect(traitIdsOf(d)).toContain(d.talent);
    }
    expect(talented.length).toBeGreaterThan(2);
    expect(talented.length).toBeLessThan(DRIVERS.length / 2);
  });

  it('is only “Something” in the sums, and left out of the odds, until they’ve been in the car enough', () => {
    const sums = (trips: number) => {
      const run = riding('gloria', { known: ['gloria'], trips: { gloria: trips } });
      // Somebody else's phone call, which is where reading lips comes in.
      meet(run, 'phone');
      const odds = oddsFor(run, 0).good;
      perform(run, { type: 'choose', choice: 0 });
      return { odds, labels: run.encounter?.roll?.steps.map((step) => step.label) ?? [], total: run.encounter?.roll?.total, known: knownTraits(run, driver('gloria')) };
    };
    const before = sums(FAMILIAR.talent - 1);
    const after = sums(FAMILIAR.talent);
    expect(before.labels).toContain('Something');
    expect(before.known).not.toContain('readsLips');
    expect(after.labels).toContain(TRAITS.readsLips.name);
    expect(after.known).toContain('readsLips');
    // Finding out about it doesn't make it any stronger.
    expect(after.total).toBe(before.total);
    expect(after.odds).toBeGreaterThan(before.odds);
  });

  it('comes out at the end of a journey and not in the middle of one', () => {
    const run = riding('handbrake', { trips: { handbrake: FAMILIAR.talent - 1 } });
    expect(knowsTalent(run, 'handbrake')).toBe(false);
    expect(knowsTalent(arrive(run), 'handbrake')).toBe(true);
  });

  it('is somebody’s, and somebody’s only', () => {
    for (const d of talented) {
      expect([...d.traits, d.hidden], d.name).not.toContain(d.talent);
      expect(DRIVERS.filter((other) => traitIdsOf(other).includes(d.talent as never)).length, d.name).toBe(1);
    }
  });
});

describe('history', () => {
  const after = (id: DriverId, save: Save, spare: number): Save => {
    const run = riding(id, { trips: tripsIn(save) });
    run.clock = run.journey.deadline - (run.ride?.left ?? 0) - spare;
    return bank(save, arrive(run));
  };

  it('has only what happened in it', () => {
    let save = newSave();
    expect(historyWith(save, newRun())).toEqual({});
    save = after('doris', save, 6.5);
    expect(save.history.doris).toMatchObject({ trips: 1, first: { day: 1, spare: 6 }, last: { day: 1, spare: 6 }, news: null });
    save = after('doris', save, -2.5);
    const { doris } = save.history;
    expect(doris).toMatchObject({ trips: 2, first: { day: 1, spare: 6 }, last: { day: 2, spare: -3 } });
    expect(driver('doris').review.good === doris?.review?.text || driver('doris').review.bad === doris?.review?.text).toBe(true);
    expect(Object.keys(save.history)).toEqual(['doris']);
    expect(tripsIn(save)).toEqual({ doris: 2 });
  });

  it('counts today before it’s over, and only once it is', () => {
    const save = { ...newSave(), history: { tiny: { trips: 4, first: null, last: null, review: null, news: null } } };
    const run = arrive(riding('tiny', { trips: tripsIn(save) }));
    expect(historyWith(save, run).tiny?.trips).toBe(5);
    expect(tripsWith(run, 'tiny')).toBe(5);
    expect(historyWith(save, null).tiny?.trips).toBe(4);
    expect(bank(save, run).history.tiny?.trips).toBe(5);
    expect(save.history.tiny.trips).toBe(4);
  });

  it('keeps the bigger story, and the paper’s own words for it', () => {
    let save = newSave();
    for (let seed = 1; seed <= 40; seed++) {
      const run = newRun({ seed, firstDay: false, trips: tripsIn(save) });
      play(run, STYLES[0] as (typeof STYLES)[number]);
      const printed = run.results.flatMap((result) => result.highlights);
      const before = save.history;
      save = bank(save, run);
      for (const [id, { news, trips }] of Object.entries(save.history)) {
        const old = before[id as DriverId];
        expect(trips - (old?.trips ?? 0), id).toBe(run.results.filter((result) => result.review?.driver === id).length);
        if (!news) continue;
        expect(news.size).toBeGreaterThanOrEqual(old?.news?.size ?? 0);
        if (news.day === seed) expect(printed.some((item) => item.driver === id && item.news === news.text), news.text).toBe(true);
        else expect(news).toEqual(old?.news);
      }
    }
    expect(Object.keys(save.history).length).toBeGreaterThan(8);
  });

  it('is empty in a save from before there was any', () => {
    const { history: _, read: __, ...old } = newSave();
    const save: Save = { ...newSave(), ...(old as Partial<Save>), days: 12, known: ['doris'], met: ['doris'] };
    expect(tripsIn(save)).toEqual({});
    expect(bank(save, newRun()).history).toEqual({});
  });
});

describe('the dossiers', () => {
  const entries = Object.entries(DOSSIERS) as [DriverId, NonNullable<(typeof DOSSIERS)[DriverId]>][];

  it('are there for everybody', () => {
    for (const d of DRIVERS) expect(DOSSIERS[d.id], d.name).toBeDefined();
  });

  it('have a talent exactly when the driver does', () => {
    for (const [id, dossier] of entries) expect(Boolean(dossier.talent), id).toBe(driver(id).talent !== undefined);
  });

  it('have a fact for each stage, and short enough ones', () => {
    for (const [id, { role, about, facts, talent }] of entries) {
      expect(facts.length, id).toBeLessThanOrEqual(FAMILIAR.facts.length);
      expect(facts.length, id).toBeGreaterThan(0);
      expect(role.length, role).toBeLessThanOrEqual(30);
      expect(about.length, about).toBeLessThanOrEqual(150);
      for (const { title, text, says } of facts) {
        expect(title.length, title).toBeLessThanOrEqual(30);
        expect(text.length, text).toBeLessThanOrEqual(160);
        expect(says.length, says).toBeLessThanOrEqual(90);
      }
      if (talent) {
        expect(talent.text.length, talent.text).toBeLessThanOrEqual(160);
        expect(talent.says.length, talent.says).toBeLessThanOrEqual(90);
      }
    }
  });

  it('are typed properly', () => {
    const lines = entries.flatMap(([, { role, about, facts, talent }]) => [role, about, ...facts.flatMap(({ title, text, says }) => [title, text, says]), ...(talent ? [talent.text, talent.says] : [])]);
    for (const line of lines) expect(line, line).not.toMatch(/["'{}—]| {2}|^\s|\s$/);
    for (const [, { about, facts }] of entries) for (const line of [about, ...facts.flatMap(({ text, says }) => [text, says])]) expect(line, line).toMatch(/[.?!…]”?$/);
    expect(new Set(lines).size).toBe(lines.length);
  });

  it('don’t give away what somebody’s hiding, or good at, before it’s out', () => {
    for (const [id, { role, about, facts }] of entries) {
      const d = driver(id);
      const secrets = [d.hidden, ...(d.talent ? [d.talent] : [])].map((trait) => TRAITS[trait].name.toLowerCase());
      for (const line of [role, about, ...facts.map(({ title }) => title)]) for (const secret of secrets) expect(line.toLowerCase(), id).not.toContain(secret);
    }
  });
});
