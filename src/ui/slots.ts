import { appointment } from '../content/appointments.ts';
import { CONDITIONS } from '../content/conditions.ts';
import { driver } from '../content/drivers.ts';
import { encounter } from '../content/encounters.ts';
import { drivable } from '../game/city.ts';
import { newSave, type Save } from '../game/progress.ts';
import { wonSoFar } from '../game/track.ts';
import type { Run } from '../game/types.ts';
import { recognise } from '../game/you.ts';

/**
 * Where everything's kept between visits. Three people can play on one phone, and none of them can touch what
 * belongs to the other two.
 *
 * It's all in the browser for now. Costa wants people to be able to sign in one day, with their progress kept
 * somewhere else, so each passenger is one piece that could be sent there as it is, with the time it's from.
 * What's only about this phone is kept separately: who's playing on it, and the sound. Nothing else in the app
 * knows where any of it goes, and it should stay that way.
 */

/** Everything one of them has. */
export interface Passenger {
  save: Save;
  /** The day they're in the middle of, if they are. */
  run: Run | null;
}

interface Kept extends Passenger {
  /** When it was written down, in milliseconds. If there are ever two of the same one, the later one's right. */
  at: number;
  /** Deleted, but it stays where it was until somebody new needs the room. */
  gone?: true;
}

export const SLOTS = [0, 1, 2] as const;

// The game's old name, which the address still has.
const keyOf = (slot: number): string => `dice-and-taxis:passenger-${slot + 1}`;
const WHO_KEY = 'dice-and-taxis:who';

/** What couldn't be written down. Private windows can refuse, and then it's only remembered until the page is closed. */
const unwritten = new Map<string, string>();

export function read<T>(key: string, valid: (value: T) => boolean): T | null {
  try {
    const value = JSON.parse(unwritten.get(key) ?? localStorage.getItem(key) ?? 'null') as T | null;
    return value !== null && valid(value) ? value : null;
  } catch {
    // Storage can be blocked, or hold something from an old version. Either way, start clean.
    return null;
  }
}

/** Whether it's really been written down. */
export function write(key: string, value: unknown): boolean {
  const says = JSON.stringify(value);
  try {
    localStorage.setItem(key, says);
    unwritten.delete(key);
    return true;
  } catch {
    unwritten.set(key, says);
    return false;
  }
}

/** A day saved by an older version can mention things that have gone. Looking them up throws, and the day is dropped. */
function playable(run: Run | null): run is Run {
  if (!run || run.version !== 2 || run.phase === 'over') return false;
  try {
    appointment(run.journey.appointment);
    // The streets have been moved about since some days started.
    const routes = [...run.journey.ways.map((way) => way.route), ...(run.ride ? [run.ride.route, run.ride.pickup.route] : []), ...run.market.slots.flatMap((offer) => (offer ? [[offer.node]] : []))];
    if (!routes.every(drivable)) return false;
    for (const offer of run.market.slots) if (offer) driver(offer.driver);
    if (run.ride) driver(run.ride.driver);
    if (run.encounter) encounter(run.encounter.id);
    for (const item of [...run.results.flatMap((result) => result.highlights), ...run.highlights]) if (item.encounter) encounter(item.encounter.id);
    return run.conditions.every(({ id }) => id in CONDITIONS);
  } catch {
    return false;
  }
}

/**
 * For two hours on 25 December 2026 a ride could stop for good just before the end, with a clock that wasn't a number.
 * Those get written down as nothing. The game used to take that for midnight, and say they'd arrived 1,000 minutes
 * early. Nobody knows when they'd have got there, so it's just in time.
 */
