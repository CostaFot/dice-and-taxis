import { describe, expect, it } from 'vitest';
import { dayWith, play, STYLES } from '../scripts/bot.ts';
import { APPOINTMENTS, appointment } from '../src/content/appointments.ts';
import { CONDITIONS } from '../src/content/conditions.ts';
import { DRIVERS } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { INSPECTOR } from '../src/content/inspector.ts';
import { PRESSES } from '../src/content/papers/index.ts';
import { FILLERS } from '../src/content/paper.ts';
import { MOVES } from '../src/content/powers.ts';
import { TRAITS } from '../src/content/traits.ts';
import { perform } from '../src/game/engine.ts';
import type { Cover, Press } from '../src/game/edition.ts';
import { frontPage } from '../src/game/paper.ts';
import { bank, milestoneOf, newSave, type Save, scoreRun } from '../src/game/progress.ts';
import type { CityId, Run } from '../src/game/types.ts';
import { meet, newRun, outcomesOf, riding, until } from './helpers.ts';

const CITIES = Object.keys(PRESSES) as CityId[];
const presses = await Promise.all(CITIES.map(async (city) => ({ city, press: await PRESSES[city]() })));

/** Everything the Detour could say about something that happened. */
const headlines = new Set([
  ...ENCOUNTERS.flatMap((item) => outcomesOf(item).map(({ news }) => news)),
  ...APPOINTMENTS.flatMap(({ press }) => [press.onTime, press.late]),
  ...DRIVERS.map(({ cancelNews }) => cancelNews),
  ...Object.values(TRAITS).flatMap(({ saves, bonus, shrugs }) => [saves, bonus, shrugs].flatMap((each) => (each ? [each.news] : []))),
  ...Object.values(MOVES).flatMap(({ rescues }) => (rescues?.outcome?.news ? [rescues.outcome.news] : [])),
  ...Object.values(INSPECTOR.cities).map(({ away }) => away.news),
]);

/** Everything there's something to say about, and who says what. */
const covers = presses.flatMap(({ city, press }) => Object.entries(press.covers).map(([news, cover]) => ({ city, press, news, cover })));
const comments = covers.flatMap(({ press, news, cover: [, ...says] }) => says.map((words, i) => ({ paper: press.titles[i as 0 | 1].id, news, words })));

const days = new Map<string, Run>();

/** A day that somebody's been through. It's worked out once, and everybody who asks gets a copy. */
const played = (seed: number, style = 0, city: CityId = 'normal'): Run => {
  const which = style % STYLES.length;
  const name = `${city} ${seed} ${which}`;
  let run = days.get(name);
  if (!run) {
    run = newRun({ seed, city, firstDay: false });
    play(run, STYLES[which] as (typeof STYLES)[number]);
    days.set(name, run);
  }
  return { ...run };
};

const saveWith = (number: number, city: CityId = 'normal', rest: Partial<Save> = {}): Save => ({ ...newSave(), days: number, editions: { [city]: number }, ...rest });

/** Everything that happened that day, in the Detour's words. */
const happened = (run: Run): string[] =>
  run.results.flatMap((result) => {
    const { press } = appointment(result.appointment);
    return [
      ...result.highlights.flatMap(({ news }) => (news ? [news] : [])),
      result.onTime ? press.onTime : press.late,
      ...(result.conditions ?? []).map((id) => CONDITIONS[id].news),
    ];
  });

/** Two papers who've only got something to say about these. */
const about = (...news: string[]): Press => ({
  titles: presses[0]?.press.titles as Press['titles'],
  covers: Object.fromEntries(news.map((each): [string, Cover] => [each, ['It happened.', 'It’s a scandal.', 'One saw it.']])),
});

