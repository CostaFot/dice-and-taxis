import { DISTRICTS, forDistrict } from '../content/districts.ts';
import { driver } from '../content/drivers.ts';
import { ENCOUNTERS, encounter as encounterById } from '../content/encounters.ts';
import { AGAIN, INSPECTOR } from '../content/inspector.ts';
import { TRAITS } from '../content/traits.ts';
import { legsNow, openMarket, ready, startCooldown, traitsOf } from './booking.ts';
import { inspectorIn, isChased, losing, whereHeCatches, whereHeIs } from './chase.ts';
import { chat, chatAfter } from './chat.ts';
import { junctionAlong, nodeAt, spotOn } from './city.ts';
import { gossip } from './gossip.ts';
import { refundOf, toFive } from './money.ts';
import { shareAt, timeAt } from './pace.ts';
import { atWork, catchesFire, changing, covers, formsOf, gaugeOf, isTurn, movesNow, partWays, settleDebt, type Source, stateOf, takeStock, useMove, useSaver } from './powers.ts';
import { forBeingLeft } from './perks.ts';
import { between, chance, pick, pickWeighted, whole, random } from './rng.ts';
import { hasSaid, remark, unsaid } from './remark.ts';
import { cityFor, facing, finishJourney, journeysIn, notify, passMinutes, pay, placeStops, strand } from './run.ts';
import { sing } from './singing.ts';
import { drivingPace, timeLeft } from './time.ts';
import { conditionsAt } from './trouble.ts';
import { CLOCK, COMEBACK, CONDITION_ENCOUNTER_WEIGHT, DICE, HEARD, LULL } from './tuning.ts';
import { CONDITIONS } from '../content/conditions.ts';
import type {
  ActiveEncounter,
  Band,
  CutIn,
  Choice,
  CityId,
  Condition,
  Driver,
  Due,
  Encounter,
  Moment,
  MoveId,
  Outcome,
  Ride,
  Roll,
  RollStep,
  Run,
  Special,
  Tag,
  TraitId,
} from './types.ts';

/** Fills in the driver's name and pronouns. */
export function fill(text: string, d: Driver): string {
  const capital = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);
  return text
    .replaceAll('{driver}', d.short)
    .replaceAll('{they}', d.pronouns.they)
    .replaceAll('{them}', d.pronouns.them)
    .replaceAll('{their}', d.pronouns.their)
    .replaceAll('{They}', capital(d.pronouns.they));
}

const share = (tags: readonly Tag[], weights: Partial<Record<Tag, number>> | undefined): number =>
  tags.reduce((all, tag) => all * (weights?.[tag] ?? 1), 1);

/** Tags overlap, so a trait counts once: its strongest effect. */
const strongest = (tags: readonly Tag[], mods: Partial<Record<Tag, number>> | undefined): number =>
  tags.map((tag) => mods?.[tag] ?? 0).reduce((best, mod) => (Math.abs(mod) > Math.abs(best) ? mod : best), 0);

/* Pickup */

/** Spreads the ride's encounters along the route, with room to breathe between them. */
function planStops(run: Run, count: number): number[] {
  const room = 0.8 / count;
  return Array.from({ length: count }, (_, i) => 0.12 + room * i + between(run, 0.05, room * 0.75));
}

export function advancePickup(run: Run, seconds: number): void {
  const { ride } = run;
  // Some of them want an answer first, and the clock waits for it.
  if (!ride || ride.asking) return;
  const minutes = seconds * CLOCK.driving;
  passMinutes(run, minutes);
  ride.pickup.left -= minutes;

  const progress = 1 - ride.pickup.left / ride.pickup.total;
  if (ride.pickup.cancelAt !== null && progress >= ride.pickup.cancelAt) {
    const d = driver(ride.driver);
    pay(run, 'Refund', ride.fare, 'refund');
    const sorry = pay(run, 'Compensation', forBeingLeft(run.loadout));
    run.highlights.push({
      driver: d.id,
      title: 'Cancelled on you',
      text: `Reason given: ${d.shouts ? d.cancelReason : d.cancelReason.charAt(0).toLowerCase() + d.cancelReason.slice(1)}.`,
      minutes: 0,
      money: sorry,
      good: false,
      news: d.cancelNews,
    });
    run.phase = 'cancelled';
    return;
  }
  if (ride.pickup.left <= 0) {
    // After a breakdown there's less road left for things to happen on.
    const count = Math.max(1, Math.round(run.journey.encounters * Math.min(1, ride.left / 12)));
    ride.stops = placeStops(run.journey, run.conditions, planStops(run, Math.min(count, run.journey.encounters)));
    ride.says = pick(run, driver(ride.driver).idle);
    gossip(run, ride);
    chat(run, ride);
    if (isChased(run)) {
      ride.catches = whereHeCatches(run, ride.stops, facing(run.journey, run.conditions));
      notify(run, inspectorIn(run).behind, 'bad');
    }
    run.phase = 'ride';
  }
}

/* The ride */

/** How far along they are after this much of the time that's left. They're slower where the road is. */
function further(run: Run, ride: Ride, part: number): number {
  const legs = legsNow(run, ride);
  const gone = timeAt(legs, ride.done);
  return Math.max(ride.done, shareAt(legs, gone + (1 - gone) * part));
}

