import { driver } from '../content/drivers.ts';
import { encounter as encounterById } from '../content/encounters.ts';
import { FORMS, MOVES, OWING, POWERS } from '../content/powers.ts';
import { TRAITS } from '../content/traits.ts';
import { benefitsFrom } from './companies.ts';
import { knownTraits, knowsTalent, traitIdsOf } from './familiar.ts';
import { titlesOf } from './perks.ts';
import { pick } from './rng.ts';
import { notify, passMinutes, pay } from './run.ts';
import type { ActiveEncounter, Debt, DriverId, Effects, Form, FormId, JourneyResult, Meter, Move, MoveId, MoveTime, Owing, Parting, Ride, Run, Tag, TraitId } from './types.ts';

/**
 * What a driver's doing besides driving. Traits, whatever they've turned into, deals, debts, what the
 * player's got to their own name and what the driver's company does for them all have the same kinds of
 * `Effects`, and `atWork` puts them in one list for the rules to add up.
 */

/** One thing at work on a ride. */
export interface Source extends Effects {
  name: string;
  /** The trait it is, if it is one. */
  is: TraitId | null;
  /** The trait it's down to. A debt isn't down to anybody here, and nor is a perk or a company. */
  trait: TraitId | null;
}

/** Whether they've been helped out of a disaster by somebody who's made them slow down. */
const isSlowed = ({ driver: id, saved }: Powered): boolean => saved === true && traitIdsOf(driver(id)).some((trait) => TRAITS[trait].saves?.slows);

/** Uses up whatever saves them from their first disaster. If that slows them down, the rest of the road takes longer. */
export function useSaver(ride: Ride): void {
  ride.saved = true;
  if (isSlowed(ride)) ride.left /= traitIdsOf(driver(ride.driver)).reduce((all, id) => all * Math.min(1, TRAITS[id].drive ?? 1), 1);
}

/** Everything that counts right now. `all` includes whatever the player hasn't found out about them. */
export function atWork(run: Run, ride: Powered, all = true): Source[] {
  const d = driver(ride.driver);
  // What they're good at takes a lot longer to come out than one lucky throw. Until then there's just something about them.
  const nameOf = (id: TraitId) => (id === d.talent && !knowsTalent(run, d.id) ? 'Something' : TRAITS[id].name);
  const slowed = isSlowed(ride);
  return [
    ...(all ? traitIdsOf(d) : knownTraits(run, d)).map((id) => ({ ...TRAITS[id], ...(slowed && { drive: Math.max(1, TRAITS[id].drive ?? 1) }), name: nameOf(id), is: id, trait: id })),
    ...formsOf(run, ride).map((form) => ({ ...form, is: null })),
    ...(ride.boosts ?? []).map(({ move, effects }) => ({ ...effects, name: MOVES[move].label, is: null, trait: MOVES[move].trait })),
    ...(run.debts ?? []).flatMap(debtAsSource),
    ...[...titlesOf(run.loadout), ...benefitsFrom(run.loadout, d.id)].map((item) => ({ ...item, is: null, trait: null })),
  ];
}

function debtAsSource({ to, count }: Debt): Source[] {
  const owing = OWING[to];
  if (!owing) return [];
  const { always = 0 } = owing.when ?? {};
  return [{ ...owing, is: null, trait: null, when: { ...owing.when, always: always * count } }];
}

/** Whether something that's for certain tags, or for all of them, is for this. */
export const covers = (what: readonly Tag[] | true | undefined, tags: readonly Tag[]): boolean =>
  what === true || (what?.some((tag) => tags.includes(tag)) ?? false);

/** Whether dice like these set the car on fire. It's the dice by themselves, before anything's added. */
export const catchesFire = (work: readonly Source[], dice: readonly number[]): boolean =>
  work.some(({ overheats }) => overheats !== undefined && dice.reduce((sum, die) => sum + die, 0) > overheats);

/* Meters and forms */

/** The part of a ride that says what state the driver's in. */
export type Powered = Pick<Ride, 'driver' | 'gauge' | 'forms' | 'boosts'> & Partial<Pick<Ride, 'saved'>>;

