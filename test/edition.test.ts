import { describe, expect, it } from 'vitest';
import { play, STYLES } from '../scripts/bot.ts';
import { APPOINTMENTS, appointment } from '../src/content/appointments.ts';
import { CONDITION_LIST, CONDITIONS } from '../src/content/conditions.ts';
import { DRIVERS } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { INSPECTOR } from '../src/content/inspector.ts';
import { PRESSES } from '../src/content/papers/index.ts';
import { MOVES } from '../src/content/powers.ts';
import { TRAITS } from '../src/content/traits.ts';
import { advance, perform } from '../src/game/engine.ts';
import { edition, type Take, type Voice } from '../src/game/edition.ts';
import { gotRich } from '../src/game/paper.ts';
import { bank, milestoneOf, newSave, type Save, scoreRun } from '../src/game/progress.ts';
import type { CityId, Run } from '../src/game/types.ts';
import { newRun, outcomesOf } from './helpers.ts';

const CITIES = Object.keys(PRESSES) as CityId[];
const VOICES: readonly Voice[] = ['bad', 'good', 'cancelled', 'kept', 'missed', 'city', 'trouble', 'profit', 'perfect', 'none', 'quiet'];
const presses = await Promise.all(CITIES.map(async (city) => ({ city, press: await PRESSES[city]() })));

/** Everything the Detour could say about something that happened. */
const headlines = new Set([
  ...ENCOUNTERS.flatMap((item) => outcomesOf(item).map(({ news }) => news)),
  ...APPOINTMENTS.flatMap(({ press }) => [press.onTime, press.late]),
  ...CONDITION_LIST.map(({ news }) => news),
  ...DRIVERS.map(({ cancelNews }) => cancelNews),
  ...Object.values(TRAITS).flatMap(({ saves, bonus, shrugs }) => [saves, bonus, shrugs].flatMap((each) => (each ? [each.news] : []))),
  ...Object.values(MOVES).flatMap(({ rescues }) => (rescues?.outcome?.news ? [rescues.outcome.news] : [])),
  ...Object.values(INSPECTOR.cities).map(({ away }) => away.news),
  'Lottery winner just likes the company',
]);

/** Everything anybody's written, and who for. */
const takes: { where: string; paper: string; take: Take; voice?: Voice }[] = presses.flatMap(({ press: { titles, covers, about } }) => [
  ...Object.entries(covers).flatMap(([news, pair]) => pair.map((take, i) => ({ where: news, paper: titles[i as 0 | 1].id, take }))),
  ...Object.entries(about).flatMap(([id, ways]) =>
    Object.values(ways).flatMap((pair) => pair.map((take: Take, i: number) => ({ where: id, paper: titles[i as 0 | 1].id, take }))),
  ),
  ...titles.flatMap((title) => VOICES.flatMap((voice) => title[voice].map((take) => ({ where: voice, paper: title.id, take, voice })))),
]);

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

