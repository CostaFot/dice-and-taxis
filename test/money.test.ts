import { describe, expect, it } from 'vitest';
import { play, STYLES, type Style } from '../scripts/bot.ts';
import { ABILITIES } from '../src/content/abilities.ts';
import { APPOINTMENTS } from '../src/content/appointments.ts';
import { CONDITION_LIST } from '../src/content/conditions.ts';
import { DRIVERS } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { PERK_LIST, PERKS } from '../src/content/perks.ts';
import { FORMS, MOVES, OWING } from '../src/content/powers.ts';
import { TRAITS } from '../src/content/traits.ts';
import * as words from '../src/content/words.ts';
import { priceOf, refreshCost } from '../src/game/booking.ts';
import { advance, perform } from '../src/game/engine.ts';
import { COIN, refundOf, toFive } from '../src/game/money.ts';
import { outlookFor } from '../src/game/outlook.ts';
import { loadoutFor, newSave } from '../src/game/progress.ts';
import { startRun } from '../src/game/run.ts';
import { CHEAPEST_RIDE, SAVINGS, START_MONEY, TIERS } from '../src/game/tuning.ts';
import type { Effects, Loadout, Offer, Run } from '../src/game/types.ts';
import { booking, outcomesOf, until } from './helpers.ts';

/** Every perk there is, which is every way money can be cut, topped up or handed back. */
const everything: Loadout = loadoutFor({ ...newSave(), perks: Object.fromEntries(PERK_LIST.map((perk) => [perk.id, perk.ranks])) });

const inFives = (amount: number, what: string) => expect(Math.abs(amount) % COIN, `${what}: ${amount}`).toBe(0);

const firstOffer = (run: Run): Offer => run.market.slots.find((offer) => offer !== null) as Offer;

describe('rounding', () => {
  it('goes to the nearest five', () => {
    expect([0, 2.4, 2.6, 7.4, 20.1, 23, 1234].map(toFive)).toEqual([0, 0, 5, 5, 20, 25, 1235]);
  });

  it('takes halfway to the bigger amount, in and out', () => {
    expect([2.5, 7.5, 12.5, 22.5].map(toFive)).toEqual([5, 10, 15, 25]);
    expect([-2.5, -7.5, -12.5, -22.5].map(toFive)).toEqual([-5, -10, -15, -25]);
    // Halves that a computer can't quite write down.
    expect([75 * 0.3, 0.1 * 3 * 25, 1.1 * 25].map(toFive)).toEqual([25, 10, 30]);
  });

  it('leaves alone what’s already been rounded', () => {
    for (let amount = -200; amount <= 200; amount++) expect(toFive(toFive(amount))).toBe(toFive(amount));
    expect(Object.is(toFive(-1), 0)).toBe(true);
  });

  it('never refunds more than what’s left of the fare', () => {
    expect(refundOf({ fare: 35, refunded: 0 }, 1 / 3)).toBe(10);
    expect(refundOf({ fare: 35, refunded: 30 }, 0.5)).toBe(5);
    expect(refundOf({ fare: 35, refunded: 35 }, 1)).toBe(0);
  });
});

describe('every amount there is', () => {
  it('starts out in fives', () => {
    for (const [what, amount] of Object.entries({ START_MONEY, SAVINGS, CHEAPEST_RIDE })) inFives(amount, what);
    for (const tier of TIERS) inFives(tier.pay, 'pay');
    for (const item of ENCOUNTERS) {
      for (const choice of item.choices ?? []) inFives(choice.cost ?? 0, `${item.id}, ${choice.label}`);
      for (const outcome of outcomesOf(item)) inFives(outcome.money ?? 0, `${item.id}, ${outcome.text}`);
    }
  });

  it('starts out in fives with every trait, shape, deal and debt', () => {
    const effects = ({ tips, stops, overtime = 0 }: Effects, what: string) => {
      for (const amount of [tips?.good ?? 0, tips?.bad ?? 0, stops?.money ?? 0, overtime]) inFives(amount, what);
    };
    for (const trait of Object.values(TRAITS)) {
      effects(trait, trait.id);
      inFives(trait.bonus?.money ?? 0, trait.id);
    }
    for (const form of Object.values(FORMS)) effects(form, form.id);
    for (const { id, price = 0, bill, boost, surprises = [], rescues } of Object.values(MOVES)) {
      for (const amount of [price, bill?.money ?? 0, rescues?.outcome?.money ?? 0]) inFives(amount, id);
      if (boost) effects(boost.effects, id);
      for (const { says, money = 0, boost: more } of surprises) {
        inFives(money, says);
        if (more) effects(more, says);
      }
    }
    for (const owing of Object.values(OWING)) {
      effects(owing, owing.name);
      for (const amount of [owing.first, owing.more]) inFives(amount, owing.name);
    }
  });

  it('is in fives when somebody mentions it', () => {
    const said = JSON.stringify([ABILITIES, APPOINTMENTS, CONDITION_LIST, DRIVERS, ENCOUNTERS, FORMS, MOVES, OWING, PERK_LIST, TRAITS, words]);
    for (const [mention, amount] of said.matchAll(/ƒ(\d+)/g)) inFives(Number(amount), mention);
    expect(PERKS.savings.blurb).toContain(`ƒ${SAVINGS} `);
    for (const item of ENCOUNTERS) {
      for (const { label, cost, certain } of item.choices ?? []) {
        const mention = /ƒ(\d+)/.exec(label);
        if (mention) expect(Number(mention[1]), label).toBe(cost ?? -(certain?.money ?? 0));
      }
    }
  });

  it('is in fives on the marketplace, vouchers and all', () => {
    for (let seed = 1; seed <= 60; seed++) {
      const run = booking({ seed, loadout: everything, firstDay: false });
      for (let i = 0; i < 60; i++) {
        advance(run, 1);
        inFives(refreshCost(run), 'new faces');
        for (const offer of run.market.slots) {
          if (!offer) continue;
          inFives(offer.ask, offer.driver);
          expect(offer.ask).toBeGreaterThanOrEqual(CHEAPEST_RIDE);
          inFives(priceOf({ ...offer, voucher: true }), `${offer.driver} with a voucher`);
          expect(priceOf({ ...offer, voucher: true })).toBeGreaterThan(0);
        }
      }
    }
  });

  it('is still in fives when the day’s been played', () => {
    for (let seed = 1; seed <= 100; seed++) {
      const run = startRun({ seed, loadout: seed % 2 ? everything : loadoutFor(newSave()) });
      play(run, STYLES[seed % STYLES.length] as Style);
      inFives(run.money, `day ${seed}`);
      for (const result of run.results) {
        inFives(result.moneyAfter, `day ${seed}`);
        for (const line of result.ledger) inFives(line.amount, `day ${seed}, ${line.label}`);
        for (const highlight of result.highlights) inFives(highlight.money, `day ${seed}, ${highlight.title}`);
      }
    }
  });
});

