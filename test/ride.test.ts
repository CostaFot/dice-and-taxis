import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CONDITION_LIST, CONDITIONS } from '../src/content/conditions.ts';
import { DRIVERS } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { FORMS } from '../src/content/powers.ts';
import { spotOn } from '../src/game/city.ts';
import { advance, perform } from '../src/game/engine.ts';
import { shareAt, timeAt } from '../src/game/pace.ts';
import { atWork, isTurn, movesNow, type Offered } from '../src/game/powers.ts';
import { loadoutFor, newSave } from '../src/game/progress.ts';
import { encounterWeight, oddsFor, told } from '../src/game/ride.ts';
import { untilNext } from '../src/game/time.ts';
import { reaches } from '../src/game/trouble.ts';
import { CLOCK, LULL } from '../src/game/tuning.ts';
import type { ActiveCondition, ActiveEncounter, Ride, Run } from '../src/game/types.ts';
import { turnsAfter } from '../src/sound/cues.ts';
import { meet, riding, until } from './helpers.ts';

describe('encounters', () => {
  it('stop the clock while the player reads', () => {
    const run = riding('doris');
    meet(run, 'roadworks');
    const { clock } = run;
    advance(run, 60);
    expect(run.clock).toBe(clock);
    expect(run.encounter?.stage).toBe('setup');
  });

  it('wait to be rolled, even when there is nothing to decide', () => {
    const run = riding('gloria');
    meet(run, 'geese');
    advance(run, 60);
    expect(run.encounter?.stage).toBe('setup');
    perform(run, { type: 'choose', choice: 0 });
    until(run, () => run.encounter?.stage === 'result', 60);
    expect(run.encounter?.roll?.dice).toHaveLength(2);
  });

  it('skip the dice when the player takes the certain option', () => {
    const run = riding('gloria');
    meet(run, 'roadworks');
    perform(run, { type: 'choose', choice: 1 });
    expect(run.encounter?.stage).toBe('result');
    expect(run.encounter?.roll).toBeNull();
    const { clock } = run;
    perform(run, { type: 'continue' });
    expect(run.clock).toBe(clock + 4);
  });

  it('add up: dice plus every step is the total', () => {
    for (let seed = 1; seed < 80; seed++) {
      const run = riding('kev', { seed, conditions: ['rain'] });
      meet(run, 'pulled-over', ['rain']);
      perform(run, { type: 'choose', choice: 0 });
      const roll = run.encounter?.roll;
      if (!roll) throw new Error('No roll');
      const dice = roll.kept.reduce((sum, i) => sum + (roll.dice[i] as number), 0);
      expect(roll.total).toBe(dice + roll.steps.reduce((sum, step) => sum + step.value, 0));
      expect(roll.steps.map((step) => step.label)).toEqual(['Driver skill', 'Speed demon', 'Summer Cloudburst']);
    }
  });

  it('let a trait overrule the dice, and give away the secret', () => {
    const run = riding('steve');
    meet(run, 'pulled-over');
    perform(run, { type: 'choose', choice: 0 });
    until(run, () => run.encounter?.stage === 'result', 60);
    expect(run.encounter).toMatchObject({ because: 'undercover', revealed: 'undercover', good: true });
    expect(run.known).toContain('steve');
  });

  it('cost Kev his speed once his nan’s had to come, and nobody else theirs', () => {
    const helped = (id: 'kev' | 'viola') => {
      for (let seed = 1; seed < 400; seed++) {
        const run = riding(id, { seed });
        meet(run, 'shortcut');
        perform(run, { type: 'choose', choice: 0 });
        until(run, () => run.encounter?.stage === 'result', 60);
        if (run.encounter?.roll?.band === 'disaster') return run;
      }
      throw new Error(`No disaster for ${id}`);
    };
    const speeds = (run: Run) => atWork(run, run.ride as Ride).reduce((all, { drive = 1 }) => all * drive, 1);
    for (const [id, times] of [['kev', 1 / 0.75], ['viola', 1]] as const) {
      const run = helped(id);
      expect(run.encounter).toMatchObject({ good: true, outcome: { minutes: 1 } });
      const { left } = run.ride as Ride;
      const before = speeds(run);
      perform(run, { type: 'continue' });
      expect(run.ride?.left, id).toBeCloseTo(left * times);
      expect(speeds(run), id).toBeCloseTo(before * times);
    }
  });

  it('have no middle ground for a GPS hater', () => {
    const bands = new Set<string | undefined>();
    for (let seed = 1; seed < 120; seed++) {
      const run = riding('norman', { seed });
      meet(run, 'shortcut');
      perform(run, { type: 'choose', choice: 0 });
      bands.add(run.encounter?.roll?.band);
    }
    expect([...bands].sort()).toEqual(['brilliant', 'disaster']);
  });

  it('only show odds the player could know', () => {
    const run = riding('doris');
    meet(run, 'pulled-over');
    expect(oddsFor(run, 0).trait).toBeNull();
    run.known.push('doris');
    expect(oddsFor(run, 0)).toMatchObject({ trait: 'getaway', good: 1 });
  });

  it('can be rolled again once, by shouting', () => {
    const run = riding('gloria', { loadout: { ...loadoutFor(newSave()), abilities: ['backseat'] } });
    meet(run, 'roadworks');
    perform(run, { type: 'choose', choice: 0 });
    until(run, () => run.encounter?.stage === 'result', 60);
    perform(run, { type: 'ability', ability: 'backseat' });
    expect(run.encounter?.stage).toBe('rolling');
    expect(run.ride?.shouted).toBe(true);
    until(run, () => run.encounter?.stage === 'result', 60);
    run.cooldowns.backseat = 0;
    perform(run, { type: 'ability', ability: 'backseat' });
    expect(run.encounter?.stage).toBe('result');
  });
});

