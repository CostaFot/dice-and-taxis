import { ABILITIES } from '../content/abilities.ts';
import { forDistrict } from '../content/districts.ts';
import { DRIVERS, driver } from '../content/drivers.ts';
import { POWERS } from '../content/powers.ts';
import { TRAITS } from '../content/traits.ts';
import { REFRESHED, SHIFT_CHANGE } from '../content/words.ts';
import { findRoute, junctionsWithin, nodeAt } from './city.ts';
import { benefitsFrom } from './companies.ts';
import { traitIdsOf } from './familiar.ts';
import { COIN, toFive } from './money.ts';
import type { Leg } from './pace.ts';
import { atFirst, atWork, formsAtFirst } from './powers.ts';
import { between, chance, pick, pickWeighted } from './rng.ts';
import { cityFor, endingOf, finishJourney, legsOf, notify, passMinutes, pay, slotOf, wayOf } from './run.ts';
import { conditionsAt, streetsNow } from './trouble.ts';
import { AIRPLANE_SECONDS, BID, CHEAPEST_RIDE, CLOCK, FARE, JOURNEYS, MARKET, STARS } from './tuning.ts';
import type { AbilityId, DistrictId, Driver, DriverId, Effects, NodeId, Offer, Ride, Run, Stars, Trait } from './types.ts';

const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));

/** Every trait a driver has, whether or not anybody's found out about it. The rules always know. */
export const traitsOf = (d: Driver): Trait[] => traitIdsOf(d).map((id) => TRAITS[id]);

/** Minutes a route takes with all of this at work, if nothing happens on it. */
export const minutesBy = (run: Run, work: readonly Effects[], route: readonly NodeId[]): number =>
  legsBy(run, work, route).reduce((sum, { minutes }) => sum + minutes, 0) * work.reduce((all, { drive }) => all * (drive ?? 1), 1);

/** Which parts of a route hold them up, and by how much. */
export function legsBy(run: Pick<Run, 'conditions'>, work: readonly Effects[], route: readonly NodeId[]): Leg[] {
  const pace = (district: DistrictId) => work.reduce((all, source) => all * (forDistrict(source.pace, district) ?? 1), 1);
  return legsOf(route, run.conditions, pace, work.some(({ unbothered }) => unbothered) ? 1 : Infinity);
}

/** The road they're on, for the driver they're with. */
export const legsNow = (run: Run, ride: Ride): Leg[] => legsBy(run, atWork(run, ride), ride.route);

/** Minutes this driver takes over a route, if nothing happens on it. */
const minutesWith = (run: Run, id: DriverId, route: readonly NodeId[]): number =>
  minutesBy(run, [...traitsOf(driver(id)), ...formsAtFirst(run, id), ...benefitsFrom(run.loadout, id)], route);

const wanderOf = (id: DriverId): readonly [number, number] => traitsOf(driver(id)).find(({ wander }) => wander)?.wander ?? [1, 1];

/** Whether anybody can say when they'd get there. */
export const wanders = (id: DriverId): boolean => {
  const [quickest, slowest] = wanderOf(id);
  return quickest !== slowest;
};

/** Minutes the ride itself takes this driver, if nothing happens. With some of them that's only an average. */
export function rideMinutes(run: Run, id: DriverId): number {
  const [quickest, slowest] = wanderOf(id);
  return (minutesWith(run, id, wayOf(run.journey).route) * (quickest + slowest)) / 2;
}

/** When this driver would get you there. Goes by what's on their card, so it promises nothing. */
export const arrivalWith = (run: Run, offer: Offer): number => run.clock + offer.away + rideMinutes(run, offer.driver);

const conditionsHere = (run: Run) => conditionsAt(run.conditions, nodeAt(run.journey.from));

/** How a taxi gets from where it is to where you are. */
export const routeToYou = (run: Run, node: NodeId): NodeId[] => findRoute(node, run.journey.from, streetsNow(run.conditions));

/* Who turns up */

const nightsOnly = (d: Driver): boolean => traitsOf(d).some((trait) => trait.nightsOnly);

/** Whether they're working at all right now. Anybody there's more to leaves a beginner alone, unless it's their own city. */
const working = (run: Run, d: Driver): boolean =>
  (run.journey.night || !nightsOnly(d)) && (d.city ? d.city === cityFor(run).id : !run.basics || !POWERS[d.id]);

