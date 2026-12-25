import { describe, expect, it } from 'vitest';
import { play, STYLES } from '../scripts/bot.ts';
import { PRESS } from '../src/art/press.tsx';
import { APPOINTMENTS } from '../src/content/appointments.ts';
import { CONDITION_LIST } from '../src/content/conditions.ts';
import { DRIVERS, driver } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { FILLERS, NUMBERS, PROFIT, TROUBLE } from '../src/content/paper.ts';
import { TRAITS } from '../src/content/traits.ts';
import { advance, perform } from '../src/game/engine.ts';
import { counted, frontPage } from '../src/game/paper.ts';
import { fill } from '../src/game/ride.ts';
import type { Band, ConditionId, DriverId, Highlight, Run, TraitId } from '../src/game/types.ts';
import { CAPITAL, GAP, setHeadline, widthOf } from '../src/ui/headline.ts';
import { meet, newRun, outcomesOf, riding, until } from './helpers.ts';

const driversWith = (trait: TraitId | undefined) => DRIVERS.filter((driver) => !trait || driver.traits.includes(trait) || driver.hidden === trait);

/** Every headline there is, with every driver who could be in it. */
const written = [
  ...ENCOUNTERS.flatMap((item) =>
    outcomesOf(item).flatMap((outcome) => {
      const special = item.specials?.find((other) => other.outcome === outcome);
      const cast = outcome.news.includes('{') ? driversWith(special?.trait ?? item.onlyTrait) : DRIVERS.slice(0, 1);
      return cast.map((driver) => fill(outcome.news, driver));
    }),
  ),
  ...APPOINTMENTS.flatMap(({ press }) => [press.onTime, press.late]),
  ...CONDITION_LIST.map(({ news }) => news),
  ...DRIVERS.map(({ cancelNews }) => cancelNews),
  ...Object.values(TRAITS).flatMap(({ saves }) => (saves ? [saves.news] : [])),
  ...FILLERS.map(({ news }) => news),
  ...PROFIT.news,
  ...new Set(TROUBLE.flatMap((news) => DRIVERS.flatMap((driver) => NUMBERS.slice(3).map((_, i) => fill(counted(news, i + 3), driver))))),
];

const played = (seed: number, style = 0): Run => {
  const run = newRun({ seed, firstDay: false });
  play(run, STYLES[style] ?? (STYLES[0] as (typeof STYLES)[number]));
  return run;
};

/** Takes a ride where only this happens. */
function after(id: string, driver: DriverId, conditions: ConditionId[] = [], choice = 0): Run {
  const run = riding(driver);
  if (run.ride) run.ride.stops = [];
  meet(run, id, conditions);
  perform(run, { type: 'choose', choice });
  until(run, () => run.encounter?.stage === 'result');
  perform(run, { type: 'continue' });
  until(run, () => run.phase === 'results');
  return run;
}

