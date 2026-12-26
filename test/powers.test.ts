import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { FORMS, MOVES, OWING, POWERS } from '../src/content/powers.ts';
import { rideMinutes } from '../src/game/booking.ts';
import { advance, perform } from '../src/game/engine.ts';
import { afterwards, atWork, gaugeOf, leftAs, lookOf, meterMove, movesNow, partedFrom, pleads, stateOf } from '../src/game/powers.ts';
import { oddsFor } from '../src/game/ride.ts';
import { wayOf } from '../src/game/run.ts';
import type { ActiveEncounter, Form, Meter, Move, MoveId, Power, Ride, Run } from '../src/game/types.ts';
import { called, meet, riding, until } from './helpers.ts';

/**
 * How meters, forms, moves and debts work, whoever has them. Steve lends us his again, with forms
 * and moves made up for the occasion, so tuning somebody real never breaks these.
 */
const kept = { forms: { ...FORMS }, moves: { ...MOVES } };

const form = (id: Form['id'], effects: Partial<Form> = {}): void => {
  FORMS[id] = { id, name: `Form ${id}`, does: '', trait: 'normal', ...effects };
};
const move = (id: MoveId, details: Partial<Move> = {}): void => {
  MOVES[id] = { id, label: `Move ${id}`, does: '', says: 'Right.', trait: 'normal', at: ['road', 'setup'], ...details };
};
const METER: Meter = { id: 'power', name: 'Steam', most: 6, start: 1, better: 'up', forms: [{ from: 0, form: 'calm' }, { from: 3, form: 'irritated' }] };
const give = (power: Partial<Power>): void => {
  POWERS.steve = { moves: [], ...power };
};

beforeEach(() => {
  form('calm');
  form('irritated', { when: { always: 2 }, drive: 0.5 });
});
afterEach(() => {
  Object.assign(FORMS, kept.forms);
  Object.assign(MOVES, kept.moves);
  delete POWERS.steve;
  delete OWING.steve;
});

const rideOf = (run: Run): Ride => {
  if (!run.ride) throw new Error('Not going anywhere');
  return run.ride;
};
const active = (run: Run): ActiveEncounter => {
  if (!run.encounter) throw new Error('No encounter');
  return run.encounter;
};
const offered = (run: Run): MoveId[] => movesNow(run).map((offer) => offer.move.id);

/** Has one of these go like this, up to where it says how it went. */
function stop(run: Run, dice: number[], id = 'geese'): void {
  meet(run, id);
  active(run).dice = dice;
  perform(run, { type: 'choose', choice: 0 });
  until(run, () => active(run).stage === 'result', 60);
}
/** The same, and carries on. */
function past(run: Run, dice: number[], id = 'geese'): void {
  stop(run, dice, id);
  perform(run, { type: 'continue' });
}

const BAD = [1, 1];
const GOOD = [4, 4];
const BEST = [6, 6];