/** Puts somebody at the end of the list of who's been about, which outlasts the day. */
function seen({ market }: Run, id: DriverId): void {
  market.recent = [...market.recent.filter((other) => other !== id), id].slice(-MARKET.forgotten);
}

/** How ready somebody is to turn up again, going by how many others have since. It's never long before it's something. */
function rested({ market }: Run, id: DriverId): number {
  const at = market.recent.indexOf(id);
  const since = at < 0 ? MARKET.forgotten : market.recent.length - 1 - at;
  if (since < MARKET.memory) return 0;
  return Math.max(MARKET.again, Math.min(1, (since - MARKET.memory) / (MARKET.forgotten - MARKET.memory)));
}

/** How many in a hundred have this many stars on this journey. The best ones come out later. */
function shareOf(run: Run, stars: Stars): number {
  const [first, last] = MARKET.mix[stars];
  return first + ((last - first) * slotOf(run)) / (JOURNEYS - 1);
}

/**
 * The rating comes first, and then who. So taking somebody on doesn't make their rating any commoner, and neither does
 * having met everybody else with it, or having just seen them: it changes which of them it is, and not how good they are.
 */
function chooseDriver(run: Run): DriverId | null {
  const about = DRIVERS.filter((d) => working(run, d));
  const visible = run.market.slots.flatMap((offer) => (offer ? [offer.driver] : []));
  const ready = new Map(about.map((d) => [d.id, visible.includes(d.id) ? 0 : rested(run, d.id)]));
  const readiness = (d: Driver) => ready.get(d.id) ?? 0;
  const locals = about.filter(({ city }) => city).length;
  const total = (some: readonly Driver[], of: (d: Driver) => number) => some.reduce((sum, d) => sum + of(d), 0);
  const likelihood = new Map<DriverId, number>();
  for (const stars of STARS) {
    const rated = about.filter((d) => d.stars === stars);
    const sharing = total(rated.filter((d) => !d.city && !nightsOnly(d)), readiness) || 1;
    const pull = (d: Driver) =>
      (nightsOnly(d) ? MARKET.nights : d.city ? MARKET.locals(locals) / locals : MARKET.usual / sharing) * readiness(d) * (run.met.includes(d.id) ? 1 : MARKET.stranger);
    const all = total(rated, pull) || 1;
    for (const d of rated) likelihood.set(d.id, (shareOf(run, stars) * pull(d)) / all);
  }
  return pickWeighted(run, about, (d) => likelihood.get(d.id) ?? 0)?.id ?? null;
}

function askingPrice(run: Run, d: Driver): number {
  const local = conditionsHere(run).reduce((all, condition) => all * (condition.prices ?? 1), 1);
  const going = FARE.flat + FARE.perMinute * wayOf(run.journey).minutes;
  const nudge = between(run, 1 - FARE.spread, 1 + FARE.spread);
  const rate = traitsOf(d).reduce((all, { price = 1, nightPrice = 1 }) => all * price * (run.journey.night ? nightPrice : 1), d.price);
  const off = benefitsFrom(run.loadout, d.id).reduce((sum, benefit) => sum + (benefit.off ?? 0), 0);
  return Math.max(FARE.least, toFive(going * FARE.stars[d.stars] * rate * run.journey.surge * local * nudge + FARE.premium[d.stars]) - off);
}

/** Somebody who's been paid to be there stays as long as they ever would. Anybody else might not. */
function addDriver(run: Run, slot: number, waiting?: DriverId): void {
  const { market, journey } = run;
  const id = waiting ?? chooseDriver(run);
  if (!id) return;
  seen(run, id);
  const d = driver(id);
  const nearby = junctionsWithin(journey.from, MARKET.distance[0], MARKET.distance[1], streetsNow(run.conditions));
  const node = nearby.length > 0 ? pick(run, nearby) : journey.from;
  const [shortest, longest] = MARKET.stay[d.stars];
  const patience = conditionsHere(run).reduce((all, condition) => all * (condition.stay ?? 1), 1);
  const stay = (waiting ? longest : between(run, shortest, longest)) * patience;
  market.slots[slot] = {
    key: market.nextKey++,
    driver: id,
    ask: askingPrice(run, d),
    left: stay,
    stay,
    node,
    away: Math.max(1, minutesWith(run, id, routeToYou(run, node))),
    patience: d.patience,
    says: null,
    saysFor: 0,
    voucher: false,
  };
}

