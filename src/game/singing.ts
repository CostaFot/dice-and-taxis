import { SONGS } from '../content/songs.ts';
import { isChased } from './chase.ts';
import { chance, type Rng } from './rng.ts';
import { untilNext } from './time.ts';
import type { Ride, Run } from './types.ts';

/**
 * Two of the drivers are singers. When enough stops have gone well they sing for a few seconds, and now and then
 * the other one joins in over the radio. It's only for fun: it changes no dice, no time and no money.
 */
export const SINGING = {
  /** Stops that have to go well first. */
  stops: 2,
  /** Seconds there have to be before the next stop, or it'd be over before it had started. There's no hurry if that was the last one, because they can finish it at the kerb. */
  road: 2.5,
  /** How often it's both of them. */
  duet: 1 / 3,
};

/** Dice of its own, so that the rest of the day goes the way it would have without. */
const diceFor = ({ seed, index, highlights }: Run): Rng => ({ rng: Math.imul(seed ^ 0x50a6, 0x9e3779b1) + 7919 * index + 1299709 * highlights.length });

/** Once a stop's over. Says whether they've started singing, and then nobody needs to talk. */
export function sing(run: Run, ride: Ride, good: boolean): boolean {
  const songs = SONGS[ride.driver];
  delete ride.sings;
  if (!songs) return false;
  if (good) ride.cheers = (ride.cheers ?? 0) + 1;
  if (!good || (ride.cheers ?? 0) < SINGING.stops) return false;
  // It keeps until the next one. Nobody sings with the inspector behind them either.
  if (isChased(run) || (ride.stops.length > 0 && untilNext(ride) < SINGING.road)) return false;
  ride.cheers = 0;
  const song = chance(diceFor(run), SINGING.duet) ? songs.duet : songs.alone;
  ride.sings = song.id;
  ride.says = song.says;
  return true;
}
