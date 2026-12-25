import { describe, expect, it } from 'vitest';
import { CHAT } from '../src/content/chat.ts';
import { DRIVERS, driver } from '../src/content/drivers.ts';
import { SONGS } from '../src/content/songs.ts';
import { perform } from '../src/game/engine.ts';
import { slipIn } from '../src/game/familiar.ts';
import { newSave } from '../src/game/progress.ts';
import { partingFrom, SINGING } from '../src/game/singing.ts';
import { FAMILIAR } from '../src/game/tuning.ts';
import type { DriverId, Ride, Run } from '../src/game/types.ts';
import { type Cue, cuesFor } from '../src/sound/cues.ts';
import { BAR, saidAndSung, SONG, SONG_SOUNDS, WHOLE_SONG, WHOLE_SONGS } from '../src/sound/singing.ts';
import type { State } from '../src/ui/store.ts';
import { meet, riding, until } from './helpers.ts';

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
    expect(Object.keys(WHOLE_SONGS).toSorted()).toEqual(Object.keys(SONG_SOUNDS).toSorted());
    for (const { id, says, whole } of all) for (const line of [says, whole]) expect(line.length, id).toBeLessThanOrEqual(72);
  });

  it('sing it instead of saying it, unless the music’s off', () => {
    const run = warmedUp('viola');
    const next = after(run);
    const heard = (music: boolean) => {
      const day: State = { who: 0, save: newSave(), run, screen: 'day', finished: null, dossier: null, sound: { on: true, music }, feel: {}, next: null };
      return cuesFor(day, { ...day, run: next }).filter((cue) => 'sings' in cue || 'says' in cue);
    };
    expect(heard(true)).toEqual([expect.objectContaining({ by: 'viola', sings: rideOf(next).sings })]);
    expect(heard(false)).toEqual([expect.objectContaining({ who: 'viola', says: rideOf(next).says })]);
  });
});

/** At the kerb, after a ride that they gave this many stars. The state just before it as well, for the sounds. */
function dropped(id: DriverId, stars = 5, { seed = 1, trips = 40 } = {}): { was: Run; run: Run } {
  const run = riding(id, { seed });
  // They've been out together so often that there's nothing left to let slip.
  run.trips = { ...run.trips, [id]: trips };
  Object.assign(rideOf(run), { stops: [], shouted: false });
  let was = structuredClone(run);
  until(run, () => {
    if (run.phase === 'results') return true;
    was = structuredClone(run);
    return false;
  });
  const review = run.results.at(-1)?.review;
  if (!review) throw new Error('Nobody got you there');
  review.stars = stars;
  return { was, run };
}

const heardAt = ({ was, run }: { was: Run; run: Run }, music = true): Cue[] => {
  const day: State = { who: 0, save: newSave(), run: was, screen: 'day', finished: null, dossier: null, sound: { on: true, music }, feel: {}, next: null };
  return cuesFor(day, { ...day, run }).filter((cue) => 'sings' in cue || 'says' in cue);
};

describe('the whole song', () => {
  it('is for a ride they were happy with, and nobody else’s', () => {
    for (const id of SINGERS) {
      for (const stars of [4, 5]) expect(partingFrom(dropped(id, stars).run)?.sings, `${id}, ${stars}`).toBeDefined();
      for (const stars of [1, 2, 3]) expect(partingFrom(dropped(id, stars).run)?.sings, `${id}, ${stars}`).toBeUndefined();
    }
    expect(partingFrom(dropped('priya').run)).toEqual({ id: 'priya', says: driver('priya').farewell });
    expect(partingFrom(dropped('doris').run)).toBeNull();
  });

  it('is a duet about as often as it is on the way, and the same one every time you look', () => {
    for (const id of SINGERS) {
      const songs = Array.from({ length: 90 }, (_, seed) => {
        const { run } = dropped(id, 5, { seed: seed + 1 });
        expect(partingFrom(run)).toEqual(partingFrom(structuredClone(run)));
        return partingFrom(run)?.sings;
      });
      const both = songs.filter((song) => song === SONGS[id]?.duet.id).length;
      expect(both, id).toBeGreaterThan(90 * SINGING.duet * 0.6);
      expect(both, id).toBeLessThan(90 * SINGING.duet * 1.4);
    }
  });

  it('takes the place of goodbye, and with the music off it’s only said', () => {
    for (const id of SINGERS) {
      const there = dropped(id);
      const parting = partingFrom(there.run);
      expect(heardAt(there)).toEqual([expect.objectContaining({ by: id, sings: parting?.sings, whole: true })]);
      expect(heardAt(there, false)).toEqual([expect.objectContaining({ who: id, says: parting?.says })]);
    }
  });

  it('waits until they’ve told you something new', () => {
    for (const id of SINGERS) {
      const there = dropped(id, 5, { trips: (FAMILIAR.facts[0] ?? 1) - 1 });
      const slip = slipIn(there.run);
      expect(slip?.id).toBe(id);
      expect(heardAt(there)).toEqual([expect.objectContaining({ who: id, says: slip?.says }), expect.objectContaining({ by: id, whole: true })]);
    }
  });

  it('is ten or twelve seconds, and the glow never pulses faster than it does on the way', () => {
    expect(WHOLE_SONG).toBeGreaterThan(10);
    expect(WHOLE_SONG).toBeLessThanOrEqual(12);
    expect(SONG).toBeLessThan(5);
    // One a bar. Three in a second is where it starts to matter (WCAG 2.3.1).
    expect(1 / BAR).toBeLessThan(1);
  });

  it('isn’t missed by anybody who didn’t earn it, because they get one of two goodbyes', () => {
    for (const id of SINGERS) {
      const said = new Set(Array.from({ length: 40 }, (_, seed) => partingFrom(dropped(id, 2, { seed: seed + 1 }).run)?.says));
      expect([...said].toSorted()).toEqual([driver(id).farewell, SONGS[id]?.bye].toSorted());
    }
  });
});

describe('a note or two in the middle of a sentence', () => {
  const sung = (line: string) => saidAndSung(line).filter((_, i) => i % 2 === 1);
  const chatOf = (id: DriverId) => CHAT.filter(({ speaker }) => speaker === id).map(({ says }) => says);

  it('is the part that’s written as la, and nothing else is', () => {
    expect(saidAndSung('Yes! La la LAAA! No.')).toEqual(['Yes! ', 'La la LAAA', '! No.']);
    expect(saidAndSung('I’m late. That’s a lad in a lab. Voilà.')).toHaveLength(1);
  });

  it('turns up when they say yes, on the way, and as you get out', () => {
    for (const id of SINGERS) {
      const { accept, idle } = driver(id);
      for (const lines of [accept, idle, chatOf(id), [SONGS[id]?.bye ?? '']]) {
        const those = lines.filter((line) => sung(line).length > 0);
        expect(those.length, id).toBeGreaterThan(0);
        for (const line of those) {
          expect(sung(line), line).toHaveLength(1);
          expect(sung(line)[0]?.match(/la+/gi)?.length, line).toBeLessThanOrEqual(3);
          expect(line.length, line).toBeLessThanOrEqual(72);
        }
      }
    }
  });

  it('is only ever one of the two of them', () => {
    for (const d of DRIVERS.filter(({ id }) => !SINGERS.includes(id))) {
      const said = [d.quote, ...d.accept, ...d.reject, ...d.idle, ...d.good, ...d.bad, ...chatOf(d.id)];
      expect(said.filter((line) => sung(line).length > 0), d.name).toEqual([]);
    }
  });
});
