import type { Band, Level, Outcome, Rarity, Scenario, Stars } from './types.ts';

/**
 * Every number that decides how hard the game is. Change them here, then run
 * `npm run simulate` to see what it does to a few thousand runs.
 *
 * "Seconds" are real ones. "Minutes" are the game's clock.
 */

/** Game minutes per real second. */
export const CLOCK = { booking: 0.2, driving: 1.25 };

/** Seconds per step of the game loop. */
export const STEP = 0.1;

export const JOURNEYS = 5;
/** Missing this many appointments ends the day. */
export const LIVES = 2;
export const START_MONEY = 40;
/** Nobody will drive you anywhere for less than this. */
export const CHEAPEST_RIDE = 5;

/** Minutes to drive 100 units of map. */
export const PACE = 2.3;

export interface Tier {
  /** Route lengths to aim for. */
  distance: readonly [number, number];
  /** Minutes on top of the plain drive, for finding a cab and for whatever happens in it. */
  slack: number;
  pay: number;
  surge: number;
  encounters: number;
  /** When you have to be there, in minutes since midnight. */
  due: number;
  night: boolean;
}

export const TIERS: readonly [Tier, Tier, Tier, Tier, Tier] = [
  { distance: [380, 720], slack: 20, pay: 18, surge: 1, encounters: 2, due: 9 * 60 + 40, night: false },
  { distance: [380, 800], slack: 17, pay: 21, surge: 1.05, encounters: 2, due: 12 * 60 + 15, night: false },
  { distance: [700, 1100], slack: 18.5, pay: 28, surge: 1.1, encounters: 3, due: 15 * 60 + 30, night: false },
  { distance: [650, 1100], slack: 15.5, pay: 34, surge: 1.2, encounters: 3, due: 18 * 60 + 45, night: true },
  { distance: [800, 1260], slack: 13.5, pay: 45, surge: 1.3, encounters: 3, due: 21 * 60 + 30, night: true },
];

export const FARE = {
  flat: 5,
  perMinute: 0.85,
  stars: { 1: 0.75, 2: 1, 3: 1.4 } satisfies Record<Stars, number>,
  /** Each asking price is nudged by up to this much either way. */
  spread: 0.12,
};

export const MARKET = {
  slots: 3,
  /** Drivers already there when you open the app. */
  atStart: 2,
  /** Seconds until an empty slot fills. */
  gap: [2.5, 7],
  /** Seconds a driver waits around. Better ones don't. */
  stay: { 1: [17, 28], 2: [14, 24], 3: [10, 18] } satisfies Record<Stars, readonly [number, number]>,
  /** How common each rating is. */
  mix: { 1: 1.1, 2: 1, 3: 0.75 } satisfies Record<Stars, number>,
  /** Seconds between shift changes. */
  wave: [30, 42],
  /** Map distance a driver starts from you. */
  distance: [90, 330],
  refreshCost: 3,
  /** Each refresh in the same trip costs this much more. */
  refreshStep: 2,
  /** Drivers to leave out before they can come back. */
  memory: 4,
} as const;

export const BID = {
  /** Seconds a driver takes to answer. */
  answer: [1.2, 2.2],
  /** How quickly paying over the odds helps, and how quickly lowballing hurts. */
  eager: 6,
  lowball: 2,
  /** Below this share of the asking price a refusal is the end of the conversation. */
  insult: 0.55,
  highest: 0.97,
  sobStory: 0.25,
  voucher: 0.33,
  /** Each no makes the next yes this much less likely. */
  annoyed: 0.08,
  /** Seconds their answer stays on screen. */
  speech: 2.6,
} as const;

export const DICE = {
  stars: { 1: -1, 2: 0, 3: 2 } satisfies Record<Stars, number>,
  /** Lowest total for each band above disaster. */
  rough: 5,
  fine: 8,
  brilliant: 11,
  /** Seconds the dice swing for, then for each thing added to them, then before the outcome. */
  tumbling: 1.1,
  step: 0.45,
  settling: 0.7,
} as const;

