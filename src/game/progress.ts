import { ABILITIES } from '../content/abilities.ts';
import { appointment } from '../content/appointments.ts';
import { LEVEL_NAMES, PERK_LIST } from '../content/perks.ts';
import { gapAfter } from './chase.ts';
import { sizeOf } from './paper.ts';
import { shuffled } from './rng.ts';
import { JOURNEYS, levelCost, LIVES, MARKET, SAVINGS, SCORE, START_MONEY } from './tuning.ts';
import type { AbilityId, CityId, DriverId, Highlight, Loadout, MeterId, Perk, PerkId, Review, Run, You } from './types.ts';

export interface Trip {
  /** Which of the player's days it was, counting from 1. */
  day: number;
  /** What the appointment was called. The words and not the id, so it can still be read once there's no such thing. */
  to: string;
  /** Whole minutes to spare. Less than nothing is late. */
  spare: number;
}

/** What's really happened between the player and one driver. Nothing goes in here that didn't. */
export interface History {
  /** Journeys finished together. */
  trips: number;
  first: Trip | null;
  last: Trip | null;
  /** What they said the last time. */
  review: Pick<Review, 'stars' | 'text'> | null;
  /** The biggest story they've been in together, as the paper had it. It doesn't take a finished journey to make the paper. */
  news: { day: number; text: string; size: number } | null;
}

/** What the player keeps between runs. */
export interface Save {
  version: 1;
  points: number;
  perks: Partial<Record<PerkId, number>>;
  /** Drivers whose hidden trait is known, and drivers ridden with. */
  known: DriverId[];
  met: DriverId[];
  /** Encounters they've had, gossip they've been told and what's been said to them, latest last. */
  heard: string[];
  days: number;
  best: number;
  /** What they look like, once they've said. */
  you: You | null;
  /** Every driver they've got a history with. Missing from saves older than the dossiers, which start counting from there. */
  history: Partial<Record<DriverId, History>>;
  /** How much of each driver's dossier they've looked at, out of what's come out. */
  read: Partial<Record<DriverId, number>>;
  /** How often each city's two papers have come out. */
  editions: Partial<Record<CityId, number>>;
  /** Drivers who've been on offer lately, latest last. */
  shown: DriverId[];
  /** Which of the player's days they last saw the inspector on, in each city they've seen him in. */
  inspector: Partial<Record<CityId, number>>;
  /** Which of their days he's next due on. Nobody knows until they've had a day. */
  inspectorDue: number | null;
  /** The gauges they've read the card for. The rest open theirs by themselves. Missing from older saves, which haven't had any opened for them. */
  explained: MeterId[];
}

export const newSave = (): Save => ({
  version: 1,
  points: 0,
  perks: {},
  known: [],
  met: [],
  heard: [],
  days: 0,
  best: 0,
  you: null,
  history: {},
  read: {},
  editions: {},
  shown: [],
  inspector: {},
  inspectorDue: null,
  explained: [],
});

export interface Level {
  number: number;
  name: string;
  /** Points into this level, out of what the next one costs. */
  into: number;
  cost: number;
}

export function levelFor(points: number): Level {
  let number = 1;
  let into = points;
  while (into >= levelCost(number)) {
    into -= levelCost(number);
    number += 1;
  }
  const name = LEVEL_NAMES[Math.min(number, LEVEL_NAMES.length) - 1] ?? 'Feared';
  return { number, name, into, cost: levelCost(number) };
}

const rank = (save: Save, id: PerkId): number => save.perks[id] ?? 0;

const owned = (save: Save): number => PERK_LIST.reduce((sum, perk) => sum + rank(save, perk.id), 0);

const available = (save: Save): Perk[] => {
  const level = levelFor(save.points).number;
  return PERK_LIST.filter((perk) => rank(save, perk.id) < perk.ranks && perk.fromLevel < level && (!perk.after || save.inspector[perk.after] !== undefined));
};

/** One perk per level gained, for as long as there are any left. */
export const perksOwed = (save: Save): number =>
  available(save).length === 0 ? 0 : Math.max(0, levelFor(save.points).number - 1 - owned(save));

/** Three to choose from. The same three until one is taken, however often the app is reopened. */
export function perkChoices(save: Save): Perk[] {
  if (perksOwed(save) === 0) return [];
  const taken = owned(save);
  return shuffled({ rng: 7919 * (taken + 1) + save.days }, available(save)).slice(0, 3);
}

export function takePerk(save: Save, id: PerkId): Save {
  if (!perkChoices(save).some((perk) => perk.id === id)) return save;
  return { ...save, perks: { ...save.perks, [id]: rank(save, id) + 1 } };
}

export function loadoutFor(save: Save): Loadout {
  const abilities: AbilityId[] = ['sobStory', 'check'];
  for (const perk of PERK_LIST) {
    if (perk.unlocks && rank(save, perk.id) > 0) abilities.push(perk.unlocks);
  }
  return {
    money: START_MONEY + SAVINGS * rank(save, 'savings'),
    slots: MARKET.slots + rank(save, 'priority'),
    abilities: abilities.filter((id) => ABILITIES[id]),
    cooldownScale: 0.85 ** rank(save, 'shameless'),
    freeRefresh: rank(save, 'refresher') > 0,
    lives: LIVES + rank(save, 'excuse'),
    extraMinutes: rank(save, 'early'),
    acceptBonus: 0.05 * rank(save, 'handshake'),
    lateRefund: 0.3 * rank(save, 'insurance'),
    waits: rank(save, 'meter') > 0,
    perks: Object.fromEntries(PERK_LIST.filter(({ id, titles }) => titles && rank(save, id) > 0).map(({ id }) => [id, rank(save, id)])),
  };
}

