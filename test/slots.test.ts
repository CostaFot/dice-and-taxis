import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FEEL } from '../src/feel.ts';
import { citiesFor, loadoutFor, newSave, type Save, scoreRun } from '../src/game/progress.ts';
import { introduced, NOBODY } from '../src/game/companies.ts';
import { advance } from '../src/game/engine.ts';
import { startRun } from '../src/game/run.ts';
import { trackDay, wonAfter } from '../src/game/track.ts';
import type { Ride, Run } from '../src/game/types.ts';
import { anybody } from '../src/game/you.ts';
import { riding, until } from './helpers.ts';

/** What the browser remembers. It's all there is between one visit and the next. */
const phone = new Map<string, string>();
let full = false;

vi.stubGlobal('location', { search: '' });

vi.stubGlobal('localStorage', {
  getItem: (key: string) => phone.get(key) ?? null,
  setItem: (key: string, value: string) => {
    if (full) throw new Error('No room');
    phone.set(key, value);
  },
  removeItem: (key: string) => {
    if (full) throw new Error('No room');
    phone.delete(key);
  },
});

/** Opens the app again. */
async function visit() {
  vi.resetModules();
  const slots = await import('../src/ui/slots.ts');
  const { game, now } = await import('../src/ui/store.ts');
  return { slots, game, now };
}

const somebody = (seed: number) => anybody({ rng: seed });
const had = (days: number): Save => ({ ...newSave(), days, points: days * 100, best: days, met: ['doris'], you: somebody(days) });
const today = () => startRun({ seed: 7, city: 'normal', loadout: loadoutFor(newSave()) });

beforeEach(() => {
  phone.clear();
  full = false;
  vi.stubGlobal('performance', { now: () => 1e6 });
});

/** One of them, the way they're kept. */
const put = (slot: number, save: Save, run: unknown = null) => phone.set(`dice-and-taxis:passenger-${slot + 1}`, JSON.stringify({ save, run, at: 1 }));

describe('progress from before there were three passengers', () => {
  it('belongs to the first one, with the day they were in the middle of', async () => {
    phone.set('dice-and-taxis:save', JSON.stringify(had(5)));
    phone.set('dice-and-taxis:run', JSON.stringify(today()));
    // The first time it's moved, and after that it's where it was moved to.
    for (const time of ['first', 'second']) {
      const { slots, now } = await visit();
      expect(now().who, time).toBe(0);
      expect(now().save, time).toEqual(had(5));
      expect(now().run?.seed, time).toBe(7);
      expect(slots.SLOTS.map(slots.isTaken), time).toEqual([true, false, false]);
      expect([...phone.keys()], time).toEqual(['dice-and-taxis:passenger-1']);
    }
  });

  it('stays where it was if there’s no room to move it', async () => {
    phone.set('dice-and-taxis:save', JSON.stringify(had(5)));
    full = true;
    expect((await visit()).now().save).toEqual(had(5));
    expect([...phone.keys()]).toEqual(['dice-and-taxis:save']);
  });
});

describe('somebody who was here before anything had to be opened', () => {
  /** The way it was written down then. */
  const from = (days: number) => {
    const { allOpen: _, ...old } = had(days);
    return old as Save;
  };

  it('has it all open, whatever level they’re on, and it stays that way', async () => {
    put(0, from(1));
    // They'd had their photo taken, and that was it.
    put(1, { ...from(0), points: 0 });
    phone.set('dice-and-taxis:who', '0');
    for (const time of ['first', 'second']) {
      const { game, now } = await visit();
      for (const who of [0, 1]) {
        game.switchTo(who);
        expect(citiesFor(now().save), `${time}, ${who}`).toHaveLength(4);
        game.pose(somebody(3));
      }
      game.switchTo(0);
    }
  });

  it('is the same if there was only one of them then', async () => {
    phone.set('dice-and-taxis:save', JSON.stringify(from(5)));
    const { game, now } = await visit();
    expect(now().save).toEqual({ ...had(5), allOpen: true });
    game.start();
    expect(now().screen).toBe('where');
  });

  it('doesn’t open anything for whoever plays next', async () => {
    put(0, from(5));
    const { game, now } = await visit();
    game.switchTo(1);
    expect(now().save.allOpen).toBe(false);
    game.pose(somebody(2));
    game.switchTo(0);
    game.remove(0);
    expect(now().save.allOpen).toBe(false);
    expect(citiesFor((await visit()).now().save)).toEqual(['normal']);
  });
});

