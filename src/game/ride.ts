import { DISTRICTS } from '../content/districts.ts';
import { driver } from '../content/drivers.ts';
import { ENCOUNTERS, encounter as encounterById } from '../content/encounters.ts';
import { TRAITS } from '../content/traits.ts';
import { openMarket, ready, startCooldown, traitsOf } from './booking.ts';
import { alongRoute, districtAt, junctionAlong, nodeAt } from './city.ts';
import { between, pick, pickWeighted, whole } from './rng.ts';
import { conditionsAt, finishJourney, notify, passMinutes, pay, placeStops, strand } from './run.ts';
import { CLOCK, CONDITION_ENCOUNTER_WEIGHT, DICE, HEARD } from './tuning.ts';
import { CONDITIONS } from '../content/conditions.ts';
import type {
  ActiveEncounter,
  Band,
  Choice,
  Condition,
  Driver,
  DriverId,
  Encounter,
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
  if (!ride) return;
  const minutes = seconds * CLOCK.driving;
  passMinutes(run, minutes);
  ride.pickup.left -= minutes;

  const progress = 1 - ride.pickup.left / ride.pickup.total;
  if (ride.pickup.cancelAt !== null && progress >= ride.pickup.cancelAt) {
    const d = driver(ride.driver);
    pay(run, 'Refund', ride.fare);
    run.highlights.push({
      driver: d.id,
      title: 'Cancelled on you',
      text: `Reason given: ${d.cancelReason.charAt(0).toLowerCase()}${d.cancelReason.slice(1)}.`,
      minutes: 0,
      money: 0,
      good: false,
      news: d.cancelNews,
    });
    run.phase = 'cancelled';
    return;
  }
  if (ride.pickup.left <= 0) {
    // After a breakdown there's less road left for things to happen on.
    const count = Math.max(1, Math.round(run.journey.encounters * Math.min(1, ride.left / 12)));
    ride.stops = placeStops(run.journey, planStops(run, Math.min(count, run.journey.encounters)));
    ride.says = pick(run, driver(ride.driver).idle);
    run.phase = 'ride';
  }
}

/* The ride */