describe('a meter', () => {
  it('goes up and down with how the stops go, and stays inside its ends', () => {
    give({ meter: { ...METER, adds: { stop: 1, good: 1, brilliant: 2, bad: -2, disaster: -1 } } });
    const run = riding('steve');
    expect(gaugeOf(run, rideOf(run))).toBe(1);
    past(run, GOOD);
    expect(gaugeOf(run, rideOf(run))).toBe(3);
    past(run, BEST);
    expect(gaugeOf(run, rideOf(run))).toBe(6);
    past(run, BAD);
    expect(gaugeOf(run, rideOf(run))).toBe(4);
    past(run, BAD);
    past(run, BAD);
    expect(gaugeOf(run, rideOf(run))).toBe(0);
  });

  it('only counts the stop when the player kept out of it', () => {
    give({ meter: { ...METER, adds: { stop: 1, good: 1, bad: -1 } } });
    const run = riding('steve');
    meet(run, 'roadworks');
    perform(run, { type: 'choose', choice: 1 });
    perform(run, { type: 'continue' });
    expect(gaugeOf(run, rideOf(run))).toBe(2);
  });

  it('turns them into something, which changes the roll, the picture and what’s left of the road', () => {
    give({ meter: { ...METER, adds: { good: 2 } } });
    const run = riding('steve');
    const ride = rideOf(run);
    expect(stateOf(run, ride)?.id).toBe('calm');
    expect(oddsFor(run, null)).toMatchObject({ good: 0 });
    stop(run, GOOD);
    expect(active(run).roll?.steps.map(({ label }) => label)).not.toContain('Form irritated');
    const { left } = ride;
    const minutes = active(run).outcome?.minutes ?? 0;
    perform(run, { type: 'continue' });
    expect(lookOf(run, ride)).toBe('irritated');
    expect(ride.left).toBeCloseTo((left + Math.min(0, minutes)) / 2);
    stop(run, GOOD);
    expect(active(run).roll?.steps).toContainEqual({ label: 'Form irritated', value: 2 });
  });

  it('starts again with the next ride, or waits to be picked up again', () => {
    for (const keeps of [false, true]) {
      give({ meter: { ...METER, keeps, adds: { good: 3 } } });
      const run = riding('steve');
      past(run, GOOD);
      const ride = rideOf(run);
      ride.stops = [];
      until(run, () => run.phase === 'results');
      expect(run.gauges?.steve).toBe(keeps ? 4 : undefined);
      const { minutes } = wayOf(run.journey);
      // Somebody who's still worked up gets there faster, and the marketplace knows.
      expect(rideMinutes(run, 'steve') / minutes).toBeCloseTo(keeps ? 0.5 : 1);
      // The list says so too, unless they're as they'd have been anyway.
      expect(leftAs(run, 'steve')?.id).toBe(keeps ? 'irritated' : undefined);
      if (run.gauges?.steve) run.gauges.steve = 2;
      expect(leftAs(run, 'steve')).toBeNull();
    }
  });

  it('is said to have moved by as much as it’s going to', () => {
    form('irritated', { meter: -1 });
    give({ meter: { ...METER, adds: { stop: 1, good: 1, brilliant: 9, bad: -9 } } });
    for (const dice of [GOOD, BEST, BAD]) {
      const run = riding('steve');
      const ride = rideOf(run);
      ride.gauge = 4;
      stop(run, dice);
      const by = meterMove(run, ride, { ...active(run), rolled: true });
      // What the gauge shows while they're reading about it, which mustn't move it early.
      const shown = gaugeOf(run, afterwards(run, ride));
      expect(gaugeOf(run, ride)).toBe(4);
      perform(run, { type: 'continue' });
      expect((gaugeOf(run, ride) ?? 0) - 4).toBe(by);
      expect(gaugeOf(run, ride)).toBe(shown);
    }
    const run = riding('gloria');
    expect(meterMove(run, rideOf(run), { good: true, went: 'fine', outcome: null, rolled: true })).toBeNull();
  });
});

describe('Hexa’s sulk', () => {
  it('comes after the first stop, and a deal or an ear rub gets rid of all of it', () => {
    const run = riding('hexa');
    const ride = rideOf(run);
    expect(stateOf(run, ride)?.id).toBe('purring');
    past(run, GOOD);
    expect(gaugeOf(run, ride)).toBe(2);
    expect(stateOf(run, ride)?.id).toBe('sulking');
    for (const id of POWERS.hexa?.moves ?? []) expect(MOVES[id].meter, id).toBe(-(POWERS.hexa?.meter?.most ?? 0));
  });

  it('carries on in a ride from when there was room for 3', () => {
    const run = riding('hexa');
    const ride = rideOf(run);
    ride.gauge = 3;
    expect(gaugeOf(run, ride)).toBe(2);
    expect(stateOf(run, ride)?.id).toBe('sulking');
    perform(run, { type: 'move', move: 'earRub' });
    expect(gaugeOf(run, ride)).toBe(0);
  });
});

describe('a stop without any dice in it', () => {
  it('only moves the meters that say so', () => {
    for (const undiced of [undefined, true] as const) {
      give({ meter: { ...METER, adds: { good: 1, bad: 2, disaster: 1 }, undiced } });
      const run = riding('steve');
      const how = (good: boolean, rolled: boolean) => meterMove(run, rideOf(run), { good, went: 'fine', outcome: null, rolled });
      expect([how(true, true), how(false, true)]).toEqual([1, 2]);
      expect([how(true, false), how(false, false)]).toEqual(undiced ? [1, 2] : [0, 0]);
    }
  });
});

