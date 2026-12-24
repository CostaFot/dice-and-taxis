import { describe, expect, it } from 'vitest';
import { OPEN } from '../src/content/cities.ts';
import { DRIVERS, driver } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { GOSSIP } from '../src/content/gossip.ts';
import { TRAITS } from '../src/content/traits.ts';
import { gossip, gossipBy, mentions, plain, secondsToRead } from '../src/game/gossip.ts';
import { bank, loadoutFor, newSave } from '../src/game/progress.ts';
import { startRun } from '../src/game/run.ts';
import { CLOCK } from '../src/game/tuning.ts';
import type { ConditionId, DriverId, Gossip, GossipCategory, Run } from '../src/game/types.ts';
import { play, STYLES } from '../scripts/bot.ts';
import { riding } from './helpers.ts';

const everybody = DRIVERS.map(({ id }) => id);
const saidBy = (id: DriverId) => GOSSIP.filter(({ speaker }) => speaker === id);
const talkers = everybody.filter((id) => saidBy(id).length > 0);

describe('what the drivers say about each other', () => {
  it('has ids that nothing else is remembered by', () => {
    const ids = [...GOSSIP, ...ENCOUNTERS].map(({ id }) => id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  it('is by somebody who drives, about somebody else who does', () => {
    for (const line of GOSSIP) {
      expect(everybody, line.id).toContain(line.speaker);
      expect(mentions(line).length, line.id).toBeGreaterThan(0);
      for (const id of mentions(line)) expect(everybody, line.id).toContain(id);
      expect(mentions(line), line.id).not.toContain(line.speaker);
    }
  });

  it('never has a name typed into it', () => {
    const names = DRIVERS.flatMap(({ id, name, short }) => [name, short].map((called) => ({ id, called })));
    for (const { id: line, speaker, segments } of GOSSIP) {
      for (const segment of segments) {
        if (segment.type !== 'text') continue;
        // Keith and Marge are always saying each other's.
        for (const { id, called } of names) if (id !== speaker) expect(segment.text, line).not.toMatch(new RegExp(`\\b${called}\\b`));
      }
    }
  });

  it('joins up into a line that reads properly', () => {
    for (const line of GOSSIP) {
      expect(line.segments.every((segment) => segment.type !== 'text' || segment.text !== ''), line.id).toBe(true);
      expect(plain(line), line.id).toMatch(/^[“‘A-Z].*[.?!’”]$/);
      expect(plain(line), line.id).not.toMatch(/ {2}|["']| [.,?!]|undefined/);
    }
    expect(plain(gossipBy('norman-picketts') as Gossip)).toBe('Lazy spies, sharing a surname: Doris Pickett and Kev Pickett.');
    expect(plain(gossipBy('dunmores-tiny') as Gossip)).toBe('“Tiny gave us a push once.” “We were parked, Keith.”');
  });

  /** `npm run screens` measures them, which is what counts. */
  it('is short enough for the bubble', () => {
    for (const line of GOSSIP) expect(plain(line).length, plain(line)).toBeLessThanOrEqual(72);
  });

  /** Otherwise something's in the road before there's been time to read a word of it. */
  it('is shorter from anybody who drives fast', () => {
    const fast = DRIVERS.filter(({ traits }) => traits.reduce((time, id) => time * (TRAITS[id].drive ?? 1), 1) <= 0.8);
    expect(fast.length).toBeGreaterThanOrEqual(5);
    for (const city of OPEN) {
      const here = (id: DriverId) => (driver(id).city ?? city) === city;
      for (const { id } of fast.filter((one) => here(one.id))) {
        const short = saidBy(id).filter((line) => !line.needs && mentions(line).every(here) && plain(line).length <= 42);
        expect(short.length, `${id}, ${city}`).toBeGreaterThanOrEqual(4);
      }
    }
  });

  it('is of every kind, from all sorts of people', () => {
    const kinds: GossipCategory[] = ['opinion', 'rivalry', 'respect', 'reputation', 'shared_history', 'rumour', 'personal_revelation'];
    for (const kind of kinds) expect(new Set(GOSSIP.filter(({ category }) => category === kind).map(({ speaker }) => speaker)).size, kind).toBeGreaterThan(3);
  });

  it('comes from everybody who has any, about plenty of the others, whatever the weather and whichever city it is', () => {
    expect(talkers.length).toBeGreaterThanOrEqual(13);
    for (const city of ['normal', 'future', 'fantasy'] as const) {
      const here = (id: DriverId) => (driver(id).city ?? city) === city;
      for (const id of talkers.filter(here)) {
        const always = saidBy(id).filter((line) => !line.needs && mentions(line).every(here));
        expect(always.length, `${id}, ${city}`).toBeGreaterThanOrEqual(5);
        expect(new Set(always.flatMap(mentions)).size, `${id}, ${city}`).toBeGreaterThanOrEqual(5);
      }
    }
  });

  it('gets round to all of them, and picks on nobody', () => {
    for (const city of ['normal', 'future', 'fantasy'] as const) {
      const here = (id: DriverId) => (driver(id).city ?? city) === city;
      const heard = GOSSIP.filter((line) => here(line.speaker) && mentions(line).every(here));
      for (const id of talkers.filter(here)) {
        const about = heard.filter((line) => mentions(line).includes(id));
        expect(new Set(about.map(({ speaker }) => speaker)).size, `${id}, ${city}`).toBeGreaterThanOrEqual(3);
        // The regulars have been about for longer, so they come up more.
        expect(about.length, `${id}, ${city}`).toBeLessThan((heard.flatMap(mentions).length / talkers.filter(here).length) * 2);
      }
    }
  });
});

/** Somebody who's just set off, with this long before anything happens. */
function settingOff(id: DriverId, seconds: number, options: { seed?: number; conditions?: ConditionId[]; overheard?: string[] } = {}): Run {
  const run = riding(id, { seed: options.seed ?? 1, conditions: options.conditions ?? [] });
  const { ride } = run;
  if (!ride) throw new Error('No ride');
  delete ride.gossip;
  Object.assign(ride, { says: 'Something else.', done: 0, left: 40, stops: [(seconds * CLOCK.driving) / 40] });
  run.overheard = options.overheard ?? [];
  gossip(run, ride);
  return run;
}

const seeds = Array.from({ length: 300 }, (_, seed) => seed);
const heardFrom = (id: DriverId, seconds: number, options = {}) =>
  seeds.flatMap((seed) => gossipBy(settingOff(id, seconds, { seed, ...options }).ride?.gossip) ?? []);

describe('when it gets said', () => {
  it('is said by whoever is driving, in place of what they were going to say', () => {
    for (const id of talkers) {
      const lines = heardFrom(id, 30);
      expect(lines.length, id).toBeGreaterThan(100);
      expect(new Set(lines.map(({ speaker }) => speaker)), id).toEqual(new Set([id]));
    }
    const run = seeds.map((seed) => settingOff('norman', 30, { seed })).find(({ ride }) => ride?.gossip) as Run;
    expect(run.ride?.says).toBe(plain(gossipBy(run.ride?.gossip) as Gossip));
    expect(run.overheard).toEqual([run.ride?.gossip]);
  });

  it('is only said when there is time to read it', () => {
    expect(heardFrom('norman', 2)).toEqual([]);
    for (const line of heardFrom('norman', 3.4)) expect(secondsToRead(line)).toBeLessThanOrEqual(3.4);
  });

  it('leaves everything else about the day alone', () => {
    const run = riding('norman');
    const { ride } = run;
    if (!ride) throw new Error('No ride');
    Object.assign(ride, { done: 0, left: 40, stops: [1] });
    const before = structuredClone(run);
    gossip(run, ride);
    const said = { says: ride.says, gossip: ride.gossip };
    expect({ ...run, ride: { ...ride, ...said }, overheard: [] }).toEqual({ ...before, ride: { ...before.ride, ...said }, overheard: [] });
    expect(run.rng).toBe(before.rng);
  });

  it('only mentions the weather when there is some', () => {
    const topical = (conditions: ConditionId[]) => heardFrom('kev', 30, { conditions }).filter(({ needs }) => needs);
    expect(topical([])).toEqual([]);
    expect(topical(['aliens'])).toEqual([]);
    expect(topical(['rain']).length).toBeGreaterThan(20);
  });

  it('does not say the same thing again until everything else has been said', () => {
    const always = saidBy('barry').filter(({ needs }) => !needs).map(({ id }) => id);
    const [last, ...rest] = always;
    // One left. What's been said lately was about nobody Barry has anything to say about.
    const others = saidBy('doris').filter((line) => mentions(line).includes('barry')).map(({ id }) => id);
    expect(new Set(heardFrom('barry', 30, { overheard: [...rest, ...others, ...others, ...others] }).map(({ id }) => id))).toEqual(new Set([last]));
  });

  it('does not bring up whoever was just talked about', () => {
    const lately = ['kev-cabby', 'bernadette-vesper', 'tiny-norman'];
    const about = heardFrom('doris', 30, { overheard: lately }).flatMap(mentions);
    expect(about.length).toBeGreaterThan(100);
    for (const id of ['cabby', 'vesper', 'norman']) expect(about).not.toContain(id);
  });

  it.each(OPEN)('happens on about one ride in three (%s)', (city) => {
    let rides = 0;
    let told = 0;
    for (const seed of seeds.slice(0, 100)) {
      const run = startRun({ seed, city, loadout: loadoutFor(newSave()) });
      const style = STYLES[seed % STYLES.length];
      if (style) play(run, style);
      rides += run.results.filter(({ review }) => review).length;
      told += (run.overheard ?? []).filter((id) => gossipBy(id)).length;
    }
    expect(told / rides).toBeGreaterThan(0.27);
    expect(told / rides).toBeLessThan(0.41);
  });
});

describe('what the player remembers', () => {
  it('is kept with the encounters, and comes back without them', () => {
    const run = startRun({ seed: 1, loadout: loadoutFor(newSave()), heard: ['toll', 'kev-cabby', 'geese', 'tiny-norman'] });
    expect(run.heard).toEqual(['toll', 'geese']);
    expect(run.overheard).toEqual(['kev-cabby', 'tiny-norman']);
    run.seen = ['toll'];
    run.overheard = ['tiny-norman', 'kev-cabby'];
    const { heard } = bank({ ...newSave(), heard: ['toll', 'kev-cabby', 'geese', 'tiny-norman'] }, run);
    expect(heard).toEqual(['geese', 'tiny-norman', 'kev-cabby', 'toll']);
  });

  it('copes with a line that has been cut, and a day from before there was any', () => {
    expect(gossipBy('somebody-gone')).toBeUndefined();
    expect(gossipBy(undefined)).toBeUndefined();
    const run = startRun({ seed: 1, loadout: loadoutFor(newSave()) });
    delete run.overheard;
    expect(bank(newSave(), run).heard).toEqual([]);
  });
});

it('gives every name a colour it can be read on', () => {
  const shade = (hex: string) =>
    [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((sum, v, i) => sum + v * ([0.2126, 0.7152, 0.0722][i] as number), 0);
  for (const id of everybody) {
    const car = shade(driver(id).car);
    expect(Math.max((car + 0.05) / (shade('#240a12') + 0.05), 1.05 / (car + 0.05)), id).toBeGreaterThan(4.2);
  }
});
