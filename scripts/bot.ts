import { driver } from '../src/content/drivers.ts';
import { encounter, ENCOUNTERS } from '../src/content/encounters.ts';
import { INSPECTOR } from '../src/content/inspector.ts';
import { TRAITS } from '../src/content/traits.ts';
import { acceptChance, couldWait, offerBy, priceOf, ready } from '../src/game/booking.ts';
import { benefitsFrom } from '../src/game/companies.ts';
import { advance, perform } from '../src/game/engine.ts';
import type { Press } from '../src/game/edition.ts';
import { knownTraits } from '../src/game/familiar.ts';
import { type Likely, likely } from '../src/game/likely.ts';
import { frontPage } from '../src/game/paper.ts';
import { movesNow, type Offered } from '../src/game/powers.ts';
import { loadoutFor, newSave } from '../src/game/progress.ts';
import { canChoose, fill, oddsFor, refusalOf } from '../src/game/ride.ts';
import { startRun, wayOf } from '../src/game/run.ts';
import { type Range, type Stake, stakesFor } from '../src/game/stakes.ts';
import { timeLeft } from '../src/game/time.ts';
import { START_MONEY } from '../src/game/tuning.ts';
import type { Band, CityId, Highlight, Offer, Run, Stars } from '../src/game/types.ts';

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

/** Roughly what a good result is worth over a bad one, and a minute, in florins. */
const WORTH = { result: 36, minute: START_MONEY / 20 };
/** What 1 on a roll does to the chance of it going well, around the middle. */
const ONE_MORE = 0.14;
/** What finding another car costs, in minutes. */
const ON_FOOT = 10;

/** Minutes this seems to cost, taking the middle of whatever it says. */
function middle({ minutes, money, onFoot }: Stake): number {
  const halfway = ([least, most]: Range) => (least + most) / 2;
  const riding = halfway(minutes) - halfway(money) / WORTH.minute;
  return onFoot === 'surely' ? ON_FOOT : onFoot === 'maybe' ? (riding + ON_FOOT) / 2 : riding;
}

/** What an option looks like costing, in minutes, going by its button. */
export function looksLike(run: Run, choice: number | null): number {
  const stakes = stakesFor(run, choice);
  if (!stakes) return 0;
  const { first, well, badly } = stakes;
  const chance = well && badly ? looks(oddsFor(run, choice).good) : well ? 1 : 0;
  return first.minutes - first.money / WORTH.minute + (well ? chance * middle(well) : 0) + (badly ? (1 - chance) * middle(badly) : 0);
}

/** Rough minutes lost per encounter, which is what the stars are for. */
const TROUBLE: Record<Stars, number> = { 1: 3.4, 2: 2.4, 3: 1.6, 4: 1.4, 5: 1.1 };

function worth(run: Run, offer: Offer): number {
  const d = driver(offer.driver);
  // The price has whatever their company takes off it already, and so does how far away they are.
  const benefits = benefitsFrom(run.loadout, d.id);
  const drive = wayOf(run.journey).minutes * [...knownTraits(run, d).map((id) => TRAITS[id]), ...benefits].reduce((all, { drive = 1 }) => all * drive, 1);
  const luck = benefits.reduce((sum, { when }) => sum + (when?.first ?? 0), 0) * ONE_MORE * (WORTH.result / WORTH.minute);
  const spare =
    run.journey.deadline - run.clock - offer.away - drive - TROUBLE[d.stars] * run.journey.encounters + luck;
  const onTime = 1 / (1 + Math.exp(-spare / 3.5));
  return onTime * (run.journey.pay + 140) - priceOf(offer);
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
  const good = driver(best.driver).stars >= 3 || worth(run, best) > run.journey.pay + 140 - 52;
  return good || waited >= style.holdOut ? best : null;
}

/** What a move looks like it's worth, going by what's on the button. */
function gainFrom(run: Run, { move, costs }: Offered): number {
  const price = costs.reduce((sum, { of, amount }) => sum - amount * { money: 1, minutes: WORTH.minute, meter: 1 }[of], 0);
  if (move.rescues || move.again) {
    const { minutes = 0, money = 0, stranded = false, refund = 0 } = run.encounter?.outcome ?? {};
    const lost = Math.max(0, minutes) * WORTH.minute - money + (stranded ? 60 : 0) - refund * 20;
    return lost * (move.again ? 0.6 : 1) - price;
  }
  // Tries it on a copy, and sees what that does to the odds.
  const after = JSON.parse(JSON.stringify(run)) as Run;
  perform(after, { type: 'move', move: move.id });
  const better = run.phase === 'encounter' ? oddsFor(after, 0).good - oddsFor(run, 0).good : 0;
  const quicker = (run.ride?.left ?? 0) - (after.ride?.left ?? 0);
  return better * WORTH.result + quicker * WORTH.minute - price;
}

