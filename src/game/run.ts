import { ABILITIES } from '../content/abilities.ts';
import { APPOINTMENTS, appointment, HOME } from '../content/appointments.ts';
import { CONDITION_LIST, CONDITIONS } from '../content/conditions.ts';
import { DISTRICTS } from '../content/districts.ts';
import { driver } from '../content/drivers.ts';
import { ENCOUNTERS } from '../content/encounters.ts';
import { OWING } from '../content/powers.ts';
import { SURGE_REASONS } from '../content/words.ts';
import { alongRoute, districtAt, findRoute, nodeAt, nodeNear, routeLength, stretches } from './city.ts';
import { toFive } from './money.ts';
import { forBeingEarly } from './perks.ts';
import { pick, pickWeighted, random, whole } from './rng.ts';
import {
  CHEAPEST_RIDE,
  CONDITION_ODDS,
  DETOUR,
  JOURNEYS,
  MOST_CONDITIONS,
  PACE,
  RATING,
  REVIEW,
  TIERS,
  type Tier,
} from './tuning.ts';
import type {
  ActiveCondition,
  Condition,
  ConditionId,
  DistrictId,
  Driver,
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

export const conditionsAt = (active: readonly ActiveCondition[], district: DistrictId): Condition[] =>
  active
    .map((item) => CONDITIONS[item.id])
    .filter((condition) => !condition.districts || condition.districts.includes(district));

/** One draw per journey. A new condition replaces its own kind, then the oldest. */
export function nextConditions(run: Run, quiet: boolean): ActiveCondition[] {
  const active = run.conditions.map((item) => ({ ...item, left: item.left - 1 })).filter((item) => item.left > 0);
  if (quiet) return active;

  const strange = active.some((item) => CONDITIONS[item.id].group === 'strange');
  const roll = random(run);
  let edge = 0;
  for (const rarity of ['legendary', 'rare', 'uncommon', 'common'] as const) {
    edge += CONDITION_ODDS[rarity];
    if (roll >= edge) continue;
    const found = pickWeighted(run, CONDITION_LIST, (condition) =>
      condition.rarity === rarity && !active.some((item) => item.id === condition.id) ? 1 : 0,
    );
    // Nothing ordinary competes with the dead walking.
    if (!found || (strange && found.group !== 'strange')) return active;
    const started = { id: found.id, left: whole(run, found.lasts[0], found.lasts[1]), since: run.index };
    if (found.group === 'strange') return [started];
    const others = active.filter((item) => CONDITIONS[item.id].group !== found.group);
    return [...others, started].slice(-MOST_CONDITIONS);
  }
  return active;
}

/** Minutes for an ordinary driver, with each stretch slowed by whatever is going on there. `pace` is for the other kind. */
export function minutesFor(
  route: readonly NodeId[],
  active: readonly ActiveCondition[],
  pace: (district: DistrictId) => number = () => 1,
): number {
  return stretches(route).reduce((sum, { district, length }) => {
    const slow = conditionsAt(active, district).reduce((all, condition) => all * (condition.traffic ?? 1), 1);
    return sum + (length / 100) * PACE * slow * pace(district);
  }, 0);
}

function wayAlong(route: NodeId[], active: readonly ActiveCondition[]): Way {
  const meets = new Set<ConditionId>();
  for (const stretch of stretches(route)) {
    for (const condition of conditionsAt(active, stretch.district)) meets.add(condition.id);
  }
  return { route, minutes: minutesFor(route, active), meets: [...meets] };
}

/** Whether there's anything to meet by going through this. Each encounter only happens once a day. */
const waiting = (event: ConditionId, active: readonly ActiveCondition[], seen: readonly string[]): boolean =>
  ENCOUNTERS.some(({ id, needs }) => needs?.includes(event) && !seen.includes(id) && needs.every((need) => active.some((item) => item.id === need)));

/**
 * How to get there. There are two ways only when something's going on in between and it's a real choice:
 * something's waiting for anybody who goes through, and going round is quieter but takes longer (see
 * `placeStops`). When one of them is simply better, that's the way, and nobody's asked.
 */
export function waysBetween(
  from: NodeId,
  to: NodeId,
  active: readonly ActiveCondition[],
  seen: readonly string[] = [],
): Pick<Journey, 'ways' | 'event' | 'avoided'> {
  const through = wayAlong(findRoute(from, to), active);
  const local = through.meets.filter((id) => CONDITIONS[id].districts);
  const [first] = local;
  if (!first) return { ways: [through] };

  const trouble = new Set(local.flatMap((id) => CONDITIONS[id].districts ?? []));
  const round = wayAlong(findRoute(from, to, trouble), active);
  const inTrouble = ({ route }: Way) =>
    stretches(route)
      .filter((stretch) => trouble.has(stretch.district))
      .reduce((sum, stretch) => sum + stretch.length, 0);
  const longer = Math.round(round.minutes) - Math.round(through.minutes);
  if (inTrouble(round) > inTrouble(through) * (1 - DETOUR.misses) || longer > DETOUR.most) return { ways: [through] };

  if (longer < DETOUR.least) return { ways: [round], avoided: first };
  const event = local.find((id) => CONDITIONS[id].ways && waiting(id, active, seen));
  return event ? { ways: [through, round], event } : { ways: [through] };
}

/**
 * Makes the choice of way mean something, by moving a ride's stops about. Going through, one of them is
 * where it's all going on. Going round there's one stop fewer, and none of them is.
 */
export function placeStops({ event, way, ways }: Journey, stops: readonly number[]): number[] {
  const route = ways[way]?.route;
  if (!event || !route) return [...stops];
  // Shares of the way there. Nothing ever happens at either end.
  const shares = Array.from({ length: 41 }, (_, i) => 0.12 + i * 0.02);
  const { districts } = CONDITIONS[event];
  const isThere = (share: number) => districts?.includes(districtAt(alongRoute(route, share))) === true;
  if (way === 0) {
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

function nextAppointment(run: Run, from: NodeId) {
  const tier = tierOf(run);
  const [shortest, longest] = tier.distance;
  const options = APPOINTMENTS.filter((item) => item.tier === run.index).map((item) => {
    const length = routeLength(findRoute(from, nodeNear(...item.at)));
    const miss = length < shortest ? shortest - length : Math.max(0, length - longest);
    return { item, miss };
  });
  const fits = options.filter((option) => option.miss === 0);
  if (fits.length > 0) return pick(run, fits).item;
  return options.reduce((best, option) => (option.miss < best.miss ? option : best)).item;
}

function planJourney(run: Run, from: NodeId, fromName: string): Journey {
  const tier = tierOf(run);
  const going = nextAppointment(run, from);
  const to = nodeNear(...going.at);
  // The deadline is set as if it were an ordinary day. What's going on is your problem.
  const plain = minutesFor(findRoute(from, to), []);
  const window = Math.round(plain + tier.slack + run.loadout.extraMinutes);
  return {
    appointment: going.id,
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

export interface StartOptions {
  seed: number;
  loadout: Loadout;
  known?: Run['known'];
  met?: Run['met'];
  heard?: Run['heard'];
  trips?: Run['trips'];
  /** The very first day starts quietly. */
  firstDay?: boolean;
  /** Forces conditions for the whole day, for testing. */
  conditions?: readonly ConditionId[];
}

export function startRun({ seed, loadout, known = [], met = [], heard = [], trips = {}, firstDay = false, conditions }: StartOptions): Run {
  const run: Run = {
    version: 2,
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
    trips: { ...trips },
    conditions: conditions ? conditions.map((id) => ({ id, left: JOURNEYS + 1, since: 0 })) : [],
    seen: [],
    heard: [...heard],
    ledger: [],
    highlights: [],
    rode: [],
    results: [],
    notice: null,
    ending: null,
  };
  if (!conditions) run.conditions = nextConditions(run, firstDay);
  beginJourney(run, nodeNear(...HOME.at), HOME.name);
  return run;
}

function beginJourney(run: Run, from: NodeId, fromName: string): void {
  run.journey = planJourney(run, from, fromName);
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
    for (const { label, amount } of forBeingEarly(run.loadout, spare)) pay(run, label, amount, 'early');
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

/** Whoever got you there in the end, if anybody did. */
export function droppedBy({ arrivedAt, drivers }: JourneyResult): Driver | null {
  const last = drivers.at(-1);
  return arrivedAt !== null && last ? driver(last) : null;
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
  run.notice = null;
  run.conditions = nextConditions(run, false);
  beginJourney(run, run.journey.to, last.place);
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