describe('headlines', () => {
  it('are short, finished, and never about “you”', () => {
    for (const news of written) {
      expect(news.length, news).toBeLessThanOrEqual(38);
      expect(news, news).not.toMatch(/(?<!thank )\b(you|your|yours)\b(?!’re nicked)/i);
      // No blanks, no full stop at the end, and proper quotes.
      expect(news, news).not.toMatch(/[{}"'\n]|\.$| {2}|^\s|\s$/);
      expect(news[0], news).toBe(news[0]?.toUpperCase());
    }
  });

  it('are all different, or the paper would say the same thing twice', () => {
    const own = [...new Set(written)];
    expect(new Set(own.map((news) => news.toLowerCase())).size).toBe(own.length);
    expect(written.length - own.length).toBeLessThan(DRIVERS.length * 2);
  });

  it('fill the width on every phone, and never go over it', () => {
    // The second lot are what's left for it when the city's other papers are on the page as well.
    const without = [[316, 100], [331, 83], [331, 105], [346, 141], [386, 158]] as const;
    const under = [[316, 65], [331, 54], [331, 68], [346, 92], [386, 103]] as const;
    for (const [width, height, least] of [...without.map((size) => [...size, 0.5] as const), ...under.map((size) => [...size, 0.25] as const)]) {
      for (const news of written) {
        const lines = setHeadline(news, width, height);
        const tall = lines.reduce((sum, { size }) => sum + size * CAPITAL, 0) + GAP * width * (lines.length - 1);
        expect(lines.map(({ text }) => text).join(' '), news).toBe(news);
        expect(tall, news).toBeLessThanOrEqual(height + 0.01);
        for (const { text, size } of lines) {
          expect(widthOf(text) * size, news).toBeLessThanOrEqual(width + 0.01);
          expect(size, `${news} at ${width}`).toBeGreaterThan(26);
        }
        // “Bees” can only get so wide when it can't get any taller.
        expect(Math.max(...lines.map(({ text, size }) => widthOf(text) * size)) / width, news).toBeGreaterThan(least);
      }
    }
  });
});

describe('the photo', () => {
  it('has a picture of what they used instead for every appointment, and no spares', () => {
    expect(Object.keys(PRESS).sort()).toEqual(APPOINTMENTS.map(({ id }) => id).sort());
  });
});

/** Something that went wrong, or didn't. */
const wrong = (driver: DriverId, band: Band | null, n: number): Highlight => ({
  driver,
  title: 'Geese',
  text: '',
  minutes: 3,
  money: 0,
  good: false,
  news: `Goose number ${n}`,
  encounter: { id: 'geese', band, because: null, conditions: [] },
});

/** Three kinds of story that need the whole day, or a whole journey, to go one way. */
const special = (run: Run): boolean => {
  const { lead } = frontPage(run);
  return PROFIT.news.some((news) => news === lead.news) || /went wrong on the way/.test(lead.says) || TROUBLE.some((news) => new RegExp(`^${news.replace(/\{\w+\}/g, '.+')}$`).test(lead.news));
};

describe('the front page', () => {
  it('leads with a disaster if there was one, and nothing bigger', () => {
    let seen = 0;
    for (let seed = 1; seed < 160; seed++) {
      const run = played(seed, 1);
      const things = run.results.flatMap((result) => result.highlights);
      const strange = things.some(({ encounter }) => encounter?.conditions.some((id) => ['zombies', 'aliens', 'deepOne'].includes(id)));
      const disasters = things.filter(({ encounter }) => encounter?.band === 'disaster' && !encounter.because);
      if (strange || disasters.length === 0 || special(run)) continue;
      seen++;
      expect(disasters.map(({ news }) => news)).toContain(frontPage(run).lead.news);
    }
    expect(seen).toBeGreaterThan(30);
  });

  it('would sooner have aliens, unless they left', () => {
    const run = after('ufo', 'norman', ['aliens']);
    const [first] = run.results[0]?.highlights ?? [];
    const soup = { ...first, news: 'Crime scene was soup', encounter: { id: 'soup', band: 'disaster', because: null, conditions: [] } } as Highlight;
    run.results[0]?.highlights.push(soup);
    expect(frontPage(run).lead).toMatchObject({ news: 'Norman was right', photo: { of: { scene: 'ufo' }, conditions: ['aliens'] } });
    if (first?.encounter) first.encounter = { ...first.encounter, band: null, because: null };
    expect(frontPage(run).lead.news).toBe('Crime scene was soup');
  });

  it('remembers a driver who kept causing trouble', () => {
    const run = after('road-rage', 'kev');
    const [result] = run.results;
    if (!result) throw new Error('No journey');
    result.highlights = [1, 2, 3].map((n) => wrong('kev', 'rough', n));
    const { lead, stories } = frontPage(run);
    expect(TROUBLE.map((news) => fill(counted(news, 3), driver('kev')))).toContain(lead.news);
    expect(lead).toMatchObject({ by: 'Kev Pickett, driving', photo: { of: { scene: 'geese' } } });
    expect(stories.map(({ news }) => news)).toContain('Goose number 1');
    // Between three of them it's just a bad day, and going the long way round was your idea.
    result.highlights = (['kev', 'doris', 'tiny'] as const).map((id, n) => wrong(id, 'rough', n));
    expect(special(run)).toBe(result.missed !== null);
    result.highlights = [1, 2, 3].map((n) => wrong('kev', null, n));
    expect(special(run)).toBe(false);
  });

  it('counts what went wrong on the way to the day’s worst appointment', () => {
    const run = after('road-rage', 'kev');
    const [result] = run.results;
    if (!result) throw new Error('No journey');
    Object.assign(result, { onTime: false, missed: 'late', arrivedAt: result.deadline + 12 });
    result.highlights = (['kev', 'doris', 'tiny'] as const).map((id, n) => wrong(id, 'rough', n));
    const { lead } = frontPage(run);
    expect(lead.news).toBe(APPOINTMENTS.find(({ id }) => id === result.appointment)?.press.late);
    expect(lead.says).toMatch(/^Due at .+ at \d\d:\d\d\. Arrived \d\d:\d\d\. Three things went wrong on the way\.$/);
    expect(lead.photo.of).toEqual({ missed: result.appointment });
  });

  it('finds it suspicious when somebody comes home with a lot more than they left with, and nobody’s paid them for it', () => {
    const run = after('road-rage', 'tiny');
    const { money } = run.loadout;
    const [result] = run.results;
    if (!result) throw new Error('No journey');
    const suspicious = (made: number, home: number, kind: 'reward' | 'pay' = 'reward') => {
      result.ledger = [{ kind, label: 'Found money', amount: made }];
      run.money = home;
      return (PROFIT.news as readonly string[]).includes(frontPage(run).lead.news);
    };
    expect(suspicious(money * 2, money * 2.5)).toBe(true);
    expect(frontPage(run).lead.says).toContain(`ƒ${money}. Came back with ƒ${money * 2.5}.`);
    expect(suspicious(money * 2, money)).toBe(false);
    expect(suspicious(money / 2, money * 2.5)).toBe(false);
    expect(suspicious(money * 2, money * 2.5, 'pay')).toBe(false);
  });

  it('names the driver when it’s about them, and quotes them', () => {
    const { says, by, news, photo } = frontPage(after('road-rage', 'tiny')).lead;
    expect(news).toBe('Van meets Tiny, leaves backwards');
    expect(by).toBe('Tiny Morwenna, driving');
    expect(DRIVERS.find(({ id }) => id === 'tiny')?.good).toContain(says);
    expect(photo.of).toEqual({ scene: 'van' });
  });

  it('is the same however often it’s read, and changes nothing', () => {
    for (const seed of [2, 9, 31]) {
      const run = played(seed);
      const before = structuredClone(run);
      expect(frontPage(run)).toEqual(frontPage(structuredClone(run)));
      expect(run).toEqual(before);
    }
  });

  it('is always full, never repeats itself, and isn’t the same every day', () => {
    const leads = new Map<string, number>();
    const days = 300;
    for (let seed = 0; seed < days; seed++) {
      const { lead, stories, ad } = frontPage(played(seed, seed % STYLES.length));
      expect(stories).toHaveLength(8);
      expect(new Set([lead.news, ...stories.map(({ news }) => news)]).size).toBe(9);
      expect(ad && lead.says && lead.section && lead.photo.caption).toBeTruthy();
      expect(`${lead.says}${lead.photo.caption}`).not.toMatch(/[{}]|undefined|NaN/);
      leads.set(lead.news, (leads.get(lead.news) ?? 0) + 1);
    }
    expect(leads.size).toBeGreaterThan(75);
    expect(Math.max(...leads.values()) / days).toBeLessThan(0.08);
  });

  it('comes out on a day when no taxi ever did', () => {
    const run = newRun({ seed: 4 });
    for (let i = 0; i < 40 && run.phase !== 'over'; i++) {
      if (run.phase === 'brief') perform(run, { type: 'start' });
      else if (run.phase === 'booking') perform(run, { type: 'skip' });
      else if (run.phase === 'results') perform(run, { type: 'continue' });
      else advance(run, 1);
    }
    expect(run.phase).toBe('over');
    const { lead, stories } = frontPage(run);
    expect(run.results.map(({ appointment }) => APPOINTMENTS.find(({ id }) => id === appointment)?.press.late)).toContain(lead.news);
    expect(lead.by).toBeNull();
    expect(stories).toHaveLength(8);
  });

  it('manages with a day that started before there was a paper', () => {
    const run = played(6);
    for (const result of run.results) {
      delete result.conditions;
      for (const highlight of result.highlights) {
        delete highlight.news;
        delete highlight.encounter;
      }
    }
    const { lead, stories } = frontPage(run);
    expect([...APPOINTMENTS.flatMap(({ press }) => [press.onTime, press.late]), ...PROFIT.news]).toContain(lead.news);
    expect(stories).toHaveLength(8);
  });
});
