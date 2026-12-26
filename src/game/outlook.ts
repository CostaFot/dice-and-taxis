import { driver } from '../content/drivers.ts';
import { TRAITS } from '../content/traits.ts';
import { arrivalWith, wanders } from './booking.ts';
import { knownTraits } from './familiar.ts';
import { toFive } from './money.ts';
import { excusedPay, forBeingEarly } from './perks.ts';
import type { Offer, Run } from './types.ts';

/** What a booking should come to if nothing happens on the way. It promises nothing. */
export interface Outlook {
  /** When you'd get there. */
  arrival: number;
  /** Whether that's only an average, because of who's driving. */
  roughly: boolean;
  /** Minutes early. Below zero it's how late. */
  spare: number;
  /** What you'd get at the other end: paid if you'd be on time, and whatever the insurance gives back if you wouldn't. */
  back: number;
  /** How much of that is for being this early. */
  early: number;
  /** What they'd give you for coming, on time or not. Only if it's a trait you know about. */
  bonus: { money: number; label: string } | null;
  /** What all of it does to your money, and what you'd have then. */
  change: number;
  money: number;
}

/** Every screen that guesses asks here, so they all guess the same. */
export function outlookFor(run: Run, offer: Offer, amount: number): Outlook {
  const { journey, loadout } = run;
  const arrival = arrivalWith(run, offer);
  const spare = journey.deadline - arrival;
  const early = forBeingEarly(loadout, spare).reduce((sum, { amount }) => sum + amount, 0);
  const back = spare < 0 ? toFive(amount * loadout.lateRefund) + excusedPay(loadout, journey.pay) : journey.pay + early;
  const d = driver(offer.driver);
  const bonus = knownTraits(run, d).map((id) => TRAITS[id].bonus).find((found) => found) ?? null;
  const change = back + (bonus?.money ?? 0) - amount;
  return { arrival, roughly: wanders(d.id), spare, back, early, bonus, change, money: run.money + change };
}
