import { ABILITIES } from '../content/abilities.ts';
import { APPOINTMENTS, appointment, HOME } from '../content/appointments.ts';
import { CONDITION_LIST, CONDITIONS } from '../content/conditions.ts';
import { DISTRICTS } from '../content/districts.ts';
import { driver } from '../content/drivers.ts';
import { ENCOUNTERS } from '../content/encounters.ts';
import { PERKS } from '../content/perks.ts';
import { OWING } from '../content/powers.ts';
import { SURGE_REASONS } from '../content/words.ts';
import { journeyFor } from './chase.ts';
import { chatBy } from './chat.ts';
import { type City, cityOf, cityWith, findRoute, nodeAt, routeLength, spotOn, stretches } from './city.ts';
import { gossipBy } from './gossip.ts';
import { toFive } from './money.ts';
import type { Leg } from './pace.ts';
import { excusedPay, forBeingEarly } from './perks.ts';
import { isRemark } from './remark.ts';
import { pick, pickWeighted, random, whole } from './rng.ts';
import { conditionsAt, delayOn, isIn, reaches, spotIn, steps, streetsNow, streetsRound, troubleOf, wayInto } from './trouble.ts';
import {
  CHEAPEST_RIDE,
  CITY_TIGHTER,
  CONDITION_GOES,
  CONDITION_ODDS,
  DETOUR,
  IN_THE_WAY,
  JOURNEYS,
  QUICK,
  LONGEST_DIVERSION,
  MOST_CONDITIONS,
  NEARBY,
  PACE,
  RATING,
  REVIEW,
  TIERS,
  type Tier,
} from './tuning.ts';
import type {
  ActiveCondition,
  Appointment,
  CityId,
  ConditionId,
  DistrictId,
  Ending,
  Highlight,
  Journey,
  JourneyResult,
  LedgerKind,
  LedgerLine,
  Loadout,
  MissReason,
  NodeId,
  Notice,
  Review,
  Ride,
  Run,
  Way,
} from './types.ts';

/** How many appointments there are today. */
export const journeysIn = (run: Pick<Run, 'journeys'>): number => run.journeys ?? JOURNEYS;

/** Minutes the city takes off this journey's deadline. */
export const cityTighter = (run: Pick<Run, 'city' | 'loadout' | 'quick' | 'index'>): number => (CITY_TIGHTER[run.city ?? 'normal'][slotOf(run)] ?? 0) * (run.loadout.cityRamp ?? 1);

/** Which of a full day's five this journey is like, counting from 0. It's what decides the time of day. */
export const slotOf = ({ quick, index }: Pick<Run, 'quick' | 'index'>): number => (quick ? (QUICK.slots[index] ?? index) : index);
export const tierOf = (run: Run): Tier => TIERS[slotOf(run)] as Tier;

export const cityFor = (run: Pick<Run, 'city'>): City => cityOf(run.city ?? 'normal');

export function notify(run: Run, text: string, tone: Notice['tone'] = 'info'): void {
  run.notice = { id: (run.notice?.id ?? 0) + 1, text, tone };
}

/** Moves money and writes it on the receipt. Never takes the player below zero. */
export function pay(run: Run, label: string, amount: number, kind: LedgerKind = amount > 0 ? 'reward' : 'cost'): number {
  const actual = Math.max(-run.money, toFive(amount));
  if (actual === 0) return 0;
  run.money += actual;
  const line = run.ledger.find((entry: LedgerLine) => entry.label === label && entry.kind === kind);
  if (line) line.amount += actual;
  else run.ledger.push({ kind, label, amount: actual });
  return actual;
}

/* What's going on in the city */

/** From where you are to where you're going next. */
interface Trip {
  from: NodeId;
  to: NodeId;
}

/** Whether something can be where it is without ruining this trip altogether. */
function fair(item: Pick<ActiveCondition, 'id' | 'site'>, { from, to }: Trip): boolean {
  const trouble = troubleOf(item);
  if (!trouble || trouble.shut.size === 0) return true;
  const { shut, streets } = trouble;
  const city = cityWith(from);
  if ([from, to].some((id) => city.roadsAt(id).every((road) => shut.has(road)))) return false;
  const usual = findRoute(from, to);
  if (!steps(usual).some((road) => shut.has(road))) return true;
  return minutesFor(findRoute(from, to, streets), []) - minutesFor(usual, []) <= LONGEST_DIVERSION;
}