describe('a move', () => {
  it('says what it costs, and costs that', () => {
    move('roast', { price: 5, minutes: 2, meter: 3, bill: { money: 10, label: 'Gravy' } });
    give({ meter: METER, moves: ['roast'] });
    const run = riding('steve');
    const ride = rideOf(run);
    const [offer] = movesNow(run);
    expect(offer?.costs).toEqual([
      { of: 'money', amount: -5 },
      { of: 'money', amount: -10, due: 'arrival' },
      { of: 'minutes', amount: -2 },
    ]);
    expect(offer?.gains).toEqual([{ of: 'meter', amount: 3, name: 'Steam' }]);

    const { money, clock } = run;
    perform(run, { type: 'move', move: 'roast' });
    expect(run.money).toBe(money - 5);
    expect(run.clock).toBe(clock + 2);
    expect(ride.gauge).toBe(4);
    expect(ride.says).toBe('Right.');
    ride.stops = [];
    until(run, () => run.phase === 'results');
    expect(run.ledger.find(({ label }) => label === 'Gravy')?.amount).toBe(-10);
  });

  it('only shows what it’ll really do to the meter', () => {
    move('roast', { meter: 9 });
    move('earth', { meter: -9 });
    give({ meter: METER, moves: ['roast', 'earth'] });
    const run = riding('steve');
    const [roast, earth] = movesNow(run);
    expect(roast?.gains).toEqual([{ of: 'meter', amount: 5, name: 'Steam' }]);
    expect(earth?.costs).toEqual([{ of: 'meter', amount: -1, name: 'Steam' }]);
    give({ meter: { ...METER, better: 'down', start: 0 }, moves: ['roast', 'earth'] });
    const other = riding('steve');
    expect(movesNow(other).map(({ gains, costs }) => [gains.length, costs.length])).toEqual([[0, 1], [0, 0]]);
  });

  it('takes nobody’s money when the meter can’t go any further', () => {
    move('roast', { price: 5, meter: 3 });
    move('earth', { price: 5, meter: -3 });
    move('bun', { price: 5, meter: 3, boost: { rolls: 1, effects: { when: { always: 1 } } } });
    give({ meter: METER, moves: ['roast', 'earth', 'bun'] });
    const run = riding('steve');
    const ride = rideOf(run);
    const why = () => movesNow(run).map((offer) => offer.why);
    expect(why()).toEqual([null, null, null]);
    // One step's still a step.
    ride.gauge = 5;
    expect(why()).toEqual([null, null, null]);
    ride.gauge = 6;
    // There's more to a bun than that.
    expect(why()).toEqual(['Steam’s already full', null, null]);
    const { money } = run;
    perform(run, { type: 'move', move: 'roast' });
    expect([run.money, ride.moves, ride.gauge]).toEqual([money, undefined, 6]);
    expect(run.notice).toMatchObject({ text: 'Steam’s already full.', tone: 'bad' });
    ride.gauge = 0;
    expect(why()).toEqual([null, 'Steam’s already at 0', null]);
  });

  it('isn’t billed for a ride that never got there', () => {
    move('roast', { bill: { money: 10, label: 'Gravy' } });
    give({ moves: ['roast'] });
    const run = riding('steve');
    perform(run, { type: 'move', move: 'roast' });
    stop(run, BAD);
    active(run).outcome = { text: '', news: '', stranded: true };
    perform(run, { type: 'continue' });
    expect(run.phase).toBe('booking');
    expect(run.ledger.find(({ label }) => label === 'Gravy')).toBeUndefined();
  });

  it('can’t be made without the money, the meter, the moment or anything left to use it on', () => {
    move('roast', { price: 5 });
    move('beyond', { from: 2, at: ['setup'], limit: 1 });
    give({ meter: METER, moves: ['roast', 'beyond'] });
    const run = riding('steve');
    const ride = rideOf(run);
    expect(offered(run)).toEqual(['roast']);
    run.money = 0;
    expect(movesNow(run)[0]?.why).toBe('You haven’t got ƒ5');
    // The button still takes a press, and says why not.
    perform(run, { type: 'move', move: 'roast' });
    expect(ride.moves).toBeUndefined();
    expect(run.notice).toMatchObject({ text: 'That’s ƒ5. You’ve got ƒ0.', tone: 'bad' });
    ride.gauge = 2;
    perform(run, { type: 'move', move: 'beyond' });
    expect(ride.moves).toBeUndefined();
    meet(run, 'geese');
    expect(offered(run)).toEqual(['roast', 'beyond']);
    perform(run, { type: 'move', move: 'beyond' });
    expect(offered(run)).toEqual(['roast']);
    active(run).dice = GOOD;
    perform(run, { type: 'choose', choice: 0 });
    expect(offered(run)).toEqual([]);
    until(run, () => active(run).stage === 'result', 60);
    expect(offered(run)).toEqual([]);
    perform(run, { type: 'continue' });
    expect(offered(run)).toEqual(['roast']);
    ride.stops = [];
    expect(offered(run)).toEqual([]);
  });

  it('works on as many rolls as it says, and looks like it until then', () => {
    form('beyondReason', { drive: 0.5 });
    move('beyond', { boost: { rolls: 1, effects: { when: { always: 6 } }, form: 'beyondReason' } });
    give({ meter: METER, moves: ['beyond'] });
    const run = riding('steve');
    const ride = rideOf(run);
    const { left } = ride;
    perform(run, { type: 'move', move: 'beyond' });
    expect(lookOf(run, ride)).toBe('beyondReason');
    expect(ride.left).toBeCloseTo(left / 2);
    stop(run, GOOD);
    expect(active(run).roll?.steps).toContainEqual({ label: 'Move beyond', value: 6 });
    perform(run, { type: 'continue' });
    expect(lookOf(run, ride)).toBe('calm');
    stop(run, GOOD);
    expect(active(run).roll?.steps.map(({ label }) => label)).not.toContain('Move beyond');
  });

  it('adds up when it’s made twice', () => {
    move('bun', { boost: { rolls: 1, effects: { when: { always: 1 } } }, surprises: [{ says: 'Ooh.', boost: { when: { always: 2 } } }] });
    give({ moves: ['bun'] });
    const run = riding('steve');
    perform(run, { type: 'move', move: 'bun' });
    expect(rideOf(run).says).toBe('Ooh.');
    perform(run, { type: 'move', move: 'bun' });
    stop(run, GOOD);
    expect(active(run).roll?.steps.filter(({ label }) => label === 'Move bun')).toEqual([{ label: 'Move bun', value: 6 }]);
  });

  it('can come with something nobody asked for', () => {
    move('cake', { surprises: [{ says: 'Money.', money: 15 }, { says: 'Minutes.', minutes: -2 }] });
    give({ moves: ['cake'] });
    const seen = new Set<string>();
    for (let seed = 1; seed < 20; seed++) {
      const run = riding('steve', { seed });
      const ride = rideOf(run);
      ride.left = 10;
      const { money } = run;
      perform(run, { type: 'move', move: 'cake' });
      seen.add(ride.says);
      if (ride.says === 'Money.') expect(run.money).toBe(money + 15);
      else expect(ride.left).toBeCloseTo(8);
    }
    expect([...seen].sort()).toEqual(['Minutes.', 'Money.']);
  });
});