export function advanceRide(run: Run, seconds: number): void {
  const { ride } = run;
  if (!ride) return;
  const minutes = Math.min(ride.left, seconds * CLOCK.driving);
  passMinutes(run, minutes);
  ride.done = ride.left > 0 ? Math.min(1, ride.done + (1 - ride.done) * (minutes / ride.left)) : 1;
  ride.left -= minutes;

  if (ride.left <= 0) {
    arrive(run, ride);
    return;
  }
  if (ride.stops[0] !== undefined && ride.done >= ride.stops[0]) {
    ride.stops.shift();
    startEncounter(run, ride);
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
  finishJourney(run, run.clock <= run.journey.deadline ? null : 'late');
}

function giveBack(run: Run, ride: Ride, portion: number): number {
  const amount = Math.min(Math.round(ride.fare * portion), ride.fare - ride.refunded);
  if (amount <= 0) return 0;
  ride.refunded += amount;
  return pay(run, 'Refund', amount);
}

/* Encounters */

/** What's going on where the car is right now. */
const conditionsAround = (run: Run, ride: Ride): Condition[] =>
  conditionsAt(run.conditions, districtAt(alongRoute(ride.route, ride.done)));

export function encounterWeight(run: Run, ride: Ride, item: Encounter): number {
  const d = driver(ride.driver);
  const traits = traitsOf(d);
  const district = districtAt(alongRoute(ride.route, ride.done));
  const here = conditionsAround(run, ride);
  if (run.seen.includes(item.id)) return 0;
  if (item.not?.includes(d.id)) return 0;
  if (item.onlyTrait && !traits.some((trait) => trait.id === item.onlyTrait)) return 0;
  if (item.districts && !item.districts.includes(district)) return 0;
  if (item.needs && !item.needs.every((id) => here.some((condition) => condition.id === id))) return 0;

  let weight = item.weight ?? 1;
  for (const trait of traits) weight *= share(item.tags, trait.weights);
  for (const condition of here) weight *= share(item.tags, condition.weights);
  weight *= share(item.tags, DISTRICTS[district].weights);
  // Two conditions at once is rarer still, so make it count when it happens.
  if (item.needs) weight *= CONDITION_ENCOUNTER_WEIGHT * item.needs.length ** 2;
  const heard = run.heard.indexOf(item.id);
  if (heard >= 0) weight *= HEARD.longAgo - (HEARD.longAgo - HEARD.lately) * (heard / Math.max(1, run.heard.length - 1));
  return weight;
}

/** The encounter as it should be told right now, with any city variant applied. */
export function told(item: Encounter, conditions: readonly string[]): Encounter {
  const variant = item.variants?.find((option) => conditions.includes(option.when));
  if (!variant) return item;
  return {
    ...item,
    setup: variant.setup ?? item.setup,
    outcomes: { ...item.outcomes, ...variant.outcomes },
  };
}

function startEncounter(run: Run, ride: Ride): void {
  // Whoever chose to go through it gets what was waiting there.
  const { event, way } = run.journey;
  const waiting = event && way === 0 ? ENCOUNTERS.filter(({ needs }) => needs?.includes(event)) : [];
  const weigh = (item: Encounter) => encounterWeight(run, ride, item);
  const found = pickWeighted(run, waiting, weigh) ?? pickWeighted(run, ENCOUNTERS, weigh);
  if (!found) return;
  const d = driver(ride.driver);
  const tag = found.tags.find((item) => d.says[item]);
  run.seen.push(found.id);
  run.encounter = {
    id: found.id,
    stage: 'setup',
    timer: 0,
    says: (tag && d.says[tag]) || d.says.default,
    choice: null,
    roll: null,
    outcome: null,
    because: null,
    good: true,
    rerolled: false,
    aside: null,
    revealed: null,
    conditions: conditionsAround(run, ride).map((condition) => condition.id),
  };
  run.phase = 'encounter';
}

export const bandFor = (total: number): Band =>
  total >= DICE.brilliant ? 'brilliant' : total >= DICE.fine ? 'fine' : total >= DICE.rough ? 'rough' : 'disaster';

/** Everything added to the dice, and why. `traits` is what's being taken into account. */
function rollSteps(
  ride: Ride,
  item: Encounter,
  choice: number | null,
  traits: readonly TraitId[],
  conditions: readonly Condition[],
): RollStep[] {
  const d = driver(ride.driver);
  const option = choice === null ? undefined : item.choices?.[choice];
  const steps: RollStep[] = [];
  const add = (label: string, value: number) => {
    if (value !== 0) steps.push({ label, value });
  };

  add(d.stars === 1 ? '1 star' : `${d.stars} stars`, DICE.stars[d.stars]);
  if (option?.mod) add(option.costLabel ?? option.label, option.mod);
  for (const id of traits) {
    const trait = TRAITS[id];
    const later = ride.rolls > 0 ? (trait.laterRolls ?? 0) : 0;
    const byOption = choice === null ? 0 : (trait.optionMods?.[choice] ?? 0);
    add(trait.name, strongest(item.tags, trait.mods) + later + byOption);
  }
  for (const condition of conditions) {
    const byTrait = traits.reduce((sum, id) => sum + (condition.traitMods?.[id] ?? 0), 0);
    add(condition.name, strongest(item.tags, condition.mods) + byTrait);
  }
  return steps;
}

const isExtreme = (item: Encounter, traits: readonly TraitId[]): boolean =>
  traits.some((id) => TRAITS[id].extremes?.some((tag) => item.tags.includes(tag)));

/** Whether the roll on screen has no middle ground, which changes how it's drawn. */
export const allOrNothing = (run: Run): boolean =>
  run.ride !== null &&
  run.encounter !== null &&
  isExtreme(encounterById(run.encounter.id), [...driver(run.ride.driver).traits, driver(run.ride.driver).hidden]);

function bandOf(total: number, extreme: boolean): Band {
  if (!extreme) return bandFor(total);
  return total >= DICE.fine ? 'brilliant' : 'disaster';
}

const matches = (special: Special, choice: number | null, band: Band | null): boolean =>
  (special.choice === undefined || special.choice === choice) &&
  (special.bands === undefined || (band !== null && special.bands.includes(band)));

/** What comes of the dice landing like this, or of an option without any, once these traits have had their say. */
export function turnsOut(
  ride: Ride,
  item: Encounter,
  choice: number | null,
  band: Band | null,
  traits: readonly TraitId[],
): { outcome: Outcome; good: boolean; because: TraitId | null } {
  const special = item.specials?.find((s) => traits.includes(s.trait) && matches(s, choice, band));
  if (special) return { outcome: special.outcome, good: special.good, because: special.trait };
  for (const id of band === 'disaster' && !ride.saved ? traits : []) {
    const { saves } = TRAITS[id];
    if (saves) return { outcome: { ...saves, minutes: 1 }, good: true, because: id };
  }
  const option = choice === null ? undefined : item.choices?.[choice];
  if (option?.certain) return { outcome: option.certain, good: (option.certain.minutes ?? 0) <= 2, because: null };
  return { outcome: (option?.outcomes ?? item.outcomes)[band ?? 'fine'], good: band === 'fine' || band === 'brilliant', because: null };
}

/** What the player knows about a driver. What they haven't found out yet is left out of everything they're told, on purpose. */
export const knownTraits = (run: Run, id: DriverId): TraitId[] => [...driver(id).traits, ...(run.known.includes(id) ? [driver(id).hidden] : [])];

export interface Odds {
  /** The chance it goes well. */
  good: number;
  /** A trait that takes over from the dice, whatever they say. */
  trait: TraitId | null;
  helps: boolean;
  /** How the dice could land. */
  bands: Band[];
}

/** What the player can work out before choosing. */
export function oddsFor(run: Run, choice: number | null): Odds {
  const { ride, encounter } = run;
  if (!ride || !encounter) return { good: 0, trait: null, helps: false, bands: [] };
  const item = told(encounterById(encounter.id), encounter.conditions);
  const traits = knownTraits(run, ride.driver);
  const special = item.specials?.find((s) => traits.includes(s.trait) && !s.bands && matches(s, choice, null));
  if (special) return { good: special.good ? 1 : 0, trait: special.trait, helps: special.good, bands: [] };

  const conditions = encounter.conditions.map((id) => CONDITIONS[id]);
  const extra = rollSteps(ride, item, choice, traits, conditions).reduce((sum, step) => sum + step.value, 0);
  const extreme = isExtreme(item, traits);
  const three = traits.some((id) => TRAITS[id].bestOfThree);
  const lands: Record<Band, number> = { disaster: 0, rough: 0, fine: 0, brilliant: 0 };
  let all = 0;
  for (let a = 1; a <= 6; a++) {
    for (let b = 1; b <= 6; b++) {
      for (let c = 1; c <= (three ? 6 : 1); c++) {
        const total = three ? a + b + c - Math.min(a, b, c) : a + b;
        all += 1;
        lands[bandOf(total + extra, extreme)] += 1;
      }
    }
  }
  const bands = (Object.keys(lands) as Band[]).filter((band) => lands[band] > 0);
  const good = bands.reduce((sum, band) => sum + (turnsOut(ride, item, choice, band, traits).good ? lands[band] : 0), 0);
  return { good: good / all, trait: null, helps: false, bands };
}

function throwDice(run: Run, ride: Ride, item: Encounter, active: ActiveEncounter): Roll {
  const traits = [...driver(ride.driver).traits, driver(ride.driver).hidden];
  const three = traits.some((id) => TRAITS[id].bestOfThree);
  const dice = Array.from({ length: three ? 3 : 2 }, () => whole(run, 1, 6));
  const kept = dice
    .map((value, index) => ({ value, index }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 2)
    .map((die) => die.index)
    .sort((a, b) => a - b);
  const conditions = active.conditions.map((id) => CONDITIONS[id]);
  const steps = rollSteps(ride, item, active.choice, traits, conditions);
  const total = kept.reduce((sum, i) => sum + (dice[i] as number), 0) + steps.reduce((sum, s) => sum + s.value, 0);
  return { dice, kept, steps, total, band: bandOf(total, isExtreme(item, traits)) };
}

/** Works out what happened, but doesn't apply it: the player still gets to read it, or reroll. */
function settle(run: Run, ride: Ride, active: ActiveEncounter): void {
  const d = driver(ride.driver);
  const item = told(encounterById(active.id), active.conditions);
  const option: Choice | undefined = active.choice === null ? undefined : item.choices?.[active.choice];
  const traits = traitsOf(d);
  const came = turnsOut(ride, item, active.choice, active.roll?.band ?? null, traits.map(({ id }) => id));
  active.because = came.because;
  active.aside = null;
  active.good = came.good;

  const outcome = { ...came.outcome, minutes: (came.outcome.minutes ?? 0) + (option?.minutes ?? 0) };
  outcome.text = fill(outcome.text, d);
  outcome.news = fill(outcome.news, d);
  if (!active.good) {
    const guilty = traits.find((trait) => trait.guilt);
    if (guilty?.guilt && (outcome.refund ?? 0) < 1) {
      outcome.refund = Math.min(1, (outcome.refund ?? 0) + guilty.guilt);
      active.aside = `${d.short} feels awful and gives you a third of it back.`;
      active.because ??= guilty.id;
    }
  }
  const fined = traits.find((trait) => trait.fines);
  if (fined?.fines && (outcome.money ?? 0) < 0 && item.tags.includes('police')) {
    outcome.money = (outcome.money ?? 0) * fined.fines;
    active.aside = `It’s doubled, because of where ${d.short} parks.`;
    active.because ??= fined.id;
  }
  active.outcome = outcome;

  // A hidden trait that just did something isn't hidden any more.
  const hidden = TRAITS[d.hidden];
  const showed = active.because === d.hidden || active.roll?.steps.some((step) => step.label === hidden.name);
  if (showed && !run.known.includes(d.id)) {
    run.known.push(d.id);
    active.revealed = d.hidden;
  }
  active.stage = 'result';
  active.timer = 0;
}

export function canChoose(run: Run, option: Choice): boolean {
  return (option.cost ?? 0) <= run.money;
}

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
  if (!option || !canChoose(run, option)) return;
  active.choice = choice;
  if (option.cost) pay(run, option.costLabel ?? option.label, -option.cost);
  if (option.certain) settle(run, ride, active);
  else roll(run, ride, active);
}

function roll(run: Run, ride: Ride, active: ActiveEncounter): void {
  const item = told(encounterById(active.id), active.conditions);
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
  active.rerolled = true;
  active.outcome = null;
  roll(run, ride, active);
}

export function advanceEncounter(run: Run, seconds: number): void {
  const { ride, encounter: active } = run;
  if (!ride || !active || active.timer <= 0) return;
  active.timer = Math.max(0, active.timer - seconds);
  if (active.timer > 0) return;
  if (active.stage === 'rolling') settle(run, ride, active);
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

  if (active.roll) ride.rolls += 1;
  if (active.rerolled) ride.shouted = true;
  if (active.because === d.hidden && TRAITS[d.hidden].saves) ride.saved = true;
  else if (active.roll?.band === 'disaster' && !active.good) ride.disasters += 1;

  run.highlights.push({
    driver: d.id,
    title: item.title,
    text: outcome.text,
    minutes,
    money,
    good: active.good,
    news: outcome.news,
    encounter: { id: item.id, band: active.roll?.band ?? null, because: active.because, conditions: active.conditions },
  });
  run.encounter = null;

  if (outcome.stranded) {
    const at = junctionAlong(ride.route, ride.done);
    strand(run, at);
    openMarket(run);
    notify(run, `You’re on foot in ${DISTRICTS[nodeAt(at).district].name}. Same deadline.`, 'bad');
    return;
  }
  ride.mood = active.good ? 'good' : 'bad';
  ride.says = pick(run, active.good ? d.good : d.bad);
  run.phase = 'ride';
}
