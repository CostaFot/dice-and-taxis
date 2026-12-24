import { arrivalWith } from './booking.ts';
import { toFive } from './money.ts';
import type { Offer, Run } from './types.ts';

/** What a booking should come to if nothing happens on the way. It promises nothing. */
export interface Outlook {
  /** When you'd get there. */
  arrival: number;
  /** Minutes early. Below zero it's how late. */
  spare: number;
  /** What you'd get at the other end: paid if you'd be on time, and whatever the insurance gives back if you wouldn't. */
  back: number;
  /** What all of it does to your money, and what you'd have then. */
  change: number;
  money: number;
}

/** Every screen that guesses asks here, so they all guess the same. */
export function outlookFor(run: Run, offer: Offer, amount: number): Outlook {
  const { journey, loadout } = run;
  const arrival = arrivalWith(run, offer);
  const spare = journey.deadline - arrival;
  const back = spare < 0 ? toFive(amount * loadout.lateRefund) : journey.pay;
  const change = back - amount;
  return { arrival, spare, back, change, money: run.money + change };
}