/**
 * Puts a condition somewhere, if it's the kind that has to be somewhere. Given the choice, that's where it leaves
 * the player something to decide, or at least where they'll see it.
 */
function placed(run: Run, item: ActiveCondition, trip: Trip): ActiveCondition | null {
  const { sites } = CONDITIONS[item.id];
  if (!sites) return item;
  const site = pickWeighted(run, [...sites.keys()], (option) => {
    const there = { ...item, site: option };
    if (!fair(there, trip)) return 0;
    const { ways, event } = waysBetween(trip.from, trip.to, [there], run.seen);
    return event ? IN_THE_WAY.choice : ways[0]?.meets.includes(item.id) ? IN_THE_WAY.met : 1;
  });
  return site === null ? null : { ...item, site };
}

/** Whether it's the time of day for something. */
const suits = (run: Run, id: ConditionId): boolean => !(CONDITIONS[id].daylight && tierOf(run).night);

/** What's left of what was already going on. Whatever's set for the whole day keeps up with you. */
function stillGoing(run: Run, trip: Trip): ActiveCondition[] {
  return run.conditions
    .map((item) => ({ ...item, left: item.left - 1 }))
    .filter((item) => item.left > 0 && suits(run, item.id))
    .flatMap((item) => (item.left > JOURNEYS ? (placed(run, item, trip) ?? []) : fair(item, trip) ? item : []));
}

/** Everywhere it could be and still be on the way there. Nowhere, if it can't. */
function onTheWay(run: Run, id: ConditionId, { from, to }: Trip): ActiveCondition[] {
  const { sites, lasts } = CONDITIONS[id];
  const item: ActiveCondition = { id, left: lasts[1], since: run.index };
  const places = sites ? [...sites.keys()].map((site) => ({ ...item, site })) : [item];
  return places.filter((there) => fair(there, { from, to }) && waysBetween(from, to, [there], run.seen).ways[0]?.meets.includes(id));
}

/**
 * One draw per journey. A new condition replaces its own kind, then the oldest. News about a street you're not
 * going down isn't news, so it has a few goes at finding something that you are.
 */
export function nextConditions(run: Run, quiet: boolean, trip: Trip): ActiveCondition[] {
  const active = stillGoing(run, trip);
  if (quiet) return active;

  const strange = active.some((item) => CONDITIONS[item.id].group === 'strange');
  const roll = random(run);
  let edge = 0;
  const rarity = (['legendary', 'rare', 'uncommon', 'common'] as const).find((option) => roll < (edge += CONDITION_ODDS[option]));
  if (!rarity) return active;

  const options = CONDITION_LIST.filter(
    (option) => option.rarity === rarity && option.city === cityFor(run).id && suits(run, option.id) && !active.some(({ id }) => id === option.id),
  );
  for (let goes = CONDITION_GOES; goes > 0 && options.length > 0; goes--) {
    const found = pick(run, options);
    // Nothing ordinary competes with the dead walking.
    if (strange && found.group !== 'strange') return active;
    const started = placed(run, { id: found.id, left: whole(run, found.lasts[0], found.lasts[1]), since: run.index }, trip);
    if (!started || (goes > 1 && !waysBetween(trip.from, trip.to, [started]).ways[0]?.meets.includes(found.id))) continue;
    if (found.group === 'strange') return [started];
    const others = active.filter((item) => CONDITIONS[item.id].group !== found.group);
    return [...others, started].slice(-MOST_CONDITIONS);
  }
  return active;
}

/**
 * Minutes for an ordinary driver, with each stretch slowed by whatever is going on there. The other
 * kind have a `pace` of their own, or nothing slows them by more than `most`.
 */
export const minutesFor = (
  route: readonly NodeId[],
  active: readonly ActiveCondition[],
  pace: (district: DistrictId) => number = () => 1,
  most = Infinity,
): number => legsOf(route, active, pace, most).reduce((sum, { minutes }) => sum + minutes, 0);

