import { loadoutFor, newSave, type Save } from '../src/game/progress.ts';
import { startRun, type StartOptions } from '../src/game/run.ts';
import { advance, perform } from '../src/game/engine.ts';
import { levelCost } from '../src/game/tuning.ts';
import { CONDITIONS } from '../src/content/conditions.ts';
import type { ConditionId, DriverId, Encounter, Outcome, Run } from '../src/game/types.ts';

/** Every way an encounter can go. */
export const outcomesOf = (item: Encounter): Outcome[] => [
  ...Object.values(item.outcomes),
  ...(item.choices ?? []).flatMap((choice) => [
    ...(choice.certain ? [choice.certain] : []),
    ...Object.values(choice.outcomes ?? {}),
  ]),
  ...(item.variants ?? []).flatMap((variant) => Object.values(variant.outcomes ?? {})),
  ...(item.specials ?? []).map((special) => special.outcome),
];

/** Somebody new who's got as far as this level, and not a point further. */
export const at = (level: number): Save => ({ ...newSave(), points: Array.from({ length: level - 1 }, (_, i) => levelCost(i + 1)).reduce((sum, cost) => sum + cost, 0) });

export const newRun = (options: Partial<StartOptions> = {}): Run =>
  startRun({ seed: 1, loadout: loadoutFor(newSave()), firstDay: true, ...options });

/** A run with the market open, and the clock going. They've had a look round. */
export function booking(options: Partial<StartOptions> = {}): Run {
  const run = newRun(options);
  perform(run, { type: 'start' });
  run.market.held = false;
  return run;
}

/** Puts a driver at the kerb and gets them to accept, whatever they think of the money. They're on their way. */
export function called(driver: DriverId, options: Partial<StartOptions> = {}): Run {
  const run = booking(options);
  const offer = run.market.slots.find((item) => item !== null);
  if (!offer) throw new Error('Nobody about');
  offer.driver = driver;
  perform(run, { type: 'select', key: offer.key });
  perform(run, { type: 'offer' });
  if (run.market.bid) run.market.bid.chance = 1;
  until(run, () => run.phase === 'pickup');
  if (run.ride) run.ride.pickup.cancelAt = null;
  return run;
}

/** The same, once the player's in the car. Anybody waiting to be told what to do gets told not to bother. */
export function riding(driver: DriverId, options: Partial<StartOptions> = {}): Run {
  const run = called(driver, options);
  if (run.ride?.asking) run.ride.asking = false;
  until(run, () => run.phase === 'ride');
  return run;
}

/** The nth day that begins with a real choice of way, because of this. */
export function fork(nth = 1, because: ConditionId = 'pigeons'): Run {
  let found = 0;
  for (let seed = 1; seed < 1000; seed++) {
    const run = newRun({ seed, city: CONDITIONS[because].city, conditions: [because], firstDay: false });
    if (run.journey.event && ++found === nth) return run;
  }
  throw new Error(`No choice of way because of ${because}`);
}

/** Starts one particular encounter now. */
export function meet(run: Run, id: string, conditions: Run['conditions'][number]['id'][] = []): void {
  run.phase = 'encounter';
  run.encounter = {
    id,
    stage: 'setup',
    timer: 0,
    says: '',
    choice: null,
    roll: null,
    outcome: null,
    because: null,
    good: true,
    rerolled: false,
    aside: null,
    revealed: null,
    conditions,
  };
}

export function until(run: Run, done: () => boolean, limit = 5000): void {
  for (let i = 0; i < limit; i++) {
    if (done()) return;
    advance(run, 0.1);
  }
  throw new Error(`Still waiting in ${run.phase}`);
}