export function advanceRide(run: Run, seconds: number): void {
  const { ride } = run;
  if (!ride) return;
  const minutes = Math.min(ride.left, seconds * drivingPace(run, ride));
  if (ride.lull) ride.lull = Math.max(0, ride.lull - seconds);
  passMinutes(run, minutes);
  ride.done = ride.left > 0 ? further(run, ride, minutes / ride.left) : 1;
  ride.left -= minutes;

  if (ride.left <= 0) {
    arrive(run, ride);
    return;
  }
  const [next] = ride.stops;
  if (next !== undefined && ride.done >= next) {
    ride.stops.shift();
    if (next === ride.catches) catchUp(run, ride);
    else startEncounter(run, ride);
  }
}

function arrive(run: Run, ride: Ride): void {
  const d = driver(ride.driver);
  const generous = traitsOf(d).find((trait) => trait.generous);
  if (generous?.generous && ride.disasters === 0) {
    const money = giveBack(run, ride, generous.generous);
    if (money > 0) {
      run.highlights.push({
        driver: d.id,
        title: generous.name,
        text: `${d.short} gave some of it back. ${d.pronouns.they === 'she' ? 'She' : 'He'} won the lottery years ago, and just likes the company.`,
        minutes: 0,
        money,
        good: true,
        news: 'Lottery winner just likes the company',
      });
    }
  }
  for (const { name, bonus } of traitsOf(d)) {
    if (!bonus) continue;
    const money = pay(run, bonus.label, bonus.money);
    run.highlights.push({ driver: d.id, title: name, text: bonus.text, minutes: 0, money, good: true, news: bonus.news });
  }
  partWays(run, ride, true);
  finishJourney(run, run.clock <= run.journey.deadline ? null : 'late');
}

function giveBack(run: Run, ride: Ride, portion: number): number {
  const amount = refundOf(ride, portion);
  if (amount === 0) return 0;
  ride.refunded += amount;
  return pay(run, 'Refund', amount, 'refund');
}

/* Encounters */

/** What's going on where the car is right now. */
const conditionsAround = (run: Run, ride: Ride): Condition[] =>
  conditionsAt(run.conditions, spotOn(ride.route, ride.done));

export function encounterWeight(run: Run, ride: Ride, item: Encounter): number {
  const work = atWork(run, ride);
  const { district } = spotOn(ride.route, ride.done);
  const here = conditionsAround(run, ride);
  // Those turn up when they're owed, and not by chance.
  if (item.settles || item.chases) return 0;
  if (run.seen.includes(item.id)) return 0;
  if (item.recalls && !(run.loadout.comebacks && run.heard.includes(item.recalls) && !run.seen.includes(item.recalls))) return 0;
  if (item.not?.includes(ride.driver)) return 0;
  if (item.onlyTrait && !work.some(({ is }) => is === item.onlyTrait)) return 0;
  if (item.cities && !item.cities.includes(cityFor(run).id)) return 0;
  if (item.districts && !item.districts.includes(district)) return 0;
  if (item.needs && !item.needs.every((id) => here.some((condition) => condition.id === id))) return 0;

  let weight = item.weight ?? 1;
  for (const { weights } of work) weight *= share(item.tags, weights);
  for (const condition of here) weight *= share(item.tags, condition.weights);
  weight *= share(item.tags, DISTRICTS[district].weights);
  // Two conditions at once is rarer still, so make it count when it happens.
  if (item.needs) weight *= CONDITION_ENCOUNTER_WEIGHT * item.needs.length ** 2;
  const heard = run.heard.indexOf(item.id);
  if (heard >= 0) weight *= HEARD.longAgo - (HEARD.longAgo - HEARD.lately) * (heard / Math.max(1, run.heard.length - 1));
  return weight;
}

/** The encounter as it should be told. What's going on out there has the first say, and then which city it is. */
export function told(item: Encounter, conditions: readonly string[], city?: CityId): Encounter {
  const variant = item.variants?.find((option) => conditions.includes(option.when)) ?? item.variants?.find((option) => option.when === city);
  if (!variant) return item;
  return {
    ...item,
    scene: variant.scene ?? item.scene,
    setup: variant.setup ?? item.setup,
    outcomes: { ...item.outcomes, ...variant.outcomes },
  };
}

/** One that's happening to them, or that did. */
export function tale(run: Pick<Run, 'city' | 'chase'>, { id, conditions }: Pick<ActiveEncounter, 'id' | 'conditions'>): Encounter {
  const city = cityFor(run).id;
  const item = told(encounterById(id), conditions, city);
  return item.chases && run.chase?.again ? { ...item, setup: AGAIN[city] } : item;
}

const ORDINARY = ENCOUNTERS.filter(({ recalls }) => !recalls);
const RETURNS = ENCOUNTERS.filter(({ recalls }) => recalls);

/**
 * Sometimes an old one comes back instead. They're drawn on their own, or they'd swamp everything a regular has heard
 * before. Nobody below the level rolls for it, so their days go exactly as they did.
 */
function comeback(run: Run, weigh: (item: Encounter) => number): Encounter | null {
  const { comebacks } = run.loadout;
  if (!comebacks || run.highlights.some(({ encounter }) => RETURNS.some(({ id }) => id === encounter?.id))) return null;
  if (!RETURNS.some((item) => weigh(item) > 0) || !chance(run, comebacks)) return null;
  const found = pickWeighted(run, RETURNS, weigh);
  // Not both of them on the same day.
  if (found?.recalls) run.seen.push(found.recalls);
  return found;
}

