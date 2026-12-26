import { describe, expect, it } from 'vitest';
import { CONDITION_LIST, CONDITIONS } from '../src/content/conditions.ts';
import { cityOf, findRoute, stretches } from '../src/game/city.ts';
import { advance, perform } from '../src/game/engine.ts';
import { toFive } from '../src/game/money.ts';
import { bank, journeysOn, levelFor, loadoutFor, milestoneOf, newSave, perkChoices, perksOwed, scoreRun, takePerk } from '../src/game/progress.ts';
import { endingOf, minutesFor, moveOn, nextConditions, nextUp, startRun, waysBetween } from '../src/game/run.ts';
import { isIn } from '../src/game/trouble.ts';
import { DETOUR, EXCUSE, JOURNEYS, levelCost, SCORE } from '../src/game/tuning.ts';
import { play, STYLES, type Style } from '../scripts/bot.ts';
import type { Band, DriverId, Highlight, JourneyResult, Ride, Run } from '../src/game/types.ts';
import { booking, fork, newRun, riding, until } from './helpers.ts';

const human = STYLES[0] as Style;
const city = cityOf('normal');
/** A trip across the middle. */
const across = { from: city.near(110, 330), to: city.near(740, 850) };

describe('a day', () => {
  it('plays out the same way every time from the same seed', () => {
    const days = [1, 2].map(() => {
      const run = startRun({ seed: 99, loadout: loadoutFor(newSave()) });
      play(run, human);
      return run;
    });
    expect(days[0]).toEqual(days[1]);
  });

  it('can be put away mid-ride and picked up again', () => {
    const run = startRun({ seed: 5, loadout: loadoutFor(newSave()) });
    perform(run, { type: 'start' });
    advance(run, 3);
    const copy = JSON.parse(JSON.stringify(run));
    play(run, human);
    play(copy, human);
    expect(copy).toEqual(run);
  });

  it('survives one missed appointment and ends on the second', () => {
    const run = booking();
    perform(run, { type: 'skip' });
    perform(run, { type: 'continue' });
    expect(run).toMatchObject({ phase: 'brief', index: 1, misses: 1 });
    perform(run, { type: 'start' });
    perform(run, { type: 'skip' });
    perform(run, { type: 'continue' });
    expect(run).toMatchObject({ phase: 'over', ending: 'late' });
  });

  it('pays half for a missed appointment with a really good excuse, and still ends on the second', () => {
    const run = booking({ loadout: loadoutFor({ ...newSave(), perks: { excuse: 1 } }) });
    const before = run.money;
    perform(run, { type: 'skip' });
    expect(run.money).toBe(before + toFive(run.journey.pay * EXCUSE));
    perform(run, { type: 'continue' });
    perform(run, { type: 'start' });
    perform(run, { type: 'skip' });
    perform(run, { type: 'continue' });
    expect(run).toMatchObject({ phase: 'over', ending: 'late' });
  });

  it('says which appointment is next without going to it', () => {
    for (let seed = 1; seed <= 40; seed++) {
      const run = booking({ seed });
      perform(run, { type: 'skip' });
      const before = structuredClone(run);
      const next = nextUp(run);
      expect(run).toEqual(before);
      perform(run, { type: 'continue' });
      expect(run.journey.appointment).toBe(next);
      perform(run, { type: 'start' });
      perform(run, { type: 'skip' });
      expect([nextUp(run), endingOf(run)]).toEqual([null, 'late']);
    }
  });

  it('ends when there is no money for any ride', () => {
    const run = booking();
    run.money = 3;
    advance(run, 0.1);
    expect(run.results[0]?.missed).toBe('broke');
    perform(run, { type: 'continue' });
    expect(run).toMatchObject({ phase: 'over', ending: 'broke' });
  });

  it('is over after two appointments for somebody’s first three days, and after five from then on', () => {
    let save = newSave();
    const lengths: number[] = [];
    for (let day = 1; day <= 5; day++) {
      const run = startRun({ seed: day, loadout: loadoutFor(save), journeys: journeysOn(save) });
      while (run.phase !== 'over') {
        // Everything gets there, so nothing else can end it.
        run.phase = 'results';
        run.results.push({ onTime: true, stars: 2, deadline: 9, arrivedAt: 1, appointment: run.journey.appointment, highlights: [], drivers: [], review: null } as unknown as JourneyResult);
        moveOn(run);
      }
      expect(run.ending).toBe('complete');
      expect(milestoneOf(run, { ...save, best: 1e6, editions: { normal: 1 } })).toBe(day <= 3 ? null : 'perfect');
      expect(scoreRun(run).lines.at(-1)).toMatchObject({ label: day <= 3 ? 'Didn’t miss any' : 'A perfect day', points: SCORE.complete });
      lengths.push(run.results.length);
      save = bank(save, run);
    }
    expect(lengths).toEqual([2, 2, 2, 5, 5]);
  });

  it('never leaves anybody in debt, however badly it goes', () => {
    for (let seed = 1; seed <= 150; seed++) {
      const run = startRun({ seed, loadout: loadoutFor(newSave()) });
      play(run, STYLES[seed % STYLES.length] as Style);
      expect(run.money).toBeGreaterThanOrEqual(0);
      expect(run.results.length).toBeLessThanOrEqual(JOURNEYS);
      const ledger = run.results.flatMap((result) => result.ledger).reduce((sum, line) => sum + line.amount, 0);
      expect(run.loadout.money + ledger).toBe(run.money);
    }
  });
});

