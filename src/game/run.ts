import { ABILITIES } from '../content/abilities.ts';
import { APPOINTMENTS, appointment, HOME } from '../content/appointments.ts';
import { CONDITION_LIST, CONDITIONS } from '../content/conditions.ts';
import { DISTRICTS } from '../content/districts.ts';
import { driver } from '../content/drivers.ts';
import { OWING } from '../content/powers.ts';
import { SURGE_REASONS } from '../content/words.ts';
import { type City, cityOf, cityWith, findRoute, nodeAt, roadId, routeLength, stretches } from './city.ts';
import { toFive } from './money.ts';
import { pick, pickWeighted, random, whole } from './rng.ts';
import { conditionsAt, delayOn, spotIn, steps, streetsNow, troubleOf } from './trouble.ts';
import {
  CHEAPEST_RIDE,
  CONDITION_ODDS,
  IN_THE_WAY,
  JOURNEYS,
  LONGEST_DETOUR,
  LONGEST_DIVERSION,
  MOST_CONDITIONS,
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

export const tierOf = (run: Run): Tier => TIERS[run.index] as Tier;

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

/** Puts a condition somewhere, if it's the kind that has to be somewhere. In your way, given the choice. */
function placed(run: Run, item: ActiveCondition, trip: Trip): ActiveCondition | null {
  const { sites } = CONDITIONS[item.id];
  if (!sites) return item;
  const usual = steps(findRoute(trip.from, trip.to));
  const site = pickWeighted(run, [...sites.keys()], (option) => {
    const trouble = troubleOf({ id: item.id, site: option });
    if (!trouble || !fair({ id: item.id, site: option }, trip)) return 0;
    return usual.some((road) => trouble.shut.has(road) || trouble.slow.has(road) || trouble.quick.has(road)) ? IN_THE_WAY : 1;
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

/** One draw per journey. A new condition replaces its own kind, then the oldest. */
export function nextConditions(run: Run, quiet: boolean, trip: Trip): ActiveCondition[] {
  const active = stillGoing(run, trip);
  if (quiet) return active;

  const strange = active.some((item) => CONDITIONS[item.id].group === 'strange');
  const roll = random(run);
  let edge = 0;
  for (const rarity of ['legendary', 'rare', 'uncommon', 'common'] as const) {
    edge += CONDITION_ODDS[rarity];
    if (roll >= edge) continue;
    const found = pickWeighted(run, CONDITION_LIST, (condition) =>
      condition.rarity === rarity && condition.city === cityFor(run).id && suits(run, condition.id) && !active.some((item) => item.id === condition.id) ? 1 : 0,
    );
    // Nothing ordinary competes with the dead walking.
    if (!found || (strange && found.group !== 'strange')) return active;
    const started = placed(run, { id: found.id, left: whole(run, found.lasts[0], found.lasts[1]), since: run.index }, trip);
    if (!started) return active;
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
): number =>
  stretches(route).reduce((sum, stretch) => sum + (stretch.road.length / 100) * PACE * Math.min(most, delayOn(active, stretch)) * pace(stretch.district), 0);

function wayAlong(route: NodeId[], usual: readonly NodeId[], active: readonly ActiveCondition[]): Way {
  const meets = new Set<ConditionId>();
  for (const stretch of stretches(route)) {
    for (const condition of conditionsAt(active, spotIn(stretch))) meets.add(condition.id);
  }
  const caught = (item: ActiveCondition, along: readonly NodeId[]) => {
    const trouble = troubleOf(item);
    return trouble !== null && steps(along).some((road) => trouble.shut.has(road) || trouble.slow.has(road));
  };
  const round = active.filter((item) => caught(item, usual) && !caught(item, route)).map(({ id }) => id);
  return { route, minutes: minutesFor(route, active), meets: [...meets], round };
}

/**
 * The direct way, and a detour if something local is in the way and going round it is sane. When
 * the detour's quicker as well there's nothing to decide, so that's the way.
 */
export function waysBetween(from: NodeId, to: NodeId, active: readonly ActiveCondition[]): Way[] {
  const usual = findRoute(from, to);
  const streets = streetsNow(active);
  const direct = wayAlong(findRoute(from, to, streets), usual, active);
  const avoid = new Set(direct.meets.flatMap((id) => CONDITIONS[id].districts ?? []));
  const slow = new Set(active.flatMap((item) => [...(troubleOf(item)?.slow ?? [])]));
  /** Units of road with trouble on it. */
  const caught = (route: readonly NodeId[]) =>
    stretches(route)
      .filter(({ district, from: a, to: b }) => avoid.has(district) || slow.has(roadId(a.id, b.id)))
      .reduce((sum, { road }) => sum + road.length, 0);
  if (caught(direct.route) === 0) return [direct];

  const detour = wayAlong(findRoute(from, to, { ...streets, avoid, slow }), usual, active);
  if (caught(detour.route) >= caught(direct.route) * 0.55 || detour.minutes >= direct.minutes * LONGEST_DETOUR) return [direct];
  return detour.minutes <= direct.minutes ? [detour] : [direct, detour];
}

export const wayOf = (journey: Journey): Way => journey.ways[journey.way] ?? (journey.ways[0] as Way);

/** Conditions that change what the appointment pays, wherever they are. */
const payBoost = (active: readonly ActiveCondition[]): number =>
  active.reduce((all, item) => all * (CONDITIONS[item.id].pay ?? 1), 1);

/* Journeys */

function nextAppointment(run: Run, from: NodeId): Appointment {
  const tier = tierOf(run);
  const [shortest, longest] = tier.distance;
  const city = cityFor(run);
  const options = APPOINTMENTS.filter((item) => item.tier === run.index && (item.city ?? 'normal') === city.id).map((item) => {
    const length = routeLength(findRoute(from, city.near(...item.at)));
    const miss = length < shortest ? shortest - length : Math.max(0, length - longest);
    return { item, miss };
  });
  const fits = options.filter((option) => option.miss === 0);
  if (fits.length > 0) return pick(run, fits).item;
  return options.reduce((best, option) => (option.miss < best.miss ? option : best)).item;
}

function planJourney(run: Run, { id }: Appointment, { from, to }: Trip, fromName: string): Journey {
  const tier = tierOf(run);
  const ways = waysBetween(from, to, run.conditions);
  // The deadline is set as if it were an ordinary day. What's going on is your problem.
  const plain = minutesFor(findRoute(from, to), []);
  const window = Math.round(plain + tier.slack + run.loadout.extraMinutes);
  return {
    appointment: id,
    from,
    to,
    fromName,
    ways,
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

/** Journeys left for something that's been told to last all day. */
const ALL_DAY = 99;

export interface StartOptions {
  seed: number;
  city?: CityId;
  loadout: Loadout;
  known?: Run['known'];
  met?: Run['met'];
  heard?: Run['heard'];
  /** The very first day starts quietly. */
  firstDay?: boolean;
  /** Forces conditions for the whole day, for testing. */
  conditions?: readonly ConditionId[];
}

export function startRun({ seed, city = 'normal', loadout, known = [], met = [], heard = [], firstDay = false, conditions }: StartOptions): Run {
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
      recent: [],
    },
    ride: null,
    encounter: null,
    cooldowns: {},
    sobStory: false,
    paused: 0,
    known: [...known],
    met: [...met],
    conditions: conditions ? conditions.map((id) => ({ id, left: ALL_DAY, since: 0 })) : [],
    seen: [],
    heard: [...heard],
    ledger: [],
    highlights: [],
    rode: [],
    results: [],
    notice: null,
    ending: null,
  };
  beginJourney(run, cityOf(city).near(...cityOf(city).plan.home), HOME, firstDay || conditions !== undefined);
  return run;
}

/** Where you're going comes first, so that what's going on can get in the way of it. */
function beginJourney(run: Run, from: NodeId, fromName: string, quiet = false): void {
  const going = nextAppointment(run, from);
  const trip = { from, to: cityFor(run).near(...going.at) };
  run.conditions = nextConditions(run, quiet, trip);
  run.journey = planJourney(run, going, trip, fromName);
  run.clock = run.journey.startsAt;
  run.phase = 'brief';
  run.ride = null;
  run.encounter = null;
  run.ledger = [];
  run.highlights = [];
  run.rode = [];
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
  } else {
    run.misses += 1;
    if (arrived && ride && run.loadout.lateRefund > 0) {
      pay(run, 'Travel insurance', ride.fare * run.loadout.lateRefund, 'refund');
    }
  }

  let stars: JourneyResult['stars'] = 0;
  if (onTime) stars = spare >= RATING.early ? 3 : 2;
  else if (arrived && spare > -RATING.nearly) stars = 1;

  if (run.index >= JOURNEYS - 1 || run.misses >= run.loadout.lives) collectDebts(run);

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
  });
  run.encounter = null;
  run.phase = 'results';
}

/** The end of the day. Whoever's owed gets what there is. */
function collectDebts(run: Run): void {
  for (const { to, amount } of run.debts ?? []) pay(run, OWING[to]?.name ?? 'A debt', -amount);
  if (run.debts) run.debts = [];
}

/** What comes after the results screen: the next appointment, or the end of the day. */
export function moveOn(run: Run): void {
  let ending: Ending | null = null;
  if (run.misses >= run.loadout.lives) ending = 'late';
  else if (run.index >= JOURNEYS - 1) ending = 'complete';
  else if (run.money < CHEAPEST_RIDE) ending = 'broke';

  if (ending) {
    run.ending = ending;
    run.phase = 'over';
    return;
  }
  const last = appointment(run.journey.appointment);
  run.index += 1;
  beginJourney(run, run.journey.to, last.place);
}

/** Puts the player out on the pavement, partway there, with the same deadline. */
export function strand(run: Run, at: NodeId): void {
  const { journey } = run;
  journey.from = at;
  journey.fromName = DISTRICTS[nodeAt(at).district].name;
  journey.ways = waysBetween(at, journey.to, run.conditions);
  journey.way = 0;
  run.ride = null;
}
