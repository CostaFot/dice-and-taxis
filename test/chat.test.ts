import { describe, expect, it } from 'vitest';
import { CHAT } from '../src/content/chat.ts';
import { OPEN } from '../src/content/cities.ts';
import { CONDITIONS } from '../src/content/conditions.ts';
import { DRIVERS, driver } from '../src/content/drivers.ts';
import { encounter, ENCOUNTERS } from '../src/content/encounters.ts';
import { GOSSIP } from '../src/content/gossip.ts';
import { TRAITS } from '../src/content/traits.ts';
import { chat, chatAfter, chatBy, chosen, factsNow } from '../src/game/chat.ts';
import { perform } from '../src/game/engine.ts';
import { gossip, gossipBy } from '../src/game/gossip.ts';
import { bank, loadoutFor, newSave } from '../src/game/progress.ts';
import { startRun } from '../src/game/run.ts';
import { toRead, untilNext } from '../src/game/time.ts';
import { CLOCK, REVIEW } from '../src/game/tuning.ts';
import type { ActiveEncounter, Chat, ChatKind, ConditionId, DriverId, Ride, Run } from '../src/game/types.ts';
import { play, STYLES } from '../scripts/bot.ts';
import { called, fork, meet, riding } from './helpers.ts';

const KINDS: ChatKind[] = ['to_you', 'choice', 'journey', 'just_them'];
const everybody = DRIVERS.map(({ id }) => id);
const saidBy = (id: DriverId) => CHAT.filter(({ speaker }) => speaker === id);
const always = ({ needs, when, after, chose }: Chat) => !needs && !when && !after && !chose;

