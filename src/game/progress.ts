import { ABILITIES } from '../content/abilities.ts';
import { appointment } from '../content/appointments.ts';
import { OPEN } from '../content/cities.ts';
import { driver, DRIVERS } from '../content/drivers.ts';
import { INSPECTOR } from '../content/inspector.ts';
import { LEVEL_NAMES, PERK_LIST } from '../content/perks.ts';
import { POWERS } from '../content/powers.ts';
import { gapAfter, pickFrom } from './chase.ts';
import { knownBy, loyaltyAfter, NOBODY } from './companies.ts';
import { sizeOf } from './paper.ts';
import { shuffled } from './rng.ts';
import type { StartOptions } from './run.ts';
import { trackAfter } from './track.ts';
import { CHASE, CITY_GROWS, COMEBACK, EXCUSE, GOALS, JOURNEYS, levelCost, LIVES, LOYALTY, MARKET, OPENS_AT, RECENT, SAVINGS, SCORE, SHORT, START_MONEY, TIGHTER, TRACK } from './tuning.ts';
import type { AbilityId, CityId, CompanyId, ConditionId, DriverId, Highlight, Loadout, Loyalty, MeterId, Perk, PerkId, Review, Run, You } from './types.ts';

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
  /** The cities those were in. Missing from before anybody kept track, so ask `citiesWith`. */
  cities?: CityId[];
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
  /** The best day in each city. Saves from before it was written down have none, because `best` doesn't say where. */
  bestIn?: Partial<Record<CityId, number>>;
  /** What their last few days scored, latest last. Saves from before the chart start with none. */
  recent: { day: number; points: number }[];
  /** They asked for a short day last time, so that's what's picked. */
  quick?: boolean;
  /** Short days keep their own scores: the best, the best in each city and the last few. Missing until there's been one. */
  quickBest?: number;
  quickBestIn?: Partial<Record<CityId, number>>;
  quickRecent?: { day: number; points: number }[];
  /** What they look like, once they've said. */
  you: You | null;
  /** Every driver they've got a history with. Missing from saves older than the dossiers, which start counting from there. */
  history: Partial<Record<DriverId, History>>;
  /** How much of each driver's dossier they've looked at, out of what's come out. */
  read: Partial<Record<DriverId, number>>;
  /** How often each city's two papers have been asked to comment. */
  editions: Partial<Record<CityId, number>>;
  /** Drivers who've been on offer lately, latest last. */
  shown: DriverId[];
  /** Which of the player's days they last saw the inspector on, in each city they've seen him in. */
  inspector: Partial<Record<CityId, number>>;
  /** The cities he's caught them in. Missing from before losing him was any different, so ask `caughtIn`. */
  inspectorCaught?: CityId[];
  /** They lost him on their last day, so he's in the marked city on the next one, and they're told that it's him. */
  inspectorBack: boolean;
  /** The day he's there from, if it's the right city. Nobody knows until they've had a day. */
  inspectorDue: number | null;
  /** The day that's counted from: the last one they saw him on, or the last one they could have. Missing from saves older than the marks. */
  inspectorSince: number | null;
  /** The city that gets marked next, unless that's the day he's due. */
  inspectorNext: CityId;
  /** Where they spent their last full day, which is where he starts. Missing from saves older than that. */
  lastCity?: CityId;
  /** The gauges they've read the card for, `clock` once they've read what a stopped one looks like, `welcome` once they've read what they're here to do, and `short` once they've read what a short day is. Cards that aren't in here yet open by themselves. Missing from older saves, which haven't had any opened for them. */
  explained: (MeterId | 'clock' | 'welcome' | 'short')[];
  /** What each taxi company makes of them. Older saves haven't got it, and start from nothing. */
  loyalty: Loyalty;
  /** How many days they'll have had when the companies introduce themselves. */
  companiesAfter: number;
  /** Whose favourite they are, since the last fourth day. See `track.ts`. */
  favourite: CompanyId | null;
  /** What each company's given them in the four days they're in, and it can be less than nothing. Saves from before it was counted get it from `wonSoFar`. */
  won: Loyalty;
  /** The companies that gave them the most, when it's a tie and they haven't chosen yet. */
  wanted: CompanyId[];
  /** Their next day starts with a bit more, because no company's given them anything in four days. */
  welcome: boolean;
  /** The big events they've been promised and had, latest last. */
  promised: ConditionId[];
  /** They were here before anything had to be opened, so it all is. Their saves don't mention it, which is how you can tell. */
  allOpen: boolean;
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
  recent: [],
  you: null,
  history: {},
  read: {},
  editions: {},
  shown: [],
  inspector: {},
  inspectorBack: false,
  inspectorDue: null,
  inspectorSince: null,
  inspectorNext: 'normal',
  explained: [],
  loyalty: NOBODY,
  companiesAfter: LOYALTY.quiet,
  favourite: null,
  won: NOBODY,
  wanted: [],
  welcome: false,
  promised: [],
  allOpen: false,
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

