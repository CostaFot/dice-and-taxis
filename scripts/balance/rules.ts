/**
 * What the balance check expects. Every number here was written down somewhere else first, and `from` says where.
 * When a rule changes, change it here in the same commit, or the check reports the new game against the old rule.
 * `node scripts/balance.ts` reads this and nothing else to decide what counts as a deviation.
 */

/** Appointments out of five for somebody who only ever gets this driver, with everybody's price and dice the same. */
export const BANDS = {
  from: 'docs/decisions.md, “Five stars” (26 December 2026)',
  /** A driver with this many stars scores at least `floors[stars - 1]` and under the next one up. */
  floors: [0, 1.75, 2.25, 2.75, 3.5],
};

/** A driver with no traits. The bands were set around this, so it says when the yardstick has moved. */
export const PLAIN = { from: 'docs/decisions.md, “Five stars”', score: 1.42, within: 0.1 };

/** Two standard errors on 2,000 days. Less than this outside a line could be the dice. */
export const NOISE = 0.06;

/** Outside its band on purpose. Only counts while the driver is judged at the stars they've got. */
export const ACCEPTED: Record<string, { stars: number; why: string }> = {
  queen: { stars: 2, why: 'Michael asked for her to be a bit over the two-star line and keep two stars (docs/decisions.md, “Five stars”).' },
};

export const PACK_RULES = {
  from: 'docs/decisions.md, “Character packs” (Michael, 27 December 2026)',
  places: 8,
  shape: [1, 1, 2, 2, 3, 3, 4, 5],
  mostSlow: 3,
  /** The Movie pack is what the others are measured against. */
  baseline: { pack: 'movie', stars: 21, kept: 20, within: 1.5 },
  sentences: 2,
};

/** Shares of days, in per cent, for the bot that reads the cards. */
export const DIFFICULTY = {
  /** New player, full day. */
  finish: { from: 'docs/decisions.md, “The best aren’t a given” (27 December 2026)', by: { normal: 33, eldritch: 22 } },
  perfect: { from: 'docs/decisions.md, “How hard it is” (25 December 2026)', normal: 17 },
  short: { from: 'docs/decisions.md, “Five stars” (26 December 2026)', normal: 92 },
  perks: { from: 'docs/decisions.md, “How hard it is” (25 December 2026)', finishAtLeast: 90, perfect: 70 },
  /** Points of a percentage either way. */
  within: 4,
  order: { from: 'docs/decisions.md and `CITY_TIGHTER`: each city that opens later is a bit harder', cities: ['normal', 'future', 'fantasy', 'eldritch'] as const },
  journeys: { from: 'docs/decisions.md, “How hard it is”: the first two appointments are gentle, and the last one is the hardest' },
};

/**
 * What somebody has by the time they can choose between a short day and a full one, city by city. It's the level they're on
 * when each opens, and about as many perks as the bot has by then. Which perks is a fair pick and not the only one.
 */
export const TYPICAL = {
  from: 'docs/decisions.md, “What a typical player has” (Michael, 28 December 2026)',
  /**
   * One step for each difficulty star, in per cent of days. A full day goes by how many are finished. A short day is
   * nearly always finished, so it goes by how many keep both appointments.
   */
  targets: {
    fullFinished: { normal: 55, future: 51, fantasy: 47, eldritch: 43 },
    shortAllKept: { normal: 46, future: 43, fantasy: 40, eldritch: 37 },
  },
  /** Points of a percentage either way, on 2,000 days. About half a step. */
  within: { full: 2, short: 1.5 },
  cities: {
    normal: { level: 5, perks: { savings: 1, early: 1, backseat: 1, voucher: 1 } },
    future: { level: 5, perks: { savings: 1, early: 1, backseat: 1, voucher: 1 } },
    fantasy: { level: 6, perks: { savings: 1, early: 1, backseat: 1, voucher: 1, letter: 1, insurance: 1 } },
    eldritch: { level: 7, perks: { savings: 1, early: 1, backseat: 1, voucher: 1, letter: 1, insurance: 1, handshake: 1 } },
  },
} as const;

/** The day by which half of new players, and nine in ten, have opened each thing. */
export const PROGRESSION = {
  from: 'docs/decisions.md, “What opens, and when”',
  opens: { drivers: [7, 8], future: [3, 4], fantasy: [5, 6], eldritch: [6, 7] } as Record<string, readonly [number, number]>,
};

/** What the better ones ask on a new player's first journey, out of the ƒ80 they start with. */
export const PRICES = { from: 'docs/decisions.md, “The best aren’t a given”', asks: { 4: 55, 5: 75 } as Record<number, number>, within: 8 };

/** Numbers in `tuning.ts` that are also written down as decisions. */
export const NUMBERS = {
  from: 'docs/decisions.md, “Five stars” and “The best aren’t a given”',
  dice: [-1, 0, 0, 1, 2],
  fare: [0.7, 0.95, 1, 1.05, 1.1],
  premium: [0, 0, 0, 20, 35],
  firstJourney: [32, 32, 23, 9, 4],
  lastJourney: [28, 28, 27, 12, 5],
};

/** The rule every stage check has to go by, since nothing written says how one driver should do in one city or journey. */
export const STAGES = {
  from: 'derived by this check: stars should mean the same at every stage',
  /** How far either side of a line a driver has to be, on the smaller number of days these are measured over. */
  noise: 0.12,
  /** The same for one journey, as a share of days on time. */
  journey: 0.05,
};