describe('refunds', () => {
  it('never come to more than the fare, and never give time back', () => {
    const run = riding('gloria');
    const { fare } = run.ride as Ride;
    const { money } = run;
    for (const id of ['celebrity', 'theory', 'stranger']) {
      meet(run, id);
      if (!run.encounter) throw new Error('No encounter');
      run.encounter.stage = 'result';
      run.encounter.outcome = { text: '', news: '', refund: 1 };
      const { clock } = run;
      perform(run, { type: 'continue' });
      expect(run.clock).toBe(clock);
    }
    expect(run.money).toBe(money + fare);
  });

  it('come in full when the driver cancels', () => {
    const run = riding('barry');
    run.phase = 'pickup';
    if (run.ride) Object.assign(run.ride.pickup, { left: 3, total: 4, cancelAt: 0.5 });
    const { money } = run;
    const { fare } = run.ride as Ride;
    until(run, () => run.phase === 'cancelled', 60);
    expect(run.money).toBe(money + fare);
    perform(run, { type: 'continue' });
    expect(run.phase).toBe('booking');
  });

  it('leave you on foot with the same deadline after a breakdown', () => {
    const run = riding('gloria');
    until(run, () => (run.ride?.done ?? 1) > 0.1 || run.phase === 'encounter');
    const { deadline, from } = run.journey;
    meet(run, 'engine');
    if (!run.encounter) throw new Error('No encounter');
    if (run.ride) run.ride.done = 0.6;
    run.encounter.stage = 'result';
    run.encounter.outcome = { text: '', news: '', stranded: true, refund: 1 };
    perform(run, { type: 'continue' });
    expect(run.phase).toBe('booking');
    expect(run.journey.deadline).toBe(deadline);
    expect(run.journey.from).not.toBe(from);
  });
});