function startEncounter(run: Run, ride: Ride): void {
  const d = driver(ride.driver);
  const work = atWork(run, ride);
  const calledIn = ENCOUNTERS.find(
    ({ settles, not }) => settles && !not?.includes(d.id) && run.debts?.some(({ to, since }) => to === settles && since < run.index),
  );
  // Whoever chose to go through it gets what was waiting there. So does anybody who's never met it before.
  const ahead = facing(run.journey, run.conditions);
  const waiting = ahead ? ENCOUNTERS.filter(({ id, needs }) => needs?.includes(ahead.id) && (run.journey.event || !run.heard.includes(id))) : [];
  const weigh = (item: Encounter) => encounterWeight(run, ride, item);
  const found = calledIn ?? pickWeighted(run, waiting, weigh) ?? comeback(run, weigh) ?? pickWeighted(run, ORDINARY, weigh);
  if (!found) return;
  if (!calledIn && dodges(run, ride, work, found)) return;
  begin(run, ride, found);
}

/** He's as close as he's going to get. Either they lose him here, or he's got them. */
function catchUp(run: Run, ride: Ride): void {
  const stopped = whereHeIs(run, ride);
  delete ride.catches;
  if (!run.chase) return;
  if (!chance(run, losing(run, ride, true))) {
    run.chase.ended = 'caught';
    begin(run, ride, encounterById(INSPECTOR.id));
    return;
  }
  run.chase.ended = 'away';
  if (stopped !== null) ride.lost = stopped;
  const d = driver(ride.driver);
  const { away } = inspectorIn(run);
  const text = fill(away.text, d);
  run.highlights.push({
    driver: d.id,
    title: INSPECTOR.name,
    text,
    minutes: 0,
    money: 0,
    good: true,
    news: away.news,
    encounter: { id: INSPECTOR.id, band: null, because: null, conditions: conditionsAround(run, ride).map(({ id }) => id) },
  });
}

/** What they say about the state they're in, the first time something starts while they're in it. */
function whileItLasts(run: Run, ride: Ride): string | null {
  const line = stateOf(run, ride)?.during;
  if (!line || ride.said?.includes(line)) return null;
  hasSaid(ride, line);
  return line;
}

/** One die for a chance in sixths. It takes the same number off the run's dice as `chance` does, and says the same. */
function throwFor(run: Run, odds: number): { die: number; need: number; hit: boolean } {
  const die = 6 - Math.floor(random(run) * 6);
  const need = 7 - Math.round(odds * 6);
  return { die, need, hit: die >= need };
}

function cutIn(run: Run, ride: Ride, shown: Pick<CutIn, 'kind' | 'text' | 'die' | 'need'>): void {
  run.cutIn = { n: (run.cutIn?.n ?? 0) + 1, driver: ride.driver, ...shown, text: fill(shown.text, driver(ride.driver)) };
}

/**
 * Whether whoever's driving gets round this one. Each thing that might has a throw until one does. A miss is shown
 * too, unless it's down to something the player hasn't found out about yet.
 */
function dodges(run: Run, ride: Ride, work: readonly Source[], item: Encounter): boolean {
  const d = driver(ride.driver);
  let miss: Parameters<typeof cutIn>[2] | null = null;
  for (const { avoids, trait } of work) {
    if (!avoids || !covers(avoids.tags ?? true, item.tags)) continue;
    const { die, need, hit } = throwFor(run, avoids.chance);
    if (hit) {
      cutIn(run, ride, { kind: 'dodged', text: avoids.text, die, need });
      return true;
    }
    if (trait !== d.hidden || run.known.includes(d.id)) miss ??= { kind: 'missed', text: avoids.missed, die, need };
  }
  if (miss) cutIn(run, ride, miss);
  return false;
}

/** Stops the car for this. */
function begin(run: Run, ride: Ride, item: Encounter): void {
  const work = atWork(run, ride);
  run.seen.push(item.id);
  run.encounter = {
    id: item.id,
    stage: 'setup',
    timer: 0,
    says: whileItLasts(run, ride) ?? remark(run, ride, item),
    choice: null,
    roll: null,
    outcome: null,
    because: null,
    good: true,
    rerolled: false,
    aside: null,
    revealed: null,
    conditions: conditionsAround(run, ride).map((condition) => condition.id),
    ...(work.some(({ foresight }) => foresight) ? { dice: throwThem(run, work) } : {}),
  };
  run.notice = null;
  run.phase = 'encounter';
}

export const bandFor = (total: number): Band =>
  total >= DICE.brilliant ? 'brilliant' : total >= DICE.fine ? 'fine' : total >= DICE.rough ? 'rough' : 'disaster';

/** What's true right now, for anybody who drives differently because of it. */
const momentsNow = (run: Run, ride: Ride, item: Encounter, conditions: readonly Condition[]): Moment[] => [
  'always',
  ...(ride.rolls === 0 ? (['first'] as const) : []),
  ...(ride.last === 'good' ? (['afterGood'] as const) : ride.last === 'bad' ? (['afterBad'] as const) : []),
  ...(ride.stops.length === 0 && run.index === journeysIn(run) - 1 ? (['finale'] as const) : []),
  ...(timeLeft(run).hurry === 'calm' ? [] : (['hurried'] as const)),
  ...(timeLeft(run).hurry === 'late' ? (['late'] as const) : []),
  ...(conditions.length > 0 ? (['happening'] as const) : []),
  ...(item.needs ? (['event'] as const) : []),
  ...(conditions.some(({ group }) => group === 'weather') ? (['weather'] as const) : []),
  ...(run.journey.night ? (['night'] as const) : []),
  ...(ride.wronged ? (['sinceWrong'] as const) : []),
  ...(item.chases ? (['chased'] as const) : []),
];

