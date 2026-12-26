import { describe, expect, it } from 'vitest';
import { COMPANIES, COMPANY_IDS, STANDINGS, WORKS_FOR } from '../src/content/companies.ts';
import { DRIVERS } from '../src/content/drivers.ts';
import { rideMinutes } from '../src/game/booking.ts';
import { losing } from '../src/game/chase.ts';
import { benefitsFrom, introduced, knownBy, loyaltyAfter, movedBy, NOBODY, standingAt, swingFrom } from '../src/game/companies.ts';
import { perform } from '../src/game/engine.ts';
import { atWork } from '../src/game/powers.ts';
import { bank, loadoutFor, newSave } from '../src/game/progress.ts';
import { oddsFor } from '../src/game/ride.ts';
import { FARE, LOYALTY, STARS } from '../src/game/tuning.ts';
import type { CompanyId, DriverId, Loyalty, Review, Run } from '../src/game/types.ts';
import { booking, meet, newRun, riding, until } from './helpers.ts';

/** Somebody these companies do something for. */
const knownTo = (...ids: CompanyId[]) => ({ loadout: { ...loadoutFor(newSave()), companies: Object.fromEntries(ids.map((id) => [id, 1])) } });

const review = (driver: DriverId, stars: number): Review => ({ driver, stars, text: '' });
const points = (crown: number, velocity: number, guild: number): Loyalty => ({ crown, velocity, guild });

/** One from each, and none of them wanders, changes or has a fixed price. */
const DRIVES = { crown: 'singh', velocity: 'gloria', guild: 'teddy' } as const satisfies Record<CompanyId, DriverId>;

describe('who drives for whom', () => {
  it('is settled for everybody who’s in the game, and nobody who isn’t', () => {
    expect(Object.keys(WORKS_FOR).sort()).toEqual(DRIVERS.map(({ id }) => id).sort());
    for (const company of Object.values(WORKS_FOR)) expect(COMPANY_IDS).toContain(company);
  });

  it('gives each company as many drivers of each rating as the others, or one fewer', () => {
    for (const stars of STARS) {
      const counts = COMPANY_IDS.map((id) => DRIVERS.filter((d) => d.stars === stars && WORKS_FOR[d.id] === id).length);
      expect(Math.max(...counts) - Math.min(...counts), `${stars} stars: ${counts.join(', ')}`).toBeLessThanOrEqual(1);
    }
  });

  it('goes round in a circle when it comes to rivals', () => {
    expect(COMPANIES.crown.rival).toBe('velocity');
    expect(COMPANIES.velocity.rival).toBe('guild');
    expect(COMPANIES.guild.rival).toBe('crown');
  });
});

describe('loyalty', () => {
  it('goes by the stars the driver gave', () => {
    const gained = [1, 2, 3, 4, 5].map((stars) => swingFrom(points(50, 50, 50), review('singh', stars)).gained);
    expect(gained).toEqual([0, 0, 0, 4, 8]);
  });

  it('costs a quarter of it with the rival, and nothing with the other one', () => {
    const before = points(50, 50, 50);
    for (const company of COMPANY_IDS) {
      const { rival } = COMPANIES[company];
      for (const [stars, gained, lost] of [[5, 8, 2], [4, 4, 1], [3, 0, 0]] as const) {
        const after = loyaltyAfter(before, [{ review: review(DRIVES[company], stars) }]);
        expect(after, `${company}, ${stars} stars`).toEqual({ ...before, [company]: 50 + gained, [rival]: 50 - lost });
      }
    }
  });

  it('stops at both ends, and the rival only pays for what was really given', () => {
    // Nobody goes below nothing.
    expect(loyaltyAfter(NOBODY, [{ review: review('singh', 5) }])).toEqual(points(8, 0, 0));
    expect(loyaltyAfter(points(0, 1, 0), [{ review: review('singh', 5) }])).toEqual(points(8, 0, 0));
    // Room for four, so it costs one. Room for two, and a quarter of that isn't a whole point.
    expect(loyaltyAfter(points(96, 50, 0), [{ review: review('singh', 5) }])).toEqual(points(100, 49, 0));
    expect(loyaltyAfter(points(98, 50, 0), [{ review: review('singh', 5) }])).toEqual(points(100, 50, 0));
    expect(loyaltyAfter(points(100, 50, 0), [{ review: review('singh', 5) }])).toEqual(points(100, 50, 0));
  });

  it('counts each finished journey once, in order, and none that weren’t', () => {
    const results = [review('singh', 5), null, review('gloria', 5), review('singh', 4)].map((item) => ({ review: item }));
    // Up 8, up 8 for the rival, then up 4 and the rival down 1.
    expect(loyaltyAfter(NOBODY, results)).toEqual(points(12, 7, 0));
  });

  it('is kept when the day’s banked, and the day before isn’t touched', () => {
    const save = { ...newSave(), loyalty: points(10, 10, 10) };
    const run = riding('singh');
    if (run.ride) run.ride.stops = [];
    until(run, () => run.phase === 'results');
    expect(run.results[0]?.review?.stars).toBe(5);
    expect(bank(save, run).loyalty).toEqual(points(18, 8, 10));
    expect(save.loyalty).toEqual(points(10, 10, 10));
  });

  it('doesn’t come from an appointment nobody drove them to', () => {
    const run = booking();
    perform(run, { type: 'skip' });
    expect(run.phase).toBe('results');
    expect(bank(newSave(), run).loyalty).toEqual(NOBODY);
  });

  it('has a name for every twenty points', () => {
    expect([0, 19, 20, 39, 40, 59, 60, 79, 80, 100].map((at) => STANDINGS[standingAt(at)])).toEqual([
      'Stranger', 'Stranger', 'Recognised', 'Recognised', 'Preferred', 'Preferred', 'Trusted', 'Trusted', 'Favoured', 'Favoured',
    ]);
    expect(standingAt(LOYALTY.most)).toBe(STANDINGS.length - 1);
  });
});

