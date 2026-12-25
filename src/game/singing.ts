import { driver } from '../content/drivers.ts';
import { SONGS } from '../content/songs.ts';
import { isChased } from './chase.ts';
import { chance, type Rng } from './rng.ts';
import { untilNext } from './time.ts';
import { REVIEW } from './tuning.ts';
import type { DriverId, Ride, Run, SongId } from './types.ts';

/**
 * Two of the drivers are singers. When enough stops have gone well they sing for a few seconds, and now and then
 * the other one joins in over the radio. If they've been happy with you, you get the whole song at the other end.
 * It's only for fun: it changes no dice, no time and no money.
 */
export const SINGING = {
  /** Stops that have to go well first. */
  stops: 2,
  /** Seconds there have to be before the next stop, or it'd be over before it had started. It's more than there always is (`LULL`). There's no hurry if that was the last one, because they can finish it at the kerb. */
  road: 3,
  /** How often it's both of them. */
  duet: 1 / 3,
  /** How often it's their other goodbye, on a ride that didn't earn a song. */
  bye: 1 / 2,
};

/** Dice of its own, so that the rest of the day goes the way it would have without. */
const diceFor = ({ seed, index, highlights }: Run, salt = 0x50a6): Rng => ({ rng: Math.imul(seed ^ salt, 0x9e3779b1) + 7919 * index + 1299709 * highlights.length });

/** Once a stop's over. Says whether they've started singing, and then nobody needs to talk. */
export function sing(run: Run, ride: Ride, good: boolean): boolean {
  const songs = SONGS[ride.driver];
  delete ride.sings;
  if (!songs) return false;
  if (good) ride.cheers = (ride.cheers ?? 0) + 1;
  if (!good || (ride.cheers ?? 0) < SINGING.stops) return false;
  // It keeps until the next one. Nobody sings with the inspector behind them either.
  if (isChased(run) || (ride.stops.length > 0 && untilNext(run, ride) < SINGING.road)) return false;
  ride.cheers = 0;
  const song = chance(diceFor(run), SINGING.duet) ? songs.duet : songs.alone;
  ride.sings = song.id;
  ride.says = song.says;
  return true;
}

/** What whoever got you there says as you get out. If they're singing it, it's the whole song. */
export interface Parting {
  id: DriverId;
  says: string;
  sings?: SongId;
}

/** Nothing, if nobody got you there or they never say goodbye. It's worked out and not kept, so it's the same every time you look. */
export function partingFrom(run: Run): Parting | null {
  const review = run.results.at(-1)?.review;
  if (!review) return null;
  const { id, farewell } = driver(review.driver);
  const songs = SONGS[id];
  if (!songs) return farewell ? { id, says: farewell } : null;
  const dice = diceFor(run, 0x7e1d);
  if (review.stars >= REVIEW.happy) {
    const song = chance(dice, SINGING.duet) ? songs.duet : songs.alone;
    return { id, says: song.whole, sings: song.id };
  }
  return { id, says: farewell && !chance(dice, SINGING.bye) ? farewell : songs.bye };
}
