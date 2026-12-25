import { describe, expect, it } from 'vitest';
import { OPEN } from '../src/content/cities.ts';
import { COMPANIES, COMPANY_IDS } from '../src/content/companies.ts';
import { CONDITIONS } from '../src/content/conditions.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { benefitsFrom, NOBODY } from '../src/game/companies.ts';
import { bank, loadoutFor, newSave, type Save } from '../src/game/progress.ts';
import { startRun } from '../src/game/run.ts';
import { bigIn, chooseCompany, promisedIn, trackDay, wonSoFar } from '../src/game/track.ts';
import { LOYALTY, START_MONEY, TRACK } from '../src/game/tuning.ts';
import type { CompanyId, ConditionId, DriverId, Loyalty, Run } from '../src/game/types.ts';
import { newRun } from './helpers.ts';

const points = (crown: number, velocity: number, guild: number): Loyalty => ({ crown, velocity, guild });
/** Somebody whose next day is this one of the four. */
const on = (day: number, more: Partial<Save> = {}): Save => ({ ...newSave(), days: LOYALTY.quiet + day - 1, ...more });
/** A day that didn't go anywhere, so nobody rated anybody. */
const over = (run: Partial<Run> = {}): Run => ({ ...newRun(), phase: 'over', ending: 'late', ...run });
/** A day with these ratings in it, and nothing else. */
const rated = (...ratings: [DriverId, number][]): Run =>
  over({
    results: ratings.map(([driver, stars]) => ({ appointment: newRun().journey.appointment, review: { driver, stars, text: '' }, highlights: [], drivers: [driver], stars, onTime: true, arrivedAt: 10, deadline: 20 }) as unknown as Run['results'][number]),
  });

describe('the four days', () => {
  it('start once the companies have said hello, and go round', () => {
    const days = Array.from({ length: LOYALTY.quiet + 9 }, (_, days) => trackDay({ ...newSave(), days }));
    expect(days).toEqual([null, null, null, 1, 2, 3, 4, 1, 2, 3, 4, 1]);
  });

  it('go by the days they’ve played, however those went', () => {
    let save = on(1);
    for (const day of [2, 3, 4, 1]) {
      save = bank(save, over());
      expect(trackDay(save)).toBe(day);
    }
  });
});

describe('something big', () => {
  it('is only promised on the third day', () => {
    for (const city of OPEN) expect([1, 2, 3, 4].map((day) => promisedIn(on(day), city) !== null)).toEqual([false, false, true, false]);
    expect(promisedIn({ ...newSave(), days: 2 }, 'normal')).toBeNull();
  });

  it('is one of that city’s own, and not something that hardly ever happens', () => {
    for (const city of OPEN) {
      expect(bigIn(city).length, city).toBeGreaterThanOrEqual(3);
      for (const item of bigIn(city)) expect([item.city, item.rarity === 'legendary'], item.id).toEqual([city, false]);
    }
  });

  it('is the same one however often they ask', () => {
    for (const city of OPEN) expect(new Set(Array.from({ length: 20 }, () => promisedIn(on(3), city))).size).toBe(1);
  });

  it('is new to them if anything is, and otherwise the one they had longest ago', () => {
    for (const city of OPEN) {
      let save = on(3);
      const had: ConditionId[] = [];
      for (let round = 0; round < bigIn(city).length * 2; round++) {
        const id = promisedIn(save, city) as ConditionId;
        had.push(id);
        save = { ...bank(save, over({ city, promised: id })), days: save.days + 4 };
      }
      const all = bigIn(city).length;
      expect(new Set(had.slice(0, all)).size, city).toBe(all);
      expect(had.slice(all), city).toEqual(had.slice(0, all));
    }
  });

  it('isn’t one they’ve already been in, if there’s one they haven’t', () => {
    for (const city of OPEN) {
      const [news, ...rest] = bigIn(city).map(({ id }) => id);
      const heard = ENCOUNTERS.filter(({ needs }) => needs?.some((id) => rest.includes(id))).map(({ id }) => id);
      expect(promisedIn(on(3, { heard }), city)).toBe(news);
    }
  });

  it('is on the way to the first appointment, every time', () => {
    for (const city of OPEN) {
      for (const { id } of bigIn(city)) {
        for (let seed = 1; seed <= 25; seed++) {
          const run = startRun({ seed, city, loadout: loadoutFor(newSave()), promised: id });
          expect(run.conditions.map((item) => item.id), `${id}, ${seed}`).toEqual([id]);
          expect(run.journey.ways[0]?.meets, `${id}, ${seed}`).toContain(id);
          expect(run.conditions[0]?.left).toBe(CONDITIONS[id].lasts[1]);
        }
      }
    }
  });

  it('doesn’t change any other day', () => {
    for (let seed = 1; seed <= 40; seed++) {
      const options = { seed, loadout: loadoutFor(newSave()) };
      expect(startRun({ ...options, promised: null })).toEqual(startRun(options));
    }
  });
});

