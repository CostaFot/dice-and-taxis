import type { JourneyResult } from './types.ts';

/** The smallest coin there is. Everything costs so many of them. */
export const COIN = 5;

/**
 * To the nearest five. Halfway goes to the bigger amount, whichever way the money's going: 12.50 is
 * 15, and −12.50 is −15. Work the whole sum out first, and do this once at the end to what's going
 * to be shown and charged. The nudge is for halves that come out a hair under.
 */
export const toFive = (amount: number): number =>
  Math.sign(amount) * COIN * Math.floor(Math.abs(amount) / COIN + 0.5 + 1e-9) || 0;

/** What an appointment came to: everything that changed hands on it, in or out. */
export const madeOn = ({ ledger }: Pick<JourneyResult, 'ledger'>): number => ledger.reduce((sum, { amount }) => sum + amount, 0);

/** What a share of the fare comes to when it's given back. Nobody gets back more than they paid. */
export const refundOf = (ride: { fare: number; refunded: number }, share: number): number =>
  Math.max(0, Math.min(toFive(ride.fare * share), ride.fare - ride.refunded));

/** What a few amounts really come to for somebody with this much, in the order they happen. Nobody can take what they haven't got. */
export function taken(purse: number, amounts: readonly number[]): number[] {
  let left = purse;
  return amounts.map((amount) => {
    const change = Math.max(-left, amount);
    left += change;
    return change;
  });
}