/** The same, a stretch at a time. */
export const legsOf = (route: readonly NodeId[], active: readonly ActiveCondition[], pace: (district: DistrictId) => number, most: number): Leg[] =>
  stretches(route).map((stretch) => {
    const { length } = stretch.road;
    return { length, minutes: (length / 100) * PACE * Math.min(most, delayOn(active, stretch)) * pace(stretch.district) };
  });

function wayAlong(route: NodeId[], active: readonly ActiveCondition[]): Way {
  const meets = new Set<ConditionId>();
  for (const stretch of stretches(route)) {
    for (const condition of conditionsAt(active, spotIn(stretch))) meets.add(condition.id);
  }
  return { route, minutes: minutesFor(route, active), meets: [...meets] };
}

/** Whether there's anything to meet by going through this. Each encounter only happens once a day. */
const waiting = (event: ConditionId, active: readonly ActiveCondition[], seen: readonly string[]): boolean =>
  ENCOUNTERS.some(({ id, needs }) => needs?.includes(event) && !seen.includes(id) && needs.every((need) => active.some((item) => item.id === need)));

/**
 * How to get there. There are two ways only when something's going on in between and it's a real choice:
 * something's waiting for anybody who goes through, and going round is quieter but takes longer (see
 * `placeStops`). When one of them is simply better, that's the way, and nobody's asked. Nobody's asked about
 * a road that's shut either.
 */
export function waysBetween(
  from: NodeId,
  to: NodeId,
  active: readonly ActiveCondition[],
  seen: readonly string[] = [],
): Pick<Journey, 'ways' | 'event' | 'avoided'> {
  const through = wayAlong(findRoute(from, to, streetsNow(active)), active);
  /** Units of road that are in the thick of any of these. */
  const caught = (items: readonly ActiveCondition[], route: readonly NodeId[]) =>
    stretches(route)
      .filter((stretch) => items.some((item) => isIn(item, stretch)))
      .reduce((sum, { road }) => sum + road.length, 0);
  const usual = findRoute(from, to);
  const shut = active.find((item) => caught([item], usual) > 0 && caught([item], through.route) === 0);
  const straight = { ways: [through], ...(shut && { avoided: shut.id }) };

  const local = active.filter((item) => caught([item], through.route) > 0);
  const [first] = local;
  if (!first) return straight;

  const round = wayAlong(findRoute(from, to, streetsRound(active, local)), active);
  const longer = Math.round(round.minutes) - Math.round(through.minutes);
  if (caught(local, round.route) > caught(local, through.route) * (1 - DETOUR.misses) || longer > DETOUR.most) return straight;

  if (longer < DETOUR.least) return { ways: [round], avoided: first.id };
  const event = local.find(({ id }) => CONDITIONS[id].ways && waiting(id, active, seen));
  return event ? { ways: [through, round], event: event.id } : straight;
}

/**
 * What a ride drives right up to: whatever the player chose to go through, or something with a place of its own
 * that's in the road they're on. Nobody gets through what's shut, but they do get as far as the barrier.
 */
export function facing({ event, avoided, way, ways }: Journey, active: readonly ActiveCondition[]): ActiveCondition | null {
  const route = ways[way]?.route ?? [];
  const isAhead = (item: ActiveCondition) => {
    if (event) return item.id === event && way === 0;
    const trouble = troubleOf(item);
    if (!trouble) return false;
    return item.id === avoided ? trouble.shut.size > 0 : wayInto(item, route) !== undefined || stretches(route).some((stretch) => isIn(item, stretch));
  };
  return active.find(isAhead) ?? null;
}

/**
 * Makes the choice of way mean something, by moving a ride's stops about. Going through, one of them is
 * where it's all going on. Going round there's one stop fewer, and none of them is.
 */