describe('changing shape', () => {
  it('swaps one for another, unless they go together', () => {
    form('taxiMode');
    form('heavyMode', { drive: 2, mods: { animal: 4 } });
    move('toTaxi', { form: 'taxiMode' });
    move('toHeavy', { form: 'heavyMode' });
    give({ form: 'taxiMode', moves: ['toTaxi', 'toHeavy'] });
    const run = riding('steve');
    const ride = rideOf(run);
    expect(ride.forms).toEqual(['taxiMode']);
    expect(offered(run)).toEqual(['toHeavy']);
    const { left } = ride;
    perform(run, { type: 'move', move: 'toHeavy' });
    expect(ride.forms).toEqual(['heavyMode']);
    expect(ride.left).toBeCloseTo(left * 2);
    expect(offered(run)).toEqual(['toTaxi']);
    // It's still worth changing back with nothing left in the way.
    ride.stops = [];
    expect(offered(run)).toEqual(['toTaxi']);
    MOVES.toTaxi = { ...MOVES.toTaxi, also: true };
    perform(run, { type: 'move', move: 'toTaxi' });
    expect(ride.forms).toEqual(['heavyMode', 'taxiMode']);
    expect(lookOf(run, ride)).toBe('taxiMode');
  });

  it('can come first, and the clock waits for it', () => {
    form('mobility');
    move('mobility', { at: ['start', 'road'], form: 'mobility', also: true, meter: -1, late: { meter: -2, from: 3 } });
    move('defence', { at: ['start', 'road'], form: 'berserker', also: true, meter: -1, late: { meter: -2, from: 2 } });
    form('berserker');
    give({ meter: { ...METER, start: 3 }, moves: ['mobility', 'defence'], asks: { question: 'Which?', small: '' } });
    const run = called('steve');
    const ride = rideOf(run);
    expect(run.phase).toBe('pickup');
    const { clock } = run;
    for (let i = 0; i < 50; i++) advance(run, 0.1);
    expect(run.clock).toBe(clock);
    perform(run, { type: 'move', move: 'mobility' });
    expect(ride).toMatchObject({ asking: false, gauge: 2, forms: ['mobility'] });
    until(run, () => run.phase === 'ride');
    // Asking again on the way costs more.
    expect(movesNow(run).map((offer) => [offer.move.id, offer.costs])).toEqual([['defence', [{ of: 'meter', amount: -2, name: 'Steam' }]]]);
    perform(run, { type: 'move', move: 'defence' });
    expect(ride).toMatchObject({ gauge: 0, forms: ['mobility', 'berserker'] });
  });
});

