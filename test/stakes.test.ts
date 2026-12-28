import { afterEach, describe, expect, it } from 'vitest';
import { DRIVERS, driver } from '../src/content/drivers.ts';
import { encounter, ENCOUNTERS } from '../src/content/encounters.ts';
import { TRAITS } from '../src/content/traits.ts';
import { refundOf } from '../src/game/money.ts';
import { advanceEncounter, canChoose, choose, closeEncounter, oddsFor, refusalOf } from '../src/game/ride.ts';
import { isForegone, type Range, type Stakes, stakesFor } from '../src/game/stakes.ts';
import { FAMILIAR, START_MONEY } from '../src/game/tuning.ts';
import type { Band, DriverId, Effects, Encounter, Outcome, Run } from '../src/game/types.ts';
import { meet, riding } from './helpers.ts';

// Steve stands in for a plain driver here, so writing his rides up comes off him.
delete TRAITS.normal.minutes;

/** Everybody who could turn up in one of these. */
const castOf = ({ onlyTrait, not }: Encounter) =>
  DRIVERS.filter((d) => !not?.includes(d.id) && (!onlyTrait || [...d.traits, d.hidden].includes(onlyTrait)));

/** On the road with somebody the player knows everything about, unless it says otherwise. */
function aboard(id: DriverId, known = true): Run {
  const run = riding(id, { seed: 3 });
  run.known = known ? [id] : [];
  run.trips = known ? { [id]: FAMILIAR.talent } : {};
  return run;
}

/** What the driver's meter says. */
const gauge = ({ ride }: Run): number => ride?.gauge ?? 0;

const within = (amount: number, [least, most]: Range) => amount >= least && amount <= most;

/** Takes every option there is with this driver, over and over, and checks that each button called it. */
function check(run: Run, what = ''): void {
  const { ride } = run;
  if (!ride) throw new Error('Nobody driving');
  const known = [...run.known];
  const foresight = ride.driver === 'steve' && TRAITS.normal.foresight;
  for (const item of ENCOUNTERS.filter((each) => castOf(each).includes(driver(ride.driver)))) {
    for (const choice of item.choices ? item.choices.keys() : [null]) {
      const where = `${what || ride.driver}, ${item.id}, option ${choice}`;
      const seen = new Set<string>();
      let said: Stakes | null = null;
      let odds = 0;
      for (let throws = 0; throws < 36; throws++) {
        Object.assign(run, { rng: throws * 7919, money: 500, known: [...known] });
        meet(run, item.id, item.needs?.slice());
        if (foresight && run.encounter) run.encounter.dice = [1 + (throws % 6), 1 + (Math.floor(throws / 6) % 6)];
        if (choice !== null && refusalOf(run, choice)) continue;
        // It only depends on the dice for somebody who's seen them.
        if (!said || foresight) {
          said = stakesFor(run, choice);
          odds = oddsFor(run, choice).good;
        }
        choose(run, choice ?? 0);
        if (!said) throw new Error(`Nothing to say about it: ${where}`);
        expect(run.money - 500, `${where}, up front`).toBe(said.first.money + 0);
        if (run.encounter?.stage === 'rolling') advanceEncounter(run, 60);
        const { outcome, good, extras = [] } = run.encounter ?? {};
        if (!outcome) throw new Error(`Nothing happened: ${where}`);
        const { minutes = 0, money = 0, refund = 0, stranded = false } = outcome;
        const stake = good ? said.well : said.badly;
        seen.add(good ? 'well' : 'badly');
        expect(stake, `${where} went ${good ? 'well' : 'badly'}, and the button said it couldn’t`).not.toBeNull();
        if (!stake) continue;
        if (stranded) {
          expect(stake.onFoot, where).not.toBe('never');
          continue;
        }
        expect(stake.onFoot, where).not.toBe('surely');
        expect(within(minutes - said.first.minutes, stake.minutes), `${where}: ${minutes} minutes`).toBe(true);
        const back = refundOf(ride, refund);
        const all = extras.reduce((sum, { amount }) => sum + amount, money + back);
        expect(within(all, stake.money), `${where}: ƒ${all}`).toBe(true);
      }
      // And it doesn't promise anything that can't happen. The long shots take more throws than this.
      const certain = choice !== null && item.choices?.[choice]?.certain;
      if (!certain && !foresight && odds > 0.15 && odds < 0.85) expect(seen.size, where).toBe(2);
    }
  }
}