describe('what the driver thinks of you', () => {
  const thing = (driver: DriverId, band: Band | null, good = false): Highlight => ({
    driver,
    title: 'Road rage',
    text: '',
    minutes: 0,
    money: 0,
    good,
    news: '',
    encounter: { id: 'road-rage', band, because: null, conditions: [] },
  });

  /** Gets there with Kev, with nothing else happening on the way. */
  const reviewAfter = (change: (run: Run, ride: Ride) => void) => {
    const run = riding('kev');
    const { ride } = run;
    if (!ride) throw new Error('No ride');
    ride.stops = [];
    ride.asked = ride.fare;
    change(run, ride);
    until(run, () => run.phase === 'results');
    return run.results[0]?.review;
  };

  it('is five stars when nothing went wrong, and there’s nothing to explain', () => {
    expect(reviewAfter((run) => run.highlights.push(thing('kev', 'fine', true)))).toMatchObject({ stars: 5, why: [], text: 'They didn’t scream until the bridge.' });
  });

  it('takes stars off for what went badly, and more for a disaster', () => {
    const review = reviewAfter((run) => run.highlights.push(thing('kev', 'rough'), thing('kev', 'disaster')));
    expect(review).toMatchObject({ stars: 2, text: 'They kept saying “slow down”. Rude.' });
    expect(review?.why?.map(({ stars }) => stars)).toEqual([-1, -2]);
  });

  it('doesn’t hold somebody else’s ride against you, or the long way round', () => {
    expect(reviewAfter((run) => run.highlights.push(thing('doris', 'disaster'), thing('kev', null)))).toMatchObject({ stars: 5, why: [] });
  });

  it('minds about haggling and shouting, and can be paid not to', () => {
    expect(reviewAfter((_, ride) => (ride.asked = ride.fare * 1.5))).toMatchObject({ stars: 4, why: [{ label: 'Haggling', stars: -1 }] });
    const paid = reviewAfter((_, ride) => {
      ride.shouted = true;
      ride.asked = ride.fare / 1.5;
    });
    expect(paid).toMatchObject({ stars: 5, why: [{ label: 'Shouting', stars: -1 }, { label: 'Paid extra', stars: 1 }] });
  });

  it('always adds up', () => {
    let seen = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const run = startRun({ seed, loadout: loadoutFor(newSave()) });
      play(run, STYLES[seed % STYLES.length] as Style);
      for (const { review } of run.results) {
        if (!review) continue;
        seen++;
        expect(review.stars).toBe(Math.max(1, Math.min(5, (review.why ?? []).reduce((sum, { stars }) => sum + stars, 5))));
      }
    }
    expect(seen).toBeGreaterThan(100);
  });
});

