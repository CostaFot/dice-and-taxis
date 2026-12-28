import { afterEach, describe, expect, it } from 'vitest';
import { OPEN } from '../src/content/cities.ts';
import { driver } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { TRAITS } from '../src/content/traits.ts';
import { acceptChance, offerBy, rideMinutes } from '../src/game/booking.ts';
import { cityOf, nodeAt, stretches } from '../src/game/city.ts';
import { advance, perform } from '../src/game/engine.ts';
import { toFive } from '../src/game/money.ts';
import { costOf, oddsFor, refusalOf, sureOf } from '../src/game/ride.ts';
import { wayOf } from '../src/game/run.ts';
import { timeLeft } from '../src/game/time.ts';
import { JOURNEYS, MARKET, STARS } from '../src/game/tuning.ts';
import type { ActiveEncounter, ConditionId, DistrictId, Ride, Run, Stars, Trait } from '../src/game/types.ts';
import { booking, meet, newRun, riding, until } from './helpers.ts';

/**
 * What each of the things a trait can do does, one at a time. Steve lends us his: he's completely
 * normal, so nothing else gets in the way.
 */
// Writing his rides up is the one thing he does do, so that comes off first.
delete TRAITS.normal.minutes;
const NORMAL = { ...TRAITS.normal };

function give(effects: Partial<Trait>): void {
  take();
  Object.assign(TRAITS.normal, effects);
}

function take(): void {
  for (const key of Object.keys(TRAITS.normal)) delete (TRAITS.normal as unknown as Record<string, unknown>)[key];
  Object.assign(TRAITS.normal, NORMAL);
}

afterEach(take);

const { name } = NORMAL;

/** Steve, on the road, with one of these in front of him. */
function meeting(id: string, conditions: ConditionId[] = [], seed = 1): Run {
  const run = riding('steve', { seed, ...(conditions.length > 0 ? { conditions } : {}) });
  meet(run, id, conditions);
  return run;
}

const active = (run: Run): ActiveEncounter => {
  if (!run.encounter) throw new Error('No encounter');
  return run.encounter;
};

/** Takes an option with these dice. Two ones are a disaster, two sixes are brilliant. */
function take2(run: Run, choice: number, dice: number[]): ActiveEncounter {
  active(run).dice = dice;
  perform(run, { type: 'choose', choice });
  until(run, () => active(run).stage === 'result', 60);
  return active(run);
}

const added = (run: Run): number => {
  const { roll } = take2(run, 0, [3, 3]);
  return roll?.steps.find((step) => step.label === name)?.value ?? 0;
};

const [BAD, ROUGH, GOOD, BEST] = [[1, 1], [3, 3], [4, 4], [6, 6]];

describe('rolls', () => {
  it('change with the moment', () => {
    give({ when: { always: 1, first: 2, afterGood: 4, afterBad: 8, happening: 16, night: 32 } });
    expect(added(meeting('geese'))).toBe(3);
    expect(added(meeting('geese', ['rain']))).toBe(19);
    const later = (last: Ride['last']) => {
      const run = meeting('geese');
      if (run.ride) Object.assign(run.ride, { rolls: 1, last });
      return added(run);
    };
    expect(later('good')).toBe(5);
    expect(later('bad')).toBe(9);
    const dark = meeting('geese');
    dark.journey.night = true;
    expect(added(dark)).toBe(35);
  });

  it('change when there’s hardly any time left', () => {
    give({ when: { hurried: -2 } });
    const run = meeting('geese');
    expect(added(run)).toBe(0);
    const late = meeting('geese');
    late.clock += timeLeft(late).spare - 1;
    expect(added(late)).toBe(-2);
  });

  it('change with the district', () => {
    const run = meeting('geese');
    const ride = run.ride as Ride;
    const here = stretches(ride.route)[0]?.district as DistrictId;
    const elsewhere = cityOf('normal').plan.centres.map(({ id }) => id).find((id) => id !== here) as DistrictId;
    ride.done = 0;
    give({ places: { [here]: 2, [elsewhere]: 5 } });
    expect(added(run)).toBe(2);
  });

  it('get one of a few things added, and the odds know that', () => {
    give({ whim: [-2, 0, 3] });
    const seen = new Set<number>();
    for (let seed = 1; seed < 40; seed++) seen.add(added(meeting('geese', [], seed)));
    expect([...seen].sort((a, b) => a - b)).toEqual([-2, 0, 3]);
    // Two dice make 10, 8 or 5 this often.
    const [ten, eight, five] = [6 / 36, 15 / 36, 30 / 36];
    expect(oddsFor(meeting('geese'), null).good).toBeCloseTo((ten + eight + five) / 3);
  });

  it('don’t suffer from the city, if nothing bothers them', () => {
    const wet = meeting('roadworks', ['rain']);
    expect(take2(wet, 0, [3, 3]).roll?.steps.map((step) => step.label)).toContain('Summer Cloudburst');
    give({ unbothered: true });
    const calm = meeting('roadworks', ['rain']);
    expect(take2(calm, 0, [3, 3]).roll?.steps.map((step) => step.label)).not.toContain('Summer Cloudburst');
    // Good news is another matter.
    const festival = meeting('parade', ['festival']);
    expect(take2(festival, 0, [3, 3]).roll?.steps.map((step) => step.label)).toContain('Festival of Lids');
  });

  it('that would be disasters are only rough', () => {
    const plain = ENCOUNTERS.find(({ id }) => id === 'geese');
    give({ softens: ['animal'] });
    const run = meeting('geese');
    const { outcome, because, good, went } = take2(run, 0, BAD as number[]);
    expect(outcome?.text).toBe(plain?.outcomes.rough.text);
    expect({ because, good, went }).toEqual({ because: 'normal', good: false, went: 'rough' });
    perform(run, { type: 'continue' });
    expect(run.ride?.disasters).toBe(0);
    give({ softens: ['police'] });
    expect(take2(meeting('geese'), 0, BAD as number[]).outcome?.text).toBe(plain?.outcomes.disaster.text);
  });

  it('that go badly sometimes come to nothing', () => {
    give({ shrugs: { chance: 1, text: '{driver} shrugs.', news: 'Man shrugs', missed: '' } });
    expect(take2(meeting('geese'), 0, BAD as number[])).toMatchObject({ good: true, because: 'normal', outcome: { text: 'Steve shrugs.', minutes: 0 } });
    give({ shrugs: { chance: 0, text: '', news: '', missed: '' } });
    expect(take2(meeting('geese'), 0, BAD as number[]).good).toBe(false);
  });
});