/** Everything added to the dice, and why. `work` is what's being taken into account. */
function rollSteps(
  run: Run,
  ride: Ride,
  item: Encounter,
  choice: number | null,
  work: readonly Source[],
  conditions: readonly Condition[],
): RollStep[] {
  const d = driver(ride.driver);
  const option = choice === null ? undefined : item.choices?.[choice];
  const { district } = spotOn(ride.route, ride.done);
  const moments = momentsNow(run, ride, item, conditions);
  const steps: RollStep[] = [];
  const add = (label: string, value: number) => {
    if (value !== 0) steps.push({ label, value });
  };

  add('Driver skill', DICE.stars[d.stars]);
  if (item.recalls) add('Second time round', COMEBACK.dice);
  if (option?.mod) add(option.costLabel ?? option.label, option.mod);
  for (const { name, mods, when, places, laterRolls = 0, optionMods } of work) {
    const later = ride.rolls > 0 ? laterRolls : 0;
    const byOption = choice === null ? 0 : (optionMods?.[choice] ?? 0);
    const byMoment = moments.reduce((sum, moment) => sum + (when?.[moment] ?? 0), 0);
    add(name, strongest(item.tags, mods) + later + byOption + byMoment + (forDistrict(places, district) ?? 0));
  }
  const unbothered = work.some((source) => source.unbothered);
  for (const condition of conditions) {
    const byTrait = work.reduce((sum, { is }) => sum + ((is && condition.traitMods?.[is]) || 0), 0);
    const all = strongest(item.tags, condition.mods) + byTrait;
    add(condition.name, unbothered ? Math.max(0, all) : all);
  }
  return steps;
}

const isExtreme = (item: Encounter, work: readonly Source[]): boolean => work.some(({ extremes }) => extremes && covers(extremes, item.tags));

/** Whether the roll on screen has no middle ground, which changes how it's drawn. */
export const allOrNothing = (run: Run): boolean =>
  run.ride !== null && run.encounter !== null && isExtreme(encounterById(run.encounter.id), atWork(run, run.ride));

function bandOf(total: number, extreme: boolean): Band {
  if (!extreme) return bandFor(total);
  return total >= DICE.fine ? 'brilliant' : 'disaster';
}

/** What dice like these come to, for somebody who might never do anything by halves or otherwise. `dice` are the ones that count. */
function landed(dice: readonly number[], total: number, item: Encounter, work: readonly Source[]): { band: Band; held?: 'double' | 'middle' } {
  const band = bandOf(total, isExtreme(item, work));
  if (!work.some(({ middling }) => middling)) return { band };
  const double = new Set(dice).size < dice.length;
  if (double && work.some(({ doubleMisses }) => doubleMisses)) return band === 'rough' ? { band } : { band: 'rough', held: 'double' };
  if (band === 'disaster') return { band: 'rough', held: 'middle' };
  return band === 'brilliant' ? { band: 'fine', held: 'middle' } : { band };
}

/** Whether a roll like this trips them up. Only somebody who's late, and only once in a ride. */
const tripsUp = (run: Run, ride: Ride, total: number, work: readonly Source[]): boolean =>
  timeLeft(run).hurry === 'late' && work.some(({ trips }) => trips !== undefined && total > trips) && (gaugeOf(run, ride) ?? 0) === 0;

const matches = (special: Special, choice: number | null, band: Band | null): boolean =>
  (special.choice === undefined || special.choice === choice) &&
  (special.bands === undefined || (band !== null && special.bands.includes(band)));

const sumOf = (steps: readonly RollStep[]): number => steps.reduce((sum, step) => sum + step.value, 0);

/** How many dice get thrown, and how many of them count. */
export function handOf(work: readonly Source[]): { thrown: number; kept: number } {
  if (work.some(({ oneDie }) => oneDie)) return { thrown: 1, kept: 1 };
  if (work.some(({ keepsAll }) => keepsAll)) return { thrown: 3, kept: 3 };
  return { thrown: work.some(({ bestOfThree }) => bestOfThree) ? 3 : 2, kept: 2 };
}

/** The ones that count, in the order they were thrown. */
const keep = (dice: readonly number[], kept: number): number[] =>
  dice
    .map((value, index) => ({ value, index }))
    .sort((a, b) => b.value - a.value)
    .slice(0, kept)
    .map((die) => die.index)
    .sort((a, b) => a - b);

const counted = (dice: readonly number[], kept: number): number[] => keep(dice, kept).map((i) => dice[i] as number);
const countOf = (dice: readonly number[], kept: number): number => counted(dice, kept).reduce((sum, die) => sum + die, 0);

/** Every way this many dice can land. */
const landings = (thrown: number): number[][] =>
  thrown === 0 ? [[]] : landings(thrown - 1).flatMap((rest) => [1, 2, 3, 4, 5, 6].map((face) => [...rest, face]));

export interface Odds {
  /** The chance it goes well. */
  good: number;
  /** A trait that takes over from the dice, whatever they say. */
  trait: TraitId | null;
  helps: boolean;
  /** How the dice could land. */
  bands: Band[];
  /** How the dice will land, from somebody who's seen it. */
  seen: Band | null;
  /** For each way they could land, whether it trips the driver up: never, always, or either. */
  trips?: Partial<Record<Band, boolean[]>>;
  /** For each way they could land, whether the car catches fire doing it: never, always, or either. */
  fire?: Partial<Record<Band, boolean[]>>;
}

