import type { CityId, Rarity, Stars } from './types.ts';

/**
 * Every number that decides how hard the game is. Change them here, then run
 * `npm run simulate` to see what it does to a few thousand runs.
 *
 * "Seconds" are real ones. "Minutes" are the game's clock.
 */

/** Game minutes per real second. */
export const CLOCK = { booking: 0.2, driving: 1.25 };

/**
 * Seconds before the next thing can happen once something's over, so that there's time to see what came of it. If
 * there isn't the road for them the day's clock slows down, so they get there no later than they would have. When the
 * driver's `turning` into something, it's until the name of it has gone again.
 */
export const LULL = { least: 2.5, turning: 3.8 };

/** Seconds per step of the game loop. */
export const STEP = 0.1;

export const JOURNEYS = 5;
/** Somebody new has this many short days first, with this many journeys in each, so that things open sooner. */
export const SHORT = { days: 3, journeys: 2 };
/**
 * The short day anybody can choose once those are over. It's these two of the five, counting from 0: the first one in the
 * morning, and the last one at night.
 */
export const QUICK = { slots: [0, 4] } as const;
/** Missing this many appointments ends the day. */
export const LIVES = 2;
/** The share of an appointment's pay that a really good excuse still gets you when you miss it. Nothing gets you a third miss. */
export const EXCUSE = 0.5;
export const START_MONEY = 80;
/** And this much more for each rank of the rainy day fund. */
export const SAVINGS = 10;
/** Nobody will drive you anywhere for less than this. */
export const CHEAPEST_RIDE = 10;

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
  { distance: [380, 720], slack: 20, pay: 45, surge: 1, encounters: 2, due: 9 * 60 + 40, night: false },
  { distance: [380, 800], slack: 18, pay: 50, surge: 1.05, encounters: 2, due: 12 * 60 + 15, night: false },
  { distance: [700, 1100], slack: 16.5, pay: 65, surge: 1.1, encounters: 3, due: 15 * 60 + 30, night: false },
  { distance: [650, 1100], slack: 14, pay: 80, surge: 1.2, encounters: 3, due: 18 * 60 + 45, night: true },
  { distance: [800, 1260], slack: 12, pay: 100, surge: 1.3, encounters: 3, due: 21 * 60 + 30, night: true },
];

/** Every rating a driver can have, worst first. */
export const STARS: readonly Stars[] = [1, 2, 3, 4, 5];

export const FARE = {
  flat: 10,
  perMinute: 1.7,
  /** By stars. One and two ask for less than they're worth, and the dice do the rest of the sorting out. */
  stars: { 1: 0.7, 2: 0.95, 3: 1, 4: 1.05, 5: 1.1 } satisfies Record<Stars, number>,
  /**
   * Florins on top for the best, by stars, whatever the distance. So one of them takes most of what you start with,
   * and weighs less once you've been paid a few times.
   */
  premium: { 1: 0, 2: 0, 3: 0, 4: 20, 5: 35 } satisfies Record<Stars, number>,
  /** Each asking price is nudged by up to this much either way. */
  spread: 0.12,
  /** Nobody asks for less than this, whatever they're driving. */
  least: 10,
};