describe('city conditions', () => {
  it('never pile up', () => {
    const run = newRun({ seed: 3 });
    for (let i = 0; i < 20_000; i++) {
      run.conditions = nextConditions(run, false, across);
      expect(run.conditions.length).toBeLessThanOrEqual(2);
      const groups = run.conditions.map((item) => CONDITIONS[item.id].group);
      expect(new Set(groups).size).toBe(groups.length);
      if (groups.includes('strange')) expect(groups).toEqual(['strange']);
    }
  });

  it('know when it’s dark', () => {
    const run = newRun({ seed: 5 });
    const seen = [0, JOURNEYS - 1].map((index) => {
      run.index = index;
      const found = new Set<string>();
      for (let i = 0; i < 4000; i++) {
        run.conditions = i % 2 ? [] : [{ id: 'golden', left: 3, since: 0 }];
        for (const { id } of nextConditions(run, false, across)) found.add(id);
      }
      return found;
    });
    expect([seen[0]?.has('golden'), seen[0]?.has('schoolRun')]).toEqual([true, true]);
    expect([seen[1]?.has('golden'), seen[1]?.has('schoolRun')]).toEqual([false, false]);
  });

  it('turn up about as often as the brief asks', () => {
    const run = newRun({ seed: 11 });
    const started: Record<string, number> = {};
    const journeys = 20_000;
    for (let i = 0; i < journeys; i++) {
      run.conditions = [];
      for (const item of nextConditions(run, false, across)) {
        const { rarity } = CONDITIONS[item.id];
        started[rarity] = (started[rarity] ?? 0) + 1;
      }
    }
    const share = (rarity: string) => (started[rarity] ?? 0) / journeys;
    expect(share('common')).toBeGreaterThan(0.3);
    expect(share('common')).toBeLessThan(0.4);
    expect(share('uncommon')).toBeGreaterThan(0.1);
    expect(share('uncommon')).toBeLessThan(0.2);
    expect(share('rare')).toBeGreaterThan(0.02);
    expect(share('rare')).toBeLessThan(0.05);
    expect(share('legendary')).toBeGreaterThan(0.001);
    expect(share('legendary')).toBeLessThan(0.0055);
  });

  it('only slow the stretch of road they are on', () => {
    const route = findRoute(across.from, across.to);
    const derby = [{ id: 'derby' as const, left: 1, since: 0 }];
    const inside = stretches(route).filter((s) => CONDITIONS.derby.districts?.includes(s.district));
    const extra = (inside.reduce((sum, { road }) => sum + road.length, 0) / 100) * 2.3 * ((CONDITIONS.derby.traffic ?? 1) - 1);
    expect(inside.length).toBeGreaterThan(0);
    expect(minutesFor(route, derby) - minutesFor(route, [])).toBeCloseTo(extra);
  });

  it('only offer two ways when it’s a real choice, and one of them really goes round', () => {
    let offered = 0;
    let dodged = 0;
    for (const { id, sites } of CONDITION_LIST.filter((item) => item.city === 'normal' && (item.districts || item.sites))) {
      // Nobody gets asked about something that's shut, only about something slow.
      for (const site of (sites ?? [undefined]).flatMap((each, i) => (each?.slow ? [i] : each ? [] : [undefined]))) {
        const item = { id, left: 1, since: 0, ...(site !== undefined && { site }) };
        for (const from of city.corners.filter((_, i) => i % 9 === 0)) {
          for (const to of city.corners.filter((_, i) => i % 11 === 0)) {
            const { ways, event, avoided } = waysBetween(from.id, to.id, [item]);
            const [through, round] = ways;
            const inTrouble = (route: number[]) => stretches(route).filter((s) => isIn(item, s)).reduce((sum, { road }) => sum + road.length, 0);
            if (avoided) dodged += 1;
            expect(event !== undefined, 'two ways and something to choose about go together').toBe(ways.length === 2);
            if (!through || !round) continue;
            offered += 1;
            expect(event).toBe(id);
            expect(inTrouble(round.route)).toBeLessThan(inTrouble(through.route) * 0.6);
            // As the player sees them. The quiet way is never quicker as well, or there'd be nothing to decide.
            const longer = Math.round(round.minutes) - Math.round(through.minutes);
            expect(longer).toBeGreaterThanOrEqual(DETOUR.least);
            expect(longer).toBeLessThanOrEqual(DETOUR.most);
          }
        }
      }
    }
    expect(offered).toBeGreaterThan(20);
    expect(dodged).toBeGreaterThan(20);
  });

  it('don’t ask twice in a day, because there’s only one convention', () => {
    const run = fork();
    const { from, to, event } = run.journey;
    expect(event).toBe('pigeons');
    const after = waysBetween(from, to, run.conditions, ['keynote']);
    expect(after.ways).toHaveLength(1);
    expect(after.event).toBeUndefined();
  });

  it('leave the pigeons waiting for whoever goes through them, and nobody else', () => {
    for (const way of [0, 1]) {
      const seen = new Set<string>();
      const counts: number[] = [];
      for (let seed = 1; seed < 40; seed++) {
        const run = fork(seed);
        const most = run.journey.encounters;
        perform(run, { type: 'start', way });
        expect(run.phase).toBe('booking');
        const [offer] = run.market.slots;
        if (!offer) throw new Error('Nobody about');
        offer.driver = 'steve';
        perform(run, { type: 'select', key: offer.key });
        perform(run, { type: 'offer' });
        if (run.market.bid) run.market.bid.chance = 1;
        until(run, () => run.phase === 'pickup');
        if (run.ride) run.ride.pickup.cancelAt = null;
        until(run, () => run.phase === 'ride');
        const before = new Set(run.seen);
        counts.push(run.ride?.stops.length ?? 0);
        expect(run.ride?.stops.length).toBeLessThanOrEqual(way === 0 ? most : most - 1);
        while (run.phase !== 'results') {
          if (run.phase === 'encounter' && run.encounter) {
            // Nothing that happens gets in the way of the next thing.
            Object.assign(run.encounter, { stage: 'result', timer: 0, outcome: { text: '', news: '' } });
            perform(run, { type: 'continue' });
          }
          advance(run, 0.1);
        }
        const met = run.seen.filter((id) => !before.has(id));
        expect(met.includes('keynote'), `seed ${seed}, way ${way}`).toBe(way === 0);
        for (const id of met) seen.add(id);
      }
      expect(Math.min(...counts)).toBeGreaterThan(0);
      expect(seen.size).toBeGreaterThan(5);
    }
  });

  it('leave the first day of a new player’s life alone', () => {
    for (let seed = 1; seed < 200; seed++) expect(newRun({ seed }).conditions).toEqual([]);
  });
});