const debtTo = (run: Run, to: DriverId): Debt | undefined => run.debts?.find((debt) => debt.to === to);

/** What the meter says. Null for a driver without one. */
export function gaugeOf(run: Run, ride: Powered): number | null {
  const meter = POWERS[ride.driver]?.meter;
  if (!meter) return null;
  if (meter.owed) return Math.min(meter.most, debtTo(run, ride.driver)?.count ?? 0);
  // A ride from before the gauge got shorter can have more on it than there's room for.
  return Math.min(meter.most, ride.gauge ?? meter.start);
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

/** Whether it's something you couldn't miss. */
export const isTurn = ({ report }: Form): boolean => report !== undefined;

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
  remember(run, ride);
  change();
  remember(run, ride);
  ride.left *= speed() / before;
}

/** Keeps a note of whatever they are now, if you couldn't miss it. */
function remember(run: Run, ride: Ride): void {
  const now = formsOf(run, ride).filter((form) => isTurn(form) && !ride.been?.includes(form.id));
  if (now.length > 0) ride.been = [...(ride.been ?? []), ...now.map(({ id }) => id)];
}

/** How they are as you get out, and what they've been. */
function partingWith(run: Run, ride: Ride): Parting {
  const forms = formsOf(run, ride);
  // The further down the list in `content/powers.ts`, the more of it there is.
  const most = Object.keys(FORMS).findLast((id) => ride.been?.includes(id as FormId)) as FormId | undefined;
  const turned = forms.findLast(isTurn)?.id ?? most;
  return { driver: ride.driver, forms: forms.map(({ id }) => id), ...(turned ? { turned } : {}) };
}

/** How somebody was when you got out. It's the last time, if you had them twice. */
export const partedFrom = ({ partings }: JourneyResult, id: DriverId): Parting | undefined => partings?.findLast(({ driver }) => driver === id);

/** What a meter's made of somebody since the last time, if that isn't how they'd usually turn up. */
export function leftAs(run: Run, id: DriverId): Form | null {
  const meter = POWERS[id]?.meter;
  const gauge = run.gauges?.[id];
  if (!meter?.keeps || gauge === undefined) return null;
  const state = stateOf(run, { driver: id, gauge });
  return state === stateOf(run, { driver: id, gauge: meter.start }) ? null : state;
}

/** How an encounter went, as far as the meter's concerned. */
type Went = Pick<ActiveEncounter, 'good' | 'went' | 'outcome'> & Partial<Pick<ActiveEncounter, 'roll'>> & { rolled: boolean };

/** How far a stop that went like this moves the meter. Null for a driver without one, or with one that's a debt. */
export function meterMove(run: Run, ride: Ride, { good, went, outcome, rolled, roll }: Went): number | null {
  const meter = POWERS[ride.driver]?.meter;
  if (!meter || meter.owed) return null;
  const { adds = {}, most, undiced } = meter;
  const gauge = gaugeOf(run, ride) ?? 0;
  if (rolled && formsOf(run, ride).some(({ spends }) => spends)) return -gauge;
  // A trip is the only thing that fills this one.
  if (roll?.tripped) return most - gauge;
  // Nothing else fills a fire.
  if (roll && catchesFire(atWork(run, ride), roll.dice)) return most - gauge;
  // Strawbarry burns it, and so on. That's for the stop they've just had, so it goes by what they were in it.
  let by = (adds.stop ?? 0) + (outcome?.meter ?? 0) + formsOf(run, ride).reduce((sum, form) => sum + (form.meter ?? 0), 0);
  if (rolled || undiced) by += (good ? adds.good : adds.bad) ?? 0;
  if (rolled) {
    if (went === 'brilliant' && good) by += adds.brilliant ?? 0;
    if (went === 'disaster' && !good) by += adds.disaster ?? 0;
  }
  return Math.max(0, Math.min(most, gauge + by)) - gauge;
}

/** What an encounter does to the meter and to whatever's been paid for, once it's over. */
export function takeStock(run: Run, ride: Ride): void {
  const { encounter } = run;
  if (!encounter) return;
  const { good, roll } = encounter;
  const by = meterMove(run, ride, { ...encounter, rolled: roll !== null });
  if (roll) {
    ride.last = good ? 'good' : 'bad';
    if (ride.boosts) ride.boosts = ride.boosts.map((boost) => ({ ...boost, rolls: boost.rolls - 1 })).filter((boost) => boost.rolls > 0);
  }
  if (by) turn(run, ride, by);
}

