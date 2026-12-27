import { describe, expect, it } from 'vitest';
import { DRIVERS } from '../src/content/drivers.ts';
import { bank, journeysOn, loadoutFor, newSave, onBasics, OPENINGS, type Save, tripsIn } from '../src/game/progress.ts';
import { startRun } from '../src/game/run.ts';
import type { DriverId } from '../src/game/types.ts';
import { chooseCompany } from '../src/game/track.ts';
import { type Unlock, unlockedBy } from '../src/game/unlocked.ts';
import { unlockCues, CROWD } from '../src/sound/cues.ts';
import { play, STYLES } from '../scripts/bot.ts';
import { at } from './helpers.ts';

const kindOf = (unlock: Unlock): string => Object.keys(unlock).find((key) => key !== 'level') as string;

/** Somebody who's been driven around by them this often. */
const riddenWith = (save: Save, trips: Partial<Record<DriverId, number>>): Save => ({
  ...save,
  history: Object.fromEntries(Object.entries(trips).map(([id, n]) => [id, { trips: n, first: null, last: null, review: null, news: null }])),
});

describe('what a day’s brought', () => {
  it('is nothing at all when nothing’s new', () => {
    const save: Save = { ...newSave(), met: ['doris'], points: 100 };
    expect(unlockedBy(save, { ...save, points: 200, days: 1 })).toEqual([]);
  });

  it('goes from the smallest to the biggest, with a city last', () => {
    const before = riddenWith({ ...at(6), met: ['doris', 'gloria'] }, { doris: 3, gloria: 1 });
    const after = riddenWith({ ...before, met: ['doris', 'gloria', 'steve', 'kev'], points: at(8).points }, { doris: 4, gloria: 2, steve: 1, kev: 1 });
    const unlocks = unlockedBy(before, after);
    expect(unlocks.map(kindOf)).toEqual(['met', 'met', 'known', 'drivers', 'city']);
    // In the order they turned up.
    expect(unlocks.slice(0, 3)).toEqual([{ met: 'steve' }, { met: 'kev' }, { known: 'doris' }]);
    expect(unlocks.at(-1)).toMatchObject({ city: 'eldritch' });
  });

  it('has the taxi companies on it once, at the end of the third day, with where they stand by then', () => {
    let save: Save = { ...newSave(), loyalty: { crown: 30, velocity: 0, guild: 0 } };
    const days = [1, 2, 3, 4, 5].map((day) => {
      const before = save;
      save = { ...save, days: day, loyalty: { ...save.loyalty, crown: 30 + day } };
      return unlockedBy(before, save);
    });
    expect(days).toEqual([[], [], [{ companies: { crown: 33, velocity: 0, guild: 0 } }], [], []]);
    // After anybody new, and before anything that opens.
    const [before, after] = [{ ...at(6), days: 2 }, { ...at(8), days: 3, met: ['doris'] as DriverId[] }];
    expect(unlockedBy(before, after).map(kindOf)).toEqual(['met', 'companies', 'drivers', 'city']);
  });

  it('has what the companies made of the fourth day, and it stops being a choice once they’ve chosen', () => {
    const before: Save = { ...newSave(), days: 6 };
    const after: Save = { ...before, days: 7 };
    expect(unlockedBy(before, { ...after, favourite: 'velocity' })).toEqual([{ favourite: 'velocity' }]);
    expect(unlockedBy(before, { ...after, welcome: true })).toEqual([{ welcome: 20 }]);
    const tied: Save = { ...after, wanted: ['crown', 'guild'] };
    expect(unlockedBy(before, tied)).toEqual([{ wanted: ['crown', 'guild'] }]);
    expect(unlockedBy(before, chooseCompany(tied, 'guild'))).toEqual([{ favourite: 'guild' }]);
    // The day after, it isn't news.
    expect(unlockedBy(after, { ...after, days: 8, favourite: 'velocity' })).toEqual([]);
  });

  it('is only people, for somebody who’s had everything open all along', () => {
    const before: Save = { ...newSave(), allOpen: true };
    expect(unlockedBy(before, { ...before, met: ['doris'], points: at(9).points })).toEqual([{ met: 'doris' }]);
  });

  it('is everything there is, once each, and never the same thing twice, apart from who’s picked them this time', () => {
    for (const style of STYLES) {
      let save = newSave();
      const had: string[] = [];
      let most = 0;
      let verdicts = 0;
      for (let day = 0; day < 60; day++) {
        const run = startRun({ seed: day * 31 + 7, loadout: loadoutFor(save), known: save.known, met: save.met, heard: save.heard, trips: tripsIn(save), shown: save.shown, journeys: journeysOn(save), firstDay: day === 0, basics: onBasics(save) });
        play(run, style);
        const after = bank(save, run);
        const unlocks = unlockedBy(save, after);
        most = Math.max(most, unlocks.length);
        const isVerdict = (unlock: Unlock) => ['favourite', 'wanted', 'welcome'].includes(kindOf(unlock));
        verdicts += unlocks.filter(isVerdict).length;
        had.push(...unlocks.filter((unlock) => !isVerdict(unlock)).map((unlock) => ('city' in unlock ? unlock.city : 'drivers' in unlock ? 'drivers' : JSON.stringify(unlock))));
        save = after;
      }
      expect(new Set(had).size).toBe(had.length);
      // Every fourth day, from the seventh.
      expect(verdicts).toBe(14);
      expect(had.filter((id) => id.includes('met'))).toHaveLength(save.met.length);
      expect(had.filter((id) => id.includes('companies'))).toHaveLength(1);
      expect(had).toEqual(expect.arrayContaining(OPENINGS.map((opening) => ('city' in opening ? opening.city : 'drivers'))));
      // Any more than this and there's nowhere to put them.
      expect(most).toBeLessThanOrEqual(12);
    }
  });

  it('shows you two people who only work in a city, so there had better be two', () => {
    for (const opening of OPENINGS) if ('city' in opening) expect(DRIVERS.filter(({ city }) => city === opening.city).length).toBeGreaterThanOrEqual(2);
  });
});

describe('what it sounds like', () => {
  const pop = (unlock: Unlock, n: number) => unlockCues(unlock, n).find((cue) => 'play' in cue && cue.play === 'unlock');

  it('is a note higher every time, whatever turns over', () => {
    const everything: Unlock[] = [{ met: 'doris' }, { known: 'kev' }, { companies: newSave().loyalty }, { favourite: 'crown' }, { wanted: ['crown', 'guild'] }, { welcome: 20 }, ...OPENINGS];
    everything.forEach((unlock, n) => expect(pop(unlock, n)).toMatchObject({ n }));
  });

  it('makes more of a city than of anything else, and has a pop for every face on the wide one', () => {
    const [crowd, city] = [OPENINGS.find((opening) => 'drivers' in opening), OPENINGS.find((opening) => 'city' in opening)] as [Unlock & { drivers: DriverId[] }, Unlock];
    expect(unlockCues(city, 0)).toContainEqual(expect.objectContaining({ play: 'tada' }));
    expect(unlockCues(crowd, 0)).toContainEqual(expect.objectContaining({ play: 'arrivals', n: Math.min(crowd.drivers.length, CROWD) }));
    expect(unlockCues({ met: 'doris' }, 0).filter((cue) => 'play' in cue)).toHaveLength(1);
  });
});