describe('the car', () => {
  /** Setting off through a parade, with nothing to stop for. */
  const throughIt = () => {
    const run = riding('gloria', { conditions: ['festival'] });
    const ride = run.ride as Ride;
    ride.stops = [];
    delete ride.catches;
    return { run, ride };
  };

  it('is slower where the road is, and gets there when it would have anyway', () => {
    const { run, ride } = throughIt();
    const [clock, minutes] = [run.clock, ride.left];
    const speeds: Record<'through' | 'clear', number[]> = { through: [], clear: [] };
    while (run.phase === 'ride' && ride.left > 0.5) {
      const [before, where] = [ride.done, reaches(run.conditions[0] as ActiveCondition, spotOn(ride.route, ride.done)) ? 'through' : 'clear'] as const;
      advance(run, 0.05);
      speeds[where].push(ride.done - before);
    }
    const usual = (all: number[]) => all.sort((a, b) => a - b)[Math.floor(all.length / 2)] as number;
    expect(speeds.through.length).toBeGreaterThan(5);
    expect(speeds.clear.length).toBeGreaterThan(5);
    expect(usual(speeds.clear) / usual(speeds.through)).toBeCloseTo(CONDITIONS.festival.traffic as number, 1);
    until(run, () => run.phase !== 'ride');
    expect(run.clock).toBeCloseTo(clock + minutes, 5);
  });

  it('gets to the next stop when it says it will', () => {
    for (const stop of [0.2, 0.5, 0.8]) {
      const { run, ride } = throughIt();
      ride.stops = [stop];
      const seconds = untilNext(run, ride);
      advance(run, seconds - 0.1);
      expect(run.phase).toBe('ride');
      advance(run, 0.2);
      expect(ride.stops).toHaveLength(0);
    }
  });

  /** Something's just been dealt with, and it saved this many minutes. */
  const after = (saved: number, stops: number[] = []) => {
    const { run, ride } = throughIt();
    meet(run, 'geese');
    ride.stops = stops;
    const active = run.encounter as ActiveEncounter;
    Object.assign(active, { stage: 'result', outcome: { text: '', minutes: -saved } });
    perform(run, { type: 'continue' });
    return { run, ride };
  };
  /** Seconds until something else happens. */
  const wait = (run: Run): number => {
    let seconds = 0;
    for (; run.phase === 'ride'; seconds += 0.1) advance(run, 0.1);
    return seconds;
  };

  it('gives you time to see what came of something, and still gets there on the same minute', () => {
    for (const [saved, stops] of [[99, []], [99, [0.5]], [0, [0.13]]] as const) {
      const { run, ride } = after(saved, [...stops]);
      const [clock, minutes] = [run.clock, ride.left];
      expect(untilNext(run, ride)).toBeCloseTo(LULL.least);
      expect(wait(run)).toBeCloseTo(LULL.least, 0);
      if (stops.length === 0) expect(run.clock).toBeCloseTo(clock + minutes, 5);
      else expect(run.clock).toBeLessThan(clock + minutes);
    }
  });

  it('always gets there, a phone’s frame at a time', () => {
    // Steps of a tenth of a second never found this. One in seven of these used to freeze for good (COS-661).
    for (let seed = 1; seed <= 20; seed++) {
      const start = riding('gloria', { seed, conditions: [], firstDay: false });
      const { left } = start.ride as Ride;
      for (let i = 0; i < 25; i++) {
        const run = structuredClone(start);
        const done = 0.5 + i * 0.0193;
        const ride = Object.assign(run.ride as Ride, { stops: [], done, left: Math.min(2, left * (1 - done) * 0.05 * (1 + (i % 7))), lull: LULL.least });
        const minute = run.clock + ride.left;
        // It says when each frame was in tenths of a millisecond, so they're 16.6 or 16.7 apart.
        let now = 1000 + i * 0.3;
        for (let frame = 0; run.phase === 'ride' && frame < 400; frame++) {
          const last = now;
          now = Math.round((now + ((frame + i) % 3 ? 16.7 : 16.6)) * 10) / 10;
          advance(run, (now - last) / 1000);
        }
        expect(run.phase, `${seed}, ${i}`).toBe('results');
        expect(run.clock).toBeCloseTo(minute, 5);
      }
    }
  });

  it('only takes its time when there’s hardly any road', () => {
    const { run, ride } = after(0);
    const [seconds, clock] = [ride.left / CLOCK.driving, run.clock];
    expect(seconds).toBeGreaterThan(LULL.turning);
    expect(untilNext(run, ride)).toBeCloseTo(seconds);
    advance(run, 1);
    expect(run.clock).toBeCloseTo(clock + CLOCK.driving);
  });

  it('waits for somebody who’s turning into something, until its name’s been and gone', () => {
    const run = riding('gearshift');
    const ride = run.ride as Ride;
    ride.stops = [];
    ride.left = 0.4;
    const turns = movesNow(run).find(({ move, why }) => !why && move.form && isTurn(FORMS[move.form]));
    expect(turns).toBeTruthy();
    perform(run, { type: 'move', move: (turns as Offered).move.id });
    expect(ride.lull).toBe(LULL.turning);
    expect(wait(run)).toBeCloseTo(LULL.turning, 0);
    // What the styles have it on the screen for, after the wait there is before it.
    const styles = readFileSync(new URL('../src/styles/power.css', import.meta.url), 'utf8');
    const shows = Number(/turn-gone 0\.01s calc\(var\(--turn\) \+ ([\d.]+)s\)/.exec(styles)?.[1]);
    for (const form of Object.values(FORMS)) if (isTurn(form)) expect(turnsAfter(form) + shows).toBeLessThanOrEqual(LULL.turning + 1e-9);
  });

  it('knows the time by the road, and the road by the time', () => {
    const legs = [{ length: 100, minutes: 2 }, { length: 0, minutes: 0 }, { length: 50, minutes: 6 }, { length: 50, minutes: 2 }];
    expect(timeAt(legs, 0.5)).toBeCloseTo(0.2);
    expect(shareAt(legs, 0.5)).toBeCloseTo(0.625);
    for (const share of [0, 0.1, 0.5, 0.7, 0.99, 1]) expect(shareAt(legs, timeAt(legs, share))).toBeCloseTo(share);
    const even = legs.map(({ length }) => ({ length, minutes: length * 3 }));
    for (const share of [0, 0.3, 1]) expect(timeAt(even, share)).toBeCloseTo(share);
    expect(timeAt([], 0.4)).toBe(0.4);
  });
});