describe('the favourite', () => {
  it('gets picked at the end of the fourth day, by whoever gave them the most in those four', () => {
    // However much any of them liked them before that.
    const loyalty = points(50, 50, 50);
    for (const [won, id] of [[points(40, 20, 0), 'crown'], [points(-6, 24, 20), 'velocity'], [points(60, 60, 61), 'guild']] as const) {
      for (const day of [1, 2, 3]) expect(bank(on(day, { loyalty, won }), over())).toMatchObject({ favourite: null, won });
      expect(bank(on(4, { loyalty, won }), over())).toMatchObject({ favourite: id, wanted: [], welcome: false, won: NOBODY, loyalty });
    }
  });

  it('counts what the last day did', () => {
    expect(bank(on(4, { won: points(6, 0, 4) }), rated(['teddy', 5])).favourite).toBe('guild');
  });

  it('goes by all four days, and what a company’s rival took back', () => {
    let save = on(1);
    for (const run of [rated(['teddy', 5]), rated(['singh', 5], ['gloria', 4]), rated(['gloria', 5], ['teddy', 3])]) save = bank(save, run);
    const lost = { crown: 0, velocity: 0, guild: 0 };
    for (const [id, cost] of [['guild', 2], ['crown', 2], ['velocity', 1], ['velocity', 2]] as const) lost[COMPANIES[id].rival] += cost;
    expect(save.won).toEqual(points(8 - lost.crown, 12 - lost.velocity, 8 - lost.guild));
    expect(bank(save, over()).favourite).toBe('velocity');
  });

  it('still counts when none of them could like them any more', () => {
    const loyalty = points(100, 100, 100);
    let save = on(1, { loyalty });
    for (const run of [rated(['teddy', 5]), rated(['teddy', 4]), rated(['singh', 5]), over()]) save = bank(save, run);
    expect(save).toMatchObject({ favourite: 'guild', wanted: [] });
  });

  it('starts from nothing once they’ve been introduced, and again after every fourth day', () => {
    const day = rated(['teddy', 5]);
    let save = newSave();
    for (let i = 0; i < LOYALTY.quiet; i++) save = bank(save, day);
    expect(save.loyalty.guild).toBeGreaterThan(0);
    expect(save.won).toEqual(NOBODY);
    for (const guild of [8, 16, 24, 0, 8]) expect((save = bank(save, day)).won.guild).toBe(guild);
  });

  it('stays the favourite until the next fourth day, and then it’s settled again', () => {
    let save = bank(on(4, { won: points(40, 20, 0) }), over());
    save = { ...save, won: points(20, 40, 0) };
    for (let day = 1; day <= 3; day++) {
      save = bank(save, over());
      expect(save.favourite).toBe('crown');
    }
    expect(bank(save, over()).favourite).toBe('velocity');
  });

  it('is up to them when it’s a tie, and only between the ones that tied', () => {
    const save = bank(on(4, { won: points(30, 14, 30), favourite: 'velocity' }), over());
    expect(save).toMatchObject({ favourite: null, wanted: ['crown', 'guild'] });
    expect(chooseCompany(save, 'velocity')).toEqual(save);
    const chosen = chooseCompany(save, 'guild');
    expect(chosen).toMatchObject({ favourite: 'guild', wanted: [] });
    // Once is enough.
    expect(chooseCompany(chosen, 'crown')).toEqual(chosen);
  });

  it('can still be chosen a day later', () => {
    const save = bank(bank(on(4, { won: points(12, 12, 12) }), over()), over());
    expect(save.wanted).toEqual(COMPANY_IDS);
    expect(chooseCompany(save, 'crown').favourite).toBe('crown');
  });

  it('is nobody if none of them gave anything in four days, and then they get something to start the next day with', () => {
    const save = bank(on(4, { loyalty: points(80, 60, 100), favourite: 'crown' }), rated(['teddy', 3], ['singh', 1]));
    expect(save).toMatchObject({ favourite: null, wanted: [], welcome: true });
    expect(loadoutFor(save).money).toBe(START_MONEY + TRACK.welcome);
    // It's once, and not for all four days.
    expect(loadoutFor(bank(save, over())).money).toBe(START_MONEY);
  });

  it('gets twice as much from its drivers, and nothing more from anybody else’s', () => {
    const DRIVES = { crown: 'singh', velocity: 'gloria', guild: 'teddy' } as const;
    for (const id of COMPANY_IDS) {
      const loadout = loadoutFor(on(1, { loyalty: points(40, 40, 40), favourite: id }));
      for (const other of COMPANY_IDS) {
        const [benefit] = benefitsFrom(loadout, DRIVES[other]);
        expect(benefit?.short).toBe(COMPANIES[other].does[other === id ? 1 : 0].short);
      }
    }
    const [once, twice] = COMPANIES.crown.does;
    expect(twice.off).toBe((once.off ?? 0) * 2);
    const [quick, quicker] = COMPANIES.velocity.does;
    expect(1 - (quicker.drive ?? 1)).toBeCloseTo(2 * (1 - (quick.drive ?? 1)));
    const [first, second] = COMPANIES.guild.does;
    expect(second.when?.first).toBe((first.when?.first ?? 0) * 2);
  });

  it('gets worked out for a save that was in the middle of the four days before anybody counted', () => {
    const days = [rated(['teddy', 5], ['singh', 4]), rated(['gloria', 5]), rated(['kev', 4], ['doris', 2])];
    let save = bank(on(1, { loyalty: points(20, 20, 20) }), over());
    // Whatever happened in the four before those doesn't count.
    save = { ...save, days: save.days - 2 };
    save = bank(save, rated(['teddy', 5], ['singh', 5]));
    expect(wonSoFar(save)).toEqual(NOBODY);
    for (const day of days) {
      save = bank(save, day);
      expect(wonSoFar(save)).toEqual(save.won);
    }
    expect(Object.values(save.won).some((won) => won > 0)).toBe(true);
    expect(wonSoFar(bank(save, over()))).toEqual(NOBODY);
    expect(wonSoFar(newSave())).toEqual(NOBODY);
  });

  it('keeps that even if the company goes off them before the four days are over', () => {
    const favourite: CompanyId = 'crown';
    expect(loadoutFor(on(2, { loyalty: points(18, 0, 0), favourite })).companies).toEqual({ crown: 2 });
  });
});
