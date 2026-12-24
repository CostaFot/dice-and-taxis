import { describe, expect, it } from 'vitest';
import { SONGS } from '../src/content/songs.ts';
import { perform } from '../src/game/engine.ts';
import { newSave } from '../src/game/progress.ts';
import { SINGING } from '../src/game/singing.ts';
import type { DriverId, Ride, Run } from '../src/game/types.ts';
import { cuesFor } from '../src/sound/cues.ts';
import { SONG_SOUNDS } from '../src/sound/singing.ts';
import type { State } from '../src/ui/store.ts';
import { meet, riding } from './helpers.ts';

const SINGERS = Object.keys(SONGS) as DriverId[];

const rideOf = ({ ride }: Run): Ride => {
  if (!ride) throw new Error('No ride');
  return ride;
};

/** A stop that's just gone well, or hasn't. */
function stop(run: Run, good = true): void {
  meet(run, 'geese');
  if (run.encounter) Object.assign(run.encounter, { stage: 'result', good, outcome: { text: '', minutes: 1 } });
}

/** With nothing else in the way, on a ride with one good stop behind it. */
function warmedUp(id: DriverId, seed = 1): Run {
  const run = riding(id, { seed });
  Object.assign(rideOf(run), { stops: [], cheers: SINGING.stops - 1 });
  stop(run);
  return run;
}

function after(run: Run): Run {
  const next = structuredClone(run);
  perform(next, { type: 'continue' });
  return next;
}

describe('the singers', () => {
  it('sing after every second stop that goes well, and then start counting again', () => {
    for (const id of SINGERS) {
      const run = riding(id);
      const ride = rideOf(run);
      ride.stops = [];
      const sang = [true, false, true, true, true, false, true].map((good) => {
        stop(run, good);
        perform(run, { type: 'continue' });
        return Boolean(ride.sings);
      });
      expect(sang, id).toEqual([false, false, true, false, true, false, false]);
    }
  });

  it('are the only ones who do', () => {
    for (const id of ['doris', 'tattie', 'misty'] as const) expect(rideOf(after(warmedUp(id))).sings, id).toBeUndefined();
  });

  it('change nothing but what gets said', () => {
    for (const id of SINGERS) {
      const run = warmedUp(id);
      const quiet = structuredClone(run);
      rideOf(quiet).cheers = 0;
      const [sung, not] = [after(run), after(quiet)];
      expect(rideOf(sung).sings).toBeDefined();
      expect(rideOf(not).sings).toBeUndefined();
      for (const each of ['rng', 'clock', 'money', 'phase', 'journey'] as const) expect(sung[each], each).toEqual(not[each]);
      for (const each of ['left', 'mood', 'stops', 'done'] as const) expect(rideOf(sung)[each], each).toEqual(rideOf(not)[each]);
    }
  });

  it('wait for the stop after when there’s one just ahead, and whenever the inspector’s behind them', () => {
    const run = warmedUp('lyra');
    const ride = rideOf(run);
    const busy = structuredClone(run);
    rideOf(busy).stops = [ride.done + 0.001];
    const chased = structuredClone(run);
    chased.chase = { on: chased.index, again: false };
    for (const each of [busy, chased]) {
      const next = rideOf(after(each));
      expect(next.sings).toBeUndefined();
      expect(next.cheers).toBe(SINGING.stops);
    }
  });

  it('get joined by the other one now and then', () => {
    for (const id of SINGERS) {
      const songs = Array.from({ length: 90 }, (_, seed) => rideOf(after(warmedUp(id, seed + 1))).sings);
      const both = songs.filter((song) => song === SONGS[id]?.duet.id).length;
      expect(songs.every(Boolean)).toBe(true);
      expect(both, id).toBeGreaterThan(90 * SINGING.duet * 0.6);
      expect(both, id).toBeLessThan(90 * SINGING.duet * 1.4);
    }
  });

  it('have a song for each, and say so in a line that fits', () => {
    const all = Object.values(SONGS).flatMap(({ alone, duet }) => [alone, duet]);
    expect(all.map(({ id }) => id).toSorted()).toEqual(Object.keys(SONG_SOUNDS).toSorted());
    for (const { id, says } of all) expect(says.length, id).toBeLessThanOrEqual(72);
  });

  it('sing it instead of saying it, unless the music’s off', () => {
    const run = warmedUp('viola');
    const next = after(run);
    const heard = (music: boolean) => {
      const day: State = { who: 0, save: newSave(), run, screen: 'day', finished: null, dossier: null, sound: { on: true, music } };
      return cuesFor(day, { ...day, run: next }).filter((cue) => 'sings' in cue || 'says' in cue);
    };
    expect(heard(true)).toEqual([expect.objectContaining({ by: 'viola', sings: rideOf(next).sings })]);
    expect(heard(false)).toEqual([expect.objectContaining({ who: 'viola', says: rideOf(next).says })]);
  });
});
