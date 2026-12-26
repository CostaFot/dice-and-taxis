import { describe, expect, it } from 'vitest';
import { bank, isQuick, loadoutFor, markedIn, milestoneOf, newSave, type Save, scoreRun } from '../src/game/progress.ts';
import { startRun, tierOf } from '../src/game/run.ts';
import { trackDay } from '../src/game/track.ts';
import { CHASE, TIERS, TRACK } from '../src/game/tuning.ts';
import type { Run } from '../src/game/types.ts';
import { unlockedBy } from '../src/game/unlocked.ts';
import { lightFor } from '../src/ui/format.ts';
import { play, STYLES } from '../scripts/bot.ts';

const had = (days: number): Save => ({ ...newSave(), days, inspectorSince: days - CHASE.every[0], inspectorDue: days + 1, inspectorNext: 'normal', welcome: true, best: 900, recent: [{ day: days, points: 900 }] });

function day(save: Save, quick: boolean, seed = 7): Run {
  const run = startRun({ seed, loadout: loadoutFor(save, quick), quick });
  play(run, STYLES[0] as (typeof STYLES)[number]);
  return run;
}

describe('a short day somebody’s chosen', () => {
  it('isn’t on offer for the first three days', () => {
    expect(isQuick({ ...newSave(), days: 2, quick: true })).toBe(false);
    expect(isQuick({ ...newSave(), days: 3, quick: true })).toBe(true);
  });

  it('is a morning ride and a night one', () => {
    const run = startRun({ seed: 1, loadout: loadoutFor(newSave()), quick: true });
    expect([run.journeys, tierOf(run), lightFor(run)]).toEqual([2, TIERS[0], 'day']);
    expect([tierOf({ ...run, index: 1 }), lightFor({ ...run, index: 1 })]).toEqual([TIERS[4], 'night']);
  });

  it('has nothing for getting to the end, and keeps its own scores', () => {
    const save = had(5);
    const run = day(save, true);
    expect(scoreRun(run).lines.map(({ label }) => label)).not.toContain('Made it to the end');
    expect(scoreRun(run).lines.map(({ label }) => label)).not.toContain('Didn’t miss any');
    const after = bank(save, run);
    const { total } = scoreRun(run);
    expect(after).toMatchObject({ days: 6, points: total, best: 900, recent: save.recent, quickBest: total, quickBestIn: { normal: total }, quickRecent: [{ day: 6, points: total }] });
    expect(milestoneOf(run, { ...save, editions: { normal: 1 }, best: 0 })).not.toBe('best');
  });

  it('leaves the companies and the inspector where they were', () => {
    const save = had(6);
    const after = bank(save, day(save, true));
    expect(trackDay(after)).toBe(trackDay(save));
    expect(markedIn(save)).toBe('normal');
    expect(markedIn(after)).toBe('normal');
    // However many short days go by, he's still the same distance off.
    let later = save;
    for (let seed = 1; seed <= CHASE.every[1] + 1; seed++) later = bank(later, day(later, true, seed));
    expect([markedIn(later), later.inspectorDue! - later.days]).toEqual(['normal', save.inspectorDue! - save.days]);
    expect([after.loyalty, after.won, after.welcome]).toEqual([save.loyalty, save.won, true]);
    expect(loadoutFor(save, true).money).toBe(loadoutFor(save).money - TRACK.welcome);
  });

  it('doesn’t settle the four days early', () => {
    const save = had(3 + TRACK.days - 1);
    expect(trackDay(save)).toBe(TRACK.days);
    const after = bank({ ...save, favourite: 'crown' }, day(save, true));
    expect(unlockedBy(save, after).filter((item) => 'favourite' in item || 'welcome' in item || 'wanted' in item)).toEqual([]);
  });
});