describe('what a button says', () => {
  it('is what can happen, for every option with every driver', () => {
    for (const d of DRIVERS) check(aboard(d.id));
  });

  /** Everything a trait can do, lent to Steve one at a time. He's normal, so nothing else gets in the way. */
  const DOES: Record<string, Effects> = {
    'halves lost time': { minutes: { lost: 0.5 } },
    'loses more time': { minutes: { lost: 1.5, stop: 1, good: -2 } },
    'takes his time': { minutes: { stop: 2 } },
    'hurries after a good one': { minutes: { good: -2 } },
    'pays and charges': { tips: { good: 5, bad: -10, label: 'Tips' } },
    'charges by the stop': { stops: { money: -5, label: 'Stopping' }, overtime: 5 },
    'doubles what it costs': { charges: 2 },
    'halves what it costs': { charges: 0.5 },
    'softens disasters': { softens: true },
    'shrugs it off': { shrugs: { chance: 0.4, text: 'Fine.', news: 'Fine', missed: 'Not fine.' } },
    'has whims': { whim: [-4, 0, 4] },
    'has no middle': { extremes: ['traffic', 'police', 'opportunity', 'route'] },
    'is better at it': { bestOfThree: true, when: { always: 2 } },
    'won’t hear of it': { refuses: true },
    'has seen it': { foresight: true },
    'has seen it, and shrugs': { foresight: true, shrugs: { chance: 0.4, text: 'Fine.', news: 'Fine', missed: 'Not fine.' }, softens: ['traffic'] },
  };
  const NORMAL = { ...TRAITS.normal };
  const lend = (effects: Effects) => {
    for (const key of Object.keys(TRAITS.normal)) Reflect.deleteProperty(TRAITS.normal, key);
    Object.assign(TRAITS.normal, NORMAL, effects);
  };
  afterEach(() => lend({}));

  it.each(Object.entries(DOES))('still is when the driver %s', (what, effects) => {
    lend(effects);
    check(aboard('steve'), `Steve ${what}`);
    // Somebody who's seen how it ends doesn't keep anything back, even from a stranger.
    if (effects.foresight) check(aboard('steve', false), `a stranger who ${what}`);
  });

  it('is no more than you’ve got to lose', () => {
    for (const purse of [0, 5, 15]) {
      const run = aboard('doris');
      for (const item of ENCOUNTERS.filter((each) => castOf(each).includes(driver('doris')))) {
        for (const [choice, option] of (item.choices ?? []).entries()) {
          for (let throws = 0; throws < 24; throws++) {
            Object.assign(run, { rng: throws * 7919, money: purse });
            meet(run, item.id, item.needs?.slice());
            const said = stakesFor(run, choice);
            if (!said || !canChoose(run, option)) continue;
            choose(run, choice);
            if (run.encounter?.stage === 'rolling') advanceEncounter(run, 60);
            const stake = run.encounter?.good ? said.well : said.badly;
            if (!stake || run.encounter?.outcome?.stranded) continue;
            const after = structuredClone(run);
            closeEncounter(after);
            const change = after.money - purse - said.first.money;
            expect(within(change, stake.money), `${item.id}, option ${choice}, with ƒ${purse}: ƒ${change}`).toBe(true);
          }
        }
      }
    }
    // The troll wants ƒ10, and takes what there is.
    for (const [purse, takes] of [[0, 0], [5, -5], [40, -10]] as const) {
      const run = aboard('steve');
      meet(run, 'toll');
      run.money = purse;
      expect(stakesFor(run, 1)?.well?.money).toEqual([takes, takes]);
    }
  });

  it('includes the driver’s meter when that’s what the option is for, and leaves it out when it isn’t', () => {
    // A cake, with somebody who runs on cake.
    let moved = 0;
    for (const choice of [0, 1]) {
      for (let throws = 0; throws < 36; throws++) {
        const run = aboard('pompom');
        Object.assign(run, { rng: throws * 7919, money: 500 });
        if (run.ride) run.ride.gauge = 3;
        meet(run, 'the-cake');
        const said = stakesFor(run, choice);
        const { certain, outcomes } = encounter('the-cake').choices?.[choice] ?? {};
        const fills = [certain, ...Object.values(outcomes ?? (certain ? {} : encounter('the-cake').outcomes))].some((outcome) => outcome?.meter);
        choose(run, choice);
        if (run.encounter?.stage === 'rolling') advanceEncounter(run, 60);
        const stake = run.encounter?.good ? said?.well : said?.badly;
        if (run.encounter?.outcome?.stranded) continue;
        const before = gauge(run);
        closeEncounter(run);
        if (!fills) expect(stake?.meter).toBeUndefined();
        else {
          moved++;
          expect(within(gauge(run) - before, stake?.meter ?? [99, 99]), `${choice}: ${gauge(run) - before}`).toBe(true);
        }
      }
    }
    expect(moved).toBeGreaterThan(0);
    // Every stop makes them hungrier. That's on the meter already.
    const run = aboard('pompom');
    meet(run, 'geese');
    expect(stakesFor(run, 0)?.well?.meter).toBeUndefined();
  });

  it('counts what a driver does about it, once you know them', () => {
    const engine = aboard('voss');
    meet(engine, 'engine');
    expect(oddsFor(engine, 0).good).toBe(1);
    expect(stakesFor(engine, 0)?.badly).toBeNull();

    const kev = aboard('kev');
    meet(kev, 'shortcut');
    // His nan turns up for the first disaster, so the worst that's left is a rough one.
    expect(stakesFor(kev, 0)?.badly?.minutes).toEqual([6, 6]);
    if (kev.ride) kev.ride.saved = true;
    expect(stakesFor(kev, 0)?.badly?.minutes).toEqual([6, 10]);
  });

  it('is one button when a driver you know settles it whatever you press', () => {
    for (const [id, item, known, one] of [
      ['voss', 'arrow', false, true],
      ['kev', 'arrow', true, false],
      ['doris', 'toll', true, true],
      ['doris', 'toll', false, false],
      // Norman's different: it matters a lot what you say to him.
      ['norman', 'theory', true, false],
      ['tiny', 'road-rage', true, false],
    ] as const) {
      const run = aboard(id, known);
      meet(run, item);
      expect(isForegone(run), `${id}, ${item}, ${known ? 'known' : 'not known'}`).toBe(one);
    }
    // The one button does what the first one would have, so that can't cost anything up front.
    for (const { id, choices, specials = [] } of ENCOUNTERS) {
      if (!choices || !specials.some((special) => special.choice === undefined && !special.bands)) continue;
      expect([choices[0].cost ?? 0, choices[0].minutes ?? 0], id).toEqual([0, 0]);
    }
  });

  it('gives nothing away about a driver you don’t know', () => {
    for (const [known, minutes] of [[false, [0, 0]], [true, [1, 1]]] as const) {
      const run = aboard('steve', known);
      meet(run, 'briefcase');
      expect(stakesFor(run, 0)?.well?.minutes).toEqual(minutes);
      expect(stakesFor(run, 0)?.badly === null).toBe(known);
    }
  });
});

