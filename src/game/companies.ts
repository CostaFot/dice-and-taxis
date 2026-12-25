import { COMPANIES, COMPANY_IDS, STANDINGS, WORKS_FOR } from '../content/companies.ts';
import type { Save } from './progress.ts';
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

/** Whether they've been told that there are any companies. Before that nothing on the screen lets on. */
export const introduced = ({ days, companiesAfter }: Pick<Save, 'days' | 'companiesAfter'>): boolean => days >= companiesAfter;

/** One company after the latest journey: what it gave them or took back, and where they stand if that's changed. */
export interface Moved {
  company: CompanyId;
  by: number;
  standing: number | null;
}

/** What the latest of these journeys changed, starting from where they stood that morning. Nothing at all is an empty list. */
export function movedBy(morning: Loyalty, results: readonly Pick<JourneyResult, 'review'>[]): Moved[] {
  const before = loyaltyAfter(morning, results.slice(0, -1));
  const after = loyaltyAfter(before, results.slice(-1));
  return COMPANY_IDS.map((company) => {
    const [was, is] = [before[company], after[company]];
    return { company, by: is - was, standing: standingAt(is) === standingAt(was) ? null : standingAt(is) };
  })
    .filter(({ by }) => by !== 0)
    .sort((a, b) => b.by - a.by);
}

/** Who does something for them on their next day, for the loadout. It's settled before the day starts, and stays that way until it's over. */
export const knownBy = (save: Pick<Save, 'days' | 'companiesAfter' | 'loyalty' | 'favourite'>): NonNullable<Loadout['companies']> =>
  !introduced(save) ? {} : Object.fromEntries(COMPANY_IDS.flatMap((id) => (id === save.favourite ? [[id, 2]] : standingAt(save.loyalty[id]) > 0 ? [[id, 1]] : [])));

/** What this driver does for them because of who they drive for, under the company's name. Nobody else's company counts. */
export function benefitsFrom({ companies = {} }: Loadout, id: DriverId): (Benefit & { name: string })[] {
  const { short, does } = COMPANIES[WORKS_FOR[id]];
  const benefit = does[(companies[WORKS_FOR[id]] ?? 0) - 1];
  return benefit ? [{ ...benefit, name: short }] : [];
}