describe('what the two papers have to say', () => {
  it('is about headlines that are still there, word for word', () => {
    const gone = covers.filter(({ news }) => !headlines.has(news)).map(({ news }) => news);
    expect(gone, 'These headlines have changed. What’s under them in src/content/papers needs the new one, and might not make sense any more').toEqual([]);
  });

  it('is somebody’s, in every city', () => {
    expect(new Set(presses.flatMap(({ press }) => press.titles.map(({ id }) => id))).size).toBe(CITIES.length * 2);
  });

  it('starts with what happened, in one sentence that’s nobody’s opinion', () => {
    const told = new Map<string, string>();
    for (const { news, cover: [what] } of covers) {
      expect(what.length, news).toBeLessThanOrEqual(115);
      expect(what, news).toMatch(/^[^.!?…]+\.$/);
      expect(what, news).not.toMatch(/\b(you|your|yours)\b/i);
      // It's the same thing whichever city it happens in.
      expect(told.get(news) ?? what, news).toBe(what);
      told.set(news, what);
    }
  });

  it('is two short lines each, finished and properly punctuated', () => {
    for (const { paper, news, words } of comments) {
      const name = `${paper}, ${news}: ${words}`;
      expect(words.length, name).toBeLessThanOrEqual(90);
      expect(words.split(/[.!?…]+(?:\s|$)/).filter(Boolean).length, name).toBeLessThanOrEqual(2);
      // They're in quotes already, and nobody can say what anything cost, because it goes by the driver.
      expect(words, name).not.toMatch(/["'“”\n]| {2}|^\s|\s$|[–—]|ƒ\d|\bflorins?\b/i);
      expect(words, name).toMatch(/[.!?…]$/);
    }
  });

  it('never shouts', () => {
    // Names that are written like this.
    const names = /\b(CABBY|DJ)\b/g;
    for (const { paper, news, words } of comments) {
      const name = `${paper}, ${news}: ${words}`;
      expect(words.replace(names, ''), name).not.toMatch(/\p{Lu}[\p{Lu}’-]*\p{Lu}/u);
      expect((words.match(/!/g) ?? []).length, name).toBeLessThanOrEqual(paper === 'redLight' ? 1 : 0);
    }
  });

  it('is never said twice', () => {
    const all = comments.map(({ words }) => words.toLowerCase());
    expect(all.filter((words, i) => all.indexOf(words) !== i)).toEqual([]);
  });

  it('can all be printed, under its own headline', () => {
    for (const { city, press, news, cover } of covers) {
      const { lead, comments } = frontPage(dayWith(news, city, press), press);
      expect(lead.news).toBe(news);
      if (!cover.join().includes('{')) expect(comments).toMatchObject({ happened: cover[0], says: cover.slice(1) });
      expect(JSON.stringify(comments), news).not.toMatch(/[{]\w+[}]/);
    }
  });
});

describe('a front page with their comments on it', () => {
  it('is the ordinary one when they’ve got nothing to say about any of it', () => {
    for (const { city, press } of presses) {
      for (let seed = 0; seed < 100; seed++) {
        const run = played(seed, seed, city);
        const page = frontPage(run, press);
        if (page.comments) expect(Object.keys(press.covers)).toContain(page.lead.news);
        else expect(page).toEqual(frontPage(run));
        expect(frontPage(run).comments).toBeNull();
      }
    }
  });

  it('leads with the biggest thing they’ve both got something to say about, whatever else there was', () => {
    for (let seed = 0; seed < 100; seed++) {
      const run = played(seed, seed);
      const { lead } = frontPage(run);
      const all = [...new Set(happened(run))];
      // The day as a whole can be a story as well, and that isn't something that happened.
      if (all.includes(lead.news)) expect(frontPage(run, about(...all)).lead.news).toBe(lead.news);
      const [appointment] = run.results.slice(-1).map((result) => APPOINTMENTS.find(({ id }) => id === result.appointment)?.press);
      const last = (run.results.at(-1)?.onTime ? appointment?.onTime : appointment?.late) as string;
      const page = frontPage(run, about(last));
      expect(page.lead.news).toBe(last);
      expect(page.comments).toMatchObject({ happened: 'It happened.', says: ['It’s a scandal.', 'One saw it.'] });
    }
  });

  it('has one other thing at the bottom that really happened, on another journey if there was one', () => {
    const made = new Set(FILLERS.map(({ news }) => news));
    for (const { city } of presses) {
      for (let seed = 0; seed < 100; seed++) {
        const run = played(seed, seed, city);
        const { lead, comments } = frontPage(run, about(...happened(run)));
        const also = comments?.also as string;
        expect(also, `${city} ${seed}`).toBeTruthy();
        expect(also).not.toBe(lead.news);
        expect(made).not.toContain(also);
        const where = run.results.findIndex((result) => happened({ ...run, results: [result] }).includes(lead.news));
        const elsewhere = happened({ ...run, results: run.results.filter((_, i) => i !== where) });
        // Coming home rich is about the whole day.
        if (run.results.length > 1 && !/money|richer|wallet/i.test(also)) expect(elsewhere, `${city} ${seed}: ${lead.news}`).toContain(also);
      }
    }
  });

  it('leaves the bottom of the page alone if nothing else happened', () => {
    const run = played(3);
    const [first] = run.results;
    if (!first) throw new Error('No journey');
    const quiet: Run = { ...run, money: 0, results: [{ ...first, highlights: [], conditions: [] }] };
    const [only] = happened(quiet) as [string];
    expect(frontPage(quiet, about(only)).comments).toMatchObject({ also: null });
  });

  it('puts the driver’s name in, if the headline’s got one', () => {
    const run = riding('tiny');
    if (run.ride) run.ride.stops = [];
    meet(run, 'road-rage');
    perform(run, { type: 'choose', choice: 0 });
    until(run, () => run.encounter?.stage === 'result');
    perform(run, { type: 'continue' });
    until(run, () => run.phase === 'results');
    const press = { ...about(), covers: { 'Van meets {driver}, leaves backwards': ['A van met {driver}.', 'We blame {driver}.', 'One blames the van.'] } } satisfies Press;
    expect(frontPage(run, press)).toMatchObject({ lead: { news: 'Van meets Tiny, leaves backwards' }, comments: { happened: 'A van met Tiny.', says: ['We blame Tiny.', 'One blames the van.'] } });
  });

  it('is the same however often it’s read, and changes nothing', () => {
    for (const seed of [2, 9, 31]) {
      const run = played(seed, 1);
      const before = structuredClone(run);
      const press = about(...happened(run));
      expect(frontPage(run, press)).toEqual(frontPage(structuredClone(run), press));
      expect(run).toEqual(before);
    }
  });
});

describe('the days they’re asked', () => {
  const day = (kept: number, of = 5): Run => {
    const run = played(3);
    const [result] = run.results;
    if (!result) throw new Error('No journey');
    return { ...run, results: Array.from({ length: of }, (_, i) => ({ ...result, onTime: i < kept, missed: i < kept ? null : 'late' })) };
  };
  const seen = (run: Run, rest: Partial<Save> = {}) => milestoneOf(run, saveWith(4, 'normal', { best: 1e9, ...rest }));

  it('are the first in each city, five out of five, none at all, and the best one yet', () => {
    expect(seen(day(2), { editions: {} })).toBe('first');
    expect(seen({ ...day(2), city: 'future' })).toBe('first');
    expect(seen(day(5))).toBe('perfect');
    expect(seen(day(5), { editions: {} })).toBe('perfect');
    expect(seen(day(0, 3))).toBe('none');
    const good = day(3);
    expect(seen(good, { best: scoreRun(good).total - 1 })).toBe('best');
    expect(seen(good, { best: scoreRun(good).total })).toBeNull();
  });

  it('aren’t every day', () => {
    let save = newSave();
    let out = 0;
    const days = 120;
    for (let seed = 0; seed < days; seed++) {
      const run = newRun({ seed: seed * 7 + 1, firstDay: seed === 0 });
      play(run, STYLES[0] as (typeof STYLES)[number]);
      if (milestoneOf(run, save)) out++;
      save = bank(save, run);
    }
    expect(save.editions.normal).toBe(out);
    expect(out / days).toBeGreaterThan(0.05);
    expect(out / days).toBeLessThan(0.5);
  });

  it('are counted for each city, and somebody who’s been playing for ages starts from none', () => {
    const { editions: _, ...old } = { ...newSave(), days: 40, best: 1e9, points: 900 };
    const save: Save = { ...newSave(), ...old };
    const after = bank(save, day(2));
    expect(after.editions).toEqual({ normal: 1 });
    expect(bank(after, day(2)).editions).toEqual({ normal: 1 });
    expect(bank(after, { ...day(2), city: 'fantasy' }).editions).toEqual({ normal: 1, fantasy: 1 });
    expect(after.points).toBeGreaterThan(900);
  });
});
