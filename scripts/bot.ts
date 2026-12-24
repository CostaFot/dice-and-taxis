import { driver } from '../src/content/drivers.ts';
import { encounter } from '../src/content/encounters.ts';
import { TRAITS } from '../src/content/traits.ts';
import { acceptChance, offerBy, priceOf, ready } from '../src/game/booking.ts';
import { advance, perform } from '../src/game/engine.ts';
import { type Likely, likely } from '../src/game/likely.ts';
import { canChoose, oddsFor } from '../src/game/ride.ts';
import { wayOf } from '../src/game/run.ts';
import { type Range, type Stake, stakesFor } from '../src/game/stakes.ts';
import { START_MONEY } from '../src/game/tuning.ts';
import type { Offer, Run, Stars } from '../src/game/types.ts';

/**
 * Players made of numbers, for balancing. They only use what a person could see on screen:
 * hidden traits count once they're known, and not before, and a chance is high, even or low.
 */
export interface Style {
  name: string;
  /** Seconds between looking at the screen and doing something. */
  reaction: number;
  /** Seconds they'll hold out for somebody better. */
  holdOut: number;
  /** What they offer, as a share of the asking price. */
  offer: number;
  /** Reads what the buttons say before pressing one. Anybody else goes for the first. */
  reads: boolean;
  usesAbilities: boolean;
  chooses: 'first' | 'cheapest' | 'best';
}

export const STYLES: readonly Style[] = [
  // The one to balance for: reads the cards, dithers, and still mostly makes good choices.
  { name: 'human', reaction: 4.5, holdOut: 16, offer: 1, reads: true, usesAbilities: true, chooses: 'best' },
  { name: 'hasty', reaction: 1, holdOut: 0, offer: 1, reads: false, usesAbilities: false, chooses: 'first' },
  { name: 'cheap', reaction: 1.5, holdOut: 4, offer: 0.85, reads: true, usesAbilities: false, chooses: 'cheapest' },
  { name: 'sensible', reaction: 1.5, holdOut: 11, offer: 1, reads: true, usesAbilities: true, chooses: 'best' },
  { name: 'haggler', reaction: 1.2, holdOut: 11, offer: 0.75, reads: true, usesAbilities: true, chooses: 'best' },
];

/** What somebody takes the words to mean. */
const MEANS: Record<Likely, number> = { high: 0.8, even: 0.5, low: 0.2 };
const looks = (chance: number): number => (chance >= 1 ? 1 : chance <= 0 ? 0 : MEANS[likely(chance)]);

/** What a minute's worth, in florins, and what finding another car costs, in minutes. */
const MINUTE = START_MONEY / 20;
const ON_FOOT = 10;

/** Minutes this seems to cost, taking the middle of whatever it says. */
function middle({ minutes, money, onFoot }: Stake): number {
  const halfway = ([least, most]: Range) => (least + most) / 2;
  const riding = halfway(minutes) - halfway(money) / MINUTE;
  return onFoot === 'surely' ? ON_FOOT : onFoot === 'maybe' ? (riding + ON_FOOT) / 2 : riding;
}

/** What an option looks like costing, in minutes, going by its button. */
export function looksLike(run: Run, choice: number | null): number {
  const stakes = stakesFor(run, choice);
  if (!stakes) return 0;
  const { first, well, badly } = stakes;
  const chance = well && badly ? looks(oddsFor(run, choice).good) : well ? 1 : 0;
  return first.minutes - first.money / MINUTE + (well ? chance * middle(well) : 0) + (badly ? (1 - chance) * middle(badly) : 0);
}

/** Rough minutes lost per encounter, which is what the stars are for. */
const TROUBLE: Record<Stars, number> = { 1: 3.4, 2: 2.4, 3: 0.9 };

function worth(run: Run, offer: Offer): number {
  const d = driver(offer.driver);
  const seen = run.known.includes(d.id) ? [...d.traits, d.hidden] : [...d.traits];
  const drive = wayOf(run.journey).minutes * seen.reduce((all, id) => all * (TRAITS[id].drive ?? 1), 1);
  const spare =
    run.journey.deadline - run.clock - offer.away - drive - TROUBLE[d.stars] * run.journey.encounters;
  const onTime = 1 / (1 + Math.exp(-spare / 3.5));
  return onTime * (run.journey.pay + 70) - priceOf(offer);
}

