import { ABILITIES } from '../content/abilities.ts';
import { LEVEL_NAMES, PERK_LIST } from '../content/perks.ts';
import { shuffled } from './rng.ts';
import { JOURNEYS, levelCost, LIVES, MARKET, SAVINGS, SCORE, START_MONEY } from './tuning.ts';
import type { AbilityId, CityId, DriverId, Loadout, Perk, PerkId, Run, You } from './types.ts';

/** What the player keeps between runs. */
export interface Save {
  version: 1;
  points: number;
  perks: Partial<Record<PerkId, number>>;
  /** Drivers whose hidden trait is known, and drivers ridden with. */
  known: DriverId[];
  met: DriverId[];
  /** Encounters they've had, latest last. */
  heard: string[];
  days: number;
  best: number;
  /** What they look like, once they've said. */
  you: You | null;
  /** How often each city's two papers have come out. */
  editions: Partial<Record<CityId, number>>;
}

export const newSave = (): Save => ({ version: 1, points: 0, perks: {}, known: [], met: [], heard: [], days: 0, best: 0, you: null, editions: {} });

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
  return PERK_LIST.filter((perk) => rank(save, perk.id) < perk.ranks && perk.fromLevel < level);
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

/** Banks a finished run. Even a terrible day is worth something. */
export function bank(save: Save, run: Run): Save {
  const { total } = scoreRun(run);
  const city = cityOf(run);
  return {
    ...save,
    points: save.points + total,
    known: [...new Set([...save.known, ...run.known])],
    met: [...new Set([...save.met, ...run.met])],
    heard: [...save.heard.filter((id) => !run.seen.includes(id)), ...run.seen],
    days: save.days + 1,
    best: Math.max(save.best, total),
    editions: milestoneOf(run, save) ? { ...save.editions, [city]: (save.editions[city] ?? 0) + 1 } : save.editions,
  };
}