describe('what the results say about it', () => {
  const after = (morning: Loyalty, ...reviews: (Review | null)[]) => movedBy(morning, reviews.map((item) => ({ review: item })));

  it('is what the last journey changed, with the one that’s pleased first', () => {
    expect(after(points(50, 50, 50), review('gloria', 5), review('singh', 5))).toEqual([
      { company: 'crown', by: 8, standing: null },
      { company: 'velocity', by: -2, standing: null },
    ]);
    expect(after(points(50, 50, 50), review('singh', 5), null)).toEqual([]);
    expect(after(points(50, 50, 50), review('singh', 3))).toEqual([]);
    expect(after(NOBODY)).toEqual([]);
  });

  it('counts the ones before it, and says when it’s got them somewhere', () => {
    expect(after(points(4, 20, 0), review('singh', 5), review('singh', 5))).toEqual([
      { company: 'crown', by: 8, standing: 1 },
      { company: 'velocity', by: -2, standing: null },
    ]);
    expect(after(points(0, 21, 0), review('singh', 5))).toEqual([
      { company: 'crown', by: 8, standing: null },
      { company: 'velocity', by: -2, standing: 0 },
    ]);
  });

  it('comes to the same as what’s kept at the end of the day', () => {
    const morning = points(15, 21, 98);
    const reviews = [review('singh', 5), review('teddy', 5), null, review('gloria', 4), review('teddy', 2)];
    const total = { ...morning };
    for (const i of reviews.keys()) for (const { company, by } of after(morning, ...reviews.slice(0, i + 1))) total[company] += by;
    expect(total).toEqual(loyaltyAfter(morning, reviews.map((item) => ({ review: item }))));
  });

  it('waits until they’ve been introduced', () => {
    expect([0, 1, 2, 3, 4].map((days) => introduced({ ...newSave(), days }))).toEqual([false, false, false, true, true]);
  });
});

