import { DRIVERS, driver } from '../content/drivers.ts';
import { pick } from './rng.ts';
import type { Driver, DriverId, Encounter, Lines, Ride, Run } from './types.ts';

const list = (lines: Lines = []): readonly string[] => (typeof lines === 'string' ? [lines] : lines);

/** What a driver could say when something starts: about this in particular, then this kind of thing, then anything. */
export const remarks = ({ says, saysAt }: Driver, { id, tags, saysAs = tags }: Encounter): (readonly string[])[] =>
  [saysAt?.[id], ...saysAs.map((tag) => says[tag]), says.default].map(list).filter((lines) => lines.length > 0);

/** Only the ones there's a choice of get remembered from one day to the next. */
const ids = new Map<string, string>(
  DRIVERS.flatMap(({ id, says }) =>
    Object.entries(says).flatMap(([about, lines]) => (typeof lines === 'string' ? [] : lines.map((line, i) => [`${id}:${line}`, `${id}-${about}-${i}`] as const))),
  ),
);
const known = new Set(ids.values());
const idOf = (d: DriverId, line: string): string | undefined => ids.get(`${d}:${line}`);

export const isRemark = (id: string): boolean => known.has(id);

/** What they haven't said yet on this ride, or all of it if they've said the lot. */
export function unsaid(ride: Ride, lines: readonly string[]): readonly string[] {
  const left = lines.filter((line) => !ride.said?.includes(line));
  return left.length > 0 ? left : lines;
}

export function hasSaid(ride: Ride, line: string): void {
  ride.said = [...(ride.said ?? []).filter((each) => each !== line), line];
}

/**
 * What they do say. It's never the same thing twice on one ride while there's anything else, and out of a few it's one
 * the player's never heard, or else the one they heard longest ago. It has dice of its own, like gossip, so the day goes
 * the way it would have.
 */
export function remark(run: Run, ride: Ride, item: Encounter): string {
  const d = driver(ride.driver);
  const said = ride.said ?? [];
  const could = remarks(d, item);
  const fresh = could.map((some) => some.filter((line) => !said.includes(line))).find((some) => some.length > 0);
  // They've said the lot, so it's whatever they said first.
  const lines = fresh ?? said.filter((line) => could.flat().includes(line)).slice(0, 1);

  const heard = run.overheard ?? [];
  const when = lines.map((line) => heard.indexOf(idOf(d.id, line) ?? ''));
  const dice = { rng: run.seed + 7919 * run.index + 104729 * run.rode.length + 1299709 * run.seen.length };
  const line = pick(dice, lines.filter((_, i) => when[i] === Math.min(...when)));

  hasSaid(ride, line);
  const id = idOf(d.id, line);
  if (id) run.overheard = [...heard.filter((each) => each !== id), id];
  return line;
}