export function placeStops(journey: Journey, active: readonly ActiveCondition[], stops: readonly number[]): number[] {
  const { event, way, ways } = journey;
  const route = ways[way]?.route;
  const ahead = facing(journey, active);
  const item = ahead ?? active.find(({ id }) => id === event);
  if (!item || !route) return [...stops];
  // Shares of the way there. Nothing ever happens at either end.
  const shares = Array.from({ length: 41 }, (_, i) => 0.12 + i * 0.02);
  // Whatever happens at a portal happens before you've gone in.
  const door = wayInto(item, route);
  const isThere = (share: number) => {
    const spot = spotOn(route, share);
    return door ? Math.hypot(spot.x - door.x, spot.y - door.y) <= NEARBY : reaches(item, spot);
  };
  if (ahead) {
    const there = shares.filter(isThere);
    const middle = there[Math.floor(there.length / 2)];
    if (middle === undefined || stops.some(isThere)) return [...stops];
    const nearest = stops.reduce((a, b) => (Math.abs(b - middle) < Math.abs(a - middle) ? b : a));
    return stops.map((stop) => (stop === nearest ? middle : stop)).sort((a, b) => a - b);
  }
  const clear = shares.filter((share) => !isThere(share));
  const fewer = stops.slice(0, Math.max(1, stops.length - 1));
  return fewer.map((stop) => clear[Math.floor(((stop - 0.12) / 0.8) * clear.length)] ?? stop);
}

export const wayOf = (journey: Journey): Way => journey.ways[journey.way] ?? (journey.ways[0] as Way);

/** Conditions that change what the appointment pays, wherever they are. */
const payBoost = (active: readonly ActiveCondition[]): number =>
  active.reduce((all, item) => all * (CONDITIONS[item.id].pay ?? 1), 1);

/* Journeys */

/** Somewhere to be. With something big promised, it's somewhere that has it on the way. */
function nextAppointment(run: Run, from: NodeId, promised?: ConditionId): Appointment {
  const tier = tierOf(run);
  const [shortest, longest] = tier.distance;
  const city = cityFor(run);
  const options = APPOINTMENTS.filter((item) => item.tier === slotOf(run) && (item.city ?? 'normal') === city.id).map((item) => {
    const length = routeLength(findRoute(from, city.near(...item.at)));
    const miss = length < shortest ? shortest - length : Math.max(0, length - longest);
    return { item, miss };
  });
  const fits = options.filter((option) => option.miss === 0);
  const past = promised ? fits.filter(({ item }) => onTheWay(run, promised, { from, to: city.near(...item.at) }).length > 0) : [];
  if (past.length > 0) return pick(run, past).item;
  if (fits.length > 0) return pick(run, fits).item;
  return options.reduce((best, option) => (option.miss < best.miss ? option : best)).item;
}

function planJourney(run: Run, { id }: Appointment, { from, to }: Trip, fromName: string): Journey {
  const tier = tierOf(run);
  // The deadline is set as if it were an ordinary day. What's going on is your problem.
  const plain = minutesFor(findRoute(from, to), []);
  const window = Math.round(plain + tier.slack + run.loadout.extraMinutes - cityTighter(run));
  return {
    appointment: id,
    from,
    to,
    fromName,
    ...waysBetween(from, to, run.conditions, run.seen),
    way: 0,
    startsAt: tier.due - window,
    deadline: tier.due,
    pay: toFive(tier.pay * payBoost(run.conditions)),
    surge: tier.surge,
    surgeReason: tier.surge > 1 ? pick(run, SURGE_REASONS) : '',
    encounters: tier.encounters,
    night: tier.night,
  };
}

/** Something a driver told them, and not an encounter. */
const wasSaid = (id: string): boolean => isRemark(id) || Boolean(gossipBy(id) ?? chatBy(id));

/** Journeys left for something that's been told to last all day. */
const ALL_DAY = 99;

export interface StartOptions {
  seed: number;
  city?: CityId;
  loadout: Loadout;
  known?: Run['known'];
  met?: Run['met'];
  /** Encounters and everything the drivers have said, together, the way they're saved. */
  heard?: Run['heard'];
  trips?: Run['trips'];
  /** Drivers who've been on offer lately, latest last. */
  shown?: Run['market']['recent'];
  /** How many appointments there are, if it isn't the usual number. */
  journeys?: number;
  /** A short day they chose. It says how many there are by itself. */
  quick?: boolean;
  /** The very first day starts quietly. */
  firstDay?: boolean;
  /** Only drivers who just drive. */
  basics?: boolean;
  /** The inspector could be here today. That's all they're told. */
  unusual?: true;
  /** On a day the inspector's due. `on` forces him onto a journey, counting from 0. For the other two see `Chase`. */
  chase?: { again: boolean; back?: true; on?: number };
  /** Something that's certain to be on, and on the way to the first appointment. */
  promised?: ConditionId | null;
  /** Forces conditions for the whole day, for testing. */
  conditions?: readonly ConditionId[];
}

