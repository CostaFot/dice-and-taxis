import { describe, expect, it } from 'vitest';
import { APPOINTMENTS } from '../src/content/appointments.ts';
import { driver, DRIVERS } from '../src/content/drivers.ts';
import { acceptChance, priceOf, refreshCost } from '../src/game/booking.ts';
import { advance, perform } from '../src/game/engine.ts';
import { toFive } from '../src/game/money.ts';
import { bank, loadoutFor, newSave } from '../src/game/progress.ts';
import { REGULARS } from '../src/content/packs.ts';
import { POWERS } from '../src/content/powers.ts';
import { MARKET, STARS } from '../src/game/tuning.ts';
import type { AbilityId, DriverId, Offer, Run } from '../src/game/types.ts';
import { booking, newRun, until } from './helpers.ts';

const firstOffer = (run: Run): Offer => run.market.slots.find((offer) => offer !== null) as Offer;

describe('the clock', () => {
  it('runs while you wait, compare and haggle', () => {
    const run = booking();
    const start = run.clock;
    advance(run, 1);
    perform(run, { type: 'select', key: firstOffer(run).key });
    perform(run, { type: 'bid', amount: 20 });
    advance(run, 1);
    expect(run.clock - start).toBeCloseTo(0.4);
  });

  it('misses the appointment when it runs out with nobody booked', () => {
    const run = booking();
    run.clock = run.journey.deadline - 0.01;
    advance(run, 1);
    expect(run.phase).toBe('results');
    expect(run.results[0]).toMatchObject({ onTime: false, missed: 'noRide', arrivedAt: null });
  });

  it('stops in airplane mode, and starts again the moment you make an offer', () => {
    const run = booking({ loadout: { ...loadoutFor(newSave()), abilities: ['airplane'] } });
    perform(run, { type: 'ability', ability: 'airplane' });
    const clock = run.clock;
    const left = firstOffer(run).left;
    advance(run, 3);
    expect(run.clock).toBe(clock);
    expect(firstOffer(run).left).toBe(left);
    perform(run, { type: 'select', key: firstOffer(run).key });
    perform(run, { type: 'offer' });
    advance(run, 0.5);
    expect(run.clock).toBeGreaterThan(clock);
  });
});

describe('the first booking of the day', () => {
  /** As it is when it opens. */
  const opened = (options = {}): Run => {
    const run = newRun(options);
    perform(run, { type: 'start' });
    return run;
  };

  it('waits until somebody’s been tapped, however long that takes', () => {
    for (const firstDay of [true, false]) {
      const run = opened({ firstDay });
      const before = structuredClone(run);
      for (let i = 0; i < 600; i++) advance(run, 0.1);
      expect(run).toEqual(before);
      perform(run, { type: 'select', key: firstOffer(run).key });
      advance(run, 1);
      expect(run.clock).toBeCloseTo(before.clock + 0.2);
      expect(firstOffer(run).left).toBeCloseTo(firstOffer(before).left - 1);
    }
  });

  it('is the only one that does', () => {
    const run = opened();
    perform(run, { type: 'skip' });
    perform(run, { type: 'continue' });
    perform(run, { type: 'start' });
    expect(run.index).toBe(1);
    const { clock } = run;
    advance(run, 1);
    expect(run.clock).toBeCloseTo(clock + 0.2);
  });

  it('doesn’t wait again when whoever they booked never turns up', () => {
    const run = opened();
    perform(run, { type: 'select', key: firstOffer(run).key });
    perform(run, { type: 'offer' });
    if (run.market.bid) run.market.bid.chance = 1;
    until(run, () => run.phase === 'pickup');
    if (run.ride) run.ride.pickup.cancelAt = 0;
    until(run, () => run.phase === 'cancelled');
    perform(run, { type: 'continue' });
    expect(run).toMatchObject({ phase: 'booking', index: 0 });
    const { clock } = run;
    advance(run, 1);
    expect(run.clock).toBeGreaterThan(clock);
  });

  it('lets them have new faces first, and doesn’t wait for anybody who’s spent it all on that', () => {
    const run = opened();
    perform(run, { type: 'refresh' });
    const { clock } = run;
    advance(run, 5);
    expect(run.clock).toBe(clock);
    run.money = 5;
    advance(run, 1);
    expect(run.phase).toBe('results');
  });

  it('carries on as it was on a day that started before it waited for anybody', () => {
    const run = opened();
    delete run.market.held;
    const { clock } = run;
    advance(run, 1);
    expect(run.clock).toBeGreaterThan(clock);
  });
});