/** Something that isn't there on the first day: a city, or the drivers there's more to. */
export type Opening = { level: number } & ({ city: CityId } | { drivers: readonly DriverId[] });

/** All of it, in the order it comes. */
export const OPENINGS: readonly Opening[] = [
  { level: OPENS_AT.powers, drivers: DRIVERS.filter(({ id, city }) => POWERS[id] && !city).map(({ id }) => id) },
  ...OPEN.map((city) => ({ level: OPENS_AT.cities[city], city })),
]
  .filter(({ level }) => level > 1)
  .sort((a, b) => a.level - b.level);

const isOpen = ({ allOpen, points }: Save, level: number): boolean => allOpen || levelFor(points).number >= level;

/** The cities they can have a day in. */
export const citiesFor = (save: Save): CityId[] => OPEN.filter((id) => isOpen(save, OPENS_AT.cities[id]));

/** Whether it's too soon for anybody with a gauge, favours or debts. */
export const onBasics = (save: Save): boolean => !isOpen(save, OPENS_AT.powers);

/** How many appointments their next day has. The first few are short, for anybody. */
export const journeysOn = ({ days }: Pick<Save, 'days'>): number => (days < SHORT.days ? SHORT.journeys : JOURNEYS);

/** Whether there's a choice between a short day and a full one yet. */
export const canBeQuick = ({ days }: Pick<Save, 'days'>): boolean => days >= SHORT.days;
/** Whether their next day is a short one they chose. */
export const isQuick = (save: Pick<Save, 'days' | 'quick'>): boolean => canBeQuick(save) && save.quick === true;

/** The scores for one length of day or the other. */
export const scoresOf = (save: Save, quick: boolean): { best: number; bestIn: Partial<Record<CityId, number>>; recent: Save['recent'] } =>
  quick
    ? { best: save.quickBest ?? 0, bestIn: save.quickBestIn ?? {}, recent: save.quickRecent ?? [] }
    : { best: save.best, bestIn: save.bestIn ?? {}, recent: save.recent };

/** What's opened between one day and the next. */
export const openedSince = (before: Save, after: Save): Opening[] => OPENINGS.filter(({ level }) => !isOpen(before, level) && isOpen(after, level));

/** What there is to look forward to, if there's anything left. */
export const opensNext = (save: Save): Opening | undefined => OPENINGS.find(({ level }) => !isOpen(save, level));

const rank = (save: Save, id: PerkId): number => save.perks[id] ?? 0;

const owned = (save: Save): number => PERK_LIST.reduce((sum, perk) => sum + rank(save, perk.id), 0);

const available = (save: Save): Perk[] => {
  const level = levelFor(save.points).number;
  const cities = citiesFor(save);
  return PERK_LIST.filter((perk) => rank(save, perk.id) < perk.ranks && perk.fromLevel < level && (!perk.after || save.inspector[perk.after] !== undefined) && (!perk.city || cities.includes(perk.city)));
};

/** How many of the scores to beat their best day has got past. */
export const goalsPassed = (best: number): number => GOALS.filter((goal) => best >= goal).length;

/** The next one to beat, if there's one left. */
export const nextGoal = (best: number): number | undefined => GOALS[goalsPassed(best)];

/** Whether there's anything a goal could still get them, now or once they've levelled up. */
export const perksLeft = (save: Save): boolean =>
  PERK_LIST.some((perk) => rank(save, perk.id) < perk.ranks && (!perk.after || save.inspector[perk.after] !== undefined));

/** One perk per level gained and one per goal passed, for as long as there are any left. */
export const perksOwed = (save: Save): number =>
  available(save).length === 0 ? 0 : Math.max(0, levelFor(save.points).number - 1 + goalsPassed(save.best) - owned(save));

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

/** Minutes that come off every deadline at this level. */
export const tighterAt = (level: number): number => Math.min(TIGHTER.most, Math.max(0, Math.floor((level - TIGHTER.from) / TIGHTER.every)) * TIGHTER.minutes);

