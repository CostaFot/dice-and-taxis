import { driver } from '../content/drivers.ts';
import { encounter as encounterById } from '../content/encounters.ts';
import { FORMS, MOVES, OWING, POWERS } from '../content/powers.ts';
import { TRAITS } from '../content/traits.ts';
import { pick } from './rng.ts';
import { passMinutes, pay } from './run.ts';
import type { Debt, DriverId, Effects, Form, FormId, Move, MoveId, MoveTime, Ride, Run, Tag, TraitId } from './types.ts';

/**
 * What a driver's doing besides driving. Traits, whatever they've turned into, deals and debts all
 * have the same kinds of `Effects`, and `atWork` puts them in one list for the rules to add up.
 */

/** One thing at work on a ride, and the trait it's down to. A debt isn't down to anybody here. */
export interface Source extends Effects {
  id: string;
  name: string;
  trait: TraitId | null;
}

/** Everything that counts right now. `all` includes a hidden trait the player hasn't found out. */
export function atWork(run: Run, ride: Ride, all = true): Source[] {
  const d = driver(ride.driver);
  const traits = all || run.known.includes(d.id) ? [...d.traits, d.hidden] : [...d.traits];
  return [
    ...traits.map((id) => ({ ...TRAITS[id], trait: id })),
    ...formsOf(run, ride),
    ...(ride.boosts ?? []).map(({ move, effects }) => ({ ...effects, id: move, name: MOVES[move].label, trait: MOVES[move].trait })),
    ...(run.debts ?? []).flatMap(debtAsSource),
  ];
}

function debtAsSource({ to, count }: Debt): Source[] {
  const owing = OWING[to];
  if (!owing) return [];
  const { always = 0 } = owing.when ?? {};
  return [{ ...owing, id: to, trait: null, when: { ...owing.when, always: always * count } }];
}

/** Whether something that's for certain tags, or for all of them, is for this. */
export const covers = (what: readonly Tag[] | true | undefined, tags: readonly Tag[]): boolean =>
  what === true || (what?.some((tag) => tags.includes(tag)) ?? false);

/* Meters and forms */

/** The part of a ride that says what state the driver's in. */
type Powered = Pick<Ride, 'driver' | 'gauge' | 'forms' | 'boosts'>;

const debtTo = (run: Run, to: DriverId): Debt | undefined => run.debts?.find((debt) => debt.to === to);

/** What the meter says. Null for a driver without one. */
export function gaugeOf(run: Run, ride: Powered): number | null {
  const meter = POWERS[ride.driver]?.meter;
  if (!meter) return null;
  if (meter.owed) return Math.min(meter.most, debtTo(run, ride.driver)?.count ?? 0);
  return ride.gauge ?? meter.start;
}

/** What the meter's made of them, if anything. Some moves take over from it while they last. */
export function stateOf(run: Run, ride: Powered): Form | null {
  const boosted = ride.boosts?.findLast((boost) => boost.form)?.form;
  if (boosted) return FORMS[boosted];
  const gauge = gaugeOf(run, ride) ?? 0;
  const reached = POWERS[ride.driver]?.meter?.forms.findLast(({ from }) => gauge >= from);
  return reached ? FORMS[reached.form] : null;
}

export function formsOf(run: Run, ride: Powered): Form[] {
  const state = stateOf(run, ride);
  return [...(state ? [state] : []), ...(ride.forms ?? []).map((id) => FORMS[id])];
}

/** What to draw. The last thing the player asked for comes before anything they got to by themselves. */
export const lookOf = (run: Run, ride: Powered): FormId | null => ride.forms?.at(-1) ?? stateOf(run, ride)?.id ?? null;

/** How a driver starts a ride: where the meter is, and what they've come as. */
export function atFirst(run: Run, id: DriverId): Pick<Ride, 'gauge' | 'forms' | 'asking'> {
  const power = POWERS[id];
  if (!power) return {};
  const { meter, form, asks } = power;
  return {
    ...(meter && !meter.owed ? { gauge: (meter.keeps ? run.gauges?.[id] : undefined) ?? meter.start } : {}),
    ...(form ? { forms: [form] } : {}),
    ...(asks ? { asking: true } : {}),
  };
}

