import { describe, expect, it } from 'vitest';
import { DRIVERS } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { advanceEncounter, choose, oddsFor } from '../src/game/ride.ts';
import { isForegone, type Range, stakesFor } from '../src/game/stakes.ts';
import { START_MONEY } from '../src/game/tuning.ts';
import type { Band, DriverId, Encounter, Outcome, Run } from '../src/game/types.ts';
import { meet, riding } from './helpers.ts';

/** Everybody who could turn up in one of these. */
const castOf = ({ onlyTrait, not }: Encounter) =>
  DRIVERS.filter((d) => !not?.includes(d.id) && (!onlyTrait || [...d.traits, d.hidden].includes(onlyTrait)));

/** On the road with somebody the player knows everything about, unless it says otherwise. */
function aboard(id: DriverId, known = true): Run {
  const run = riding(id, { seed: 3 });
  run.known = known ? [id] : [];
  return run;
}

const within = (amount: number, [least, most]: Range) => amount >= least && amount <= most;

describe('what a button says', () => {
  it('is what can happen, for every option with every driver', () => {
    for (const d of DRIVERS) {
      const run = aboard(d.id);
      const { ride } = run;
      if (!ride) throw new Error('Nobody driving');
      for (const item of ENCOUNTERS.filter((each) => castOf(each).includes(d))) {
        for (const choice of item.choices ? item.choices.keys() : [null]) {
          const where = `${d.id}, ${item.id}, option ${choice}`;
          const seen = new Set<string>();
          for (let throws = 0; throws < 60; throws++) {
            Object.assign(run, { rng: throws * 7919, money: 500 });
            meet(run, item.id, item.needs?.slice());
            const said = stakesFor(run, choice);
            choose(run, choice ?? 0);
            if (run.encounter?.stage === 'rolling') advanceEncounter(run, 60);
            const { outcome, good } = run.encounter ?? {};
            if (!said || !outcome) throw new Error(`Nothing happened: ${where}`);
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
            const back = Math.min(Math.round(ride.fare * refund), ride.fare - ride.refunded);
            expect(within(money + back, stake.money), `${where}: ƒ${money + back}`).toBe(true);
          }
          // And it doesn't promise anything that can't. The long shots take more throws than this.
          const odds = oddsFor(run, choice).good;
          const certain = choice !== null && item.choices?.[choice]?.certain;
          if (!certain && odds > 0.1 && odds < 0.9) expect(seen.size, where).toBe(2);
        }
      }
    }
  }, 30_000);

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
    for (const { id, outcomes, choices = [] } of ENCOUNTERS) {
      const [a, b] = choices;
      if (!a || !b || a.certain || b.certain) continue;
      const up = [a, b].map((option) => ({ mod: option.mod ?? 0, price: badness({ minutes: option.minutes ?? 0, money: -(option.cost ?? 0) }) }));
      const [first, second] = up as [(typeof up)[0], (typeof up)[0]];
      if (second.mod !== first.mod) {
        // Better dice are paid for, at a bit more than a minute and a half for each one added.
        expect(second.price - first.price, id).toBeCloseTo((second.mod - first.mod) * (5 / 3), 0);
        continue;
      }
      const gaps = (Object.keys(outcomes) as Band[]).map((band) => badness((a.outcomes ?? outcomes)[band]) - badness((b.outcomes ?? outcomes)[band]));
      expect(Math.max(...gaps), `the second is never better in ${id}`).toBeGreaterThan(0);
      expect(Math.min(...gaps), `the first is never better in ${id}`).toBeLessThan(0);
    }
  });
});