describe('somebody who has seen it already', () => {
  it('is right about every option', () => {
    give({ foresight: true });
    for (let seed = 1; seed < 60; seed++) {
      for (const choice of [0, 1]) {
        const run = riding('steve', { seed });
        if (run.ride) run.ride.stops = [run.ride.done];
        until(run, () => run.phase === 'encounter');
        const { id, dice } = active(run);
        expect(dice).toHaveLength(2);
        const item = ENCOUNTERS.find((each) => each.id === id);
        const option = item?.choices?.[choice];
        const { seen, trait } = oddsFor(run, item?.choices ? choice : null);
        if (option?.certain || trait) continue;
        perform(run, { type: 'choose', choice });
        until(run, () => active(run).stage === 'result', 60);
        if (item?.specials?.some((special) => special.trait === active(run).because)) continue;
        expect(active(run).roll?.dice).toEqual(dice);
        expect(active(run).went).toBe(seen);
      }
    }
  });
});

describe('options', () => {
  it('can be turned down, but never all of them', () => {
    give({ refuses: ['traffic'] });
    const run = meeting('roadworks');
    expect(refusalOf(run, 1)).toBe('normal');
    expect(refusalOf(run, 0)).toBeNull();
    perform(run, { type: 'choose', choice: 1 });
    expect(active(run).stage).toBe('setup');
    perform(run, { type: 'choose', choice: 0 });
    expect(active(run).stage).toBe('rolling');
    expect(refusalOf(meeting('geese'), 1)).toBeNull();
  });

  it('say what they’ll cost with this driver', () => {
    const [, safe] = ENCOUNTERS.find(({ id }) => id === 'roadworks')?.choices ?? [];
    if (!safe?.certain?.minutes) throw new Error('Gone');
    const run = meeting('roadworks');
    expect(sureOf(run, safe).minutes).toBe(safe.certain.minutes);
    give({ minutes: { lost: 1.5, stop: 1 } });
    const { minutes } = sureOf(run, safe);
    expect(minutes).toBe(Math.round(safe.certain.minutes * 1.5) + 1);
    perform(run, { type: 'choose', choice: 1 });
    expect(active(run).outcome?.minutes).toBe(minutes);
  });

  it('are cheaper with somebody who can haggle', () => {
    const [, bribe] = ENCOUNTERS.find(({ id }) => id === 'pulled-over')?.choices ?? [];
    if (!bribe?.cost) throw new Error('Gone');
    const run = meeting('pulled-over');
    give({ charges: 0.5 });
    expect(costOf(run, bribe)).toBe(toFive(bribe.cost / 2));
    const { money } = run;
    perform(run, { type: 'choose', choice: 1 });
    expect(run.money).toBe(money - toFive(bribe.cost / 2));
  });

  it('charge what it says on the button, in fives, however good at haggling they are', () => {
    for (const charges of [0.3, 0.5, 0.7, 1.5]) {
      give({ charges });
      for (const { id, choices = [] } of ENCOUNTERS) {
        for (const [i, option] of choices.entries()) {
          const run = meeting(id);
          run.money = 500;
          const { cost, money } = sureOf(run, option);
          expect(cost).toBe(toFive((option.cost ?? 0) * charges));
          perform(run, { type: 'choose', choice: i });
          expect(run.money).toBe(500 - cost);
          if (!option.certain || active(run).because) continue;
          expect(active(run).outcome?.money ?? 0).toBe(money);
          perform(run, { type: 'continue' });
          expect(run.money).toBe(500 - cost + money);
        }
      }
    }
  });
});