const nextGap = (run: Run): number =>
  between(run, MARKET.gap[0], MARKET.gap[1]) *
  conditionsHere(run).reduce((all, condition) => all * (condition.gaps ?? 1), 1);

function vacate(run: Run, slot: number): void {
  const { market } = run;
  const offer = market.slots[slot];
  if (!offer) return;
  seen(run, offer.driver);
  market.slots[slot] = null;
  market.fill[slot] = nextGap(run);
  if (market.selected === offer.key) market.selected = null;
}

/** Everyone goes and a new lot arrives, apart from whoever is answering an offer. */
function replaceEveryone(run: Run): void {
  const { market } = run;
  market.slots.forEach((offer, slot) => {
    if (offer && offer.key === market.bid?.key) return;
    vacate(run, slot);
  });
  market.slots.forEach((offer, slot) => {
    if (!offer) addDriver(run, slot);
  });
  market.wave = between(run, MARKET.wave[0], MARKET.wave[1]);
}

export function openMarket(run: Run): void {
  const { market, loadout, waiting } = run;
  market.slots = Array.from({ length: loadout.slots }, () => null);
  market.fill = market.slots.map(() => nextGap(run));
  market.wave = between(run, MARKET.wave[0], MARKET.wave[1]);
  market.selected = null;
  market.bid = null;
  market.amount = 0;
  // Everybody gets as long as they like to look round, once a day.
  market.held = run.index === 0 && run.rode.length === 0;
  // They're one of the ones who'd have been there anyway, so nobody else has any less of a chance.
  for (let slot = 0; slot < MARKET.atStart; slot++) addDriver(run, slot, slot === 0 ? waiting : undefined);
  if (waiting) notify(run, `${driver(waiting).short} waited, as agreed.`);
  delete run.waiting;
  run.phase = 'booking';
}

/* Having somebody wait */

/** Who could be paid to wait: whoever got the player here, if there's somewhere to go next and they've got the perk. */
export function couldWait(run: Run): DriverId | null {
  if (!run.loadout.waits || run.phase !== 'results' || endingOf(run)) return null;
  return run.results.at(-1)?.review?.driver ?? null;
}

/** Whether there'd be enough left to go anywhere. */
export const canWait = (run: Run): boolean => run.money - MARKET.waitCost >= CHEAPEST_RIDE;

/** It goes on the receipt they're looking at, since that's when they paid it. */
export function haveWait(run: Run): void {
  const id = couldWait(run);
  const result = run.results.at(-1);
  if (!id || !result || run.waiting || !canWait(run)) return;
  pay(run, `Keeping ${driver(id).short}`, -MARKET.waitCost);
  run.waiting = id;
  result.ledger = run.ledger;
  result.moneyAfter = run.money;
}

/* Offers */

export const offerBy = (run: Run, key: number | null): Offer | null =>
  run.market.slots.find((offer) => offer !== null && offer.key === key) ?? null;

/** What they want, after a voucher. */
export const priceOf = (offer: Offer): number =>
  offer.voucher ? Math.max(COIN, toFive(offer.ask * (1 - BID.voucher))) : offer.ask;

export const highestBid = (run: Run, offer: Offer): number => Math.min(run.money, offer.ask * 2);

export function acceptChance(run: Run, offer: Offer, amount: number): number {
  const d = driver(offer.driver);
  const price = priceOf(offer);
  if (traitsOf(d).some((trait) => trait.fixedPrice)) return amount >= price ? 1 : 0;

  const mood = conditionsHere(run).reduce((sum, condition) => sum + (condition.willing ?? 0), 0);
  const annoyed = (d.patience - offer.patience) * BID.annoyed;
  const willing = clamp(d.willing + run.loadout.acceptBonus + mood - annoyed, 0.05, BID.highest);
  const ratio = amount / price;
  const plain =
    ratio >= 1
      ? 1 - (1 - willing) * Math.exp(-BID.eager * (ratio - 1))
      : willing * Math.exp(-d.stubborn * BID.lowball * (1 - ratio));
  return clamp(plain + (run.sobStory ? BID.sobStory : 0), 0.01, BID.highest);
}