describe('a save from before the chart', () => {
  it('starts with no days on it, and keeps the best one', async () => {
    const { recent: _, ...old } = had(5);
    put(0, old as Save);
    const { now } = await visit();
    expect(now().save.recent).toEqual([]);
    expect(now().save.best).toBe(5);
  });
});

describe('starting a day', () => {
  it('goes straight there for the first days, and asks once there’s a length or a city to choose', async () => {
    const { game, now } = await visit();
    game.start();
    expect(now()).toMatchObject({ screen: 'day', run: { city: 'normal', basics: true } });
    put(1, { ...had(3), points: 1960 });
    game.switchTo(1);
    game.start();
    expect(now()).toMatchObject({ screen: 'where', run: null });
    game.go('future');
    expect(now().run?.city).toBe('future');
    // Another city, and still nobody from Normal City but the regulars.
    expect(now().run?.basics).toBe(true);
  });

  it('brings in everybody else at level 8', async () => {
    put(0, { ...had(3), points: 5109 });
    put(1, { ...had(3), points: 5110 });
    const { game, now } = await visit();
    for (const [who, basics] of [[0, true], [1, undefined]] as const) {
      game.switchTo(who);
      game.start();
      expect(now().screen).toBe('where');
      game.go('normal');
      expect(now().run?.city).toBe('normal');
      expect(now().run?.basics).toBe(basics);
    }
  });
});