/** Where a trait settles it whatever the dice say. */
export const takesOver = (item: Encounter, choice: number | null, work: readonly Source[]): Special | undefined =>
  item.specials?.find((s) => work.some(({ is }) => is === s.trait) && !s.bands && matches(s, choice, null));

/** What becomes of a disaster with these people about. */
const softened = (item: Encounter, band: Band | null, work: readonly Source[]): Source | undefined =>
  band === 'disaster' ? work.find(({ softens }) => covers(softens, item.tags)) : undefined;

/** The chance that dice like these turn out well, once everybody in `work` has had a go at them. */
function turnsOut(ride: Ride, item: Encounter, choice: number | null, thrown: Band, work: readonly Source[]): number {
  const band = softened(item, thrown, work) ? 'rough' : thrown;
  const special = item.specials?.find((s) => work.some(({ is }) => is === s.trait) && matches(s, choice, band));
  if (special) return special.good ? 1 : 0;
  if (band === 'fine' || band === 'brilliant') return 1;
  if (band === 'disaster' && !ride.saved && work.some(({ is }) => is && TRAITS[is].saves)) return 1;
  return work.find(({ shrugs }) => shrugs)?.shrugs?.chance ?? 0;
}

/**
 * What the player can work out before choosing: the chance it goes well, and whether a trait
 * they know about takes over. Whatever they haven't found out yet is left out on purpose.
 */
export function oddsFor(run: Run, choice: number | null): Odds {
  const { ride, encounter } = run;
  if (!ride || !encounter) return { good: 0, trait: null, helps: false, bands: [], seen: null };
  const item = tale(run, encounter);
  const conditions = encounter.conditions.map((id) => CONDITIONS[id]);
  const work = atWork(run, ride, false);
  const special = takesOver(item, choice, work);
  if (special) return { good: special.good ? 1 : 0, trait: special.trait, helps: special.good, bands: [], seen: null };

  if (encounter.dice) {
    // Whoever's seen the dice has seen everything else as well, secrets included.
    const all = atWork(run, ride);
    const { kept } = handOf(all);
    const total = countOf(encounter.dice, kept) + sumOf(rollSteps(run, ride, item, choice, all, conditions));
    const thrown = landed(counted(encounter.dice, kept), total, item, all).band;
    const good = turnsOut(ride, item, choice, thrown, all);
    const trips = { [thrown]: [tripsUp(run, ride, total, all)] };
    const fire = { [thrown]: [catchesFire(all, encounter.dice)] };
    return { good, trait: null, helps: false, bands: [thrown], seen: softened(item, thrown, all) ? 'rough' : thrown, trips, fire };
  }

  const extra = sumOf(rollSteps(run, ride, item, choice, work, conditions));
  const hand = handOf(work);
  const whims = work.find(({ whim }) => whim)?.whim ?? [0];
  const lands: Record<Band, number> = { disaster: 0, rough: 0, fine: 0, brilliant: 0 };
  const trips: Partial<Record<Band, boolean[]>> = {};
  const fire: Partial<Record<Band, boolean[]>> = {};
  let all = 0;
  for (const thrownDice of landings(hand.thrown)) {
    const dice = counted(thrownDice, hand.kept);
    const alight = catchesFire(work, thrownDice);
    for (const whim of whims) {
      const total = dice.reduce((sum, die) => sum + die, 0) + extra + whim;
      const { band } = landed(dice, total, item, work);
      const trip = tripsUp(run, ride, total, work);
      all += 1;
      lands[band] += 1;
      if (!trips[band]?.includes(trip)) trips[band] = [...(trips[band] ?? []), trip];
      if (!fire[band]?.includes(alight)) fire[band] = [...(fire[band] ?? []), alight];
    }
  }
  const bands = (Object.keys(lands) as Band[]).filter((band) => lands[band] > 0);
  const good = bands.reduce((sum, band) => sum + turnsOut(ride, item, choice, band, work) * lands[band], 0);
  return { good: good / all, trait: null, helps: false, bands, seen: null, trips, fire };
}

/** Whoever won't hear of this option, if there's something else the player can do instead. */
export function refusalOf(run: Run, choice: number): TraitId | null {
  const { ride, encounter } = run;
  if (!ride || !encounter || choice !== 1) return null;
  const { tags, choices } = encounterById(encounter.id);
  if (!choices || !canChoose(run, choices[0])) return null;
  return atWork(run, ride, false).find(({ refuses }) => covers(refuses, tags))?.trait ?? null;
}

const throwThem = (run: Run, work: readonly Source[]): number[] => Array.from({ length: handOf(work).thrown }, () => whole(run, 1, 6));

function throwDice(run: Run, ride: Ride, item: Encounter, active: ActiveEncounter): Roll {
  const work = atWork(run, ride);
  const dice = active.dice ?? throwThem(run, work);
  const conditions = active.conditions.map((id) => CONDITIONS[id]);
  const steps = rollSteps(run, ride, item, active.choice, work, conditions);
  for (const { name, whim } of work) {
    const value = whim ? pick(run, whim) : 0;
    if (value !== 0) steps.push({ label: name, value });
  }
  const { kept } = handOf(work);
  const total = countOf(dice, kept) + sumOf(steps);
  return {
    dice,
    kept: keep(dice, kept),
    steps,
    total,
    ...landed(counted(dice, kept), total, item, work),
    ...(tripsUp(run, ride, total, work) ? { tripped: true as const } : {}),
  };
}