/** Makes whichever move looks best, if any of them looks worth it. */
function tend(run: Run, style: Style): boolean {
  if (!style.usesAbilities) return false;
  const [best] = movesNow(run)
    .filter(({ why }) => !why)
    .map((offer) => ({ offer, gain: gainFrom(run, offer) }))
    .sort((a, b) => b.gain - a.gain);
  if (!best || best.gain <= 2) return false;
  perform(run, { type: 'move', move: best.offer.move.id });
  return true;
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

/** Plays a whole day. `watch` gets a look at it before everything they do. */
export function play(run: Run, style: Style, watch?: (run: Run) => void): Trace {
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
    watch?.(run);
    switch (run.phase) {
      case 'brief': {
        // Nobody likes owing anybody, but they'd like to be able to get home.
        for (const { to, amount } of [...(run.debts ?? [])]) if (run.money - amount >= 60) perform(run, { type: 'repay', to });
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
        // Nobody else is coming until they've tapped somebody, so there's nothing to hold out for yet.
        if (run.market.held) {
          const first = run.market.slots.find((offer) => offer !== null);
          if (first) perform(run, { type: 'select', key: first.key });
          waited = 0;
          break;
        }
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
        if (run.ride?.asking) {
          // In a hurry, the first one. Otherwise the next.
          const moves = movesNow(run);
          const { move } = (timeLeft(run).hurry === 'calm' ? moves[1] : moves[0]) as Offered;
          perform(run, { type: 'move', move: move.id });
          trace.seconds += style.reaction;
        }
        advance(run, step);
        trace.seconds += step;
        break;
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
          if (tend(run, style)) {
            trace.seconds += 2;
            break;
          }
          trace.encounters[active.id] = (trace.encounters[active.id] ?? 0) + 1;
          trace.seconds += 6;
          const [gamble, second] = encounter(active.id).choices ?? [];
          const can = second !== undefined && canChoose(run, second) && !refusalOf(run, 1);
          // Nobody can put up money they haven't got.
          const must = gamble !== undefined && !canChoose(run, gamble);
          perform(run, { type: 'choose', choice: must || (can && style.reads && looksLike(run, 1) < looksLike(run, 0)) ? 1 : 0 });
          break;
        }
        if (active.stage === 'result') {
          if (style.usesAbilities && active.roll?.band === 'disaster' && !active.good && !active.rerolled && ready(run, 'backseat')) {
            perform(run, { type: 'ability', ability: 'backseat' });
            break;
          }
          if (tend(run, style)) break;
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
        // Three stars or better and money to spare. Which is most of what anybody knows about who's worth keeping.
        if (style.reads && run.money >= 100 && driver(couldWait(run) ?? 'gloria').stars >= 3) perform(run, { type: 'wait' });
        perform(run, { type: 'continue' });
        break;
      default:
    }
  }
  return trace;
}

/** Which encounter ends with this headline, and how it got there. */
function endingOf(news: string): Highlight['encounter'] & { good: boolean } {
  for (const { id, outcomes, choices = [], variants = [], specials = [] } of ENCOUNTERS) {
    const conditions = [...(ENCOUNTERS.find((item) => item.id === id)?.needs ?? [])];
    const special = specials.find(({ outcome }) => outcome.news === news);
    if (special) return { id, band: null, because: special.trait, conditions, good: (special.outcome.minutes ?? 0) <= 0 };
    if (choices.some(({ certain }) => certain?.news === news)) return { id, band: null, because: null, conditions, good: true };
    for (const ways of [outcomes, ...[...choices, ...variants].map((each) => each.outcomes ?? {})]) {
      const band = Object.entries(ways).find(([, outcome]) => outcome.news === news)?.[0] as Band | undefined;
      if (band) return { id, band, because: null, conditions, good: band === 'fine' || band === 'brilliant' };
    }
  }
  // Losing the inspector isn't one of the ways that meeting him can go.
  if (Object.values(INSPECTOR.cities).some(({ away }) => away.news === news)) return { id: INSPECTOR.id, band: null, because: null, conditions: [], good: true };
  throw new Error(`No encounter ends with “${news}”`);
}

/** Days that have been played, for whoever wants to change something in one. */
const PLAYED = new Map<string, Run>();

function playedDay(seed: number, city: CityId): Run {
  const name = `${city} ${seed}`;
  let run = PLAYED.get(name);
  if (!run) {
    run = startRun({ seed, city, loadout: loadoutFor(newSave()) });
    play(run, STYLES[seed % STYLES.length] as Style);
    PLAYED.set(name, run);
  }
  return structuredClone(run);
}

/** A day in this city that leads with exactly this, by its headline. It's one that somebody played, with one thing in it swapped. */
export function dayWith(news: string, city: CityId, press: Press): Run {
  const { good, ...encounter } = endingOf(news);
  for (let seed = 1; seed < 100; seed++) {
    const run = playedDay(seed, city);
    const highlight = run.results.flatMap(({ highlights }) => highlights).find((each) => each.encounter);
    if (!highlight) continue;
    const told = fill(news, driver(highlight.driver));
    Object.assign(highlight, { news: told, encounter, good });
    if (frontPage(run, press).lead.news === told) return run;
  }
  throw new Error(`Nothing leads with “${news}”`);
}