describe('an option you can’t take', () => {
  it('says why when it’s pressed, and does nothing else', () => {
    const run = aboard('doris');
    meet(run, 'pulled-over');
    run.money = 5;
    choose(run, 1);
    expect(run.notice?.text).toBe('That’s ƒ20. You’ve got ƒ5.');
    expect([run.money, run.encounter?.stage]).toEqual([5, 'setup']);
    choose(run, 0);
    expect([run.notice, run.encounter?.stage]).toEqual([null, 'rolling']);
  });

  it('says it’s the driver, when it is', () => {
    const { refuses } = TRAITS.normal;
    TRAITS.normal.refuses = true;
    const run = aboard('steve');
    meet(run, 'pulled-over');
    choose(run, 1);
    expect(run.notice?.text).toBe('Steve won’t hear of it.');
    expect(run.encounter?.stage).toBe('setup');
    if (refuses) TRAITS.normal.refuses = refuses;
    else delete TRAITS.normal.refuses;
  });
});

/**
 * How bad something is, in minutes. A minute's worth a twentieth of what you start with, a ride costs about half
 * of it, and being put out of the car costs about ten minutes, with the fare back or without.
 */
const badness = ({ minutes = 0, money = 0, refund = 0, stranded = false }: Partial<Outcome>): number =>
  stranded ? 10 : minutes - (money + refund * (START_MONEY / 2)) / (START_MONEY / 20);

