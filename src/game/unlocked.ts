import { introduced } from './companies.ts';
import { isOpenBook } from './familiar.ts';
import { type Opening, openedSince, type Save } from './progress.ts';
import type { DriverId, Loyalty } from './types.ts';

/** Something a day's brought that wasn't there in the morning. Each of them gets a card on the page after the points. */
export type Unlock = { met: DriverId } | { known: DriverId } | { companies: Loyalty } | Opening;

const openBooks = ({ history }: Save): DriverId[] => (Object.keys(history) as DriverId[]).filter((id) => isOpenBook(id, history[id]?.trips ?? 0));

const added = (before: readonly DriverId[], after: readonly DriverId[]): DriverId[] => after.filter((id) => !before.includes(id));

/**
 * Everything new, from the smallest to the biggest: whoever they rode with for the first time, whoever's got nothing left to
 * hide, the taxi companies on the day they introduce themselves, and whatever opens at the level they've got to. A city's
 * always last.
 */
export const unlockedBy = (before: Save, after: Save): Unlock[] => [
  ...added(before.met, after.met).map((met) => ({ met })),
  ...added(openBooks(before), openBooks(after)).map((known) => ({ known })),
  ...(introduced(after) && !introduced(before) ? [{ companies: after.loyalty }] : []),
  ...openedSince(before, after),
];