/** Minutes an encounter really costs, once everybody's had their say. */
function minutesAfter(work: readonly Source[], minutes: number, went: 'good' | 'bad' | null, band: Band | null = null): { minutes: number; because: Source[] } {
  let now = minutes;
  const because: Source[] = [];
  for (const source of work) {
    const { lost = 1, stop = 0, good = 0, brilliant = 0 } = source.minutes ?? {};
    const next = (now > 0 ? Math.round(now * lost) : now) + stop + (went === 'good' ? good : 0) + (band === 'brilliant' ? brilliant : 0);
    if (next !== now) because.push(source);
    now = next;
  }
  return { minutes: now, because };
}

/** What an option is sure to cost with this driver, as far as the player knows. */
export function sureOf(run: Run, option: Choice): { cost: number; minutes: number; money: number } {
  const { ride } = run;
  const work = ride ? atWork(run, ride, false) : [];
  const { minutes = 0, money = 0 } = option.certain ?? {};
  const known = minutesAfter(work, minutes + (option.minutes ?? 0), null).minutes;
  return { cost: costOf(run, option), minutes: known, money: money < 0 ? toFive(money * chargesOf(work)) : money };
}

const chargesOf = (work: readonly Source[]): number => work.reduce((all, { charges = 1 }) => all * charges, 1);

export const costOf = (run: Run, option: Choice): number =>
  toFive((option.cost ?? 0) * (run.ride ? chargesOf(atWork(run, run.ride)) : 1));

/** What's come of an option, and whoever changed something about it besides the dice. */
export type Came = Required<Pick<ActiveEncounter, 'good' | 'because' | 'aside' | 'went' | 'extras'>> & { outcome: Outcome; meddled: Source[] };

/**
 * What comes of the dice landing like this, or of an option that doesn't need any, once everybody in `work` has
 * had their say. It changes nothing, because the buttons ask it as well. `lucky` is for whatever's still up to luck.
 */
export function whatComes(
  run: Run,
  ride: Ride,
  choice: number | null,
  thrown: Band | null,
  work: readonly Source[],
  lucky: (odds: number) => boolean,
  /** Whether the dice trip the driver up, or set the car on fire, which how well they went doesn't say. */
  { tripped = false, alight = false }: { tripped?: boolean; alight?: boolean } = {},
): Came {
  const { id, conditions } = run.encounter as ActiveEncounter;
  const d = driver(ride.driver);
  const item = tale(run, { id, conditions });
  const option: Choice | undefined = choice === null ? undefined : item.choices?.[choice];
  const traits = work.flatMap(({ is }) => (is ? [TRAITS[is]] : []));
  const softener = softened(item, thrown, work);
  const band = softener ? 'rough' : thrown;
  const bad = band === 'disaster' || band === 'rough';

  let outcome: Outcome = option?.certain ?? (option?.outcomes ?? item.outcomes)[band ?? 'fine'];
  let because = softener?.trait ?? null;
  let aside: string | null = null;
  let good = option?.certain ? (outcome.minutes ?? 0) <= 2 : !bad;

  const special = item.specials?.find((s) => traits.some((t) => t.id === s.trait) && matches(s, choice, band));
  const saver = traits.find((trait) => trait.saves);
  const shrug = bad && !special ? work.find(({ shrugs }) => shrugs && lucky(shrugs.chance)) : undefined;
  if (special) {
    outcome = special.outcome;
    because = special.trait;
    good = special.good;
  } else if (saver?.saves && band === 'disaster' && !ride.saved) {
    outcome = { ...saver.saves, minutes: 1 };
    because = saver.id;
    good = true;
  } else if (shrug?.shrugs) {
    const { text, news } = shrug.shrugs;
    outcome = { text, news };
    because = shrug.trait;
    good = true;
  }

  const time = minutesAfter(work, (outcome.minutes ?? 0) + (option?.minutes ?? 0), thrown && (good ? 'good' : 'bad'), band);
  outcome = { ...outcome, text: fill(outcome.text, d), news: fill(outcome.news, d), minutes: time.minutes };
  // Whoever changed something about it besides the dice, so they can own up.
  const meddled: Source[] = time.because;

  if (!good) {
    const guilty = traits.find((trait) => trait.guilt);
    if (guilty?.guilt && (outcome.refund ?? 0) < 1) {
      outcome.refund = Math.min(1, (outcome.refund ?? 0) + guilty.guilt);
      aside = `${d.short} feels awful and gives you a third of it back.`;
      because ??= guilty.id;
    }
  }
  const fined = traits.find((trait) => trait.fines);
  if (fined?.fines && (outcome.money ?? 0) < 0 && item.tags.includes('police')) {
    outcome.money = (outcome.money ?? 0) * fined.fines;
    aside = `It’s doubled, because of where ${d.short} parks.`;
    because ??= fined.id;
  }

  const charged = (outcome.money ?? 0) < 0;
  // The same sum as on the button, and rounded once.
  if (charged) outcome.money = toFive((outcome.money ?? 0) * chargesOf(work));

  const extras: Due[] = [];
  for (const source of work) {
    const { charges = 1, tips, stops, tripFee, fireFee, overtime = 0 } = source;
    const before = extras.length;
    if (charges !== 1 && charged && !meddled.includes(source)) meddled.push(source);
    const tip = thrown && tips && covers(tips.tags ?? true, item.tags) ? (good ? tips.good : tips.bad) : undefined;
    if (tips && tip) extras.push({ label: tips.label, amount: tip });
    if (stops) extras.push({ label: stops.label, amount: stops.money });
    if (tripped && tripFee) extras.push({ label: tripFee.label, amount: tripFee.money });
    if (alight && fireFee) extras.push({ label: fireFee.label, amount: fireFee.money });
    if (overtime && time.minutes >= 5) extras.push({ label: 'Overtime', amount: -overtime * Math.floor(time.minutes / 5) });
    if (extras.length > before && !meddled.includes(source)) meddled.push(source);
  }
  const owned = meddled.flatMap((source) => (source.aside ? [fill(source.aside, d)] : []));
  if (owned.length > 0) aside = [aside, ...owned].filter(Boolean).join(' ');
  return { outcome, good, because, aside, went: band, extras, meddled };
}