describe('a bad result', () => {
  it('can be put right, once', () => {
    move('wish', { at: ['bad'], limit: 1, rescues: {} });
    give({ moves: ['wish'] });
    const run = riding('steve');
    stop(run, GOOD);
    expect(offered(run)).toEqual([]);
    perform(run, { type: 'continue' });
    stop(run, BAD);
    expect(offered(run)).toEqual(['wish']);
    const { text } = active(run).outcome ?? {};
    perform(run, { type: 'move', move: 'wish' });
    expect(active(run)).toMatchObject({ good: true, went: 'brilliant', because: 'normal', stage: 'result' });
    expect(active(run).outcome?.text).not.toBe(text);
    perform(run, { type: 'continue' });
    expect(run.highlights.at(-1)?.good).toBe(true);
    stop(run, BAD);
    expect(offered(run)).toEqual([]);
  });

  it('can be asked to make a fine one better, and keeps what that came with', () => {
    move('wish', { at: ['bad', 'fine'], limit: 1, rescues: { outcome: { text: 'Better.', news: 'Better', minutes: -5 } } });
    give({ moves: ['wish'] });
    const run = riding('steve');
    stop(run, BEST);
    expect(offered(run)).toEqual([]);
    perform(run, { type: 'continue' });
    stop(run, GOOD);
    expect(active(run).went).toBe('fine');
    // With something to show for it.
    active(run).outcome = { text: 'Fine.', news: 'Fine', minutes: 0, money: 20 };
    active(run).extras = [{ label: 'Tip', amount: 5 }];
    expect(offered(run)).toEqual(['wish']);
    perform(run, { type: 'move', move: 'wish' });
    expect(active(run)).toMatchObject({ good: true, went: 'brilliant', outcome: { text: 'Better.', minutes: -5, money: 20 }, extras: [{ label: 'Tip', amount: 5 }] });
  });

  it('can be made to go away, but only the kind they know about', () => {
    move('quietWord', { at: ['bad'], rescues: { tags: ['police'], outcome: { text: '{driver} has a word.', news: 'Word had' } } });
    give({ moves: ['quietWord'] });
    const run = riding('steve');
    // Whoever's waiting to hear it from them is told before the dice, and not when it's not their sort of thing.
    meet(run, 'geese');
    expect(pleads(run, rideOf(run))).toBe(false);
    meet(run, 'speed-camera');
    expect(pleads(run, rideOf(run))).toBe(true);
    stop(run, BAD);
    expect(offered(run)).toEqual([]);
    perform(run, { type: 'continue' });
    stop(run, BAD, 'speed-camera');
    perform(run, { type: 'move', move: 'quietWord' });
    expect(active(run).outcome).toEqual({ text: 'Steve has a word.', news: 'Word had', minutes: 0 });
  });

  it('can be rolled again, once, whoever asks', () => {
    move('tinyRewind', { at: ['bad'], again: true });
    give({ moves: ['tinyRewind'] });
    const run = riding('steve');
    stop(run, BAD);
    perform(run, { type: 'move', move: 'tinyRewind' });
    expect(active(run)).toMatchObject({ stage: 'rolling', rerolled: true });
    until(run, () => active(run).stage === 'result', 60);
    active(run).good = false;
    expect(offered(run)).toEqual([]);
    // They offered. Nobody was shouted at.
    expect(run.ride?.shouted).toBeUndefined();
  });
});

