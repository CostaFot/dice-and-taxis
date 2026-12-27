import { INSPECTOR, type Incarnation } from '../content/inspector.ts';
import { minutesBy } from './booking.ts';
import { atWork, type Powered } from './powers.ts';
import { type Rng, whole } from './rng.ts';
import { cityFor, minutesFor, wayOf } from './run.ts';
import { routeLength, spotOn } from './city.ts';
import { reaches } from './trouble.ts';
import { CHASE } from './tuning.ts';
import type { ActiveCondition, Ride, Run } from './types.ts';

/**
 * When Inspector Yesterday turns up, and whether he catches you. He takes the place of something that would have
 * happened anyway, so a day with him in it isn't a longer one. What he says is in `src/content/inspector.ts`, and
 * once he's caught up he's an encounter like any other.
 */

/** Dice of his own, so that the rest of the day goes the way it would have without him. */
const diceFor = (seed: number): Rng => ({ rng: Math.imul(seed ^ 0x1908, 0x9e3779b1) });

/** Which journey he turns up on, on a day he's due. */
export const journeyFor = (seed: number): number => whole(diceFor(seed), ...CHASE.journeys);

/** How many days it is until he's there, going by the day that's just been. */
export const gapAfter = (seed: number): number => whole(diceFor(~seed), ...CHASE.every);

/** Which of these cities gets the next mark. Any of them will do. */
export const pickFrom = <T,>(seed: number, cities: readonly T[]): T | undefined => cities[whole(diceFor(seed ^ 0x2c1b), 0, cities.length - 1)];

/** Whether he's after them on this journey, and hasn't been lost or met yet. */
export const isChased = ({ chase, index }: Pick<Run, 'chase' | 'index'>): boolean => chase !== undefined && chase.on === index && !chase.ended;

/** Whether there's something going on in this city today that hasn't turned into anything. Once it has, it's got a warning of its own. */
export const isUnusual = (run: Pick<Run, 'unusual' | 'chase' | 'index'>): boolean => run.unusual === true && !isChased(run) && !run.chase?.ended;

/** How far behind he starts, and ends up, on the map. */
export const FAR = 170;
export const CLOSE = 58;

/** How he is in this city. */
export const inspectorIn = (run: Pick<Run, 'city'>): Incarnation => INSPECTOR.cities[cityFor(run).id];

/**
 * The chance of losing him with this driver, going by how much sooner they'd get there than an ordinary taxi.
 * `all` includes whatever the player hasn't found out about them.
 */
export function losing(run: Run, ride: Powered, all: boolean): number {
  const { route } = wayOf(run.journey);
  const saved = 1 - minutesBy(run, atWork(run, ride, all), route) / minutesFor(route, run.conditions);
  const { ordinary, faster, least, most } = CHASE.losing;
  return Math.max(least, Math.min(most, ordinary + faster * saved));
}

/** Which stop is his. It's the last one, unless that's what they came this way for. */
export function whereHeCatches(run: Run, stops: readonly number[], ahead: ActiveCondition | null): number | undefined {
  const { route } = wayOf(run.journey);
  return stops.findLast((stop) => !ahead || !reaches(ahead, spotOn(route, stop))) ?? stops.at(-1);
}

/** Map units between the two of them: a couple of streets to start with, and hardly anything once he's caught up. */
export function behindBy({ encounter }: Run, { catches, done }: Ride): number | null {
  if (encounter?.id === INSPECTOR.id) return CLOSE;
  return catches === undefined ? null : CLOSE + (FAR - CLOSE) * Math.max(0, 1 - done / catches);
}

/** How far along the road he is, from 0 to 1. Once they've lost him, that's as far as he gets. */
export function whereHeIs(run: Run, ride: Ride): number | null {
  if (ride.lost !== undefined) return ride.lost;
  const gap = behindBy(run, ride);
  return gap === null ? null : Math.max(0, ride.done - gap / routeLength(ride.route));
}