/** Cuts in if a bad result was saved or stopped, or might have been. */
function announce(run: Run, ride: Ride, active: ActiveEncounter, work: readonly Source[], thrown: readonly { die: number; need: number; hit: boolean }[]): void {
  const { because, outcome } = active;
  if (because && TRAITS[because].saves && outcome) {
    cutIn(run, ride, { kind: 'saved', text: outcome.text });
    return;
  }
  const last = thrown.at(-1);
  if (!last) return;
  // They're asked in the order they're at work, and it stops at the first that does it.
  const source = work.filter(({ shrugs }) => shrugs)[thrown.length - 1];
  if (!source?.shrugs) return;
  const { die, need, hit } = last;
  const d = driver(ride.driver);
  if (hit) cutIn(run, ride, { kind: 'stopped', text: source.shrugs.text, die, need });
  else if (source.trait !== d.hidden || run.known.includes(d.id)) cutIn(run, ride, { kind: 'missed', text: source.shrugs.missed, die, need });
}

/** Works out what happened, but doesn't apply it: the player still gets to read it, or reroll. */
function settle(run: Run, ride: Ride, active: ActiveEncounter): void {
  const work = atWork(run, ride);
  const alight = active.roll !== null && catchesFire(work, active.roll.dice);
  const how = { tripped: active.roll?.tripped, alight };
  const thrown: { die: number; need: number; hit: boolean }[] = [];
  const lucky = (odds: number) => {
    const throwing = throwFor(run, odds);
    thrown.push(throwing);
    return throwing.hit;
  };
  const { meddled, extras, ...came } = whatComes(run, ride, active.choice, active.roll?.band ?? null, work, lucky, how);
  Object.assign(active, came);
  announce(run, ride, active, work, thrown);
  // Whoever held the dice to the middle owns up to it, or a double six that's only rough looks like a mistake.
  if (active.roll?.held) active.because ??= work.find(({ middling }) => middling)?.trait ?? null;
  if (extras.length > 0) active.extras = extras;
  else delete active.extras;

  // A hidden trait that just did something isn't hidden any more.
  const hidden = TRAITS[driver(ride.driver).hidden];
  const showed =
    active.because === hidden.id ||
    meddled.some(({ trait }) => trait === hidden.id) ||
    active.roll?.steps.some((step) => step.label === hidden.name);
  if (showed) reveal(run, active);
  active.stage = 'result';
  active.timer = 0;
}

function reveal(run: Run, active: ActiveEncounter): void {
  const { ride } = run;
  if (!ride || run.known.includes(ride.driver)) return;
  run.known.push(ride.driver);
  active.revealed = driver(ride.driver).hidden;
}

export const canChoose = (run: Run, option: Choice): boolean => costOf(run, option) <= run.money;

/** Takes one of the options, or just throws the dice when there aren't any. */
export function choose(run: Run, choice: number): void {
  const { ride, encounter: active } = run;
  if (!ride || !active || active.stage !== 'setup') return;
  const { choices } = encounterById(active.id);
  if (!choices) {
    roll(run, ride, active);
    return;
  }
  const option = choices[choice];
  if (!option) return;
  if (refusalOf(run, choice)) {
    notify(run, `${driver(ride.driver).short} won’t hear of it.`);
    return;
  }
  if (!canChoose(run, option)) {
    notify(run, `That’s ƒ${costOf(run, option)}. You’ve got ƒ${run.money}.`, 'bad');
    return;
  }
  run.notice = null;
  active.choice = choice;
  if (option.cost) pay(run, option.costLabel ?? option.label, -costOf(run, option));
  if (option.certain) settle(run, ride, active);
  else roll(run, ride, active);
}

function roll(run: Run, ride: Ride, active: ActiveEncounter): void {
  const item = tale(run, active);
  active.roll = throwDice(run, ride, item, active);
  active.stage = 'rolling';
  active.timer = rollSeconds(active.roll);
}

export const rollSeconds = (result: Roll): number => DICE.tumbling + DICE.step * result.steps.length + DICE.settling;

/** Backseat driver. */
export function reroll(run: Run): void {
  const { ride, encounter: active } = run;
  if (!ride || !active || active.stage !== 'result' || !active.roll || active.rerolled || !ready(run, 'backseat')) return;
  startCooldown(run, 'backseat');
  // Some of them will roll again if you ask nicely. This isn't that.
  ride.shouted = true;
  again(run, ride, active);
}

function again(run: Run, ride: Ride, active: ActiveEncounter): void {
  active.rerolled = true;
  active.outcome = null;
  // Nobody's seen this one coming.
  delete active.dice;
  roll(run, ride, active);
}