describe('getting better at it', () => {
  it('pays something for even the worst day', () => {
    const run = booking();
    perform(run, { type: 'skip' });
    perform(run, { type: 'continue' });
    perform(run, { type: 'start' });
    perform(run, { type: 'skip' });
    perform(run, { type: 'continue' });
    expect(scoreRun(run).total).toBeGreaterThan(0);
    expect(bank(newSave(), run)).toMatchObject({ days: 1, points: scoreRun(run).total });
  });

  it('remembers which encounters it has already told, latest last', () => {
    const run = booking();
    run.seen = ['geese', 'toll'];
    expect(bank({ ...newSave(), heard: ['toll', 'engine'] }, run).heard).toEqual(['engine', 'geese', 'toll']);
  });

  it('gives one perk per level, from the same three until one is picked', () => {
    let save = { ...newSave(), points: levelCost(1) + levelCost(2) };
    expect(levelFor(save.points).number).toBe(3);
    expect(perksOwed(save)).toBe(2);
    const choices = perkChoices(save);
    expect(perkChoices(save)).toEqual(choices);
    save = takePerk(save, (choices[0] as { id: Parameters<typeof takePerk>[1] }).id);
    expect(perksOwed(save)).toBe(1);
    expect(perksOwed(takePerk(save, (perkChoices(save)[0] as { id: Parameters<typeof takePerk>[1] }).id))).toBe(0);
  });

  it('refuses a perk that was not on offer', () => {
    const save = { ...newSave(), points: levelCost(1) };
    expect(takePerk(save, 'excuse')).toBe(save);
  });

  it('makes later days easier', () => {
    const finished = (loadout: ReturnType<typeof loadoutFor>) => {
      let count = 0;
      for (let seed = 1; seed <= 120; seed++) {
        const run = startRun({ seed, loadout });
        play(run, human);
        if (run.ending === 'complete') count += 1;
      }
      return count;
    };
    const fresh = finished(loadoutFor(newSave()));
    const seasoned = finished(loadoutFor({ ...newSave(), perks: { savings: 3, early: 3, voucher: 1, backseat: 1, handshake: 2 } }));
    expect(fresh).toBeLessThan(60);
    expect(seasoned).toBeGreaterThan(fresh);
  });
});