/** The money for four days of nothing from the companies waits for a full day. */
export function loadoutFor(save: Save, quick = false): Loadout {
  const abilities: AbilityId[] = ['sobStory', 'check'];
  for (const perk of PERK_LIST) {
    if (perk.unlocks && rank(save, perk.id) > 0) abilities.push(perk.unlocks);
  }
  return {
    money: START_MONEY + SAVINGS * rank(save, 'savings') + (save.welcome && !quick ? TRACK.welcome : 0),
    slots: MARKET.slots + rank(save, 'priority'),
    abilities: abilities.filter((id) => ABILITIES[id]),
    cooldownScale: 0.85 ** rank(save, 'shameless'),
    freeRefresh: rank(save, 'refresher') > 0,
    lives: LIVES,
    extraMinutes: rank(save, 'early') - tighterAt(levelFor(save.points).number),
    acceptBonus: 0.05 * rank(save, 'handshake'),
    lateRefund: 0.3 * rank(save, 'insurance'),
    excuse: EXCUSE * rank(save, 'excuse'),
    waits: rank(save, 'meter') > 0,
    perks: Object.fromEntries(PERK_LIST.filter(({ id, titles }) => titles && rank(save, id) > 0).map(({ id }) => [id, rank(save, id)])),
    companies: knownBy(save),
    ...(levelFor(save.points).number >= OPENS_AT.comebacks && { comebacks: COMEBACK.chance }),
    ...(levelFor(save.points).number >= CITY_GROWS.from && { cityRamp: CITY_GROWS.times }),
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
    // A short day has nothing for getting to the end, or it'd be the quick way up.
    ...(run.quick
      ? []
      : run.ending === 'complete' && run.misses === 0
      ? [{ label: onTime.length === JOURNEYS ? 'A perfect day' : 'Didn’t miss any', count: '', points: SCORE.complete }]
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
 * Whether both of the city's papers get to comment on a finished day, and why. It's about one in three: the first in
 * each city, five out of five, the best one yet, and the ones where nobody got anywhere. All of a short day isn't five.
 */
export function milestoneOf(run: Run, before: Save): Milestone | null {
  const kept = run.results.filter(({ onTime }) => onTime).length;
  if (kept === JOURNEYS) return 'perfect';
  if (!before.editions[cityOf(run)]) return 'first';
  if (kept === 0) return 'none';
  // A short day's best isn't the best yet.
  return !run.quick && scoreRun(run).total > before.best ? 'best' : null;
}

const NOTHING_YET: History = { trips: 0, first: null, last: null, review: null, news: null };

/** Where they've driven you. Any journeys from before anybody kept track count as Normal City, or the only city they've ever been in. */
export const citiesWith = (id: DriverId, { trips, cities }: History): CityId[] => cities ?? (trips > 0 ? [driver(id).city ?? 'normal'] : []);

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
    const cities = [...new Set([...citiesWith(review.driver, had), cityOf(run as Run)])];
    all[review.driver] = { ...had, trips: had.trips + 1, cities, first: had.first ?? trip, last: trip, review: { stars: review.stars, text: review.text } };
  }
  return all;
}

/** Only the counts, which is all the rules need to know. */
export const tripsIn = (save: Save): NonNullable<Run['trips']> =>
  Object.fromEntries(Object.entries(save.history).flatMap(([id, { trips }]) => (trips > 0 ? [[id, trips]] : [])));

/**
 * What the next three days he could come on are counted from. A save from before there were marks only knows which day he
 * was due, so that's the first of its three. If he's late, it's tomorrow.
 */
const countedFrom = ({ inspectorDue, inspectorSince, days }: Save): number | null =>
  inspectorSince ?? (inspectorDue === null ? null : Math.max(inspectorDue, days + 1) - CHASE.every[0]);

/** The cities he's caught them in. Older saves only know whether he ever has, so that's everywhere they've seen him. */
export const caughtIn = ({ inspector, inspectorCaught, heard }: Save): CityId[] =>
  inspectorCaught ?? (heard.includes(INSPECTOR.id) ? (Object.keys(inspector) as CityId[]) : []);

/**
 * The city that's marked on their next day, if one is, and he can't be in any of the others. The day he's due, it's where
 * they were last, so somebody who never goes anywhere else still meets him. Every other day it's a different one.
 */
export function markedIn(save: Save): CityId | null {
  const since = countedFrom(save);
  const gap = since === null ? 0 : save.days + 1 - since;
  if (!save.inspectorBack && (gap < CHASE.every[0] || gap > CHASE.every[1])) return null;
  const open = citiesFor(save);
  const city = !save.inspectorBack && save.days + 1 === save.inspectorDue ? (save.lastCity ?? save.inspectorNext) : save.inspectorNext;
  return open.includes(city) ? city : (open[0] ?? null);
}

/** What their next day's got to do with the inspector, if they spend it here. He's there from the day he's due until he's been seen or the marks are over. */
export function chaseFor(save: Save, city: CityId): Pick<StartOptions, 'unusual' | 'chase'> {
  if (markedIn(save) !== city) return {};
  const { inspectorBack, inspectorDue, days } = save;
  const there = inspectorBack || (inspectorDue !== null && days + 1 >= inspectorDue);
  return { unusual: true, ...(there && { chase: { again: caughtIn(save).length > 0, ...(inspectorBack && { back: true }) } }) };
}

/**
 * The same once a day's over. Seeing him starts the count again, and so does the last of the three days. Losing him
 * doesn't get rid of him: he's in another city the day after, until he's caught them or they've gone somewhere else.
 * The next mark is picked from the other cities, and from the ones he's never caught them in while there are any,
 * because that's who's still got something of his to collect.
 */
function inspectorAfter(save: Save, run: Run): Pick<Save, 'inspector' | 'inspectorCaught' | 'inspectorBack' | 'inspectorDue' | 'inspectorSince' | 'inspectorNext' | 'lastCity'> {
  const day = save.days + 1;
  const city = cityOf(run);
  const ended = run.chase?.ended;
  const marked = ended ? city : markedIn(save);
  // Somewhere might have opened at the end of the day, and he's heard.
  const open = citiesFor({ ...save, points: save.points + scoreRun(run).total });
  // Somebody who's just started has been counting since before their first day, so it's the same days for everybody.
  const since = countedFrom(save) ?? (save.days === 0 ? 0 : day);
  const again = ended !== undefined || save.inspectorBack || day >= since + CHASE.every[1];
  const from = again ? day : since;
  const caught = ended === 'caught' ? [...new Set([...caughtIn(save), city])] : caughtIn(save);
  const others = open.filter((id) => id !== marked);
  const unmet = others.filter((id) => !caught.includes(id));
  return {
    inspector: ended ? { ...save.inspector, [city]: day } : save.inspector,
    inspectorCaught: caught,
    // Going where he was and being sent home before he turned up isn't getting away from him.
    inspectorBack: ended === 'away' || (run.chase?.back === true && !ended),
    inspectorDue: again || save.inspectorDue === null ? from + gapAfter(run.seed) : save.inspectorDue,
    inspectorSince: from,
    inspectorNext: marked ? (pickFrom(run.seed, unmet.length > 0 ? unmet : others) ?? marked) : save.inspectorNext,
    lastCity: city,
  };
}

/**
 * The inspector and the companies count days, and a short one isn't one of theirs. So whatever they're counting from moves
 * up by one, and everything's where it was.
 */
const waited = (save: Save): Pick<Save, 'inspectorDue' | 'inspectorSince' | 'companiesAfter'> => ({
  inspectorDue: save.inspectorDue === null ? null : save.inspectorDue + 1,
  inspectorSince: save.inspectorSince === null ? null : save.inspectorSince + 1,
  companiesAfter: save.companiesAfter + 1,
});

/** Where a finished day's score goes, and what it moves along besides. */
function scored(save: Save, run: Run, total: number): Partial<Save> {
  const city = cityOf(run);
  const quick = run.quick === true;
  const had = scoresOf(save, quick);
  const best = Math.max(had.best, total);
  const bestIn = { ...had.bestIn, [city]: Math.max(had.bestIn[city] ?? 0, total) };
  const recent = [...had.recent, { day: save.days + 1, points: total }].slice(-RECENT);
  return quick
    ? { quickBest: best, quickBestIn: bestIn, quickRecent: recent, ...waited(save) }
    : { best, bestIn, recent, ...inspectorAfter(save, run), loyalty: loyaltyAfter(save.loyalty, run.results), ...trackAfter(save, run) };
}

/** Banks a finished run. Even a terrible day is worth something. */
export function bank(save: Save, run: Run): Save {
  const { total } = scoreRun(run);
  const had = [...(run.overheard ?? []), ...run.seen];
  const city = cityOf(run);
  return {
    ...save,
    ...scored(save, run, total),
    points: save.points + total,
    known: [...new Set([...save.known, ...run.known])],
    met: [...new Set([...save.met, ...run.met])],
    heard: [...save.heard.filter((id) => !had.includes(id)), ...had],
    history: historyWith(save, run),
    days: save.days + 1,
    editions: milestoneOf(run, save) ? { ...save.editions, [city]: (save.editions[city] ?? 0) + 1 } : save.editions,
    shown: run.market.recent,
  };
}