describe('where you are', () => {
  it('decides which local encounters can happen', () => {
    const oneWay = ENCOUNTERS.find((item) => item.id === 'one-way');
    if (!oneWay) throw new Error('Gone');
    const run = riding('gloria');
    const ride = run.ride as Ride;
    for (let done = 0; done <= 1; done += 0.05) {
      ride.done = done;
      const inOldToll = spotOn(ride.route, done).district === 'oldToll';
      expect(encounterWeight(run, ride, oneWay) > 0).toBe(inOldToll);
    }
  });

  it('would rather tell a new joke, and then the one it told longest ago', () => {
    const geese = ENCOUNTERS.find((item) => item.id === 'geese');
    if (!geese) throw new Error('Gone');
    const weigh = (heard: string[]) => {
      const run = riding('gloria', { heard });
      return encounterWeight(run, run.ride as Ride, geese);
    };
    const [never, longAgo, lately] = [weigh(['toll', 'engine']), weigh(['geese', 'toll', 'engine']), weigh(['toll', 'engine', 'geese'])];
    expect(never).toBeGreaterThan(longAgo as number);
    expect(longAgo).toBeGreaterThan(lately as number);
    expect(lately).toBeGreaterThan(0);
  });

  it('lets the city change how an encounter is told', () => {
    const arrow = ENCOUNTERS.find((item) => item.id === 'arrow');
    if (!arrow) throw new Error('Gone');
    expect(told(arrow, ['zombies']).setup).toMatch(/not a dog/);
    expect(told(arrow, ['rain']).setup).toBe(arrow.setup);
    expect(told(arrow, ['zombies']).outcomes.fine).toBe(arrow.outcomes.fine);
  });

  it('gives every encounter somebody it can happen to', () => {
    const conditions = ['rain', 'fog', 'festival', 'derby', 'strike', 'zombies', 'aliens', 'deepOne'] as const;
    const possible = new Set<string>();
    const look = (run: Run) => {
      const ride = run.ride as Ride;
      for (let done = 0; done <= 1; done += 0.1) {
        ride.done = done;
        for (const item of ENCOUNTERS) if (encounterWeight(run, ride, item) > 0) possible.add(item.id);
      }
    };
    for (const { id, city } of DRIVERS) for (let seed = 1; seed < 12; seed++) look(riding(id, { seed, city, conditions }));
    // One at a time, because these get in each other's way.
    for (const { id, city } of CONDITION_LIST) for (let seed = 1; seed < 9; seed++) look(riding('gloria', { seed, city, conditions: [id] }));
    // These need somewhere the first journey never goes near, somebody who's owed a favour, or somebody who's after you.
    const elsewhere = ['baggage', 'gull', 'tentacle', 'fans', 'away-end', 'acquired', 'the-fountain', 'favour', 'inspector', 'the-tide-is-early', 'the-other-half', 'before-you-were-born'];
    // And the ones that come back, which have `comebacks.test.ts`.
    elsewhere.push(...ENCOUNTERS.flatMap((item) => (item.recalls ? [item.id] : [])));
    expect(ENCOUNTERS.map((item) => item.id).filter((id) => !possible.has(id) && !elsewhere.includes(id))).toEqual([]);
  });
});
