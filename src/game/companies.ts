import { COMPANIES, COMPANY_IDS, STANDINGS, WORKS_FOR } from '../content/companies.ts';
import { LOYALTY } from './tuning.ts';
import type { Benefit, CompanyId, DriverId, JourneyResult, Loadout, Loyalty, Review } from './types.ts';

/**
 * What the taxi companies make of the player, and what they do about it. The stars a driver gives turn into points with
 * whoever they drive for, once for each journey that got finished, and that company's rival takes a few back.
 */

/** Before anybody's heard of them. */
export const NOBODY: Loyalty = { crown: 0, velocity: 0, guild: 0 };

/** What one ride did: the points its company gave, and what that cost with the rival. Either can be nothing. */
export interface Swing {
  company: CompanyId;
  gained: number;
  rival: CompanyId;
  lost: number;
}

export function swingFrom(loyalty: Loyalty, { driver, stars }: Pick<Review, 'driver' | 'stars'>): Swing {
  const company = WORKS_FOR[driver];
  const { rival } = COMPANIES[company];
  const gained = Math.min(LOYALTY.gives[stars] ?? 0, LOYALTY.most - loyalty[company]);
  // It goes by what they really got. A company that can't like them any more upsets nobody.
  const lost = Math.min(loyalty[rival], Math.floor(gained * LOYALTY.rival));
  return { company, gained, rival, lost };
}

/** Where they stand after these journeys. One that nobody finished hasn't got a review, so it doesn't count. */
export const loyaltyAfter = (before: Loyalty, results: readonly Pick<JourneyResult, 'review'>[]): Loyalty =>
  results.reduce((loyalty, { review }) => {
    if (!review) return loyalty;
    const { company, gained, rival, lost } = swingFrom(loyalty, review);
    return { ...loyalty, [company]: loyalty[company] + gained, [rival]: loyalty[rival] - lost };
  }, before);

/** How far up `STANDINGS` this many points is. */
export const standingAt = (points: number): number => Math.min(STANDINGS.length - 1, Math.floor(points / LOYALTY.step));

/** Who does something for them on their next day, for the loadout. It's settled before the day starts, and stays that way until it's over. */
export const knownBy = (loyalty: Loyalty, days: number): NonNullable<Loadout['companies']> =>
  days < LOYALTY.quiet ? {} : Object.fromEntries(COMPANY_IDS.filter((id) => standingAt(loyalty[id]) > 0).map((id) => [id, 1]));

/** What this driver does for them because of who they drive for, under the company's name. Nobody else's company counts. */
export function benefitsFrom({ companies = {} }: Loadout, id: DriverId): (Benefit & { name: string })[] {
  const { short, does } = COMPANIES[WORKS_FOR[id]];
  const benefit = does[(companies[WORKS_FOR[id]] ?? 0) - 1];
  return benefit ? [{ ...benefit, name: short }] : [];
}