describe('minutes', () => {
  const lost = (effects: Partial<Trait>, dice: number[]) => {
    give(effects);
    return take2(meeting('geese'), 0, dice).outcome?.minutes as number;
  };

  it('are lost faster with some people, and slower with others', () => {
    const usual = lost({}, BAD as number[]);
    expect(usual).toBeGreaterThan(3);
    expect(lost({ minutes: { lost: 0.5 } }, BAD as number[])).toBe(Math.round(usual / 2));
    expect(lost({ minutes: { lost: 1.5 } }, BAD as number[])).toBe(Math.round(usual * 1.5));
  });

  it('come and go with every stop, or only the good ones', () => {
    const [bad, good] = [lost({}, BAD as number[]), lost({}, GOOD as number[])];
    expect(lost({ minutes: { stop: 1 } }, BAD as number[])).toBe(bad + 1);
    expect(lost({ minutes: { stop: 1 } }, GOOD as number[])).toBe(good + 1);
    expect(lost({ minutes: { good: -2 } }, BAD as number[])).toBe(bad);
    expect(lost({ minutes: { good: -2 } }, GOOD as number[])).toBe(good - 2);
  });
});

describe('money', () => {
  /** What's on the receipt after an encounter, besides what the encounter put there. */
  const receipt = (effects: Partial<Trait>, dice: number[], label: string) => {
    give(effects);
    const run = meeting('geese');
    take2(run, 0, dice);
    perform(run, { type: 'continue' });
    return run.ledger.find((line) => line.label === label)?.amount ?? 0;
  };

  it('turns up when things go well, or doesn’t', () => {
    expect(receipt({ tips: { good: 10, bad: -5, label: 'Tips' } }, GOOD as number[], 'Tips')).toBe(10);
    expect(receipt({ tips: { good: 10, bad: -5, label: 'Tips' } }, BAD as number[], 'Tips')).toBe(-5);
    expect(receipt({ tips: { good: 10, tags: ['police'], label: 'Tips' } }, GOOD as number[], 'Tips')).toBe(0);
  });

  it('comes or goes at every stop', () => {
    for (const dice of [BAD, ROUGH, GOOD, BEST]) expect(receipt({ stops: { money: 5, label: 'Views' } }, dice as number[], 'Views')).toBe(5);
  });

  it('goes by every five minutes, on overtime', () => {
    for (const [stop, amount] of [[-4, 0], [-3, -5], [1, -5], [2, -10]] as const) {
      // Geese on a bad day are eight minutes.
      expect(receipt({ overtime: 5, minutes: { stop } }, BAD as number[], 'Overtime')).toBe(amount);
    }
  });

  it('is waiting at the other end', () => {
    give({ bonus: { money: 15, label: 'Sponsor', text: 'A word from our sponsor.', news: '' } });
    const run = riding('steve');
    if (run.ride) run.ride.stops = [];
    until(run, () => run.phase === 'results');
    expect(run.ledger.find((line) => line.label === 'Sponsor')?.amount).toBe(15);
    expect(run.highlights.at(-1)?.text).toBe('A word from our sponsor.');
  });

  it('changes what they ask for', () => {
    const asks = (effects: Partial<Trait>, night = false) => {
      give(effects);
      const prices: number[] = [];
      for (let seed = 1; seed < 400; seed++) {
        const run = booking({ seed });
        if (night) {
          run.journey.night = true;
          run.market.refreshes = 0;
          perform(run, { type: 'refresh' });
        }
        prices.push(...run.market.slots.flatMap((offer) => (offer?.driver === 'steve' ? [offer.ask] : [])));
      }
      return prices.reduce((sum, price) => sum + price, 0) / prices.length;
    };
    const usual = asks({});
    expect(asks({ price: 0.5 }) / usual).toBeCloseTo(0.5, 1);
    expect(asks({ nightPrice: 0.5 }) / usual).toBeCloseTo(1, 5);
    expect(asks({ nightPrice: 0.5 }, true) / asks({}, true)).toBeCloseTo(0.5, 1);
  });
});