/** What they'd turn up as, for anybody who hasn't booked them yet. */
export function formsAtFirst(run: Run, id: DriverId): Form[] {
  if (!POWERS[id]) return [];
  return formsOf(run, { driver: id, ...atFirst(run, id) });
}

function turn(run: Run, ride: Ride, by: number): void {
  const meter = POWERS[ride.driver]?.meter;
  if (!meter || meter.owed) return;
  ride.gauge = Math.max(0, Math.min(meter.most, (gaugeOf(run, ride) ?? 0) + by));
}

/** Changes something about the driver, and what's left of the road goes by at whatever speed that makes it. */
export function changing(run: Run, ride: Ride, change: () => void): void {
  const speed = () => formsOf(run, ride).reduce((all, form) => all * (form.drive ?? 1), 1);
  const before = speed();
  change();
  ride.left *= speed() / before;
}

/** What an encounter does to the meter, once it's over. */
export function takeStock(run: Run, ride: Ride): void {
  const { encounter } = run;
  const { adds = {} } = POWERS[ride.driver]?.meter ?? {};
  if (!encounter) return;
  const { good, went, roll } = encounter;
  // Mega Barry burns it, and so on. That's for the stop they've just had, so it goes by what they were in it.
  let by = (adds.stop ?? 0) + formsOf(run, ride).reduce((sum, form) => sum + (form.meter ?? 0), 0);
  if (roll) {
    by += (good ? adds.good : adds.bad) ?? 0;
    if (went === 'brilliant' && good) by += adds.brilliant ?? 0;
    if (went === 'disaster' && !good) by += adds.disaster ?? 0;
    ride.last = good ? 'good' : 'bad';
    if (ride.boosts) ride.boosts = ride.boosts.map((boost) => ({ ...boost, rolls: boost.rolls - 1 })).filter((boost) => boost.rolls > 0);
  }
  turn(run, ride, by);
}

/** The ride's over, one way or another. Bills are paid, and the meter's left where it is. */
export function partWays(run: Run, ride: Ride): void {
  for (const { label, amount } of ride.bills ?? []) pay(run, label, -amount);
  ride.bills = [];
  if (POWERS[ride.driver]?.meter?.keeps && ride.gauge !== undefined) run.gauges = { ...run.gauges, [ride.driver]: ride.gauge };
}

/* Moves */

export interface Offered {
  move: Move;
  costs: string;
  /** Already doing it. */
  on: boolean;
  /** Why not, when it can't be done. */
  why: string | null;
}

/** Which moves make sense right now. */
function timeFor(run: Run): MoveTime | null {
  const { ride, encounter } = run;
  if (!ride) return null;
  if (run.phase === 'pickup') return ride.asking ? 'start' : null;
  if (run.phase === 'ride') return 'road';
  if (run.phase !== 'encounter' || !encounter) return null;
  if (encounter.stage === 'setup') return 'setup';
  return encounter.stage === 'result' && !encounter.good ? 'bad' : null;
}

const nextOwed = (run: Run, to: DriverId): number => {
  const owing = OWING[to];
  return owing ? owing.first + owing.more * (debtTo(run, to)?.count ?? 0) : 0;
};

/** The small print. A wish costs more the more of them there are, so that one's worked out. */
function costsOf(run: Run, ride: Ride, move: Move, late: boolean): string {
  if (!move.owes) return late && move.late ? move.late.costs : move.costs;
  return `You’ll owe ƒ${nextOwed(run, ride.driver)}. ${OWING[ride.driver]?.does ?? ''}`;
}