describe('what the drivers say to you', () => {
  it('has ids that nothing else is remembered by', () => {
    const ids = [...CHAT, ...GOSSIP, ...ENCOUNTERS].map(({ id }) => id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  it('is only said once, by one of them', () => {
    const said = CHAT.map(({ says }) => says);
    expect(said.filter((says, i) => said.indexOf(says) !== i)).toEqual([]);
    const elsewhere = new Set(DRIVERS.flatMap(({ quote, idle, good, bad, farewell, accept, reject }) => [quote, idle, good, bad, farewell, accept, reject].flat()));
    expect(said.filter((says) => elsewhere.has(says))).toEqual([]);
  });

  it('comes from everybody, in every way there is', () => {
    for (const id of everybody) {
      for (const kind of KINDS) expect(saidBy(id).filter((line) => line.kind === kind).length, `${id}, ${kind}`).toBeGreaterThan(0);
      // There's always something to say, whatever's going on and whatever gets chosen.
      expect(saidBy(id).filter(always).length, id).toBeGreaterThanOrEqual(3);
      for (const chose of ['risked', 'safe', 'paid'] as const) expect(saidBy(id).some((line) => line.chose === chose), `${id}, ${chose}`).toBe(true);
    }
  });

  it('is filed under what it is', () => {
    for (const { id, kind, needs, when = [], after, chose, went } of CHAT) {
      const offered = when.some((fact) => fact === 'haggled' || fact === 'tipped' || fact === 'round');
      expect(kind === 'choice', id).toBe(Boolean(chose) || offered);
      if (went) expect(chose, id).toBeDefined();
      // Only what's true as they set off, or what's just been done. Never the two together.
      if (chose) expect([needs, after, ...when], id).toEqual([undefined, undefined]);
      if (kind === 'journey') expect(Boolean(needs) || when.length > 0, id).toBe(true);
      if (kind === 'just_them') expect([needs, after, ...when], id).toEqual([undefined, undefined]);
    }
  });

  it('leaves the others out of it', () => {
    const names = DRIVERS.flatMap(({ id, name, short }) => [name, short].map((name) => ({ id, name })));
    for (const { id, speaker, says } of CHAT) {
      for (const { id: other, name } of names) if (other !== speaker) expect(says, id).not.toMatch(new RegExp(`\\b${name}\\b`));
    }
  });

  it('is never about weather that they never get', () => {
    for (const { id, speaker, needs = [] } of CHAT) {
      const { city } = driver(speaker);
      for (const condition of needs) {
        const { city: only } = CONDITIONS[condition];
        if (city && only) expect(only, `${id}, ${condition}`).toBe(city);
      }
    }
  });

  it('reads properly', () => {
    for (const { id, says } of CHAT) {
      expect(says, id).toMatch(/^[“‘A-Z].*[.?!’”]$/);
      expect(says, id).not.toMatch(/ {2}|["']| [.,?!]|undefined|\.\.\./);
    }
  });

  /** `npm run screens` measures them, which is what counts. */
  it('is short enough for the bubble', () => {
    for (const { says } of CHAT) expect(says.length, says).toBeLessThanOrEqual(72);
  });

  /** Otherwise something's in the road before there's been time to read a word of it. */
  it('is shorter from anybody who drives fast', () => {
    const fast = DRIVERS.filter(({ traits }) => traits.reduce((time, id) => time * (TRAITS[id].drive ?? 1), 1) <= 0.8);
    expect(fast.length).toBeGreaterThanOrEqual(5);
    for (const { id } of fast) expect(saidBy(id).filter(({ says }) => says.length <= 42).length, id).toBeGreaterThanOrEqual(5);
  });
});

/** Somebody who's just set off, with this long before anything happens. */
function settingOff(run: Run, seconds = 30): Run {
  const { ride } = run;
  if (!ride) throw new Error('No ride');
  delete ride.gossip;
  delete ride.chat;
  Object.assign(ride, { says: 'Something else.', done: 0, left: 40, stops: [(seconds * CLOCK.driving) / 40] });
  return run;
}

const seeds = Array.from({ length: 200 }, (_, seed) => seed);

/** Everything somebody says as they set off, over a lot of days that are the same apart from the dice. */
function heardFrom(run: Run, seconds = 30): Chat[] {
  const { overheard } = run;
  const lines = seeds.flatMap((seed) => {
    const day = settingOff(run, seconds);
    Object.assign(day, { seed, overheard });
    chat(day, day.ride as Ride);
    return chatBy(day.ride?.chat) ?? [];
  });
  run.overheard = overheard;
  return lines;
}

/** A ride on an ordinary journey, with nothing about it to remark on. */
function ordinary(id: DriverId, conditions: ConditionId[] = []): Run {
  const run = riding(id, { conditions });
  run.index = 1;
  run.rode = [id];
  run.overheard = [];
  run.journey.night = false;
  delete run.chase;
  return run;
}

describe('when it gets said', () => {
  it('takes the place of what they were going to say, and is remembered', () => {
    const run = ordinary('norman');
    const day = seeds
      .map((seed) => {
        const each = settingOff(structuredClone(run));
        each.seed = seed;
        chat(each, each.ride as Ride);
        return each;
      })
      .find(({ ride }) => ride?.chat) as Run;
    const line = chatBy(day.ride?.chat) as Chat;
    expect(line.speaker).toBe('norman');
    expect(day.ride?.says).toBe(line.says);
    expect(day.overheard).toEqual([line.id]);
  });

  it('is only said by whoever is driving, and only when there is time to read it', () => {
    for (const id of everybody) {
      const lines = heardFrom(ordinary(id));
      expect(lines.length, id).toBeGreaterThan(20);
      expect(new Set(lines.map(({ speaker }) => speaker)), id).toEqual(new Set([id]));
    }
    expect(heardFrom(ordinary('norman'), 1)).toEqual([]);
    for (const { says } of heardFrom(ordinary('norman'), 3.6)) expect(toRead(says)).toBeLessThanOrEqual(3.6);
  });

  it('leaves everything else about the day alone', () => {
    const run = settingOff(ordinary('norman'));
    const ride = run.ride as Ride;
    const before = structuredClone(run);
    for (const seed of seeds) {
      const day = structuredClone(run);
      day.seed = seed;
      chat(day, day.ride as Ride);
      const { says, chat: line } = day.ride as Ride;
      expect({ ...day, seed: before.seed, overheard: [] }).toEqual({ ...before, ride: line ? { ...ride, says, chat: line } : before.ride, overheard: [] });
    }
  });

  it('is never on a ride with gossip in it, nor while the inspector is about, nor twice', () => {
    const run = ordinary('norman');
    const said = (change: (day: Run, ride: Ride) => void) =>
      seeds.filter((seed) => {
        const day = settingOff(structuredClone(run));
        day.seed = seed;
        const ride = day.ride as Ride;
        change(day, ride);
        const { says } = ride;
        chat(day, ride);
        return ride.says !== says;
      }).length;
    expect(said(() => {})).toBeGreaterThan(20);
    expect(said((_, ride) => (ride.gossip = 'norman-picketts'))).toBe(0);
    expect(said((_, ride) => (ride.chat = 'norman:meter'))).toBe(0);
    expect(said((day) => (day.chase = { on: day.index } as Run['chase']))).toBe(0);
    expect(said((day) => (day.chase = { on: day.index + 1 } as Run['chase']))).toBeGreaterThan(20);
  });

  it('only mentions what is going on', () => {
    const topical = (id: DriverId, conditions: ConditionId[]) => heardFrom(ordinary(id, conditions)).filter(({ needs }) => needs);
    expect(topical('kev', [])).toEqual([]);
    expect(topical('kev', ['aliens'])).toEqual([]);
    expect(new Set(topical('kev', ['snow']).map(({ id }) => id))).toEqual(new Set(['kev:snow']));
    // One of them's enough.
    expect(topical('bernadette', ['rain']).length).toBeGreaterThan(20);
    for (const line of CHAT.filter(({ needs }) => needs)) {
      const [first] = line.needs as [ConditionId];
      const { city } = CONDITIONS[first];
      const run = ordinary(line.speaker);
      run.conditions = [{ id: first } as Run['conditions'][number]];
      if (city) run.city = city;
      expect(heardFrom(run).some(({ id }) => id === line.id), line.id).toBe(true);
    }
  });

  it('only talks about the last driver to somebody who was just with them', () => {
    const about = (last: DriverId | null, rode: DriverId[] = ['voss']) => {
      const run = ordinary('voss');
      run.rode = rode;
      run.results = [{ review: last ? { driver: last } : null } as Run['results'][number]];
      return heardFrom(run).filter(({ after }) => after).length;
    };
    expect(about('kev')).toBeGreaterThan(20);
    expect(about('doris')).toBe(0);
    expect(about(null)).toBe(0);
    // There's been somebody since.
    expect(about('kev', ['tiny', 'voss'])).toBe(0);
  });

  it('says what has not been said before, while there is any', () => {
    const run = ordinary('barry');
    const [last, ...rest] = saidBy('barry').filter(always).map(({ id }) => id) as [string, ...string[]];
    run.overheard = [...rest, ...saidBy('doris').map(({ id }) => id), ...saidBy('norman').map(({ id }) => id)];
    const lines = heardFrom(run).filter(always);
    expect(lines.length).toBeGreaterThan(5);
    expect(new Set(lines.map(({ id }) => id))).toEqual(new Set([last]));
    // And then nothing that was said just now.
    run.overheard = [last, ...rest];
    expect(heardFrom(run).filter(always)).toEqual([]);
  });
});

describe('what is true as they set off', () => {
  const factsOf = (run: Run) => factsNow(run, run.ride as Ride);

  it('goes by what the player offered', () => {
    const run = ordinary('norman');
    const ride = run.ride as Ride;
    ride.asked = 100;
    ride.fare = 100;
    expect(factsOf(run).has('haggled') || factsOf(run).has('tipped')).toBe(false);
    ride.fare = 100 * REVIEW.haggled - 1;
    expect(factsOf(run).has('haggled')).toBe(true);
    ride.fare = 100 * REVIEW.tipped + 1;
    expect(factsOf(run).has('tipped')).toBe(true);
  });

  it('knows when somebody else has let them down', () => {
    const run = ordinary('norman');
    expect(factsOf(run).has('letDown')).toBe(false);
    run.rode = ['kev', 'norman'];
    expect(factsOf(run).has('letDown')).toBe(true);
  });

  it('knows who has driven them before', () => {
    const run = ordinary('norman');
    expect(factsOf(run).has('again')).toBe(false);
    run.trips = { norman: 1 };
    expect(factsOf(run).has('again')).toBe(true);
  });

  it('goes by the clock, and is never early and late', () => {
    const run = ordinary('norman');
    run.journey.deadline = run.clock + 500;
    expect(factsOf(run).has('early')).toBe(true);
    run.journey.deadline = run.clock;
    expect(factsOf(run).has('late')).toBe(true);
    expect(factsOf(run).has('early')).toBe(false);
  });

  it('knows which way they chose', () => {
    const run = fork();
    perform(run, { type: 'start', way: 1 });
    const ride = ordinary('norman').ride as Ride;
    expect(factsNow(run, ride).has('round')).toBe(true);
    run.journey.way = 0;
    expect(factsNow(run, ride).has('round')).toBe(false);
  });
});

describe('what they make of a choice', () => {
  const active = (id: string, label: string, rest: Partial<ActiveEncounter> = {}): ActiveEncounter => {
    const run = ordinary('norman');
    meet(run, id);
    const choice = (encounter(id).choices ?? []).findIndex((option) => option.label.includes(label));
    expect(choice, `${id}, ${label}`).toBeGreaterThanOrEqual(0);
    return { ...(run.encounter as ActiveEncounter), choice, ...rest };
  };
  const ride = {} as Ride;

  it('goes by what kind it was', () => {
    expect(chosen(ride, active('roadworks', 'Wait your turn'))).toBe('safe');
    expect(chosen(ride, active('toll', 'Pay the'))).toBe('paid');
    expect(chosen(ride, active('pulled-over', 'petrol'))).toBe('paid');
    const { choices = [] } = encounter('roadworks');
    expect(chosen(ride, active('roadworks', choices.find(({ certain }) => !certain)?.label as string))).toBe('risked');
    expect(chosen({ shouted: true } as Ride, active('roadworks', 'Wait your turn', { rerolled: true }))).toBe('shouted');
  });

  it('is nothing at all when nobody chose', () => {
    for (const item of ENCOUNTERS) {
      const run = ordinary('norman');
      meet(run, item.id);
      expect(chosen(ride, run.encounter as ActiveEncounter), item.id).toBeNull();
      if (item.settles || item.chases) for (const [choice] of (item.choices ?? []).entries()) expect(chosen(ride, { ...(run.encounter as ActiveEncounter), choice }), item.id).toBeNull();
    }
  });

  it('is only ever about the choice they made, and how it went', () => {
    for (const good of [true, false]) {
      const lines = seeds.flatMap((seed) => {
        const run = settingOff(ordinary('kev'));
        run.seed = seed;
        chatAfter(run, run.ride as Ride, active('roadworks', 'Wait your turn', { good }));
        return chatBy(run.ride?.chat) ?? [];
      });
      expect(lines.length).toBeGreaterThan(20);
      for (const { id, chose, went } of lines) {
        expect(chose, id).toBe('safe');
        if (went) expect(went, id).toBe(good ? 'good' : 'bad');
      }
    }
  });

  it('gets said on a real ride, once the encounter is over', () => {
    const found = seeds.some((seed) => {
      const run = riding('norman', { seed });
      const ride = run.ride as Ride;
      if (ride.gossip || ride.chat || run.chase) return false;
      meet(run, 'roadworks');
      perform(run, { type: 'choose', choice: (encounter('roadworks').choices ?? []).findIndex(({ certain }) => certain) });
      expect(run.encounter?.stage).toBe('result');
      perform(run, { type: 'continue' });
      expect(run.phase).toBe('ride');
      const line = chatBy(ride.chat);
      if (line) expect(line.chose).toBe('safe');
      if (line) expect(ride.says).toBe(line.says);
      return Boolean(line);
    });
    expect(found).toBe(true);
  });
});

describe('over a lot of days', () => {
  it.each(OPEN)('is on about one ride in three, once at most, and has time to be read (%s)', (city) => {
    let rides = 0;
    let told = 0;
    for (const seed of seeds.slice(0, 100)) {
      const run = startRun({ seed, city, loadout: loadoutFor(newSave()) });
      const style = STYLES[seed % STYLES.length];
      if (style) play(run, style);
      rides += run.results.filter(({ review }) => review).length;
      const lines = (run.overheard ?? []).flatMap((id) => chatBy(id) ?? []);
      told += lines.length;
      // Nobody has more than one go at it in a ride, and there are five journeys.
      expect(lines.length + (run.overheard ?? []).filter((id) => gossipBy(id)).length).toBeLessThanOrEqual(run.results.reduce((sum, { drivers }) => sum + drivers.length, 0));
      for (const { id, speaker } of lines) expect(driver(speaker).city ?? city, id).toBe(city);
    }
    expect(told / rides).toBeGreaterThan(0.22);
    expect(told / rides).toBeLessThan(0.42);
  });

  it('gives the same day for the same seed', () => {
    const day = () => {
      const run = startRun({ seed: 7, loadout: loadoutFor(newSave()) });
      play(run, STYLES[0] as (typeof STYLES)[number]);
      return run;
    };
    expect(day()).toEqual(day());
  });
});

describe('what the player remembers', () => {
  it('is kept with the gossip', () => {
    const heard = ['toll', 'kev-cabby', 'geese', 'norman:meter'];
    const run = startRun({ seed: 1, loadout: loadoutFor(newSave()), heard });
    expect(run.heard).toEqual(['toll', 'geese']);
    expect(run.overheard).toEqual(['kev-cabby', 'norman:meter']);
    expect(bank({ ...newSave(), heard }, run).heard).toEqual(['toll', 'geese', 'kev-cabby', 'norman:meter']);
  });

  it('does not get in the way of the gossip', () => {
    const tellsGossip = (overheard: string[]) =>
      seeds.flatMap((seed) => {
        const run = settingOff(ordinary('doris'));
        run.seed = seed;
        run.overheard = overheard;
        gossip(run, run.ride as Ride);
        return run.ride?.gossip ?? [];
      });
    const lately = ['kev-cabby', 'bernadette-vesper', 'tiny-norman'];
    expect(tellsGossip([...lately, ...saidBy('kev').map(({ id }) => id)])).toEqual(tellsGossip(lately));
  });

  it('copes with a line that has been cut, and a day from before there was any', () => {
    expect(chatBy('somebody:gone')).toBeUndefined();
    expect(chatBy(undefined)).toBeUndefined();
    const run = settingOff(ordinary('norman'));
    delete run.overheard;
    for (const seed of seeds) {
      run.seed = seed;
      delete run.ride?.chat;
      chat(run, run.ride as Ride);
    }
    expect((run as Run).overheard?.length).toBeGreaterThan(0);
  });
});

it('knows how long there is', () => {
  const run = settingOff(called('norman'), 12);
  expect(untilNext(run, run.ride as Ride)).toBeCloseTo(12);
});