describe('what a company does for somebody it knows', () => {
  it('is what its card says it is', () => {
    const [crown, velocity, guild] = COMPANY_IDS.map((id) => COMPANIES[id].does[0]);
    expect(crown?.says).toContain(`ƒ${crown?.off} less`);
    expect(crown?.short).toContain(`ƒ${crown?.off} off`);
    expect(guild?.says).toContain(`${guild?.when?.first} more`);
    expect(guild?.short).toContain(`+${guild?.when?.first} `);
    // About a minute, on an ordinary ride.
    const rides = Array.from({ length: 40 }, (_, seed) => rideMinutes(newRun({ seed }), 'gloria') * (1 - (velocity?.drive ?? 1)));
    expect(rides.reduce((sum, saved) => sum + saved, 0) / rides.length).toBeCloseTo(1, 0);
  });

  const day = (loyalty: Loyalty, days: number) => loadoutFor({ ...newSave(), loyalty, days }).companies;

  it('starts at the first standing, and not in the first three days', () => {
    expect(day(points(19, 20, 100), LOYALTY.quiet)).toEqual({ velocity: 1, guild: 1 });
    expect(day(points(100, 100, 100), LOYALTY.quiet - 1)).toEqual({});
    expect(knownBy({ ...newSave(), days: 50 })).toEqual({});
  });

  it('is settled before the day starts, whatever happens during it', () => {
    const save = { ...newSave(), days: 5, loyalty: points(19, 0, 0) };
    const run = riding('singh', { loadout: loadoutFor(save) });
    if (run.ride) run.ride.stops = [];
    until(run, () => run.phase === 'results');
    expect(benefitsFrom(run.loadout, 'singh')).toEqual([]);
    expect(loadoutFor(bank(save, run)).companies).toEqual({ crown: 1 });
  });

  it('only counts with a driver of their own', () => {
    const { loadout } = knownTo('crown');
    expect(benefitsFrom(loadout, 'singh')).toHaveLength(1);
    expect(benefitsFrom(loadout, 'gloria')).toEqual([]);
    // All three know them, and there's still only one on any ride.
    const all = knownTo(...COMPANY_IDS).loadout;
    for (const { id } of DRIVERS) expect(benefitsFrom(all, id).map(({ name }) => name), id).toEqual([COMPANIES[WORKS_FOR[id]].short]);
  });

  /** The same list of drivers, with these companies knowing the player and without. */
  const lists = (seed: number, ...ids: CompanyId[]) =>
    [knownTo(...ids), knownTo()].map((options) => booking({ seed, ...options }).market.slots.flatMap((offer) => offer ?? []));

  it('is ƒ5 off with Crown & Co., and nobody asks for less than they ever would', () => {
    let cheaper = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const [now = [], usual = []] = lists(seed, 'crown');
      // It's the same people in the same places, so nothing else about the day has changed.
      expect(now.map(({ driver, away }) => [driver, away])).toEqual(usual.map(({ driver, away }) => [driver, away]));
      now.forEach(({ driver, ask }, i) => {
        const before = usual[i]?.ask ?? 0;
        expect(ask, driver).toBe(WORKS_FOR[driver] === 'crown' ? Math.max(FARE.least, before - 5) : before);
        if (ask < before) cheaper += 1;
      });
    }
    expect(cheaper).toBeGreaterThan(10);
  });

  it('is a twentieth quicker with Velocity, on the way to you and on the way there', () => {
    const [known, stranger] = [newRun(knownTo('velocity')), newRun()];
    expect(rideMinutes(known, 'gloria')).toBeCloseTo(rideMinutes(stranger, 'gloria') * 0.95);
    expect(rideMinutes(known, 'singh')).toBe(rideMinutes(stranger, 'singh'));
    // Quicker taxis are likelier to lose the inspector, however they got that way.
    expect(losing(known, { driver: 'gloria' }, true)).toBeGreaterThan(losing(stranger, { driver: 'gloria' }, true));
    let nearer = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const [now = [], usual = []] = lists(seed, 'velocity');
      now.forEach(({ driver, ask, away }, i) => {
        const before = usual[i]?.away ?? 0;
        expect(ask, driver).toBe(usual[i]?.ask);
        expect(away, driver).toBeCloseTo(WORKS_FOR[driver] === 'velocity' ? Math.max(1, before * 0.95) : before);
        if (away < before) nearer += 1;
      });
    }
    expect(nearer).toBeGreaterThan(10);
  });

  it('is 1 more on the first roll of a ride with the Guild, and the player’s told before they choose', () => {
    const run = riding('teddy', knownTo('guild'));
    const stranger = riding('teddy');
    const roll = (on: Run) => {
      meet(on, 'geese');
      const { good } = oddsFor(on, 0);
      perform(on, { type: 'choose', choice: 0 });
      until(on, () => on.encounter?.stage === 'result', 60);
      const step = on.encounter?.roll?.steps.find(({ label }) => label === COMPANIES.guild.short)?.value;
      perform(on, { type: 'continue' });
      return { good, step };
    };
    const [first, usual] = [roll(run), roll(stranger)];
    expect(first.step).toBe(1);
    expect(first.good).toBeGreaterThan(usual.good);
    expect(usual.step).toBeUndefined();
    expect(roll(run).step).toBeUndefined();
  });

  it('never gives away what somebody’s hiding', () => {
    const run = riding('teddy', knownTo('guild'));
    const benefit = atWork(run, { driver: 'teddy' }, false).find(({ name }) => name === COMPANIES.guild.short);
    expect(benefit).toMatchObject({ is: null, trait: null });
  });

  it('doesn’t trouble a day that started before there were any', () => {
    const run = riding('singh', knownTo('crown'));
    delete run.loadout.companies;
    expect(benefitsFrom(run.loadout, 'singh')).toEqual([]);
    until(run, () => run.phase === 'encounter' || run.phase === 'results');
  });
});