describe('the road', () => {
  it('is quicker in some districts than others', () => {
    const run = booking();
    const { route, minutes } = wayOf(run.journey);
    const district = stretches(route)[0]?.district as DistrictId;
    const length = (all: boolean) => stretches(route).filter((s) => all || s.district === district).reduce((sum, s) => sum + s.road.length, 0);
    give({ pace: { [district]: 0.5 } });
    expect(rideMinutes(run, 'steve')).toBeCloseTo(minutes * (1 - 0.5 * (length(false) / length(true))));
  });

  it('is never slowed by the city, for some', () => {
    const run = booking({ conditions: ['fog'] });
    expect(rideMinutes(run, 'steve')).toBeCloseTo(wayOf(run.journey).minutes);
    give({ unbothered: true });
    expect(rideMinutes(run, 'steve')).toBeCloseTo(wayOf(run.journey).minutes / 1.15);
    // They'll still take any help that's going.
    const golden = booking({ conditions: ['golden'] });
    expect(rideMinutes(golden, 'steve')).toBeCloseTo(wayOf(golden.journey).minutes);
  });

  it('takes as long as it takes, for others', () => {
    give({ wander: [0.6, 1.2] });
    const shares: number[] = [];
    for (let seed = 1; seed < 80; seed++) {
      const run = booking({ seed });
      const offer = run.market.slots.find((item) => item !== null);
      if (!offer) throw new Error('Nobody about');
      offer.driver = 'steve';
      perform(run, { type: 'select', key: offer.key });
      perform(run, { type: 'offer' });
      if (run.market.bid) run.market.bid.chance = 1;
      until(run, () => run.phase === 'pickup');
      shares.push((run.ride?.left ?? 0) / wayOf(run.journey).minutes);
      expect(rideMinutes(run, 'steve') / wayOf(run.journey).minutes).toBeCloseTo(0.9);
    }
    expect(Math.min(...shares)).toBeGreaterThan(0.6);
    expect(Math.min(...shares)).toBeLessThan(0.7);
    expect(Math.max(...shares)).toBeGreaterThan(1.1);
    expect(Math.max(...shares)).toBeLessThan(1.2);
  });

  it('has fewer things on it with somebody who doesn’t stop for them', () => {
    give({ avoids: { chance: 1, text: 'Something happened. {driver} wasn’t in.', missed: '' } });
    const run = riding('steve');
    until(run, () => run.phase === 'results');
    expect(run.highlights).toEqual([]);
    expect(run.seen).toEqual([]);
    give({ avoids: { chance: 0, text: '', missed: '' } });
    const other = riding('steve');
    until(other, () => other.phase !== 'ride');
    expect(other.phase).toBe('encounter');
  });
});

describe('the marketplace', () => {
  it('has the same mix of ratings in every city, however many drivers there are, and more of the best ones late in the day', () => {
    for (const city of OPEN) {
      for (const [index, when] of [[0, 0], [JOURNEYS - 1, 1]] as const) {
        const counts: Record<Stars, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        for (let seed = 1; seed < 700; seed++) {
          const run = newRun({ city, seed });
          run.index = index;
          run.journey.night = index > 0;
          perform(run, { type: 'start' });
          for (const offer of run.market.slots) if (offer) counts[driver(offer.driver).stars] += 1;
        }
        const total = STARS.reduce((sum, stars) => sum + counts[stars], 0);
        for (const stars of STARS) expect(counts[stars] / total, `${stars} stars in ${city}, journey ${index + 1}`).toBeCloseTo(MARKET.mix[stars][when] / 100, 1);
      }
    }
  });

  it('has fewer of four and five stars than of anything else, all day', () => {
    for (const when of [0, 1] as const) {
      const [one, two, three, four, five] = STARS.map((stars) => MARKET.mix[stars][when]) as [number, number, number, number, number];
      expect(one + two + three + four + five).toBe(100);
      expect(five).toBeLessThan(four);
      expect(four).toBeLessThan(Math.min(one, two, three));
    }
  });

  it('still takes an offer from anybody', () => {
    const run = booking();
    const offer = offerBy(run, run.market.slots[0]?.key ?? null);
    if (!offer) throw new Error('Nobody about');
    expect(acceptChance(run, offer, offer.ask)).toBeGreaterThan(0);
    expect(nodeAt(run.journey.from).district).toBeTruthy();
    advance(run, 0.1);
    expect(run.phase).toBe('booking');
  });
});