export interface Score {
  lines: { label: string; count: string; points: number }[];
  total: number;
}

export function scoreRun(run: Run): Score {
  const onTime = run.results.filter((result) => result.onTime);
  const stars = run.results.reduce((sum, result) => sum + result.stars, 0);
  const spare = onTime.reduce((sum, result) => sum + Math.floor(result.deadline - (result.arrivedAt ?? 0)), 0);
  const lines = [
    { label: 'Turned up for the day', count: '', points: SCORE.tried },
    { label: 'Appointments kept', count: `${onTime.length}`, points: onTime.length * SCORE.onTime },
    { label: 'Stars', count: `${stars}`, points: stars * SCORE.star },
    { label: 'Minutes to spare', count: `${spare}`, points: spare * SCORE.spareMinute },
    { label: 'Money left', count: `ƒ${run.money}`, points: Math.round(run.money * SCORE.florin) },
    ...(run.ending === 'complete' && run.misses === 0
      ? [{ label: 'A perfect day', count: '', points: SCORE.complete }]
      : run.ending === 'complete'
        ? [{ label: 'Made it to the end', count: '', points: SCORE.complete / 2 }]
        : []),
  ].filter((line) => line.points > 0);
  return { lines, total: lines.reduce((sum, line) => sum + line.points, 0) };
}

/** Which city the day was in. */
export const cityOf = (run: Run): CityId => run.city ?? 'normal';

/** What makes a day worth remembering. */
export type Milestone = 'perfect' | 'first' | 'best' | 'none';

/**
 * Whether a finished day gets both of the city's papers, and why. It's about one in three: the first in
 * each city, five out of five, the best one yet, and the ones where nobody got anywhere.
 */
export function milestoneOf(run: Run, before: Save): Milestone | null {
  const kept = run.results.filter(({ onTime }) => onTime).length;
  if (kept === JOURNEYS) return 'perfect';
  if (!before.editions[cityOf(run)]) return 'first';
  if (kept === 0) return 'none';
  return scoreRun(run).total > before.best ? 'best' : null;
}

const NOTHING_YET: History = { trips: 0, first: null, last: null, review: null, news: null };

/** The bigger story, or the newer one if there's nothing in it. */
function clipped(kept: History['news'], item: Highlight, day: number): History['news'] {
  if (!item.news) return kept;
  const size = sizeOf(item);
  return kept && kept.size > size ? kept : { day, text: item.news, size };
}

/** Everything that's happened with each driver, with this day added on. It can be a day that isn't over yet. */
export function historyWith({ history, days }: Save, run: Run | null): Save['history'] {
  const all = { ...history };
  const day = days + 1;
  for (const { highlights, review, arrivedAt, deadline, appointment: id } of run?.results ?? []) {
    for (const item of highlights) {
      const had = all[item.driver] ?? NOTHING_YET;
      all[item.driver] = { ...had, news: clipped(had.news, item, day) };
    }
    if (!review || arrivedAt === null) continue;
    const had = all[review.driver] ?? NOTHING_YET;
    const trip = { day, to: appointment(id).title, spare: Math.floor(deadline - arrivedAt) };
    all[review.driver] = { ...had, trips: had.trips + 1, first: had.first ?? trip, last: trip, review: { stars: review.stars, text: review.text } };
  }
  return all;
}

/** Only the counts, which is all the rules need to know. */
export const tripsIn = (save: Save): NonNullable<Run['trips']> =>
  Object.fromEntries(Object.entries(save.history).flatMap(([id, { trips }]) => (trips > 0 ? [[id, trips]] : [])));

/** The inspector, if he's due on their next day. He stays due until he's been seen, since a day can end before he gets there. */
export const chaseFor = ({ inspector, inspectorDue, days }: Save): { chase?: { again: boolean } } =>
  inspectorDue !== null && days + 1 >= inspectorDue ? { chase: { again: Object.keys(inspector).length > 0 } } : {};

/** Banks a finished run. Even a terrible day is worth something. */
export function bank(save: Save, run: Run): Save {
  const { total } = scoreRun(run);
  const had = [...(run.overheard ?? []), ...run.seen];
  const city = cityOf(run);
  const day = save.days + 1;
  // Getting away from him counts. You've got to have seen him to do it.
  const inspected = run.chase?.ended !== undefined;
  return {
    ...save,
    points: save.points + total,
    known: [...new Set([...save.known, ...run.known])],
    met: [...new Set([...save.met, ...run.met])],
    heard: [...save.heard.filter((id) => !had.includes(id)), ...had],
    history: historyWith(save, run),
    days: day,
    best: Math.max(save.best, total),
    editions: milestoneOf(run, save) ? { ...save.editions, [city]: (save.editions[city] ?? 0) + 1 } : save.editions,
    shown: run.market.recent,
    inspector: inspected ? { ...save.inspector, [city]: day } : save.inspector,
    inspectorDue: inspected || save.inspectorDue === null ? day + gapAfter(run.seed) : save.inspectorDue,
  };
}