/** The ride as it'll be when they carry on. While they're reading what happened, nothing's moved yet. */
export function afterwards(run: Run, ride: Ride): Ride {
  if (run.encounter?.stage !== 'result') return ride;
  const after = { ...ride };
  takeStock(run, after);
  return after;
}

/** The ride's over, and the meter's left where it is. Bills are for arriving, so nobody pays one from a hard shoulder. */
export function partWays(run: Run, ride: Ride, arrived: boolean): void {
  if (arrived) for (const { label, amount } of ride.bills ?? []) pay(run, label, amount);
  if (POWERS[ride.driver]) {
    remember(run, ride);
    run.partings = [...(run.partings ?? []), partingWith(run, ride)];
  }
  if (POWERS[ride.driver]?.meter?.keeps && ride.gauge !== undefined) run.gauges = { ...run.gauges, [ride.driver]: ride.gauge };
}

/* Moves */

/** Something that goes up or down, for the button. */
export interface Change {
  of: 'money' | 'minutes' | 'meter';
  amount: number;
  /** What the meter's called. */
  name?: string;
  /** Money that isn't due yet. */
  due?: 'arrival' | 'later';
}

export interface Offered {
  move: Move;
  /** Everything it'll do to the player's money, time and meter, sorted into good news and bad. */
  gains: Change[];
  costs: Change[];
  /** What comes with owing somebody. */
  smallPrint: string | null;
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
  if (encounter.stage !== 'result') return null;
  if (!encounter.good) return 'bad';
  return encounter.roll && encounter.went === 'fine' ? 'fine' : null;
}

/** What owing somebody this many times over costs: all of it to settle, and off every roll in their cab and in anybody else's. */
export function owedFor(owing: Owing, count: number): { count: number; pay: number; theirs: number; others: number } {
  const others = -(owing.when?.always ?? 0) * count;
  const reached = POWERS[owing.to]?.meter?.forms.findLast(({ from }) => count >= from);
  const pay = Array.from({ length: count }, (_, i) => nextOwed(owing, i)).reduce((sum, amount) => sum + amount, 0);
  return { count, pay, theirs: others - ((reached && FORMS[reached.form].when?.always) ?? 0), others };
}

/** What owing somebody does, with the numbers filled in. */
export function owingSays(owing: Owing, count: number): string {
  const { theirs, others } = owedFor(owing, count);
  return owing.does.replace('{n}', `${others}`).replace('{theirs}', `${theirs}`);
}

/** What the next one of these would add to the debt. */
const nextOwed = ({ first, more }: Owing, count: number): number => first + more * count;

/** Whether all it does is move the meter, when the meter's gone as far that way as it can. Nobody should pay for that. */
function pointless(move: Move, meter: Meter, gauge: number, late: boolean): boolean {
  const { form, boost, surprises, rescues, again, owes } = move;
  const by = meterChange(move, late);
  if (by === 0 || form || boost || surprises || rescues || again || owes) return false;
  return gauge === (by > 0 ? meter.most : 0);
}

const meterChange = (move: Move, late: boolean): number => (late ? move.late?.meter : undefined) ?? move.meter ?? 0;