/** Asks something of a driver who can do it: a wish, a snack, another shape. */
export function makeMove(run: Run, id: MoveId): void {
  const { ride, encounter: active } = run;
  const { move, why } = movesNow(run).find((offer) => offer.move.id === id) ?? {};
  if (!ride || !move) return;
  if (why) {
    notify(run, (move.price ?? 0) > run.money ? `That’s ƒ${move.price}. You’ve got ƒ${run.money}.` : `${why}.`, 'bad');
    return;
  }
  run.notice = null;
  if (run.phase === 'ride') {
    lulled(run, ride, () => {
      ride.says = useMove(run, ride, move);
    });
    return;
  }
  const says = useMove(run, ride, move);
  if (!active) {
    ride.says = says;
    return;
  }
  active.says = says;
  const work = atWork(run, ride);
  if (active.stage === 'setup' && !active.dice && work.some(({ foresight }) => foresight)) active.dice = throwThem(run, work);
  if (move.again) again(run, ride, active);
  if (move.rescues) {
    const d = driver(ride.driver);
    const item = tale(run, active);
    const option = active.choice === null ? undefined : item.choices?.[active.choice];
    const instead = move.rescues.outcome ?? (option?.outcomes ?? item.outcomes).brilliant;
    // Somebody who makes a good thing better mustn't take away anything it came with.
    const had = active.good ? active.outcome : null;
    active.outcome = { ...instead, text: fill(instead.text, d), news: fill(instead.news, d), minutes: instead.minutes ?? 0 };
    if (had) {
      active.outcome.minutes = Math.min(active.outcome.minutes ?? 0, had.minutes ?? 0);
      const money = Math.max(active.outcome.money ?? 0, had.money ?? 0);
      const refund = Math.max(active.outcome.refund ?? 0, had.refund ?? 0);
      if (money) Object.assign(active.outcome, { money, label: had.money === money ? had.label : active.outcome.label });
      if (refund) active.outcome.refund = refund;
    }
    active.went = 'brilliant';
    active.because = move.trait;
    // Tips and the like are kept if it had gone well. What going wrong would have cost isn't.
    if (!active.good) {
      active.aside = null;
      delete active.extras;
    }
    active.good = true;
  }
  if (move.trait === driver(ride.driver).hidden) reveal(run, active);
}

export function advanceEncounter(run: Run, seconds: number): void {
  const { ride, encounter: active } = run;
  if (!ride || !active || active.timer <= 0) return;
  active.timer = Math.max(0, active.timer - seconds);
  if (active.timer > 0) return;
  if (active.stage === 'rolling') settle(run, ride, active);
}

/** Does something that could change the driver, and leaves time to see it before anything else happens. */
function lulled(run: Run, ride: Ride, act: () => void): void {
  const turns = () => formsOf(run, ride).filter(isTurn).map(({ id }) => id);
  const before = turns();
  act();
  ride.lull = Math.max(ride.lull ?? 0, turns().some((id) => !before.includes(id)) ? LULL.turning : LULL.least);
}

/** Applies the outcome and gets the car moving again. */
export function closeEncounter(run: Run): void {
  const { ride, encounter: active } = run;
  if (!ride || !active || active.stage !== 'result' || !active.outcome) return;
  const { outcome } = active;
  const d = driver(ride.driver);
  const item = encounterById(active.id);
  const minutes = outcome.minutes ?? 0;

  // Lost minutes are gone from the clock at once. Saved ones come off the road ahead.
  if (minutes > 0) passMinutes(run, minutes);
  else if (minutes < 0) ride.left = Math.max(0.4, ride.left + minutes);

  let money = outcome.money ? pay(run, outcome.label ?? item.title, outcome.money) : 0;
  if (outcome.refund) money += giveBack(run, ride, outcome.refund);
  for (const { label, amount } of active.extras ?? []) money += pay(run, label, amount);
  if (item.settles) settleDebt(run, item.settles);

  if (active.roll) ride.rolls += 1;
  if (active.because && TRAITS[active.because].saves) useSaver(ride);
  else if (active.went === 'disaster' && !active.good) ride.disasters += 1;
  const before = stateOf(run, ride);
  lulled(run, ride, () => changing(run, ride, () => takeStock(run, ride)));
  const now = stateOf(run, ride);

  run.highlights.push({
    driver: d.id,
    title: item.title,
    text: outcome.text,
    minutes,
    money,
    good: active.good,
    news: outcome.news,
    encounter: { id: item.id, band: active.went ?? null, because: active.because, conditions: active.conditions },
  });
  run.encounter = null;

  if (outcome.stranded) {
    partWays(run, ride, false);
    const at = junctionAlong(ride.route, ride.done);
    strand(run, at);
    openMarket(run);
    notify(run, `You’re on foot in ${DISTRICTS[nodeAt(at).district].name}. Same deadline.`, 'bad');
    return;
  }
  ride.mood = active.good ? 'good' : 'bad';
  ride.says = pick(run, unsaid(ride, active.good ? d.good : d.bad));
  const missed = active.roll?.held === 'double';
  const wrong = active.roll !== null && (active.went === 'rough' || active.went === 'disaster') && !ride.wronged;
  const happened = missed ? 'double' : wrong ? 'wrong' : active.went === 'brilliant' ? 'brilliant' : null;
  if (wrong) ride.wronged = true;
  const remarked = happened ? atWork(run, ride).find(({ remarks }) => remarks?.[happened])?.remarks?.[happened] : undefined;
  if (remarked) ride.says = remarked;
  // Something that's just happened to them comes before anything they'd have had to say about the player.
  if (now?.says && now !== before) ride.says = now.says;
  else if (!remarked && !sing(run, ride, active.good)) chatAfter(run, ride, active);
  hasSaid(ride, ride.says);
  run.phase = 'ride';
}