function mended(run: Run | null): Run | null {
  if (!run?.results?.length && !run?.ride) return run;
  let { money } = run;
  const results = run.results.map((result) => {
    if (result.arrivedAt === null || !(result.arrivedAt < result.startedAt)) return result;
    const early = result.ledger.filter(({ kind }) => kind === 'early').reduce((sum, { amount }) => sum + amount, 0);
    money = Math.max(0, money - early);
    return { ...result, arrivedAt: result.deadline, stars: 2 as const, ledger: result.ledger.filter(({ kind }) => kind !== 'early'), moneyAfter: money };
  });
  if (run.clock >= run.journey.startsAt) return { ...run, results, money };
  const cooldowns = Object.fromEntries(Object.entries(run.cooldowns).map(([id, minutes]) => [id, minutes ?? 0]));
  const ride = run.phase === 'ride' && run.ride ? { ...run.ride, left: 0, done: 1, stops: [] } : run.ride;
  return { ...run, results, money, ride, cooldowns, clock: run.journey.deadline };
}

const inside = (slot: number): Kept | null => read<Kept>(keyOf(slot), ({ save }) => save.version === 1);

/** From when there was only one of them, in two pieces. They're the first passenger now. */
function moveIn(): void {
  const [save, run] = ['dice-and-taxis:save', 'dice-and-taxis:run'] as const;
  const old = read<Save>(save, ({ version }) => version === 1);
  if (!old || inside(0)) return;
  // If there's no room to write it down, the old ones had better stay.
  if (!write(keyOf(0), { save: old, run: read<Run>(run, playable), at: Date.now() } satisfies Kept)) return;
  localStorage.removeItem(save);
  localStorage.removeItem(run);
}
moveIn();

/** Whether there's anybody in there, deleted or not. */
export const isTaken = (slot: number): boolean => inside(slot) !== null;

export const isGone = (slot: number): boolean => inside(slot)?.gone === true;

/**
 * Who's in there, deleted or not. Anything added to a save since it was written starts out empty, and nothing that's
 * been closed to beginners since is closed to them. The taxi companies haven't met them, however long they've been
 * playing, so that's at the end of their next day. What those gave them in the last few days gets worked out.
 */
export function passengerIn(slot: number): Passenger {
  const { save: old, run: day = null } = inside(slot) ?? {};
  const run = playable(day) ? mended(day) : null;
  const { companiesAfter } = newSave();
  const save: Save = old ? { ...newSave(), ...old, allOpen: old.allOpen ?? true, companiesAfter: old.companiesAfter ?? Math.max(companiesAfter, old.days + 1) } : newSave();
  return { save: { ...save, you: recognise(save.you), won: old && !old.won ? wonSoFar(save) : save.won }, run };
}

/** Who they are when they sit down there. Somebody new, if whoever it was has been deleted. */
export const sitIn = (slot: number): Passenger => (isGone(slot) ? { save: newSave(), run: null } : passengerIn(slot));

export const switchTo = (who: number): boolean => write(WHO_KEY, who);

/** Whoever it was last time. An empty slot they looked at and never used shouldn't look like everything's been lost. */
export function lastSeen(): number {
  const who = read<number>(WHO_KEY, (slot) => slot in SLOTS) ?? 0;
  const has = (slot: number) => isTaken(slot) && !isGone(slot);
  return has(who) ? who : (SLOTS.find(has) ?? who);
}

/** Out of the way, and nothing's really gone yet. */
export function remove(slot: number): void {
  const had = inside(slot);
  if (had) write(keyOf(slot), { ...had, at: Date.now(), gone: true } satisfies Kept);
}

export function bringBack(slot: number): void {
  const had = inside(slot);
  if (!had) return;
  const { gone, ...rest } = had;
  write(keyOf(slot), { ...rest, at: Date.now() } satisfies Kept);
}

/**
 * Writes down what's changed about somebody. Whoever was deleted from there goes for good the first time that somebody
 * new has a save of their own. A day isn't enough, because it could be the old one's, still open in another tab.
 */
export function keep(slot: number, changed: Partial<Passenger>): void {
  const had = inside(slot);
  const before = had && !had.gone ? had : null;
  const save = changed.save ?? before?.save;
  if (!save) return;
  const run = changed.run !== undefined ? changed.run : (before?.run ?? null);
  write(keyOf(slot), { save, run, at: Date.now() } satisfies Kept);
}