describe('a gamble', () => {
  const gambles = ENCOUNTERS.flatMap((item) => {
    const [first, second] = item.choices ?? [];
    const [safe] = [first, second].filter((option) => option?.certain);
    const paid = safe?.certain ? badness({ ...safe.certain, money: (safe.certain.money ?? 0) - (safe.cost ?? 0) }) : null;
    return paid === null ? [] : [{ id: item.id, safe: paid, ...(first?.outcomes ?? item.outcomes), variants: item.variants }];
  });

  it.each(gambles)('that goes wrong costs more than playing safe: $id', ({ safe, disaster, rough, fine, brilliant, variants = [] }) => {
    expect(safe).toBeGreaterThanOrEqual(0);
    expect(safe, 'playing safe is only ever a modest cost').toBeLessThanOrEqual(6);
    for (const told of [{}, ...variants.map(({ outcomes = {} }) => outcomes)]) {
      const now: Record<Band, Outcome> = { disaster, rough, fine, brilliant, ...told };
      expect(badness(now.rough) - safe, 'rough').toBeGreaterThanOrEqual(2);
      expect(badness(now.disaster) - badness(now.rough), 'disaster').toBeGreaterThanOrEqual(2);
      expect(safe - badness(now.fine), 'fine').toBeGreaterThanOrEqual(2);
      expect(badness(now.fine) - badness(now.brilliant), 'brilliant').toBeGreaterThanOrEqual(1);
    }
  });

  it('is never up against one that’s better whatever happens', () => {
    for (const { id, outcomes, chases, choices = [] } of ENCOUNTERS) {
      const [a, b] = choices;
      if (!a || !b || a.certain || b.certain) continue;
      const up = [a, b].map((option) => ({ mod: option.mod ?? 0, price: badness({ minutes: option.minutes ?? 0, money: -(option.cost ?? 0) }) }));
      const [first, second] = up as [(typeof up)[0], (typeof up)[0]];
      if (second.mod !== first.mod) {
        // Better dice are paid for, at a bit more than a minute and a half for each one added. There's a lot more
        // riding on the inspector's: a quarter of an hour or a good day's pay, so each is worth over twice that.
        expect(second.price - first.price, id).toBeCloseTo((second.mod - first.mod) * (chases ? 15 / 4 : 5 / 3), 0);
        continue;
      }
      const gaps = (Object.keys(outcomes) as Band[]).map((band) => badness((a.outcomes ?? outcomes)[band]) - badness((b.outcomes ?? outcomes)[band]));
      expect(Math.max(...gaps), `the second is never better in ${id}`).toBeGreaterThan(0);
      expect(Math.min(...gaps), `the first is never better in ${id}`).toBeLessThan(0);
    }
  });
});