/** What the player can ask of this driver, with what it costs. */
export function movesNow(run: Run): Offered[] {
  const { ride, encounter } = run;
  const time = timeFor(run);
  if (!ride || !time) return [];
  const { meter, moves } = POWERS[ride.driver] ?? { moves: [] };
  const owing = OWING[ride.driver];
  const owed = debtTo(run, ride.driver)?.count ?? 0;
  const tags = encounter ? encounterById(encounter.id).tags : [];
  const gauge = gaugeOf(run, ride) ?? 0;
  const late = time !== 'start';

  return moves.flatMap((id): Offered[] => {
    const move = MOVES[id];
    const used = ride.moves?.filter((made) => made === id).length ?? 0;
    if (!move.at.includes(time) || used >= (move.limit ?? Infinity)) return [];
    if (gauge < ((late ? move.late?.from : undefined) ?? move.from ?? 0)) return [];
    if (move.form && ride.forms?.includes(move.form)) return [];
    // Nobody should pay for something there's nothing left to use it on.
    if (time === 'road' && ride.stops.length === 0 && !move.form) return [];
    if (move.owes && (!owing || owed >= owing.most)) return [];
    if (time === 'bad' && !encounter?.roll) return [];
    if (move.rescues?.tags && !covers(move.rescues.tags, tags)) return [];
    if (move.again && encounter?.rerolled) return [];

    const costs: Change[] = [];
    const gains: Change[] = [];
    if (move.price) costs.push({ of: 'money', amount: -move.price });
    if (move.bill) costs.push({ of: 'money', amount: -move.bill.money, due: 'arrival' });
    if (move.owes && owing) costs.push({ of: 'money', amount: -nextOwed(owing, owed), due: 'later' });
    if (move.minutes) costs.push({ of: 'minutes', amount: -move.minutes });
    if (meter && !meter.owed) {
      const amount = Math.max(0, Math.min(meter.most, gauge + meterChange(move, late))) - gauge;
      const welcome = amount > 0 === (meter.better === 'up');
      if (amount !== 0) (welcome ? gains : costs).push({ of: 'meter', amount, name: meter.name });
    }
    const broke = (move.price ?? 0) > run.money ? `You haven’t got ƒ${move.price}` : null;
    const why = broke ?? (meter && pointless(move, meter, gauge, late) ? `${meter.name}’s already ${gauge === meter.most ? 'full' : 'at 0'}` : null);
    return [{ move, gains, costs, smallPrint: move.owes && owing ? owingSays(owing, owed + 1) : null, why }];
  });
}

/** Whether they'd have something to offer if this one went badly. */
export function pleads(run: Run, ride: Ride): boolean {
  const { encounter } = run;
  const { moves = [] } = POWERS[ride.driver] ?? {};
  if (!encounter) return false;
  const { tags } = encounterById(encounter.id);
  return moves.some((id) => {
    const { at, limit = Infinity, rescues } = MOVES[id];
    const used = ride.moves?.filter((made) => made === id).length ?? 0;
    return at.includes('bad') && used < limit && (!rescues?.tags || covers(rescues.tags, tags));
  });
}

/** Everything about a move that isn't to do with the dice, and what gets said about it. The rest is `makeMove` in ride.ts. */
export function useMove(run: Run, ride: Ride, move: Move): string {
  const late = !ride.asking;
  const d = driver(ride.driver);
  if (move.price) pay(run, `${move.label}, for ${d.short}`, -move.price);
  if (move.bill) bill(ride, move.bill.label, -move.bill.money);
  delay(run, ride, move.minutes ?? 0);
  changing(run, ride, () => {
    if (move.owes) owe(run, ride.driver);
    turn(run, ride, meterChange(move, late));
    if (move.form) ride.forms = [...(move.also ? (ride.forms ?? []) : []), move.form];
    if (move.boost) boost(ride, move.id, move.boost.effects, move.boost.rolls, move.boost.form);
  });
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
  const owing = OWING[to];
  if (!owing) return;
  const debt = debtTo(run, to);
  if (debt) {
    debt.amount += nextOwed(owing, debt.count);
    debt.count += 1;
  } else run.debts = [...(run.debts ?? []), { to, amount: nextOwed(owing, 0), count: 1, since: run.index }];
}

/** Clears what the player owes somebody, with or without the money changing hands. */
export function settleDebt(run: Run, to: DriverId): void {
  run.debts = (run.debts ?? []).filter((debt) => debt.to !== to);
}

export function repay(run: Run, to: DriverId): void {
  const debt = debtTo(run, to);
  if (!debt) return;
  if (debt.amount > run.money) {
    notify(run, `That’s ƒ${debt.amount}. You’ve got ƒ${run.money}.`, 'bad');
    return;
  }
  run.notice = null;
  pay(run, OWING[to]?.name ?? 'A debt', -debt.amount);
  settleDebt(run, to);
}