describe('offers', () => {
  it('are likelier to be accepted the more you pay', () => {
    const run = booking();
    const offer = firstOffer(run);
    offer.driver = 'doris';
    offer.patience = driver('doris').patience;
    const chances = [0.4, 0.6, 0.8, 1, 1.2, 1.5].map((share) => acceptChance(run, offer, offer.ask * share));
    expect(chances).toEqual([...chances].sort((a, b) => a - b));
    expect(new Set(chances).size).toBe(chances.length);
  });

  it('are never a certainty, except with a machine', () => {
    const run = booking();
    const offer = firstOffer(run);
    offer.driver = 'barry';
    expect(acceptChance(run, offer, offer.ask * 10)).toBeLessThan(1);
    offer.driver = 'cabby';
    expect(acceptChance(run, offer, offer.ask)).toBe(1);
    expect(acceptChance(run, offer, offer.ask - 1)).toBe(0);
  });

  it('cannot be for more money than you have', () => {
    const run = booking();
    run.money = 15;
    perform(run, { type: 'select', key: firstOffer(run).key });
    perform(run, { type: 'bid', amount: 500 });
    expect(run.market.amount).toBe(15);
  });

  it('take the fare when they are accepted', () => {
    const run = booking();
    perform(run, { type: 'select', key: firstOffer(run).key });
    const { amount } = run.market;
    const { money } = run;
    perform(run, { type: 'offer' });
    if (run.market.bid) run.market.bid.chance = 1;
    until(run, () => run.phase === 'pickup');
    expect(run.money).toBe(money - amount);
    expect(run.ride?.fare).toBe(amount);
  });

  it('wear a driver’s patience out until they leave', () => {
    const run = booking();
    const offer = firstOffer(run);
    offer.driver = 'voss';
    offer.patience = 1;
    perform(run, { type: 'select', key: offer.key });
    perform(run, { type: 'offer' });
    if (run.market.bid) run.market.bid.chance = 0;
    until(run, () => run.market.bid === null);
    expect(offer.says).toBeTruthy();
    until(run, () => !run.market.slots.some((item) => item?.key === offer.key), 60);
  });

  it('hold the driver there until they have answered', () => {
    const run = booking();
    const offer = firstOffer(run);
    offer.left = 0.2;
    run.market.wave = 0.2;
    perform(run, { type: 'select', key: offer.key });
    perform(run, { type: 'offer' });
    advance(run, 0.5);
    expect(run.market.slots.some((item) => item?.key === offer.key)).toBe(true);
  });
});

