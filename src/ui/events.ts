import { encounter } from '../content/encounters.ts';
import { priceOf } from '../game/booking.ts';
import { likely } from '../game/likely.ts';
import { movesNow } from '../game/powers.ts';
import { scoreRun } from '../game/progress.ts';
import { canChoose, oddsFor, refusalOf } from '../game/ride.ts';
import { type Stake, stakesFor, upFront } from '../game/stakes.ts';
import { journeysIn } from '../game/run.ts';
import type { Action, Choice, Run } from '../game/types.ts';

/**
 * What testers' phones say about a day: each thing they chose, with what else was on offer. It's read off the run
 * before and after something happens, so the rules don't know about it. `analytics.ts` sends it.
 *
 * Firebase takes 25 values with an event, of 100 characters each, so a list is one string or one event each.
 */
export interface Tracked {
  name: string;
  values: Record<string, string | number>;
}

const short = (text: string): string => text.slice(0, 100);
const round = (n: number): number => Math.round(n * 10) / 10;

const range = ([least, most]: readonly [number, number]): string => (least === most ? `${least}` : `${least}..${most}`);
/** `well|badly`, with nothing on the side that can't happen. */
const sides = (well: Stake | null, badly: Stake | null, of: 'minutes' | 'money'): string =>
  [well, badly].map((stake) => (stake ? range(stake[of]) : '')).join('|');

/** One button, as the player saw it. */
function button(run: Run, option: Choice, choice: number, at: 'a' | 'b'): Tracked['values'] {
  const stakes = stakesFor(run, choice);
  const can = refusalOf(run, choice) ? 'refused' : canChoose(run, option) ? 'yes' : 'poor';
  const first = upFront(run, option);
  return {
    [`${at}_kind`]: option.certain ? 'safe' : option.cost || option.minutes ? 'paid' : 'risked',
    [`${at}_odds`]: option.certain ? 'sure' : likely(oddsFor(run, choice).good),
    [`${at}_time`]: stakes ? sides(stakes.well, stakes.badly, 'minutes') : '',
    [`${at}_cash`]: stakes ? sides(stakes.well, stakes.badly, 'money') : '',
    // What it takes before anything's happened, as `money|minutes`.
    [`${at}_first`]: `${first.money}|${first.minutes}`,
    [`${at}_can`]: can,
  };
}

const where = (run: Run) => ({ day: run.seed, city: run.city ?? 'normal', journey: run.index + 1 });

const listed = (run: Run): string => short(run.market.slots.flatMap((offer) => (offer ? [offer.driver] : [])).join(','));

export function started(run: Run): Tracked {
  const perks = Object.entries(run.loadout.perks ?? {}).map(([id, rank]) => `${id}:${rank}`);
  return { name: 'day_start', values: { ...where(run), quick: run.quick ? 1 : 0, journeys: journeysIn(run), money: run.money, perks: short(perks.join(',')) } };
}

/** `seconds` is how long the screen they were on had been there. */
export function eventsBetween(before: Run, after: Run, action: Action | undefined, seconds: number): Tracked[] {
  const events: Tracked[] = [];
  const add = (name: string, values: Tracked['values']) => events.push({ name, values: { ...where(before), ...values } });
  const waited = round(seconds);

  if (action?.type === 'start' && before.phase === 'brief' && after.phase !== 'brief' && before.journey.ways.length > 1) {
    const [first, second] = before.journey.ways;
    add('way_chosen', { choice: after.journey.way, minutes_a: round(first?.minutes ?? 0), minutes_b: round(second?.minutes ?? 0), waited });
  }

  const { bid } = after.market;
  if (action?.type === 'offer' && !before.market.bid && bid) {
    for (const offer of after.market.slots) {
      if (!offer) continue;
      add('offer_seen', { driver: offer.driver, price: priceOf(offer), away: round(offer.away), picked: offer.key === bid.key ? 1 : 0 });
    }
    const picked = after.market.slots.find((offer) => offer?.key === bid.key);
    if (picked) add('offer_made', { driver: picked.driver, price: priceOf(picked), bid: bid.amount, odds: likely(bid.chance), money: before.money, waited });
  }
  const asked = before.market.bid;
  if (before.phase === 'booking' && asked && !bid) {
    const offer = before.market.slots.find((it) => it?.key === asked.key);
    if (offer) add('offer_answered', { driver: offer.driver, price: priceOf(offer), bid: asked.amount, accepted: after.phase === 'booking' ? 0 : 1 });
  }
  if (action?.type === 'refresh' && after.market.refreshes > before.market.refreshes) add('list_refreshed', { drivers: listed(before), money: before.money, waited });
  if (action?.type === 'skip' && after.results.length > before.results.length) add('booking_skipped', { drivers: listed(before), money: before.money, waited });

  const met = before.encounter;
  if (action?.type === 'choose' && before.phase === 'encounter' && met?.stage === 'setup' && after.encounter?.stage !== 'setup') {
    const { choices } = encounter(met.id);
    add('encounter_choice', {
      encounter: met.id,
      conditions: short(met.conditions.join(',')),
      driver: before.ride?.driver ?? '',
      choice: choices ? action.choice : -1,
      money: before.money,
      spare: round(before.journey.deadline - before.clock - (before.ride?.left ?? 0)),
      waited,
      ...(choices && { ...button(before, choices[0], 0, 'a'), ...button(before, choices[1], 1, 'b') }),
    });
  }
  if (action?.type === 'continue' && before.phase === 'encounter' && met?.stage === 'result' && met.outcome) {
    const { minutes = 0, money = 0, stranded } = met.outcome;
    add('encounter_result', {
      encounter: met.id,
      choice: met.choice ?? -1,
      band: met.went ?? 'none',
      good: met.good ? 1 : 0,
      minutes,
      cash: money,
      stranded: stranded ? 1 : 0,
      rerolled: met.rerolled ? 1 : 0,
    });
  }

  if (action?.type === 'move' && (after.ride?.moves?.length ?? 0) > (before.ride?.moves?.length ?? 0)) {
    add('move_used', { move: action.move, offered: short(movesNow(before).filter(({ why }) => !why).map(({ move }) => move.id).join(',')), driver: before.ride?.driver ?? '' });
  }
  if (action?.type === 'ability' && after.cooldowns[action.ability] !== before.cooldowns[action.ability]) {
    add('ability_used', { ability: action.ability, held: short(before.loadout.abilities.join(',')), phase: before.phase });
  }

  const result = after.results[before.results.length];
  if (result) {
    add('journey_end', {
      appointment: result.appointment,
      started: round(result.startedAt),
      deadline: round(result.deadline),
      arrived: result.arrivedAt === null ? -1 : round(result.arrivedAt),
      // Minutes early, or late if it's below zero. Nothing for somebody who never got there.
      ...(result.arrivedAt !== null && { spare: round(result.deadline - result.arrivedAt) }),
      on_time: result.onTime ? 1 : 0,
      missed: result.missed ?? '',
      stars: result.stars,
      money: result.moneyAfter,
      drivers: short(result.drivers.join(',')),
    });
  }
  if (after.phase === 'over' && before.phase !== 'over') {
    add('day_end', {
      ending: after.ending ?? '',
      kept: after.results.filter(({ onTime }) => onTime).length,
      reached: after.results.length,
      money: after.money,
      score: scoreRun(after).total,
    });
  }
  return events;
}