export function startRun({ seed, city = 'normal', loadout, known = [], met = [], heard = [], trips = {}, shown = [], journeys = JOURNEYS, quick = false, firstDay = false, basics = false, unusual, chase, promised, conditions }: StartOptions): Run {
  const run: Run = {
    version: 2,
    city,
    seed,
    rng: seed | 0,
    loadout,
    phase: 'brief',
    index: 0,
    money: loadout.money,
    misses: 0,
    clock: 0,
    journey: undefined as unknown as Journey,
    market: {
      slots: [],
      fill: [],
      wave: 0,
      nextKey: 1,
      selected: null,
      amount: 0,
      bid: null,
      refreshes: 0,
      recent: [...shown],
    },
    ride: null,
    encounter: null,
    cooldowns: {},
    sobStory: false,
    paused: 0,
    known: [...known],
    met: [...met],
    trips: { ...trips },
    conditions: conditions ? conditions.map((id) => ({ id, left: ALL_DAY, since: 0 })) : [],
    seen: [],
    heard: heard.filter((id) => !wasSaid(id)),
    overheard: heard.filter(wasSaid),
    ledger: [],
    highlights: [],
    rode: [],
    results: [],
    notice: null,
    ending: null,
  };
  if (quick) run.quick = true;
  if (quick) run.journeys = QUICK.slots.length;
  else if (journeys !== JOURNEYS) run.journeys = journeys;
  if (basics) run.basics = true;
  if (unusual) run.unusual = true;
  if (chase) run.chase = { ...chase, on: chase.on ?? journeyFor(seed) };
  if (promised && !conditions) run.promised = promised;
  beginJourney(run, cityOf(city).near(...cityOf(city).plan.home), HOME, firstDay || conditions !== undefined);
  return run;
}

/** Where you're going comes first, so that what's going on can get in the way of it. */
function beginJourney(run: Run, from: NodeId, fromName: string, quiet = false): void {
  const promised = run.index === 0 ? run.promised : undefined;
  const going = nextAppointment(run, from, promised);
  const trip = { from, to: cityFor(run).near(...going.at) };
  const big = promised ? onTheWay(run, promised, trip) : [];
  run.conditions = big.length > 0 ? [pick(run, big)] : nextConditions(run, quiet, trip);
  run.journey = planJourney(run, going, trip, fromName);
  run.clock = run.journey.startsAt;
  run.phase = 'brief';
  run.ride = null;
  run.encounter = null;
  run.ledger = [];
  run.highlights = [];
  run.rode = [];
  delete run.partings;
  run.sobStory = false;
  run.paused = 0;
  run.market.refreshes = 0;
}

/** Cooldowns run on the same clock as everything else. */
export function passMinutes(run: Run, minutes: number): void {
  run.clock += minutes;
  for (const id of Object.keys(run.cooldowns) as (keyof typeof ABILITIES)[]) {
    run.cooldowns[id] = Math.max(0, (run.cooldowns[id] ?? 0) - minutes);
  }
}

/** Not the same as costing time: taking the long way round on purpose isn't anything going wrong. */
export const wentWrong = ({ good, encounter }: Highlight): boolean => !good && (!encounter || encounter.band !== null || encounter.because !== null);

/** What the driver thought of you, and why. Only their own ride counts: nobody marks you down for somebody else's breakdown. */
function reviewOf(run: Run, ride: Ride): Review {
  const why = run.highlights
    .filter((item) => item.driver === ride.driver && item.encounter && wentWrong(item))
    .map(({ title, encounter }) => ({ label: title, stars: -(encounter?.band === 'disaster' ? REVIEW.disaster : REVIEW.bad) }));
  const { asked = ride.fare } = ride;
  if (ride.shouted) why.push({ label: 'Shouting', stars: -REVIEW.shouted });
  if (ride.fare < asked * REVIEW.haggled) why.push({ label: 'Haggling', stars: -1 });
  else if (ride.fare > asked * REVIEW.tipped && why.length > 0) why.push({ label: 'Paid extra', stars: 1 });
  const stars = Math.max(1, Math.min(5, why.reduce((sum, item) => sum + item.stars, 5)));
  return { driver: ride.driver, stars, text: driver(ride.driver).review[stars >= REVIEW.happy ? 'good' : 'bad'], why };
}