function chooseOffer(run: Run, style: Style, waited: number): Offer | null {
  const offers = run.market.slots.filter(
    (offer): offer is Offer => offer !== null && offer.patience > 0 && offer.left > 1.5 && priceOf(offer) * style.offer <= run.money,
  );
  if (offers.length === 0) return null;
  if (style.chooses === 'first') return offers[0] ?? null;
  if (waited < Math.min(2, style.holdOut)) return null;
  if (style.chooses === 'cheapest') return offers.reduce((a, b) => (priceOf(b) < priceOf(a) ? b : a));

  const best = offers.reduce((a, b) => (worth(run, b) > worth(run, a) ? b : a));
  const good = driver(best.driver).stars === 3 || worth(run, best) > run.journey.pay + 70 - 26;
  return good || waited >= style.holdOut ? best : null;
}

export interface Trace {
  seconds: number;
  bookingSeconds: number;
  offers: number;
  refusals: number;
  strandings: number;
  cancellations: number;
  encounters: Record<string, number>;
  bands: Record<string, number>;
  /** Which way, each time there was a choice. */
  ways: number[];
}

export function play(run: Run, style: Style): Trace {
  const trace: Trace = {
    seconds: 0,
    bookingSeconds: 0,
    offers: 0,
    refusals: 0,
    strandings: 0,
    cancellations: 0,
    encounters: {},
    bands: {},
    ways: [],
  };
  const step = 0.1;
  let think = 0;
  let waited = 0;
  let lastRefused: number | null = null;

  for (let guard = 0; run.phase !== 'over'; guard++) {
    if (guard > 200_000) throw new Error(`Stuck in ${run.phase}, seed ${run.seed}`);
    switch (run.phase) {
      case 'brief': {
        const [through, round] = run.journey.ways;
        // Something quieter is worth a few minutes, up to a point.
        const longer = through && round ? Math.round(round.minutes) - Math.round(through.minutes) : 0;
        perform(run, { type: 'start', way: round && longer <= 3 ? 1 : 0 });
        if (round) trace.ways.push(run.journey.way);
        trace.seconds += 5;
        think = style.reaction;
        waited = 0;
        lastRefused = null;
        break;
      }
      case 'booking': {
        const before = run.market.bid;
        advance(run, step);
        trace.seconds += step;
        trace.bookingSeconds += step;
        waited += step;
        think -= step;
        if (run.phase !== 'booking') break;
        if (before && !run.market.bid) {
          trace.refusals += 1;
          lastRefused = before.key;
        }
        if (run.market.bid || think > 0) break;
        think = style.reaction * 0.5;
        const offer = chooseOffer(run, style, waited);
        if (!offer) break;
        perform(run, { type: 'select', key: offer.key });
        const again = lastRefused === offer.key ? 1.12 : 1;
        perform(run, { type: 'bid', amount: Math.min(run.money, Math.round(priceOf(offer) * style.offer * again)) });
        if (style.usesAbilities) {
          if (ready(run, 'voucher')) perform(run, { type: 'ability', ability: 'voucher' });
          const selected = offerBy(run, offer.key);
          if (selected && ready(run, 'sobStory') && looks(acceptChance(run, selected, run.market.amount)) < 0.8) {
            perform(run, { type: 'ability', ability: 'sobStory' });
          }
        }
        perform(run, { type: 'offer' });
        trace.offers += 1;
        break;
      }
      case 'pickup':
      case 'ride':
        advance(run, step);
        trace.seconds += step;
        break;
      case 'cancelled':
        trace.cancellations += 1;
        trace.seconds += 3;
        perform(run, { type: 'continue' });
        waited = 0;
        think = style.reaction;
        break;
      case 'encounter': {
        const active = run.encounter;
        if (!active) throw new Error('No encounter');
        if (active.stage === 'setup') {
          trace.encounters[active.id] = (trace.encounters[active.id] ?? 0) + 1;
          trace.seconds += 6;
          const second = encounter(active.id).choices?.[1];
          const better = style.reads && second && canChoose(run, second) && looksLike(run, 1) < looksLike(run, 0);
          perform(run, { type: 'choose', choice: better ? 1 : 0 });
          break;
        }
        if (active.stage === 'result') {
          if (style.usesAbilities && active.roll?.band === 'disaster' && !active.good && !active.rerolled && ready(run, 'backseat')) {
            perform(run, { type: 'ability', ability: 'backseat' });
            break;
          }
          if (active.roll) trace.bands[active.roll.band] = (trace.bands[active.roll.band] ?? 0) + 1;
          if (active.outcome?.stranded) trace.strandings += 1;
          trace.seconds += 5;
          perform(run, { type: 'continue' });
          waited = 0;
          think = style.reaction;
          break;
        }
        advance(run, step);
        trace.seconds += step;
        break;
      }
      case 'results':
        trace.seconds += 7;
        perform(run, { type: 'continue' });
        break;
      default:
    }
  }
  return trace;
}
