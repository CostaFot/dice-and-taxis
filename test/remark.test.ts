import { describe, expect, it } from 'vitest';
import { play, STYLES, type Style } from '../scripts/bot.ts';
import { OPEN } from '../src/content/cities.ts';
import { DRIVERS, driver } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { bank, loadoutFor, newSave } from '../src/game/progress.ts';
import { isRemark, remark, remarks } from '../src/game/remark.ts';
import { startRun } from '../src/game/run.ts';
import type { DriverId, Encounter, Lines, Ride, Run } from '../src/game/types.ts';
import { riding } from './helpers.ts';

const list = (lines: Lines): readonly string[] => (typeof lines === 'string' ? [lines] : lines);
/** Everybody with a few things to say about anything. One line still works, but then they'll repeat it. */
const talkers = DRIVERS.filter(({ says }) => typeof says.default !== 'string');

/** Things that happen that this driver's got nothing in particular to say about. */
const ordinary = (id: DriverId): Encounter[] => ENCOUNTERS.filter((item) => !item.not?.includes(id) && remarks(driver(id), item).length === 1);

const rideOf = ({ ride }: Run): Ride => {
  if (!ride) throw new Error('No ride');
  return ride;
};

/** What they'd say at so many stops in a row. */
function saying(id: DriverId, stops: number, options: { seed?: number; overheard?: string[] } = {}): { run: Run; said: string[] } {
  const run = riding(id, { seed: options.seed ?? 1 });
  run.overheard = options.overheard ?? [];
  const items = ordinary(id);
  const said = Array.from({ length: stops }, (_, i) => {
    const item = items[i] as Encounter;
    run.seen.push(item.id);
    return remark(run, rideOf(run), item);
  });
  return { run, said };
}

describe('what they say when something starts', () => {
  it('is one of at least four things, if they’ve got nothing in particular to say', () => {
    for (const { name, says } of talkers) {
      expect(list(says.default).length, name).toBeGreaterThanOrEqual(4);
      const all = Object.values(says).flatMap(list);
      expect(new Set(all).size, name).toBe(all.length);
    }
  });

  it('is never the same thing twice on one ride', () => {
    const twice: string[] = [];
    let rides = 0;
    for (const city of OPEN) {
      for (let seed = 0; seed < 40; seed++) {
        const run = startRun({ seed, city, loadout: loadoutFor(newSave()) });
        let stops: number[] | undefined;
        let at: Run['encounter'] = null;
        let said: string[] = [];
        play(run, STYLES[seed % STYLES.length] as Style, ({ ride, encounter }) => {
          if (!ride || !encounter || encounter === at) return;
          at = encounter;
          // Another car's got stops of its own.
          if (ride.stops !== stops) said = [];
          stops = ride.stops;
          if (said.length === 1) rides++;
          if (said.includes(encounter.says) && talkers.some(({ id }) => id === ride.driver)) twice.push(`${ride.driver}: ${encounter.says}`);
          said.push(encounter.says);
        });
      }
    }
    expect(rides).toBeGreaterThan(100);
    expect(twice).toEqual([]);
  });

  it('is what fits best, until they’ve said it', () => {
    const doris = driver('doris');
    const about = ENCOUNTERS.find((item) => remarks(doris, item).length > 1) as Encounter;
    const [best, next] = remarks(doris, about) as [string[], string[]];
    const { run } = saying('doris', 0);
    expect(best).toContain(remark(run, rideOf(run), about));
    expect(next).toContain(remark(run, rideOf(run), about));
  });

  it('starts again with the oldest once they’ve said everything', () => {
    const lines = list(driver('doris').says.default);
    const { said } = saying('doris', lines.length + 2);
    expect(new Set(said.slice(0, lines.length))).toEqual(new Set(lines));
    expect(said.slice(lines.length)).toEqual(said.slice(0, 2));
  });

  it('is something new to the player for as long as it can be', () => {
    const lines = list(driver('kev').says.default);
    for (let seed = 0; seed < 20; seed++) {
      const first = saying('kev', 2, { seed });
      const second = saying('kev', lines.length - 2, { seed: seed + 100, overheard: first.run.overheard ?? [] });
      expect(new Set([...first.said, ...second.said])).toEqual(new Set(lines));
    }
  });

  it('isn’t always in the same order', () => {
    const first = Array.from({ length: 60 }, (_, seed) => saying('tiny', 1, { seed }).said[0]);
    expect(new Set(first)).toEqual(new Set(list(driver('tiny').says.default)));
  });

  it('is remembered from one day to the next', () => {
    const { run, said } = saying('steve', 1);
    const heard = (run.overheard ?? []).filter(isRemark);
    expect(heard).toHaveLength(1);
    const save = bank(newSave(), run);
    expect(save.heard).toEqual(expect.arrayContaining(heard));
    const next = startRun({ seed: 2, loadout: loadoutFor(save), heard: save.heard });
    expect(next.overheard).toEqual(heard);
    expect(next.heard).not.toEqual(expect.arrayContaining(heard));
    expect(said).toHaveLength(1);
  });

  it('leaves everything else about the day alone', () => {
    const run = riding('norman');
    const ride = rideOf(run);
    const before = structuredClone(run);
    remark(run, ride, ordinary('norman')[0] as Encounter);
    expect({ ...run, ride: { ...ride, said: [] }, overheard: [] }).toEqual({ ...before, ride: { ...before.ride, said: [] }, overheard: [] });
  });
});