export function refreshCost(run: Run): number {
  const paid = run.market.refreshes - (run.loadout.freeRefresh ? 1 : 0);
  return paid < 0 ? 0 : MARKET.refreshCost + MARKET.refreshStep * paid;
}

export function select(run: Run, key: number): void {
  const offer = offerBy(run, key);
  if (!offer || run.market.bid) return;
  run.market.held = false;
  run.market.selected = key;
  run.market.amount = Math.min(run.money, priceOf(offer));
}

export function setBid(run: Run, amount: number): void {
  const offer = offerBy(run, run.market.selected);
  if (!offer || run.market.bid) return;
  run.market.amount = clamp(toFive(amount), COIN, Math.max(COIN, highestBid(run, offer)));
}

export function makeOffer(run: Run): void {
  const { market } = run;
  const offer = offerBy(run, market.selected);
  if (!offer || market.bid || offer.patience <= 0 || market.amount > run.money || market.amount < COIN) return;
  // You can't send an offer without a signal.
  run.paused = 0;
  offer.says = null;
  market.bid = {
    key: offer.key,
    amount: market.amount,
    left: between(run, BID.answer[0], BID.answer[1]),
    chance: acceptChance(run, offer, market.amount),
  };
}

/** Everything else waits while somebody makes their mind up. Says so, for anyone who presses it anyway. */
function thinking(run: Run): boolean {
  const offer = offerBy(run, run.market.bid?.key ?? null);
  if (offer) notify(run, `${driver(offer.driver).short}’s still thinking.`);
  return offer !== null;
}

export function refresh(run: Run): void {
  const cost = refreshCost(run);
  if (thinking(run)) return;
  if (run.money < cost) {
    notify(run, `That’s ƒ${cost}. You’ve got ƒ${run.money}.`, 'bad');
    return;
  }
  pay(run, 'Refreshing the app', -cost);
  run.market.refreshes += 1;
  replaceEveryone(run);
  notify(run, pick(run, REFRESHED));
}

function book(run: Run, offer: Offer, amount: number): void {
  const d = driver(offer.driver);
  pay(run, `Fare, ${d.short}`, -amount, 'fare');
  if (!run.met.includes(d.id)) run.met.push(d.id);
  run.rode.push(d.id);
  seen(run, d.id);
  const [quickest, slowest] = wanderOf(d.id);
  // Asked only of people who wander, so it doesn't change anybody else's day.
  const wandering = quickest === slowest ? 1 : between(run, quickest, slowest) / ((quickest + slowest) / 2);
  run.ride = {
    driver: d.id,
    fare: amount,
    asked: priceOf(offer),
    refunded: 0,
    route: wayOf(run.journey).route,
    left: rideMinutes(run, d.id) * wandering,
    done: 0,
    stops: [],
    pickup: {
      route: routeToYou(run, offer.node),
      total: offer.away,
      left: offer.away,
      cancelAt: chance(run, d.cancels) ? between(run, 0.35, 0.9) : null,
    },
    rolls: 0,
    disasters: 0,
    saved: false,
    mood: 'calm',
    says: pick(run, d.accept),
    ...atFirst(run, d.id),
  };
  run.notice = null;
  run.phase = 'pickup';
}

function answer(run: Run): void {
  const { market } = run;
  const { bid } = market;
  if (!bid) return;
  market.bid = null;
  const offer = offerBy(run, bid.key);
  if (!offer) return;
  run.sobStory = false;

  if (chance(run, bid.chance)) {
    book(run, offer, bid.amount);
    return;
  }
  const d = driver(offer.driver);
  offer.says = pick(run, d.reject);
  offer.saysFor = BID.speech;
  offer.patience -= 1;
  const insulted = bid.amount < priceOf(offer) * BID.insult && !d.traits.includes('pushover');
  if (insulted) offer.patience = 0;
  // They stay long enough to be heard, then go if they've had enough.
  offer.left = offer.patience <= 0 ? BID.speech : Math.max(offer.left, BID.speech);
}

/* Abilities */

