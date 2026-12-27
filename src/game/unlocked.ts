import { introduced } from './companies.ts';
import { isOpenBook } from './familiar.ts';
import { type Opening, openedSince, type Save } from './progress.ts';
import { trackDay } from './track.ts';
import { TRACK } from './tuning.ts';
import type { CompanyId, DriverId, Loyalty } from './types.ts';

/** Something a day's brought that wasn't there in the morning. Each of them gets a card on the page after the points. */
export type Unlock = { met: DriverId } | { known: DriverId } | { companies: Loyalty } | { favourite: CompanyId } | { wanted: readonly CompanyId[] } | { welcome: number } | Opening;

const openBooks = ({ history }: Save): DriverId[] => (Object.keys(history) as DriverId[]).filter((id) => isOpenBook(id, history[id]?.trips ?? 0));

const added = (before: readonly DriverId[], after: readonly DriverId[]): DriverId[] => after.filter((id) => !before.includes(id));

/** What the companies made of them at the end of the fourth day. It stops being a choice as soon as they've chosen. */
function verdict(before: Save, after: Save): Unlock[] {
  const { favourite, wanted, welcome } = after;
  // A short day doesn't move the four days on, so the fourth one's still to come.
  if (trackDay(before) !== TRACK.days || trackDay(after) === TRACK.days) return [];
  if (wanted.length > 0) return [{ wanted }];
  return favourite ? [{ favourite }] : welcome ? [{ welcome: TRACK.welcome }] : [];
}

/**
 * Everything new, from the smallest to the biggest: whoever they rode with for the first time, whoever's got nothing left to
 * hide, the taxi companies on the day they introduce themselves or whichever of them has picked a favourite, and whatever
 * opens at the level they've got to. A city's always last.
 */
export const unlockedBy = (before: Save, after: Save): Unlock[] => [
  ...added(before.met, after.met).map((met) => ({ met })),
  ...added(openBooks(before), openBooks(after)).map((known) => ({ known })),
  ...(introduced(after) && !introduced(before) ? [{ companies: after.loyalty }] : []),
  ...verdict(before, after),
  // More drivers open after the last city, so they're moved in front of it.
  ...openedSince(before, after).toSorted((a, b) => Number('city' in a) - Number('city' in b)),
];