describe('three passengers', () => {
  it('starts with none of them, and nobody to switch to', async () => {
    const { slots, now } = await visit();
    expect(now()).toMatchObject({ who: 0, save: newSave(), run: null });
    expect(slots.SLOTS.some(slots.isTaken)).toBe(false);
  });

  it('keeps everything they have apart, and a day waits for whoever’s it is', async () => {
    put(0, had(5), today());
    const { game, now } = await visit();
    for (const who of [1, 2]) {
      game.switchTo(who);
      expect(now()).toMatchObject({ who, save: newSave(), run: null, screen: 'home' });
      game.pose(somebody(who));
    }
    game.go('normal');
    const third = now().run?.seed;
    game.home();
    game.switchTo(0);
    expect(now().save).toEqual(had(5));
    expect(now().run?.seed).toBe(7);
    game.switchTo(1);
    expect(now().save).toEqual({ ...newSave(), you: somebody(1) });
    expect(now().run).toBeNull();
    game.switchTo(2);
    expect(now().save.you).toEqual(somebody(2));
    expect(now().run?.seed).toBe(third);
  });

  it('remembers what each of them has been told, and not what the others have', async () => {
    const told = [['doris-default-1', 'kev-cabby'], ['tiny-default-2'], []];
    for (const [who, heard] of told.entries()) put(who, { ...had(who + 1), heard });
    const { game, now } = await visit();
    for (const [who, heard] of told.entries()) {
      game.switchTo(who);
      game.go('normal');
      expect(now().run?.overheard, `${who}`).toEqual(heard);
      game.home();
    }
  });

  it('opens with whoever it was last time, unless they never started', async () => {
    put(0, had(5));
    let app = await visit();
    app.game.switchTo(2);
    app = await visit();
    expect(app.now().who).toBe(0);
    app.game.switchTo(2);
    app.game.pose(somebody(2));
    app = await visit();
    expect(app.now().who).toBe(2);
    expect(app.now().save.you).toEqual(somebody(2));
  });

  it('drops a day that can’t be played any more, and nothing else', async () => {
    put(0, had(5), { ...today(), conditions: [{ id: 'nonsense' }] });
    const { now } = await visit();
    expect(now().save).toEqual(had(5));
    expect(now().run).toBeNull();
  });

  it('mends a day whose ride froze at the end, without the thousand minutes', async () => {
    const run = riding('gloria', { loadout: { ...loadoutFor(newSave()), perks: { earlyBird: 3 } } });
    Object.assign(run, { clock: NaN, cooldowns: { airplane: NaN } });
    Object.assign(run.ride as Ride, { left: NaN, done: NaN, lull: 1e-16, stops: [] });
    put(0, had(5), run);
    const day = (await visit()).now().run as Run;
    advance(day, 0.0166);
    const [result] = day.results;
    expect(day.phase).toBe('results');
    expect(day.cooldowns).toEqual({ airplane: 0 });
    expect(result).toMatchObject({ onTime: true, arrivedAt: day.journey.deadline, stars: 2 });
    expect(day.money).toBe(run.money + day.journey.pay);
    expect(scoreRun(day).lines.map(({ label }) => label)).not.toContain('Minutes to spare');
  });

  it('takes the thousand minutes back off a day that’s already been given them', async () => {
    const run = riding('gloria');
    Object.assign(run, { clock: 0 });
    Object.assign(run.ride as Ride, { left: 0, stops: [] });
    const before = run.money;
    advance(run, 0.0166);
    const [result] = run.results;
    expect(scoreRun(run).total).toBeGreaterThan(1500);
    // Somebody who gets paid for being early got rather a lot.
    result?.ledger.push({ label: 'Punctual', amount: 580, kind: 'early' });
    run.money += 580;
    put(0, had(5), run);
    const day = (await visit()).now().run as Run;
    expect(day.results[0]).toMatchObject({ onTime: true, arrivedAt: day.journey.deadline, stars: 2, moneyAfter: before + day.journey.pay });
    expect(day.clock).toBe(day.journey.deadline);
    expect(scoreRun(day).total).toBeLessThan(500);
  });

  it('leaves a day alone when there’s nothing wrong with it', async () => {
    const run = riding('gloria');
    if (run.ride) run.ride.stops = [];
    until(run, () => run.phase === 'results');
    for (const day of [run, riding('doris'), today()]) {
      put(0, had(5), day);
      expect((await visit()).now().run).toEqual(JSON.parse(JSON.stringify(day)));
    }
  });

  it('doesn’t lose what’s been done in another tab when an old one’s closed', async () => {
    put(0, had(5));
    const old = await visit();
    put(0, had(9));
    old.game.home();
    expect((await visit()).now().save).toEqual(had(9));
  });

  it('has everything about how it feels switched on, until somebody turns one off', async () => {
    // From when they were off to start with, and somebody had tried one.
    phone.set('dice-and-taxis:feel', JSON.stringify({ brakes: false }));
    const { game, now } = await visit();
    expect(now().feel).toEqual(Object.fromEntries(Object.keys(FEEL).map((id) => [id, true])));
    game.feel('ahead', false);
    expect((await visit()).now().feel).toEqual({ ...now().feel, ahead: false });
    expect(now().feel.brakes).toBe(true);
  });

  it('shares the sound', async () => {
    const { game, now } = await visit();
    game.sound({ on: true, music: false });
    game.switchTo(1);
    expect(now().sound).toEqual({ on: true, music: false });
    expect((await visit()).now().sound).toEqual({ on: true, music: false });
  });

  it('still works when the browser won’t write anything down', async () => {
    full = true;
    const { slots, game, now } = await visit();
    game.pose(somebody(1));
    game.switchTo(1);
    game.pose(somebody(2));
    game.switchTo(0);
    expect(now().save.you).toEqual(somebody(1));
    game.remove(1);
    expect(slots.isGone(1)).toBe(true);
    game.bringBack(1);
    game.switchTo(1);
    expect(now().save.you).toEqual(somebody(2));
  });
});

