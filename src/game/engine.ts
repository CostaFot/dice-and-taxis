import { advanceBooking, haveWait, makeOffer, openMarket, refresh, select, setBid, useBookingAbility } from './booking.ts';
import { repay } from './powers.ts';
import { advanceEncounter, advancePickup, advanceRide, choose, closeEncounter, makeMove, reroll } from './ride.ts';
import { finishJourney, moveOn } from './run.ts';
import type { Action, Run } from './types.ts';

/**
 * The whole game is these two functions. Both change the run they're given: the app hands
 * them a copy (see `src/ui/store.ts`), and the simulator doesn't bother.
 */

/** Lets time pass. Only some phases have any. */
export function advance(run: Run, seconds: number): void {
  switch (run.phase) {
    case 'booking':
      return advanceBooking(run, seconds);
    case 'pickup':
      return advancePickup(run, seconds);
    case 'ride':
      return advanceRide(run, seconds);
    case 'encounter':
      // The clock is stopped. Only the dice move.
      return advanceEncounter(run, seconds);
    default:
  }
}

/** Does something the player asked for. Ignores anything that makes no sense right now. */
export function perform(run: Run, action: Action): void {
  switch (run.phase) {
    case 'brief':
      if (action.type === 'repay') repay(run, action.to);
      if (action.type !== 'start') return;
      if (action.way !== undefined && run.journey.ways[action.way]) run.journey.way = action.way;
      openMarket(run);
      return;
    case 'booking':
      if (action.type === 'select') select(run, action.key);
      if (action.type === 'bid') setBid(run, action.amount);
      if (action.type === 'offer') makeOffer(run);
      if (action.type === 'refresh') refresh(run);
      if (action.type === 'ability') useBookingAbility(run, action.ability);
      if (action.type === 'skip' && !run.market.bid) finishJourney(run, 'skipped');
      return;
    case 'pickup':
    case 'ride':
      if (action.type === 'move') makeMove(run, action.move);
      return;
    case 'cancelled':
      if (action.type === 'continue') {
        run.ride = null;
        openMarket(run);
      }
      return;
    case 'encounter':
      if (action.type === 'choose') choose(run, action.choice);
      if (action.type === 'ability' && action.ability === 'backseat') reroll(run);
      if (action.type === 'move') makeMove(run, action.move);
      if (action.type === 'continue') closeEncounter(run);
      return;
    case 'results':
      if (action.type === 'wait') haveWait(run);
      if (action.type === 'continue') moveOn(run);
      return;
    default:
  }
}