describe('owing somebody', () => {
  const owed = () => {
    OWING.steve = { to: 'steve', name: 'Steve’s favour', first: 10, more: 5, most: 2, does: 'It hangs over you.', when: { always: -1 } };
    move('wish', { at: ['bad'], rescues: {}, owes: true });
    give({ moves: ['wish'], meter: { ...METER, better: 'down', owed: true } });
  };
  const wish = (run: Run) => {
    stop(run, BAD);
    perform(run, { type: 'move', move: 'wish' });
    perform(run, { type: 'continue' });
  };

  it('is on the button, costs more every time, and has a limit', () => {
    owed();
    const run = riding('steve');
    stop(run, BAD);
    expect(movesNow(run)[0]).toMatchObject({ costs: [{ of: 'money', amount: -10, due: 'later' }], smallPrint: 'It hangs over you.' });
    perform(run, { type: 'move', move: 'wish' });
    expect(run.debts).toEqual([{ to: 'steve', amount: 10, count: 1, since: 0 }]);
    perform(run, { type: 'continue' });
    stop(run, BAD);
    expect(movesNow(run)[0]?.costs[0]?.amount).toBe(-15);
    perform(run, { type: 'move', move: 'wish' });
    expect(run.debts).toEqual([{ to: 'steve', amount: 25, count: 2, since: 0 }]);
    expect(gaugeOf(run, rideOf(run))).toBe(2);
    perform(run, { type: 'continue' });
    stop(run, BAD);
    expect(offered(run)).toEqual([]);
  });

  it('follows the player into anybody’s cab', () => {
    owed();
    const run = riding('steve');
    wish(run);
    const ride = rideOf(run);
    ride.driver = 'gloria';
    expect(atWork(run, ride).map(({ name }) => name)).toContain('Steve’s favour');
    stop(run, GOOD);
    expect(active(run).roll?.steps).toContainEqual({ label: 'Steve’s favour', value: -1 });
  });

  it('can be paid before the next journey, by anybody who’s got it', () => {
    owed();
    const run = riding('steve');
    wish(run);
    const ride = rideOf(run);
    ride.stops = [];
    until(run, () => run.phase === 'results');
    expect(run.debts).toHaveLength(1);
    perform(run, { type: 'continue' });
    expect(run.phase).toBe('brief');
    run.money = 5;
    perform(run, { type: 'repay', to: 'steve' });
    expect(run.debts).toHaveLength(1);
    expect(run.notice).toMatchObject({ text: 'That’s ƒ10. You’ve got ƒ5.', tone: 'bad' });
    run.money = 30;
    perform(run, { type: 'repay', to: 'steve' });
    expect(run).toMatchObject({ money: 20, debts: [], ledger: [{ kind: 'cost', label: 'Steve’s favour', amount: -10 }] });
  });

  it('is settled at the end of the day whether they like it or not', () => {
    owed();
    const run = riding('steve');
    wish(run);
    run.index = 4;
    const ride = rideOf(run);
    ride.stops = [];
    until(run, () => run.phase === 'results');
    expect(run.debts).toEqual([]);
    expect(run.results.at(-1)?.ledger).toContainEqual({ kind: 'cost', label: 'Steve’s favour', amount: -10 });
  });
});