/**
 * The five levels of difficulty. `stakes` multiplies every minute and florin in the scenario. It
 * never touches the dice: the odds are down to who you booked, and that's the game. `like` is for
 * whoever's writing one: how bad the worst of it can be.
 */
export const LEVELS: Record<Level, { name: string; stakes: number; like: string }> = {
  1: { name: 'Nuisance', stakes: 0.5, like: 'You’ve forgotten it by dinner.' },
  2: { name: 'Delay', stakes: 0.75, like: 'You mention it at dinner.' },
  3: { name: 'Problem', stakes: 1, like: 'You miss dinner.' },
  4: { name: 'Ordeal', stakes: 1.5, like: 'You’re still talking about it at Christmas.' },
  5: { name: 'Incident', stakes: 2, like: 'It’s on the news, and you’re in the background.' },
};

/** What a scenario costs and pays at level 3. A minute is worth about five florins to a player. */
export const STAKES = {
  pass: { time: { minutes: 4 }, money: { money: -8 }, nothing: {} },
  lose: {
    time: { rough: { minutes: 5 }, disaster: { minutes: 9 } },
    money: { rough: { minutes: 3, money: -5 }, disaster: { minutes: 5, money: -16 } },
    ride: { rough: { minutes: 5 }, disaster: { stranded: true, refund: 1 } },
  },
  win: {
    time: { fine: { minutes: 1 }, brilliant: { minutes: -6 } },
    money: { fine: { money: 10 }, brilliant: { money: 22 } },
    fare: { fine: { refund: 0.35 }, brilliant: { refund: 1 } },
  },
} as const satisfies {
  pass: Record<Scenario['pass'], Partial<Outcome>>;
  lose: Record<Scenario['lose'], Record<Extract<Band, 'rough' | 'disaster'>, Partial<Outcome>>>;
  win: Record<Scenario['win'], Record<Extract<Band, 'fine' | 'brilliant'>, Partial<Outcome>>>;
};

/** Out of ten encounters on each journey of the day, how many are of each level, 1 to 5. */
export const DAY: readonly (readonly [number, number, number, number, number])[] = [
  [5, 4, 1, 0, 0],
  [3, 4, 2, 1, 0],
  [1, 3, 4, 2, 0],
  [0, 2, 4, 3, 1],
  [0, 1, 3, 4, 2],
];

/**
 * How much likelier than its share a scenario can get to make up the numbers in `DAY`. Without
 * this, the only one at a level turns up every day.
 */
export const DAY_STRETCH = 3;

export const AIRPLANE_SECONDS = 10;

/**
 * One draw per journey, so odd things can't pile up. The rest of the time nothing new starts.
 * The first journey of a player's first day is always quiet.
 */
export const CONDITION_ODDS: Record<Rarity, number> = {
  common: 0.36,
  uncommon: 0.19,
  rare: 0.04,
  legendary: 0.004,
};
export const MOST_CONDITIONS = 2;
/** How much likelier an encounter is when the city has made it possible. */
export const CONDITION_ENCOUNTER_WEIGHT = 5;
/**
 * A joke is only new once. How likely an encounter from an earlier day is next to one the player
 * has never had: the one they had longest ago, and the one they had last.
 */
export const HEARD = { longAgo: 0.35, lately: 0.04 };
/** A detour is offered when it's no more than this many times longer than ploughing through. */
export const LONGEST_DETOUR = 1.7;

export const RATING = {
  /** Minutes to spare that earn a third star. */
  early: 6,
  /** Minutes late that still earn one. */
  nearly: 5,
};

export const SCORE = {
  onTime: 100,
  star: 25,
  spareMinute: 3,
  florin: 1,
  complete: 250,
  /** For turning up at all. */
  tried: 60,
};

/** Score needed to go from one loyalty level to the next. */
export const levelCost = (level: number): number => 250 + 160 * (level - 1);
