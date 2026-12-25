/**
 * How far along a road somebody is by a certain time. Roadworks take longer to get through than an open road, so half
 * the time isn't half the way. Both of these go from 0 to 1.
 */

/** A piece of road, and how long it takes compared with the others. */
export interface Leg {
  length: number;
  minutes: number;
}

/** Goes along until this much of one thing's been used up, and says how much of the other has. */
function across(legs: readonly Leg[], share: number, by: keyof Leg, other: keyof Leg): number {
  const [all, rest] = [by, other].map((what) => legs.reduce((sum, leg) => sum + leg[what], 0)) as [number, number];
  const wanted = Math.max(0, Math.min(1, share));
  if (all <= 0 || rest <= 0) return wanted;
  let left = wanted * all;
  let sum = 0;
  for (const leg of legs) {
    if (left <= leg[by]) return Math.min(1, (sum + (leg[by] > 0 ? (leg[other] * left) / leg[by] : 0)) / rest);
    left -= leg[by];
    sum += leg[other];
  }
  return 1;
}

/** How much of the time has gone once they're this far along. */
export const timeAt = (legs: readonly Leg[], share: number): number => across(legs, share, 'length', 'minutes');
/** How far along they are once this much of the time has gone. */
export const shareAt = (legs: readonly Leg[], time: number): number => across(legs, time, 'minutes', 'length');
