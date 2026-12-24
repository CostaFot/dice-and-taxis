import { driver } from '../content/drivers.ts';
import { GOSSIP } from '../content/gossip.ts';
import { chance, pickWeighted } from './rng.ts';
import { CLOCK } from './tuning.ts';
import type { DriverId, Gossip, Ride, Run, Segment } from './types.ts';

/** How often they've got something to say about somebody, as long as there's time to say it. */
const CHANCE = 0.5;
/** Seconds to notice that somebody's talking, and how many letters get read in one. */
const READING = { notice: 0.5, letters: 18 };
/** How many other lines go by before one can come round again, and before anybody's brought up twice. */
const REST = { line: 12, name: 3 };
/** The weather doesn't last, so what they've got to say about it comes first. */
const TOPICAL = 4;

const byId = new Map(GOSSIP.map((line) => [line.id, line]));

/** Nothing, if it's been cut since the day was saved. */
export const gossipBy = (id: string | undefined): Gossip | undefined => byId.get(id ?? '');

export const nameIn = (segment: Extract<Segment, { type: 'driver_ref' }>): string => driver(segment.driver)[segment.full ? 'name' : 'short'];

/** The whole line, with nobody picked out. */
export const plain = (line: Gossip): string => line.segments.map((segment) => (segment.type === 'text' ? segment.text : nameIn(segment))).join('');

/** Everybody it mentions. */
export const mentions = (line: Gossip): DriverId[] => line.segments.flatMap((segment) => (segment.type === 'text' ? [] : [segment.driver]));

export const secondsToRead = (line: Gossip): number => READING.notice + plain(line).length / READING.letters;

/**
 * Now and then, what a driver says as they set off is about one of the others. Only if there's time to read
 * it before anything happens, and it's never about somebody who only drives in another city. It has dice of its own, so the rest of the day goes the way it would have.
 */
export function gossip(run: Run, ride: Ride): void {
  const dice = { rng: run.seed + 7919 * run.index + 104729 * run.rode.length };
  if (!chance(dice, CHANCE)) return;

  const road = ((ride.stops[0] ?? 1) - ride.done) / (1 - ride.done);
  const seconds = (road * ride.left) / CLOCK.driving;
  const told = run.overheard ?? [];
  const { city = 'normal' } = run;
  const names = told.slice(-REST.name).flatMap((id) => byId.get(id) ?? []).flatMap(mentions);
  const could = GOSSIP.filter(
    (line) =>
      line.speaker === ride.driver &&
      mentions(line).every((id) => (driver(id).city ?? city) === city) &&
      secondsToRead(line) <= seconds &&
      (line.needs ?? []).every((id) => run.conditions.some((condition) => condition.id === id)) &&
      !told.slice(-REST.line).includes(line.id) &&
      !mentions(line).some((id) => names.includes(id)),
  );
  const fresh = could.filter(({ id }) => !told.includes(id));
  const line = pickWeighted(dice, fresh.length > 0 ? fresh : could, ({ weight = 1, needs }) => weight * (needs ? TOPICAL : 1));
  if (!line) return;

  ride.says = plain(line);
  ride.gossip = line.id;
  run.overheard = [...told.filter((id) => id !== line.id), line.id];
}