export const MARKET = {
  slots: 3,
  /** Drivers already there when you open the app. */
  atStart: 2,
  /** Seconds until an empty slot fills. */
  gap: [2.5, 7],
  /** Seconds a driver waits around. Better ones don't. */
  stay: { 1: [17, 28], 2: [14, 24], 3: [12, 21], 4: [10, 18], 5: [10, 18] } satisfies Record<Stars, readonly [number, number]>,
  /** How many in a hundred have each rating, on the day's first journey and on its last. It goes evenly from one to the other, and it's the same whoever's about to share it. */
  mix: { 1: [32, 28], 2: [32, 28], 3: [23, 27], 4: [9, 12], 5: [4, 5] } satisfies Record<Stars, readonly [number, number]>,
  /** What everybody who works anywhere has of their rating between them, next to the two below. */
  usual: 4,
  /** The same for anybody who only comes out at night, each. */
  nights: 2,
  /** What the ones who only work in the city you're in have between them. It's 1.5 each for two, and 1 each for six. */
  locals: (many: number): number => 1.5 + 0.75 * many,
  /** How much likelier somebody is to turn up until you've been in their car. */
  stranger: 2,
  /** Seconds between shift changes. */
  wave: [30, 42],
  /** Map distance a driver starts from you. */
  distance: [90, 330],
  refreshCost: 5,
  /** Each refresh in the same trip costs this much more. */
  refreshStep: 5,
  /** What it costs to have somebody wait for you. */
  waitCost: 10,
  /** Others who have to turn up before anybody can come back. */
  memory: 4,
  /** And before they're as likely as anybody. It goes up evenly in between, and carries on from one day to the next. */
  forgotten: 40,
  /** What they start from, so that nobody's ever kept away. */
  again: 0.03,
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
  stars: { 1: -1, 2: 0, 3: 0, 4: 1, 5: 2 } satisfies Record<Stars, number>,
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
 * Where a chance stops being even, on the way up and on the way down. Two dice only ever land on
 * 28%, 42%, 58% or 72% around there, so nothing they do is close to either.
 */
export const LIKELY = { high: 0.65, low: 0.35 };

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
/** How many goes the day has at finding something that's on your way. */
export const CONDITION_GOES = 3;
/** Map units from the nearest road it's changed that you can still tell something's going on. */
export const NEARBY = 75;
/** How many times longer a road takes when it's shut and you're already on it. */
export const SHUT = 3;
/** Going round something that's shut never takes more minutes than this. It's somewhere else instead. */
export const LONGEST_DIVERSION = 7;
/** How much likelier something is to be where it's a choice, and where you'd meet it, than anywhere else. */
export const IN_THE_WAY = { choice: 24, met: 8 };
/** How much likelier an encounter is when the city has made it possible. */
export const CONDITION_ENCOUNTER_WEIGHT = 5;
/**
 * A joke is only new once. How likely an encounter from an earlier day is next to one the player
 * has never had: the one they had longest ago, and the one they had last.
 */
export const HEARD = { longAgo: 0.35, lately: 0.04 };
/**
 * When going round something is a real choice. It has to be at least `least` minutes longer, or it's simply
 * better, and no more than `most`, or nobody would. In between it depends on who's driving: what's waiting
 * on the way through costs a bad driver about that much, and a good one next to nothing.
 */
export const DETOUR = {
  least: 1,
  most: 6,
  /** It has to miss at least this much of the trouble to count as going round. */
  misses: 0.45,
};

/**
 * Inspector Yesterday. Being caught is meant to cost about a quarter of an hour when it goes badly, and to be
 * worth an ordinary appointment when it doesn't.
 */
export const CHASE = {
  /**
   * The first and last days he can come on, counting from the day he was last seen, or from the last day he could have
   * been. Somewhere's marked on all of them. Which one he's there from is picked each time, so nobody can set a watch by him.
   */
  every: [4, 6],
  /**
   * The first and last journeys he can turn up on, counting from 0. You get to start the day, and to finish it, and the
   * second one can be so short that he's gone again in two seconds.
   */
  journeys: [2, 3],
  /**
   * The chance of losing him: in an ordinary taxi, how much of that a quicker one adds for the share of the time
   * it saves, and the least and most it can ever be. Taking a fifth off the drive makes it about even.
   */
  losing: { ordinary: 0.2, faster: 1.2, least: 0.05, most: 0.6 },
} as const;

export const RATING = {
  /** Minutes to spare that earn a third star. */
  early: 6,
  /** Minutes late that still earn one. */
  nearly: 5,
};

/** What a driver makes of a passenger. They start at five stars, and it's all down to how the ride went. */
export const REVIEW = {
  /** Stars off for each thing that went badly, and for each disaster. */
  bad: 1,
  disaster: 2,
  /** One off for paying less than this much of what they wanted, and one back for more than that. */
  haggled: 0.9,
  tipped: 1.1,
  shouted: 1,
  /** Fewer stars than this and they say the other thing. */
  happy: 4,
};

/**
 * What the taxi companies make of a passenger, going by the stars their drivers give. See `companies.ts`.
 */
export const LOYALTY = {
  /** For one journey that got finished. Fewer stars than these get nothing. */
  gives: { 5: 8, 4: 4 } as Partial<Record<number, number>>,
  /** How much of what one of them really gave its rival takes away, rounded down. */
  rival: 0.25,
  most: 100,
  /** Points from one standing to the next. From the first one up, a company's drivers do something for you. */
  step: 20,
  /** Days before any of it does anything. The points count from the first one. */
  quiet: 3,
} as const;

/** The four days that go round and round. */
export const TRACK = {
  /** How many there are. Whichever company gave them the most points picks its favourite at the end of the last one. */
  days: 4,
  /** Which of them has something big going on. */
  event: 3,
  /** What they get to start the next day with if no company gave them anything. */
  welcome: 20,
} as const;

export const SCORE = {
  onTime: 100,
  star: 25,
  spareMinute: 3,
  florin: 0.5,
  complete: 250,
  /** For turning up at all. */
  tried: 60,
};

/**
 * Scores to beat in one day, from the bottom. Each one's worth an extra perk, once. Out of 600 five-appointment days,
 * a bot with no perks got 900 on about a third and 1200 on about one in seven. One with every perk got 1500 on
 * most and 1700 on about one in sixteen.
 */
export const GOALS = [900, 1200, 1500, 1700] as const;

/** How many days the home screen's chart goes back. */
export const RECENT = 10;

/** Score needed to go from one loyalty level to the next. */
export const levelCost = (level: number): number => 250 + 160 * (level - 1);

/**
 * The level each part of the game opens at. Most people have had two days by level 4, and then it's about one more each,
 * so they know their way round before there's any more of it.
 */
export const OPENS_AT = {
  cities: { normal: 1, future: 5, fantasy: 6, eldritch: 7 } satisfies Record<CityId, number>,
  /** Everybody who isn't a regular, apart from those who come with their city. After the cities, so it's a day of its own. */
  everyone: 8,
  /** Old encounters start coming back, harder. It's where the last level name starts. */
  comebacks: 12,
};

/**
 * The harder returns. `chance` is at each stop, and there's never more than one a journey. `dice` is what's
 * added to the roll.
 */
export const COMEBACK = { chance: 0.35, dice: -1 };

/** Deadlines get tighter past `from`: `minutes` less on every journey for each `every` levels, and never more than `most`. */
export const TIGHTER = { from: 12, every: 3, minutes: 1, most: 6 };

/**
 * Minutes off each deadline for where the day is, journey by journey. Normal City is the easy one, and each one that opens
 * after it is a bit harder. Below zero is time given back. A short day goes by the first and the last (`slotOf`).
 * `TYPICAL` in `scripts/balance/rules.ts` has what they're meant to come to. Deadlines are whole minutes, so measure
 * after touching one.
 */
export const CITY_TIGHTER: Record<CityId, readonly [number, number, number, number, number]> = {
  normal: [0, 0, 0, 0, -0.5],
  future: [1.25, 1.5, 1.25, 1, 1.75],
  fantasy: [2, 2, 2.25, 2.75, 2.5],
  eldritch: [2.75, 2.5, 2.25, 2, 2.75],
};

/** From this level the ramp grows by this much, because a regular doesn't notice the small one. `times: 1` keeps it flat. */
export const CITY_GROWS = { from: 18, times: 2 };

/**
 * How many journeys a driver has to finish with you before each thing about them comes out, and
 * then their talent. Four or five journeys get finished in a day, out of 50 people who might turn up,
 * so after ten days you've ridden with about ten of them twice, five three times and two or three four
 * times. Somebody who picks people they know gets to the end of a first dossier in about five days.
 */
export const FAMILIAR = { facts: [2, 3, 4], talent: 5 } as const;