describe('the marketplace', () => {
  it('keeps the locals to their own city, and shows you plenty of them there', () => {
    const cities = [...new Set(APPOINTMENTS.map((item) => item.city ?? 'normal'))];
    for (const city of cities) {
      const seen = new Map<DriverId, number>();
      for (let seed = 1; seed <= 400; seed++) {
        for (const offer of booking({ city, seed }).market.slots) if (offer) seen.set(offer.driver, (seen.get(offer.driver) ?? 0) + 1);
      }
      const locals = DRIVERS.filter((item) => item.city === city);
      expect(locals.length).toBeGreaterThanOrEqual(2);
      for (const { id } of DRIVERS.filter((item) => item.city && item.city !== city)) expect(seen.has(id), `${id} in ${city}`).toBe(false);
      // Against others with as many stars, because the best are rare wherever they're from.
      for (const { id, stars } of locals) {
        const usual = DRIVERS.filter((item) => !item.city && item.stars === stars).map((item) => seen.get(item.id) ?? 0);
        const average = usual.reduce((sum, times) => sum + times, 0) / usual.length;
        expect(seen.get(id) ?? 0, id).toBeGreaterThan(average * 0.9);
      }
    }
  });

  it('only brings a beginner the regulars', () => {
    const about = (basics: boolean) => {
      const seen = new Set<DriverId>();
      for (let seed = 1; seed <= 2000; seed++) for (const offer of booking({ seed, basics }).market.slots) if (offer) seen.add(offer.driver);
      return seen;
    };
    const could = DRIVERS.filter(({ id, city = 'normal' }) => city === 'normal' && id !== 'vesper').map(({ id }) => id);
    expect([...about(false)].sort()).toEqual(could.toSorted());
    expect([...about(true)].sort()).toEqual(REGULARS.filter((id) => id !== 'vesper').toSorted());
  });

  it('doesn’t keep anybody away from their own city', () => {
    const seen = new Set<DriverId>();
    for (let seed = 1; seed <= 200; seed++) for (const offer of booking({ seed, city: 'eldritch', basics: true }).market.slots) if (offer) seen.add(offer.driver);
    expect(POWERS.evelyn).toBeTruthy();
    expect(seen.has('evelyn')).toBe(true);
    expect(seen.has('gloria')).toBe(false);
  });

  it('never shows the same driver twice', () => {
    const run = booking();
    for (let i = 0; i < 900 && run.phase === 'booking'; i++) {
      advance(run, 0.1);
      const faces = run.market.slots.flatMap((offer) => (offer ? [offer.driver] : []));
      expect(new Set(faces).size).toBe(faces.length);
    }
  });

  it('gives whoever’s been on offer lately a rest, without keeping anybody away or making anybody better', () => {
    const everybody = DRIVERS.filter((item) => !item.city && item.id !== 'vesper').map(({ id }) => id);
    // The one-star drivers have all just been, so if it changed how good they are they'd be nowhere.
    const shown = everybody.toSorted((a, b) => driver(b).stars - driver(a).stars);
    const turnUp = (lately: readonly DriverId[]) => {
      const seen = new Map<DriverId, number>();
      for (let seed = 1; seed <= 3000; seed++) {
        for (const offer of booking({ seed, shown: [...lately] }).market.slots) if (offer) seen.set(offer.driver, (seen.get(offer.driver) ?? 0) + 1);
      }
      return seen;
    };
    const [fresh, tired] = [turnUp([]), turnUp(shown)];
    const share = (seen: Map<DriverId, number>, stars: number) =>
      [...seen].reduce((sum, [id, times]) => sum + (driver(id).stars === stars ? times : 0), 0) / [...seen.values()].reduce((sum, times) => sum + times, 0);
    for (const stars of STARS) {
      const change = share(tired, stars) / share(fresh, stars);
      expect(change, `${stars} stars`).toBeGreaterThan(0.85);
      expect(change, `${stars} stars`).toBeLessThan(1.15);
    }
    // There are two of them to begin with, and by the second there's been one more since.
    const away = shown.slice(1 - MARKET.memory);
    for (const id of shown) expect(tired.has(id), id).toBe(!away.includes(id));
    const threes = shown.filter((id) => driver(id).stars === 3);
    const times = (ids: DriverId[]) => ids.reduce((sum, id) => sum + (tired.get(id) ?? 0), 0);
    // The last eight are most of the way to being as likely as the first, and more so the more drivers there are.
    expect(times(threes.slice(0, 8))).toBeGreaterThan(times(threes.slice(-8)) * 1.1);
  });

  it('shows you more of whoever you’ve never ridden with, without making anybody better', () => {
    const usual = DRIVERS.filter((item) => !item.city && item.id !== 'vesper').map(({ id }) => id);
    const met = usual.filter((_, i) => i % 2 === 0);
    const turnUp = (known: readonly DriverId[]) => {
      const seen: Offer[] = [];
      for (let seed = 1; seed <= 8000; seed++) for (const offer of booking({ seed, met: [...known] }).market.slots) if (offer) seen.push(offer);
      return seen;
    };
    const [stranger, everybody] = [turnUp([]), turnUp(met)];
    const per = (seen: Offer[], ids: DriverId[]) => seen.filter((offer) => ids.includes(offer.driver)).length / ids.length;
    const strangers = usual.filter((id) => !met.includes(id));
    const [before, after] = [stranger, everybody].map((seen) => per(seen, strangers) / per(seen, met)) as [number, number];
    expect(after / before).toBeGreaterThan(MARKET.stranger * 0.8);
    expect(after / before).toBeLessThan(MARKET.stranger * 1.2);
    for (const stars of STARS) {
      const share = (seen: Offer[]) => seen.filter((offer) => driver(offer.driver).stars === stars).length / seen.length;
      expect(share(everybody), `${stars} stars`).toBeCloseTo(share(stranger), 1);
    }
  });

  it('remembers who’s been about until the next day', () => {
    const run = booking();
    const about = run.market.slots.flatMap((offer) => (offer ? [offer.driver] : []));
    const { shown } = bank(newSave(), run);
    expect(shown).toEqual(about);
    for (let seed = 1; seed < 40; seed++) {
      const next = booking({ seed, shown }).market.slots.flatMap((offer) => (offer ? [offer.driver] : []));
      expect(next.some((id) => about.includes(id))).toBe(false);
    }
  });

  it('keeps Vesper in until dark', () => {
    for (let seed = 1; seed < 60; seed++) {
      const run = booking({ seed });
      for (let i = 0; i < 300; i++) {
        advance(run, 0.2);
        expect(run.market.slots.some((offer) => offer?.driver === 'vesper')).toBe(false);
      }
    }
  });

  it('says so when you can’t afford new faces, and keeps the old ones', () => {
    const run = booking();
    run.market.refreshes = 9;
    run.money = 20;
    const { slots } = structuredClone(run.market);
    const { money } = run;
    perform(run, { type: 'refresh' });
    expect(run.notice?.text).toBe(`That’s ƒ${refreshCost(run)}. You’ve got ƒ${money}.`);
    expect(run.money).toBe(money);
    expect(run.market.slots).toEqual(slots);
  });

  it('charges more for each refresh, and replaces everyone', () => {
    const run = booking();
    const before = run.market.slots.flatMap((offer) => (offer ? [offer.key] : []));
    const costs = [refreshCost(run)];
    const { money } = run;
    perform(run, { type: 'refresh' });
    costs.push(refreshCost(run));
    expect(run.money).toBe(money - (costs[0] as number));
    expect(costs[1]).toBeGreaterThan(costs[0] as number);
    expect(run.market.slots.some((offer) => offer && before.includes(offer.key))).toBe(false);
  });
});

