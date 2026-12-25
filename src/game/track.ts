import { CONDITION_LIST } from '../content/conditions.ts';
import { COMPANY_IDS } from '../content/companies.ts';
import { ENCOUNTERS } from '../content/encounters.ts';
import { introduced, standingAt } from './companies.ts';
import type { Save } from './progress.ts';
import { pickWeighted } from './rng.ts';
import { CONDITION_ODDS, TRACK } from './tuning.ts';
import type { CityId, CompanyId, Condition, ConditionId, Loyalty, Run } from './types.ts';

/**
 * Four days that go round and round, from when the taxi companies introduce themselves. The third has something big going
 * on, and at the end of the fourth a company picks its favourite. Only days they've played count, however far apart, and a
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

/** What the end of a day leaves behind. Most of them leave it the way it was. */
export function trackAfter(save: Save, run: Run, loyalty: Loyalty): Pick<Save, 'favourite' | 'wanted' | 'welcome' | 'promised'> {
  const { favourite, wanted } = save;
  const promised = run.promised ? [...save.promised.filter((id) => id !== run.promised), run.promised] : save.promised;
  if (trackDay(save) !== TRACK.days) return { favourite, wanted, welcome: false, promised };
  const most = Math.max(...COMPANY_IDS.map((id) => loyalty[id]));
  // Nobody's got a favourite who's a stranger to all of them.
  if (standingAt(most) === 0) return { favourite: null, wanted: [], welcome: true, promised };
  const [first, ...others] = COMPANY_IDS.filter((id) => loyalty[id] === most) as [CompanyId, ...CompanyId[]];
  return others.length > 0 ? { favourite: null, wanted: [first, ...others], welcome: false, promised } : { favourite: first, wanted: [], welcome: false, promised };
}

/** Two or three of them like the player just as much, and this is the one that gets to. */
export const chooseCompany = (save: Save, id: CompanyId): Save => (save.wanted.includes(id) ? { ...save, favourite: id, wanted: [] } : save);