/** What the player can ask of this driver, with what it costs. */
export function movesNow(run: Run): Offered[] {
  const { ride, encounter } = run;
  const time = timeFor(run);
  if (!ride || !time) return [];
  const tags = encounter ? encounterById(encounter.id).tags : [];
  const gauge = gaugeOf(run, ride) ?? 0;
  const late = time !== 'start';
  return (POWERS[ride.driver]?.moves ?? []).flatMap((id): Offered[] => {
    const move = MOVES[id];
    const on = move.form !== undefined && (ride.forms ?? []).includes(move.form);
    const from = (late ? move.late?.from : undefined) ?? move.from ?? 0;
    const used = ride.moves?.filter((made) => made === id).length ?? 0;
    if (!move.at.includes(time) || used >= (move.limit ?? Infinity)) return [];
    if (!on && gauge < from) return [];
    if (time === 'bad' && !encounter?.roll) return [];
    if (move.rescues?.tags && !covers(move.rescues.tags, tags)) return [];
    if (move.again && encounter?.rerolled) return [];
    const why = (move.price ?? 0) > run.money ? `You haven’t got ƒ${move.price}` : null;
    return [{ move, costs: costsOf(run, ride, move, late), on, why }];
  });
}

/** Everything about a move that isn't to do with the dice, and what gets said about it. The rest is `makeMove` in ride.ts. */
export function useMove(run: Run, ride: Ride, { move }: Offered): string {
  const late = !ride.asking;
  const d = driver(ride.driver);
  if (move.price) pay(run, `${move.label}, for ${d.short}`, -move.price);
  if (move.bill) bill(ride, move.bill.label, move.bill.money);
  if (move.owes) owe(run, ride.driver);
  delay(run, ride, move.minutes ?? 0);
  changing(run, ride, () => {
    turn(run, ride, (late ? move.late?.meter : undefined) ?? move.meter ?? 0);
    if (move.form) ride.forms = [...(move.also ? (ride.forms ?? []) : []), move.form];
  });
  if (move.boost) boost(ride, move.id, move.boost.effects, move.boost.rolls, move.boost.form);
  ride.moves = [...(ride.moves ?? []), move.id];
  if (ride.asking) ride.asking = false;

  if (!move.surprises) return move.says;
  const found = pick(run, move.surprises);
  delay(run, ride, found.minutes ?? 0);
  if (found.money) pay(run, `Found by ${d.short}`, found.money);
  if (found.boost) boost(ride, move.id, found.boost, 1);
  return found.says;
}

const bill = (ride: Ride, label: string, amount: number): void => {
  ride.bills ??= [];
  const line = ride.bills.find((entry) => entry.label === label);
  if (line) line.amount += amount;
  else ride.bills.push({ label, amount });
};

/** A second helping of the same thing goes on top of the first, so there's one number to read. */
function boost(ride: Ride, move: MoveId, effects: Effects, rolls: number, form?: FormId): void {
  const others = (ride.boosts ?? []).filter((each) => each.move !== move);
  const same = ride.boosts?.find((each) => each.move === move);
  const always = (same?.effects.when?.always ?? 0) + (effects.when?.always ?? 0);
  const both: Effects = { ...same?.effects, ...effects, ...(always ? { when: { always } } : {}) };
  ride.boosts = [...others, { move, rolls, effects: both, ...(form ? { form } : {}) }];
}

/** Minutes on the road ahead, or off it. There's always a bit of it left. */
function delay(run: Run, ride: Ride, minutes: number): void {
  if (minutes > 0) passMinutes(run, minutes);
  else if (minutes < 0) ride.left = Math.max(0.4, ride.left + minutes);
}

/* Debts */

export function owe(run: Run, to: DriverId): void {
  const amount = nextOwed(run, to);
  const debt = debtTo(run, to);
  if (debt) {
    debt.amount += amount;
    debt.count += 1;
  } else run.debts = [...(run.debts ?? []), { to, amount, count: 1, since: run.index }];
}

/** Clears what the player owes somebody, with or without the money changing hands. */
export function settleDebt(run: Run, to: DriverId): void {
  run.debts = (run.debts ?? []).filter((debt) => debt.to !== to);
}

export function repay(run: Run, to: DriverId): void {
  const debt = debtTo(run, to);
  if (!debt || debt.amount > run.money) return;
  pay(run, OWING[to]?.name ?? 'A debt', -debt.amount);
  settleDebt(run, to);
}