describe('abilities', () => {
  it('go on cooldown, and come back with time', () => {
    const run = booking();
    perform(run, { type: 'ability', ability: 'sobStory' });
    expect(run.sobStory).toBe(true);
    const wait = run.cooldowns.sobStory as number;
    expect(wait).toBeGreaterThan(0);
    advance(run, 5);
    expect(run.cooldowns.sobStory).toBeCloseTo(wait - 1);
  });

  it('teach you a driver’s secret for good, but only once', () => {
    const run = booking();
    const offer = firstOffer(run);
    perform(run, { type: 'select', key: offer.key });
    perform(run, { type: 'ability', ability: 'check' });
    expect(run.known).toContain(offer.driver);
    run.cooldowns.check = 0;
    perform(run, { type: 'ability', ability: 'check' });
    expect(run.cooldowns.check).toBe(0);
  });

  it('take a third off with a voucher', () => {
    const run = booking({ loadout: { ...loadoutFor(newSave()), abilities: ['voucher'] } });
    const offer = firstOffer(run);
    perform(run, { type: 'select', key: offer.key });
    perform(run, { type: 'ability', ability: 'voucher' });
    expect(priceOf(offer)).toBe(toFive(offer.ask * 0.67));
    expect(run.market.amount).toBe(priceOf(offer));
  });

  it('say why not, when they can’t be used', () => {
    const run = booking({ loadout: { ...loadoutFor(newSave()), abilities: ['sobStory', 'check', 'airplane'] } });
    const says = (ability: AbilityId): string => {
      const before = run.notice?.id;
      perform(run, { type: 'ability', ability });
      expect(run.notice?.id, ability).not.toBe(before);
      return run.notice?.text ?? '';
    };
    expect(says('check')).toBe('Choose a driver first.');
    says('sobStory');
    expect(says('sobStory')).toMatch(/for your next offer/);
    perform(run, { type: 'ability', ability: 'airplane' });
    expect(says('airplane')).toBe('The clock’s already stopped.');
    run.paused = 0;
    expect(says('airplane')).toBe('Airplane mode’s back in 60 min.');
    perform(run, { type: 'select', key: firstOffer(run).key });
    perform(run, { type: 'offer' });
    expect(says('check')).toMatch(/still thinking/);
  });
});