describe('what the two papers have written', () => {
  it('is about headlines that are still there, word for word', () => {
    const gone = presses.flatMap(({ press }) => Object.keys(press.covers).filter((news) => !headlines.has(news)));
    expect(gone, 'These headlines have changed. Their pieces in src/content/papers need the new one, and maybe a new angle').toEqual([]);
    const ids = new Set(ENCOUNTERS.map(({ id }) => id));
    expect(presses.flatMap(({ press }) => Object.keys(press.about).filter((id) => !ids.has(id)))).toEqual([]);
  });

  it('is short enough for half a phone', () => {
    for (const { where, paper, take: [headline, story], voice } of takes) {
      const name = `${paper}, ${where}: ${headline}`;
      expect(headline.length, name).toBeLessThanOrEqual(48);
      expect(headline.split(' ').length, name).toBeLessThanOrEqual(10);
      expect(story.length, name).toBeLessThanOrEqual(voice ? 125 : 132);
    }
  });

  it('is finished, properly punctuated, and never about “you”', () => {
    for (const { where, paper, take } of takes) {
      const name = `${paper}, ${where}: ${take[0]}`;
      const words = take.join(' ');
      expect(words, name).not.toMatch(/["'\n]| {2}|^\s|\s$|[–—]/);
      expect(words, name).not.toMatch(/(?<!thank[ -])\b(you|your|yours)\b/i);
      // Nobody can say what anything cost, because it goes by the driver.
      expect(words, name).not.toMatch(/ƒ\d|\bflorins?\b/i);
      expect(take[1], name).toMatch(/[.!?…][’”]?\)?$/);
      expect((words.match(/\[/g) ?? []).length, name).toBe((words.match(/\]/g) ?? []).length);
      if (words.includes('[')) expect(paper, name).toBe('nullSignal');
    }
  });

  it('never shouts', () => {
    // Names that are written like this.
    const names = /\b(CABBY|DJ)\b/g;
    const pieces = [
      ...takes.map(({ where, paper, take }) => ({ name: `${paper}, ${where}: ${take[0]}`, paper, words: take.join(' ') })),
      ...presses.flatMap(({ press }) => press.titles.flatMap(({ id, marks }) => marks.map((words) => ({ name: `${id}: ${words}`, paper: id as string, words })))),
    ];
    for (const { name, paper, words } of pieces) {
      expect(words.replace(names, ''), name).not.toMatch(/\p{Lu}[\p{Lu}’-]*\p{Lu}/u);
      expect((words.match(/!/g) ?? []).length, name).toBeLessThanOrEqual(paper === 'redLight' ? 1 : 0);
    }
  });

  it('never repeats a headline', () => {
    const all = takes.map(({ paper, take }) => `${paper} ${take[0].toLowerCase()}`);
    expect(all.filter((headline, i) => all.indexOf(headline) !== i)).toEqual([]);
  });

  it('has headlines that say who they’re about, because they’re read first', () => {
    for (const { where, paper, take: [headline] } of takes) {
      const name = `${paper}, ${where}: ${headline}`;
      expect(headline, name).not.toMatch(/^“?(he|she|him|her|his|hers|it (is|was)|it’s (a|the))\b/i);
      // Null Signal has a “they”, and nobody knows who. Everybody else has to say.
      if (paper !== 'nullSignal') expect(headline, name).not.toMatch(/^“?(they|them|their|theirs|these|those|this|that)\b/i);
    }
  });

  it('only leaves blanks that somebody can fill in', () => {
    const known: Partial<Record<Voice, string[]>> = {
      bad: ['news', 'place'],
      good: ['news', 'place'],
      cancelled: ['news', 'driver'],
      kept: ['news', 'place'],
      missed: ['news', 'place'],
      city: ['news'],
      trouble: ['driver', 'count', 'Count'],
      profit: ['start', 'end'],
      none: ['count', 'Count'],
      quiet: ['end'],
    };
    for (const { where, paper, take, voice } of takes) {
      const blanks = [...take.join(' ').matchAll(/\{(\w+)\}/g)].map(([, blank]) => blank);
      // A headline with the driver in it has somebody to name.
      const allowed = voice ? (known[voice] ?? []) : ['news', ...(where.includes('{driver}') ? ['driver'] : [])];
      expect(blanks.filter((blank) => !allowed.includes(blank as string)), `${paper}, ${where}: ${take[0]}`).toEqual([]);
    }
  });

  it('always says what happened, when it was written for anything at all', () => {
    for (const { where, paper, take, voice } of takes) {
      const covered = presses.some(({ press }) => where in press.covers);
      if (covered || (voice && !['bad', 'good', 'cancelled', 'kept', 'missed', 'city'].includes(voice))) continue;
      expect(take.join(' '), `${paper}, ${where}: ${take[0]}`).toContain('{news}');
    }
  });

  it('has more than one way of putting things that keep happening', () => {
    for (const { press } of presses) {
      for (const title of press.titles) {
        for (const voice of ['bad', 'good', 'cancelled', 'kept', 'missed'] as const) expect(title[voice].length, `${title.id}, ${voice}`).toBeGreaterThanOrEqual(3);
      }
    }
  });
});

describe('an edition', () => {
  it('has three stories about things that happened that day, and nothing else', () => {
    for (const { city, press } of presses) {
      for (let seed = 0; seed < 150; seed++) {
        const run = played(seed, seed, city);
        const before = saveWith(seed, city);
        const { leads, extra } = edition(run, before, press);
        const facts = happened(run);
        const kept = run.results.filter(({ onTime }) => onTime).length;
        for (const { news, headline, story, mark } of [...leads, { ...extra, story: '', mark: null }]) {
          const name = `${city} ${seed}: ${headline}`;
          if (news === 'Every appointment kept') expect(kept, name).toBe(5);
          else if (news === 'No appointment kept') expect(kept, name).toBe(0);
          else if (news === 'Passenger comes home richer') expect(gotRich(run), name).toBe(true);
          else if (news.endsWith(', again')) expect(run.results.flatMap(({ highlights }) => highlights).filter(({ good }) => !good).length, name).toBeGreaterThan(1);
          else if (news !== 'Passenger went home') expect(facts, name).toContain(news);
          expect(`${headline} ${story} ${mark}`, name).not.toMatch(/[{}]|undefined|NaN|ƒ-/);
          expect(`${headline} ${story}`, name).not.toMatch(/\byour\b/i);
          expect(headline.length, name).toBeLessThanOrEqual(76);
          expect(story.length, name).toBeLessThanOrEqual(170);
        }
        expect(leads.map(({ news }) => news), `${city} ${seed}`).not.toContain(extra.news);
        expect(new Set([leads[0].headline, leads[1].headline, extra.headline]).size).toBe(3);
      }
    }
  });

  it('usually has different stories, and now and then the same one told two ways', () => {
    for (const { city, press } of presses) {
      const days = 300;
      let same = 0;
      for (let seed = 0; seed < days; seed++) {
        const [first, second] = edition(played(seed, seed, city), saveWith(seed, city), press).leads;
        if (first.news !== second.news) continue;
        same++;
        expect(first.headline).not.toBe(second.headline);
        expect(first.story).not.toBe(second.story);
      }
      expect(same / days, city).toBeGreaterThan(0.12);
      expect(same / days, city).toBeLessThan(0.4);
    }
  });

  it('gives the third story to each paper in turn', () => {
    for (const { city, press } of presses) {
      const run = played(12, 0, city);
      expect([0, 1, 2, 3].map((number) => edition(run, saveWith(number, city), press).extra.by)).toEqual([0, 1, 0, 1]);
    }
  });

  it('is the same however often it’s read, and changes nothing', () => {
    for (const { city, press } of presses) {
      for (const seed of [2, 9, 31]) {
        const run = played(seed, 1, city);
        const before = structuredClone(run);
        expect(edition(run, saveWith(3, city), press)).toEqual(edition(structuredClone(run), saveWith(3, city), press));
        expect(run).toEqual(before);
      }
    }
  });

  it('isn’t the same every time', () => {
    for (const { city, press } of presses) {
      const seen = new Map<string, number>();
      const days = 300;
      for (let seed = 0; seed < days; seed++) {
        for (const { headline } of edition(played(seed, seed, city), saveWith(seed, city), press).leads) seen.set(headline, (seen.get(headline) ?? 0) + 1);
      }
      expect(seen.size, city).toBeGreaterThan(110);
      expect(Math.max(...seen.values()) / days, city).toBeLessThan(0.1);
    }
  });

  it('has something of the paper’s own on it now and then, and not always', () => {
    for (const { city, press } of presses) {
      const marks = Array.from({ length: 200 }, (_, seed) => edition(played(seed, seed, city), saveWith(seed, city), press).leads).map((leads) => leads.map(({ mark }) => mark !== null));
      for (const paper of [0, 1]) {
        const share = marks.filter((each) => each[paper]).length / marks.length;
        expect(share, `${city} ${paper}`).toBeGreaterThan(0.3);
        expect(share, `${city} ${paper}`).toBeLessThan(0.6);
      }
    }
  });

  it('comes out on a day when no taxi ever did, and on one from before there were papers', () => {
    const run = newRun({ seed: 4 });
    for (let i = 0; i < 40 && run.phase !== 'over'; i++) {
      if (run.phase === 'brief') perform(run, { type: 'start' });
      else if (run.phase === 'booking') perform(run, { type: 'skip' });
      else if (run.phase === 'results') perform(run, { type: 'continue' });
      else advance(run, 1);
    }
    expect(run.phase).toBe('over');
    const old = played(6);
    for (const result of old.results) {
      delete result.conditions;
      for (const highlight of result.highlights) {
        delete highlight.news;
        delete highlight.encounter;
      }
    }
    const short = structuredClone(run);
    short.results.length = 1;
    for (const { city, press } of presses) {
      for (const day of [run, old, short]) {
        const { leads, extra } = edition({ ...day, city }, saveWith(0, city), press);
        for (const { headline, story } of leads) expect(headline && story).toBeTruthy();
        expect(extra.headline).toBeTruthy();
      }
    }
  });
});

describe('the days it comes out', () => {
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