describe('turning into something you couldn’t miss', () => {
  const REPORT = { still: 'Still is.', was: 'Was.' };
  const arrive = (run: Run) => {
    rideOf(run).stops = [];
    until(run, () => run.phase === 'results');
    return run.results.at(-1);
  };
  const how = (run: Run) => {
    const result = arrive(run);
    return result && partedFrom(result, 'steve');
  };

  it('is on the results, for as long as they’re like that', () => {
    form('irritated', { report: REPORT });
    give({ meter: { ...METER, adds: { good: 2, bad: -2 } } });
    const run = riding('steve');
    past(run, GOOD);
    expect(rideOf(run).been).toEqual(['irritated']);
    expect(how(run)).toEqual({ driver: 'steve', forms: ['irritated'], turned: 'irritated' });
  });

  it('is on them as something that’s over, once they’ve changed back', () => {
    form('irritated', { report: REPORT });
    give({ meter: { ...METER, adds: { good: 2, bad: -2 } } });
    const run = riding('steve');
    past(run, GOOD);
    past(run, BAD);
    expect(how(run)).toEqual({ driver: 'steve', forms: ['calm'], turned: 'irritated' });
  });

  it('is the most of anything they were, if it was more than one thing', () => {
    form('irritated', { report: REPORT });
    form('berserker', { report: REPORT });
    give({ meter: { ...METER, forms: [...METER.forms, { from: 5, form: 'berserker' }], adds: { good: 2, bad: -6 } } });
    const run = riding('steve');
    past(run, GOOD);
    past(run, GOOD);
    past(run, BAD);
    expect(rideOf(run).been).toEqual(['irritated', 'berserker']);
    expect(how(run)).toMatchObject({ forms: ['calm'], turned: 'berserker' });
  });

  it('isn’t anything small', () => {
    give({ meter: { ...METER, adds: { good: 2 } } });
    const run = riding('steve');
    past(run, GOOD);
    expect(how(run)).toEqual({ driver: 'steve', forms: ['irritated'] });
    expect(arrive(riding('doris'))).not.toHaveProperty('partings');
  });

  it('counts when they turn up like it, are asked to, or are owed it', () => {
    form('irritated', { report: REPORT });
    give({ form: 'irritated', moves: [] });
    expect(how(riding('steve'))).toMatchObject({ turned: 'irritated' });

    move('roast', { boost: { rolls: 1, effects: {}, form: 'irritated' } });
    give({ moves: ['roast'] });
    const asked = riding('steve');
    perform(asked, { type: 'move', move: 'roast' });
    past(asked, GOOD);
    expect(how(asked)).toEqual({ driver: 'steve', forms: [], turned: 'irritated' });

    OWING.steve = { to: 'steve', name: 'Steve’s favour', first: 10, more: 5, most: 3, does: '' };
    move('wish', { at: ['bad'], rescues: {}, owes: true });
    give({ moves: ['wish'], meter: { ...METER, owed: true, forms: [{ from: 0, form: 'calm' }, { from: 1, form: 'irritated' }] } });
    const owed = riding('steve');
    // The last journey, when the debt's gone by the time you're reading about it.
    owed.index = 4;
    stop(owed, BAD);
    perform(owed, { type: 'move', move: 'wish' });
    perform(owed, { type: 'continue' });
    expect(how(owed)).toMatchObject({ forms: ['irritated'], turned: 'irritated' });
    expect(owed.debts).toEqual([]);
  });

  it('is remembered about somebody who left you on the way, and not on the next journey', () => {
    form('irritated', { report: REPORT });
    give({ meter: { ...METER, adds: { good: 2 } } });
    const run = riding('steve');
    past(run, GOOD);
    stop(run, BAD);
    active(run).outcome = { text: '', news: '', stranded: true };
    perform(run, { type: 'continue' });
    expect(run.phase).toBe('booking');
    perform(run, { type: 'skip' });
    const [result] = run.results;
    expect(result && partedFrom(result, 'steve')).toMatchObject({ turned: 'irritated' });
    perform(run, { type: 'continue' });
    expect(run).not.toHaveProperty('partings');
  });

  it('says so in a line', () => {
    const told = Object.values(kept.forms).filter(({ report }) => report);
    expect(told.length).toBeGreaterThan(5);
    for (const { name, report } of told) {
      for (const line of Object.values(report ?? {})) {
        expect(line, name).toMatch(/^[A-Z].*[.]$/);
        expect(line.length, `${name}: ${line}`).toBeLessThanOrEqual(75);
      }
    }
  });
});

describe('all of it', () => {
  it('survives being written down and read back halfway through', () => {
    form('irritated', { drive: 0.8 });
    move('bun', { price: 5, meter: 1, boost: { rolls: 1, effects: { when: { always: 1 } } }, surprises: [{ says: 'Ooh.', money: 5 }, { says: 'Ah.', minutes: -1 }] });
    give({ meter: { ...METER, adds: { good: 1, bad: -1 }, keeps: true }, moves: ['bun'] });
    for (let seed = 1; seed < 12; seed++) {
      let run = riding('steve', { seed });
      const same = riding('steve', { seed });
      for (let i = 0; i < 400 && run.phase !== 'results'; i++) {
        for (const each of [run, same]) {
          if (i % 40 === 0) perform(each, { type: 'move', move: 'bun' });
          perform(each, { type: 'choose', choice: 0 });
          perform(each, { type: 'continue' });
          advance(each, 0.25);
        }
        run = JSON.parse(JSON.stringify(run)) as Run;
        expect(run).toEqual(JSON.parse(JSON.stringify(same)));
      }
      expect(run.phase).toBe('results');
    }
  });
});
