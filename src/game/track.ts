import { CONDITION_LIST } from '../content/conditions.ts';
import { COMPANIES, COMPANY_IDS, WORKS_FOR } from '../content/companies.ts';
import { ENCOUNTERS } from '../content/encounters.ts';
import { introduced, NOBODY } from './companies.ts';
import type { Save } from './progress.ts';
import { pickWeighted } from './rng.ts';
import { CONDITION_ODDS, LOYALTY, TRACK } from './tuning.ts';
import type { CityId, CompanyId, Condition, ConditionId, DriverId, JourneyResult, Loyalty, Run } from './types.ts';

/**
 * Four days that go round and round, from when the taxi companies introduce themselves. The third has something big going
 * on, and at the end of the fourth whichever company gave them the most points picks its favourite. Only days they've played count, however far apart, and a
 * bad one counts as much as a good one.
 */

/** Which of the four their next day is, counting from 1. There aren't any before they've met the companies. */
export const trackDay = (save: Pick<Save, 'days' | 'companiesAfter'>): number | null =>
  introduced(save) ? ((save.days - save.companiesAfter) % TRACK.days) + 1 : null;

/** The day at the end of which it's all settled again. */
export const settledOn = (save: Pick<Save, 'days' | 'companiesAfter'>): number => save.days + 1 + TRACK.days - (trackDay(save) ?? TRACK.days);

/** What counts as something big. It's always somewhere, or strange. What hardly ever happens can't be promised, so it isn't one. */
export const bigIn = (city: CityId): Condition[] =>
  CONDITION_LIST.filter((item) => item.city === city && (item.group === 'event' || item.group === 'strange') && item.rarity !== 'common' && item.rarity !== 'legendary');

/** Whether anything's ever happened to them because of it. */
const isNews = ({ heard }: Pick<Save, 'heard'>, id: ConditionId): boolean => !ENCOUNTERS.some((item) => item.needs?.includes(id) && heard.includes(item.id));

/**
 * What's certain to be on if their next day's in this city, on a day that something is. It's the one they were promised
 * longest ago, and if there are a few they never were, one that's new to them. The same one however often they ask.
 */
export function promisedIn(save: Save, city: CityId): ConditionId | null {
  if (trackDay(save) !== TRACK.event) return null;
  const lately = ({ id }: Condition) => save.promised.indexOf(id);
  const all = bigIn(city);
  const oldest = Math.min(...all.map(lately));
  const due = all.filter((item) => lately(item) === oldest);
  const news = due.filter(({ id }) => isNews(save, id));
  return pickWeighted({ rng: 7919 * (save.days + 1) }, news.length > 0 ? news : due, ({ rarity }) => CONDITION_ODDS[rarity])?.id ?? null;
}

/**
 * What each company's given them in these four days, less what its rival cost them. `loyaltyAfter` stops at a hundred and
 * at nothing, and this doesn't. Everybody gets to a hundred in the end, and then it'd be a tie every time.
 */
export const wonAfter = (before: Loyalty, results: readonly Pick<JourneyResult, 'review'>[]): Loyalty =>
  results.reduce((won, { review }) => {
    if (!review) return won;
    const company = WORKS_FOR[review.driver];
    const { rival } = COMPANIES[company];
    const gives = LOYALTY.gives[review.stars] ?? 0;
    return { ...won, [company]: won[company] + gives, [rival]: won[rival] - Math.floor(gives * LOYALTY.rival) };
  }, before);

/**
 * The same for a save from before anybody was counting, which can be in the middle of the four days. Every driver's last
 * ride is written down, with the day and the stars, so it only misses somebody they rode with twice.
 */
export function wonSoFar(save: Save): Loyalty {
  const first = save.days + 2 - (trackDay(save) ?? 1);
  const rides = Object.entries(save.history).flatMap(([id, { last, review }]) => (last && review && last.day >= first ? [{ review: { ...review, driver: id as DriverId } }] : []));
  return wonAfter(NOBODY, rides);
}

/** What the end of a day leaves behind. The fourth one settles it, and the counting starts again. */
export function trackAfter(save: Save, run: Run): Pick<Save, 'favourite' | 'wanted' | 'welcome' | 'promised' | 'won'> {
  const { favourite, wanted } = save;
  const day = trackDay(save);
  const won = day === null ? NOBODY : wonAfter(save.won, run.results);
  const promised = run.promised ? [...save.promised.filter((id) => id !== run.promised), run.promised] : save.promised;
  if (day !== TRACK.days) return { favourite, wanted, welcome: false, promised, won };
  const settled = { favourite: null, wanted: [], welcome: false, promised, won: NOBODY };
  const most = Math.max(...COMPANY_IDS.map((id) => won[id]));
  // Four days without one good rating, so nobody's got a reason to pick them.
  if (most <= 0) return { ...settled, welcome: true };
  const [first, ...others] = COMPANY_IDS.filter((id) => won[id] === most) as [CompanyId, ...CompanyId[]];
  return others.length > 0 ? { ...settled, wanted: [first, ...others] } : { ...settled, favourite: first };
}

/** Two or three of them gave the player just as much, and this is the one that gets to. */
export const chooseCompany = (save: Save, id: CompanyId): Save => (save.wanted.includes(id) ? { ...save, favourite: id, wanted: [] } : save);