export const ready = (run: Run, id: AbilityId): boolean =>
  run.loadout.abilities.includes(id) && (run.cooldowns[id] ?? 0) <= 0;

/** Whether it's doing something at the moment. */
export const inUse = (run: Run, id: AbilityId): boolean =>
  (id === 'sobStory' && run.sobStory) || (id === 'airplane' && run.paused > 0);

/** Minutes from using it to using it again. */
export const cooldownOf = (run: Run, id: AbilityId): number => ABILITIES[id].cooldown * run.loadout.cooldownScale;

export function startCooldown(run: Run, id: AbilityId): void {
  run.cooldowns[id] = cooldownOf(run, id);
}

export function useBookingAbility(run: Run, id: AbilityId): void {
  if (!run.loadout.abilities.includes(id) || thinking(run)) return;
  if (inUse(run, id)) {
    notify(run, id === 'airplane' ? 'The clock’s already stopped.' : 'They’ve heard. It’s for your next offer.');
    return;
  }
  if (!ready(run, id)) {
    notify(run, `${ABILITIES[id].name}’s back in ${Math.ceil(run.cooldowns[id] ?? 0)} min.`);
    return;
  }
  const offer = offerBy(run, run.market.selected);
  if (ABILITIES[id].needsDriver && !offer) {
    notify(run, 'Choose a driver first.');
    return;
  }
  switch (id) {
    case 'sobStory':
      run.sobStory = true;
      notify(run, 'You’ve told everyone about your knee.', 'good');
      break;
    case 'check': {
      if (!offer) return;
      const d = driver(offer.driver);
      if (run.known.includes(d.id)) {
        notify(run, `You already know about ${d.short}.`);
        return;
      }
      run.known.push(d.id);
      notify(run, `${d.short}: ${TRAITS[d.hidden].name}`, 'good');
      break;
    }
    case 'voucher': {
      if (!offer || offer.voucher) return;
      const wasAsking = run.market.amount === Math.min(run.money, priceOf(offer));
      offer.voucher = true;
      if (wasAsking) run.market.amount = Math.min(run.money, priceOf(offer));
      notify(run, 'Voucher applied. They’re not happy about it.', 'good');
      break;
    }
    case 'airplane':
      run.paused = AIRPLANE_SECONDS;
      break;
    default:
      return;
  }
  startCooldown(run, id);
}

/* The clock */

export function advanceBooking(run: Run, seconds: number): void {
  const { market, journey } = run;

  // There's nothing to wait for once they can't pay anybody.
  if (market.held && run.money >= CHEAPEST_RIDE) return;

  if (run.paused > 0) {
    run.paused = Math.max(0, run.paused - seconds);
    return;
  }

  passMinutes(run, seconds * CLOCK.booking);
  if (run.clock >= journey.deadline) {
    finishJourney(run, 'noRide');
    return;
  }
  if (run.money < CHEAPEST_RIDE && !market.bid) {
    finishJourney(run, 'broke');
    return;
  }

  market.slots.forEach((offer, slot) => {
    if (!offer) {
      market.fill[slot] = (market.fill[slot] ?? 0) - seconds;
      if ((market.fill[slot] ?? 0) <= 0) {
        addDriver(run, slot);
        market.fill[slot] = nextGap(run);
      }
      return;
    }
    if (offer.saysFor > 0) {
      offer.saysFor = Math.max(0, offer.saysFor - seconds);
      if (offer.saysFor === 0) offer.says = null;
    }
    // Nobody walks off halfway through thinking about it.
    if (market.bid?.key === offer.key) return;
    offer.left -= seconds;
    // They can see you're looking at them. If they've been insulted, they can't.
    const stays = market.selected === offer.key && offer.patience > 0 ? (run.grace ?? 0) : 0;
    if (offer.left <= -stays) {
      if (market.selected === offer.key) notify(run, driver(offer.driver).leave);
      vacate(run, slot);
    }
  });

  market.wave -= seconds;
  if (market.wave <= 0 && !market.bid) {
    replaceEveryone(run);
    notify(run, pick(run, SHIFT_CHANGE));
  }

  if (market.bid) {
    market.bid.left -= seconds;
    if (market.bid.left <= 0) answer(run);
  }
}
