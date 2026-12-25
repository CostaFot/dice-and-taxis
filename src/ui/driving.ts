import { FEEL } from '../feel.ts';
import { untilNext } from '../game/time.ts';
import type { Run } from '../game/types.ts';

/**
 * How fast the taxi looks like it's going. The rules only know one speed, so this makes their seconds longer: the day's
 * clock slows down with the taxi, and everybody gets there on the same minute as they would have.
 */

interface Change {
  /** Seconds it'd be at full speed. */
  road: number;
  /** Seconds it is. */
  takes: number;
}

/** The slow end of it, as a share of full speed, if the speed changes steadily in between. It never gets to nothing, or nobody would arrive. */
const slowest = ({ road, takes }: Change): number => (2 * road) / takes - 1;

const { stopping, starting, warning } = FEEL.brakes;

/** How fast it's going with this many seconds of road left. */
function braking(until: number): number {
  const slow = slowest(stopping);
  return Math.sqrt(slow ** 2 + (1 - slow ** 2) * Math.min(1, Math.max(0, until) / stopping.road));
}

/** And this many seconds after it set off. */
function pullingAway(since: number): number {
  const slow = slowest(starting);
  return slow + (1 - slow) * Math.min(1, since / starting.takes);
}

/** As a share of full speed. */
export const speedAt = (until: number, since: number): number => Math.min(braking(until), pullingAway(since));

/** Seconds before it stops, with the brakes on. */
export function stopsIn(until: number): number {
  if (until > stopping.road) return until - stopping.road + stopping.takes;
  const slow = slowest(stopping);
  return ((braking(until) - slow) / (1 - slow)) * stopping.takes;
}

/** Whether something's about to happen and it's time to say so. Getting there isn't something happening. */
export function isWarned(run: Run): boolean {
  const { phase, ride } = run;
  return phase === 'ride' && ride !== null && ride.stops.length > 0 && stopsIn(untilNext(run, ride)) <= warning;
}