/** Closes the journey, one way or the other, and writes it up. */
export function finishJourney(run: Run, missed: MissReason | null): void {
  const { journey, ride } = run;
  const arrived = ride !== null && ride.left <= 0;
  const spare = journey.deadline - run.clock;
  const onTime = missed === null;

  let learned: JourneyResult['learned'] = null;
  if (ride && arrived && !run.known.includes(ride.driver)) {
    run.known.push(ride.driver);
    learned = { driver: ride.driver, trait: driver(ride.driver).hidden };
  }

  if (onTime) {
    pay(run, appointment(journey.appointment).title, journey.pay, 'pay');
    for (const { label, amount } of forBeingEarly(run.loadout, spare)) pay(run, label, amount, 'early');
  } else {
    run.misses += 1;
    const believed = excusedPay(run.loadout, journey.pay);
    if (believed > 0) pay(run, PERKS.excuse.name, believed, 'excused');
    if (arrived && ride && run.loadout.lateRefund > 0) {
      pay(run, 'Travel insurance', ride.fare * run.loadout.lateRefund, 'refund');
    }
  }

  let stars: JourneyResult['stars'] = 0;
  if (onTime) stars = spare >= RATING.early ? 3 : 2;
  else if (arrived && spare > -RATING.nearly) stars = 1;

  if (run.index >= journeysIn(run) - 1 || run.misses >= run.loadout.lives) collectDebts(run);

  run.results.push({
    appointment: journey.appointment,
    onTime,
    missed,
    deadline: journey.deadline,
    arrivedAt: arrived ? run.clock : null,
    startedAt: journey.startsAt,
    stars,
    ledger: run.ledger,
    highlights: run.highlights,
    drivers: run.rode,
    review: ride && arrived ? reviewOf(run, ride) : null,
    learned,
    moneyAfter: run.money,
    conditions: run.conditions.map(({ id }) => id),
    ...(run.partings ? { partings: run.partings } : {}),
  });
  run.encounter = null;
  run.phase = 'results';
}

/** The end of the day. Whoever's owed gets what there is. */
function collectDebts(run: Run): void {
  for (const { to, amount } of run.debts ?? []) pay(run, OWING[to]?.name ?? 'A debt', -amount);
  if (run.debts) run.debts = [];
}

/** Why the day's over, once a journey is, or nothing if there's another one. */
export function endingOf(run: Run): Ending | null {
  if (run.misses >= run.loadout.lives) return 'late';
  if (run.index >= journeysIn(run) - 1) return 'complete';
  return run.money < CHEAPEST_RIDE ? 'broke' : null;
}

/** Whether it's a miss that finished the day off. The last appointment does that anyway. */
export function isLastMiss(run: Run): boolean {
  const ending = endingOf(run);
  return run.results.at(-1)?.onTime === false && ending !== null && ending !== 'complete';
}

/** What comes after the results screen: the next appointment, or the end of the day. */
export function moveOn(run: Run): void {
  const ending = endingOf(run);
  if (ending) {
    run.ending = ending;
    run.phase = 'over';
    return;
  }
  const last = appointment(run.journey.appointment);
  run.index += 1;
  run.notice = null;
  beginJourney(run, run.journey.to, last.place);
}

/** Which appointment that is, for whoever wants to say so first. None, if this was the last. */
export function nextUp(run: Run): Run['journey']['appointment'] | null {
  const next = structuredClone(run);
  moveOn(next);
  return next.ending ? null : next.journey.appointment;
}

/** Puts the player out on the pavement, partway there, with the same deadline. */
export function strand(run: Run, at: NodeId): void {
  const { journey } = run;
  journey.from = at;
  journey.fromName = DISTRICTS[nodeAt(at).district].name;
  // Nobody gets asked which way from the side of the road. The first one's the quicker.
  journey.ways = waysBetween(at, journey.to, run.conditions).ways.slice(0, 1);
  journey.way = 0;
  delete journey.event;
  delete journey.avoided;
  run.ride = null;
}
