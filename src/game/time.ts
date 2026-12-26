import { legsNow, offerBy, rideMinutes } from './booking.ts';
import { timeAt } from './pace.ts';
import { tierOf, wayOf } from './run.ts';
import { CLOCK, CITY_TIGHTER } from './tuning.ts';
import type { Ride, Run } from './types.ts';

/** Minutes until an ordinary driver reaches you, for guessing before you've picked one. */
export const PICKUP = 6;
/** Fewer spare minutes than this and it's worth mentioning. */
export const SOON = 5;
/** And fewer than this is the last chance. */
export const LAST = 3;

/**
 * How worried to be about the time. Anything that gets nervous goes by this, so it all gets
 * nervous together. `last` is when hurrying still helps. `late` is when it doesn't.
 */
export type Hurry = 'calm' | 'soon' | 'last' | 'late';

export const hurryFor = (spare: number): Hurry => (spare < 0 ? 'late' : spare < LAST ? 'last' : spare < SOON ? 'soon' : 'calm');

export interface TimeLeft {
  /** Minutes you can waste and still be on time, if nothing happens. Below zero it's how late you'd be. */
  spare: number;
  /** What this journey would have started with on an ordinary day. */
  full: number;
  hurry: Hurry;
}

/** Goes by the car you're in, or the driver you've chosen, or an ordinary one if you haven't. */
export function timeLeft(run: Run): TimeLeft {
  const { journey, market, phase } = run;
  const chosen = phase === 'booking' ? offerBy(run, market.selected) : null;
  const car = phase === 'cancelled' ? null : run.ride;

  let needed = PICKUP + wayOf(journey).minutes;
  if (car) needed = Math.max(0, car.pickup.left) + Math.max(0, car.left);
  else if (chosen) needed = chosen.away + rideMinutes(run, chosen.driver);

  const spare = journey.deadline - run.clock - needed;
  return { spare, full: tierOf(run).slack + run.loadout.extraMinutes - CITY_TIGHTER[run.city ?? 'normal'] - PICKUP, hurry: hurryFor(spare) };
}

/** The same, whoever you're looking at. It only goes down while you're finding a car, so it's for whatever shouldn't change its mind with every tap. */
export const clockLeft = (run: Run): TimeLeft => timeLeft({ ...run, market: { ...run.market, selected: null } });

/** Minutes of road before something happens, or they're there. */
function roadToNext(run: Run, ride: Ride): number {
  const legs = legsNow(run, ride);
  const gone = timeAt(legs, ride.done);
  // They can be all but there, with so little left that rounding says none of the road is. There's nothing to take a share of.
  if (gone >= 1) return ride.left;
  return Math.max(0, (timeAt(legs, ride.stops[0] ?? 1) - gone) / (1 - gone)) * ride.left;
}

/** Minutes that go by in a second of driving. It's fewer when there's something to look at and hardly any road to do it on. */
export const drivingPace = (run: Run, ride: Ride): number => (ride.lull ? Math.min(CLOCK.driving, roadToNext(run, ride) / ride.lull) : CLOCK.driving);

/** Seconds before something happens, or they're there. */
export const untilNext = (run: Run, ride: Ride): number => Math.max(ride.lull ?? 0, roadToNext(run, ride) / CLOCK.driving);

/** Seconds to notice that somebody's talking, and how many letters get read in one. */
const READING = { notice: 0.5, letters: 18 };

export const toRead = (says: string): number => READING.notice + says.length / READING.letters;