describe('deleting one', () => {
  it('can be undone, even after the app’s been closed', async () => {
    put(0, had(5), today());
    let app = await visit();
    app.game.remove(0);
    expect(app.now()).toMatchObject({ who: 0, save: newSave(), run: null });
    // What the app does on its way out.
    app.game.home();
    app = await visit();
    expect(app.now().save).toEqual(newSave());
    expect(app.slots.isGone(0)).toBe(true);
    app.game.bringBack(0);
    expect(app.now().save).toEqual(had(5));
    expect(app.now().run?.seed).toBe(7);
    expect(app.slots.isGone(0)).toBe(false);
  });

  it('leaves whoever’s playing alone, and the third one too', async () => {
    put(0, had(5));
    const { game, now, slots } = await visit();
    game.switchTo(1);
    game.pose(somebody(1));
    game.remove(0);
    expect(now().who).toBe(1);
    expect(now().save.you).toEqual(somebody(1));
    expect(slots.SLOTS.map(slots.isGone)).toEqual([true, false, false]);
  });

  it('is for good once somebody new has started there', async () => {
    put(0, had(5), today());
    let app = await visit();
    app.game.remove(0);
    app.game.switchTo(0);
    expect(app.slots.isGone(0)).toBe(true);
    app.game.pose(somebody(9));
    expect(app.slots.isGone(0)).toBe(false);
    app = await visit();
    expect(app.now().save).toEqual({ ...newSave(), you: somebody(9) });
    expect(app.now().run).toBeNull();
  });

  it('isn’t made final by the old one’s day, still open in another tab', async () => {
    put(0, had(5), today());
    const other = await visit();
    const { game, now } = await visit();
    game.remove(0);
    other.game.home();
    game.bringBack(0);
    expect(now().save).toEqual(had(5));
  });
});

describe('somebody who was here before the taxi companies were', () => {
  const from = (days: number) => {
    const { loyalty: _, companiesAfter: __, ...old } = had(days);
    return old as Save;
  };

  it('starts from nothing, and meets them after one more day, or after three if they’ve hardly started', async () => {
    for (const [days, after] of [[0, 3], [1, 3], [2, 3], [3, 4], [40, 41]] as const) {
      put(0, from(days));
      const { game, now } = await visit();
      expect(now().save, `${days}`).toMatchObject({ loyalty: { crown: 0, velocity: 0, guild: 0 }, companiesAfter: after });
      expect(introduced(now().save), `${days}`).toBe(false);
      // Once it's been written down it stays put.
      game.pose(somebody(3));
      const kept = JSON.parse(phone.get('dice-and-taxis:passenger-1') as string) as { save: Save };
      put(0, { ...kept.save, days: days + 1 });
      expect((await visit()).now().save.companiesAfter, `${days}`).toBe(after);
    }
  });
});

describe('somebody in the middle of the four days, from when nobody counted what each of them gave', () => {
  it('gets it worked out from their rides, and keeps everything else', async () => {
    const trip = (day: number) => ({ day, to: 'the dentist', spare: 3 });
    const rode = (day: number, stars: number) => ({ trips: 2, first: trip(1), last: trip(day), review: { stars, text: '' }, news: null });
    // Days 12 to 15 are the four, and they've had two of them.
    const history = { teddy: rode(12, 5), singh: rode(13, 4), gloria: rode(11, 5) };
    const { won: _, ...old } = { ...had(13), companiesAfter: 3, loyalty: { crown: 40, velocity: 90, guild: 60 }, favourite: 'velocity' as const, history };
    put(0, old as unknown as Save);
    const { save } = (await visit()).now();
    expect(trackDay(save)).toBe(3);
    expect(save).toEqual({ ...old, won: wonAfter(NOBODY, [{ review: { driver: 'teddy', stars: 5, text: '' } }, { review: { driver: 'singh', stars: 4, text: '' } }]) });
    expect(save.won.guild).toBeGreaterThan(0);
  });

  it('isn’t worked out again once it’s been counted', async () => {
    const won = { crown: 3, velocity: 0, guild: -2 };
    put(0, { ...had(13), won });
    expect((await visit()).now().save.won).toEqual(won);
  });
});