describe('an offer', () => {
  it('goes up and down in fives, and rounds anything else', () => {
    const run = booking();
    const offer = firstOffer(run);
    offer.ask = 30;
    perform(run, { type: 'select', key: offer.key });
    for (const [asked, given] of [[35, 35], [33, 35], [22, 20], [0, 5], [-40, 5], [500, 60]] as const) {
      perform(run, { type: 'bid', amount: asked });
      expect(run.market.amount).toBe(given);
    }
  });

  it('takes a third off thirty and asks for twenty', () => {
    const run = booking({ loadout: everything });
    const offer = firstOffer(run);
    offer.ask = 30;
    perform(run, { type: 'select', key: offer.key });
    perform(run, { type: 'ability', ability: 'voucher' });
    expect(priceOf(offer)).toBe(20);
  });

  /** Books this one for this much, and gets there without anything happening. */
  function there(run: Run, offer: Offer, amount: number): void {
    perform(run, { type: 'select', key: offer.key });
    perform(run, { type: 'bid', amount });
    perform(run, { type: 'offer' });
    if (run.market.bid) run.market.bid.chance = 1;
    until(run, () => run.phase === 'pickup');
    if (run.ride) run.ride.pickup.cancelAt = null;
    until(run, () => run.phase === 'ride');
    if (run.ride) run.ride.stops = [];
    until(run, () => run.phase === 'results');
  }

  it('leaves you with what it said it would, on time or late', () => {
    for (const [late, loadout] of [[false, everything], [true, everything], [true, loadoutFor(newSave())]] as const) {
      for (const amount of [15, 25, 35]) {
        const run = booking({ loadout });
        const offer = firstOffer(run);
        // Nobody who gives any of it back out of kindness.
        Object.assign(offer, { driver: 'doris', ask: 25, left: 60, stay: 60 });
        if (late) run.clock += outlookFor(run, offer, amount).spare + 2;
        const was = run.money;
        const guess = outlookFor(run, offer, amount);
        expect(guess.spare < 0).toBe(late);
        expect(guess.money).toBe(was + guess.change);
        there(run, offer, amount);
        const [result] = run.results;
        expect(result?.onTime).toBe(!late);
        // It's a second or two later than they said, which can be one less lot of being early.
        const early = (result?.ledger ?? []).filter(({ kind }) => kind === 'early').reduce((sum, { amount: paid }) => sum + paid, 0);
        const slip = guess.early - early;
        expect([0, COIN]).toContain(slip);
        expect(run.money).toBe(guess.money - slip);
        // The answer takes a second or two, and nothing else does.
        expect(result?.arrivedAt ?? 0).toBeGreaterThanOrEqual(guess.arrival);
        expect((result?.arrivedAt ?? 0) - guess.arrival).toBeLessThan(1);
        const lines = result?.ledger ?? [];
        expect(lines.map((line) => line.kind)).toEqual(['fare', ...(late ? [...(loadout.excuse ? ['excused'] : []), ...(loadout.lateRefund > 0 ? ['refund'] : [])] : ['pay', ...(early > 0 ? ['early'] : [])])]);
        expect(lines.reduce((sum, line) => sum + line.amount, 0)).toBe(guess.change - slip);
      }
    }
  });
});
