/**
 * Plays days for the balance check. It changes the game's own data while it plays, to put one driver on their own,
 * and puts it back afterwards. So it runs in a worker, and nothing else should import the game next to it.
 */
import { DRIVERS, driver } from '../../src/content/drivers.ts';
import { PERK_LIST } from '../../src/content/perks.ts';
import { TRAITS } from '../../src/content/traits.ts';
import { perform } from '../../src/game/engine.ts';
import { bank, chaseFor, journeysOn, levelFor, loadoutFor, markedIn, newSave, onBasics, perkChoices, perksOwed, type Save, takePerk, tripsIn } from '../../src/game/progress.ts';
import { pick } from '../../src/game/rng.ts';
import { startRun } from '../../src/game/run.ts';
import { chooseCompany, promisedIn } from '../../src/game/track.ts';
import { CHASE, JOURNEYS, MARKET, OPENS_AT } from '../../src/game/tuning.ts';
import type { CityId, Driver, DriverId, Stars } from '../../src/game/types.ts';
import { play, STYLES, type Style } from '../bot.ts';

/** The one that only sees what a player sees, and reads the cards. */
const HUMAN = STYLES[0] as Style;

export type Job =
  /**
   * Nobody but this driver, or a plain taxi with no traits. `equal` gives them everybody's price and dice.
   * `own` keeps their price, and the dice and fare of `stars`.
   */
  | { kind: 'solo'; id: DriverId | null; city: CityId; how: 'equal' | 'own'; stars: Stars; days: number }
  /** Whole days with everybody about. */
  | { kind: 'day'; city: CityId; days: number; quick: boolean; perks: boolean }
  /** New players, one day after another, until everything's open. */
  | { kind: 'careers'; careers: number; days: number }
  /** What's asked on a new player's first journey. */
  | { kind: 'prices'; days: number };

export interface Solo {
  /** Appointments on time, out of five. */
  kept: number;
  /** Share of all the days that were on time for each journey. */
  journeys: number[];
}
export interface Day {
  finish: number;
  perfect: number;
  /** Share on time at each journey, of those who got that far. */
  onTime: number[];
}
/** The day by which half, and nine in ten, have each thing. */
export type Careers = Record<string, readonly [number, number]>;
/** The middle asking price for each number of stars. */
export type Prices = Record<number, number>;

const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / Math.max(1, values.length);

function solo({ id, city, how, stars, days }: Extract<Job, { kind: 'solo' }>): Solo {
  const everybody = [...DRIVERS];
  const list = DRIVERS as Driver[];
  const found = driver(id ?? 'steve');
  const before = { ...found };
  const written = TRAITS.normal.minutes;
  const market = { memory: MARKET.memory, again: MARKET.again };
  const nights = Object.values(TRAITS).filter((trait) => trait.nightsOnly);
  try {
    if (!id) {
      // A plain taxi does nothing at all, so what Steve's own trait does comes off it.
      delete TRAITS.normal.minutes;
      Object.assign(found, { traits: [], hidden: 'normal', talent: undefined });
    }
    Object.assign(found, how === 'equal' ? { stars: 3, price: 1 } : { stars });
    // Somebody who's the only one there has to be allowed back straight away, and in the morning.
    Object.assign(MARKET, { memory: 0, again: 1 });
    for (const trait of nights) trait.nightsOnly = false;
    list.splice(0, list.length, found);

    let kept = 0;
    const journeys = Array.from({ length: JOURNEYS }, () => 0);
    for (let seed = 1; seed <= days; seed++) {
      const run = startRun({ seed: seed * 7907, city, loadout: loadoutFor(newSave()) });
      play(run, HUMAN);
      run.results.forEach((result, i) => {
        if (!result.onTime) return;
        kept++;
        journeys[i] = (journeys[i] ?? 0) + 1;
      });
    }
    return { kept: kept / days, journeys: journeys.map((n) => n / days) };
  } finally {
    if (written) TRAITS.normal.minutes = written;
    list.splice(0, list.length, ...everybody);
    Object.assign(found, before);
    Object.assign(MARKET, market);
    for (const trait of nights) trait.nightsOnly = true;
  }
}

function day({ city, days, quick, perks }: Extract<Job, { kind: 'day' }>): Day {
  const save: Save = perks ? { ...newSave(), allOpen: true, perks: Object.fromEntries(PERK_LIST.map((perk) => [perk.id, perk.ranks])) } : newSave();
  const basics = city === 'normal' && onBasics(save);
  const runs = Array.from({ length: days }, (_, i) => {
    const seed = i + 1;
    // The inspector's about as often as he would be for one person playing every day.
    const chase = !quick && seed % CHASE.every[0] === 0 ? { chase: { again: seed % 2 === 0 } } : {};
    const run = startRun({ seed: seed * 7907, city, loadout: loadoutFor(save, quick), known: save.known, basics, quick, ...chase });
    play(run, HUMAN);
    return run;
  });
  const length = runs[0]?.journeys ?? (quick ? 2 : JOURNEYS);
  return {
    finish: mean(runs.map((run) => (run.ending === 'complete' ? 1 : 0))),
    perfect: mean(runs.map((run) => (run.results.filter((result) => result.onTime).length === length ? 1 : 0))),
    onTime: Array.from({ length }, (_, i) => mean(runs.flatMap((run) => (run.results[i] ? [run.results[i].onTime ? 1 : 0] : [])))),
  };
}

function careers({ careers: many, days }: Extract<Job, { kind: 'careers' }>): Careers {
  const opens: [string, number][] = [
    ['drivers', OPENS_AT.everyone],
    ...Object.entries(OPENS_AT.cities).filter(([, level]) => level > 1),
  ];
  const all = Array.from({ length: many }, (_, career) => {
    let save = newSave();
    const levels: number[] = [];
    for (let day = 1; day <= days; day++) {
      const { known, met, heard } = save;
      const run = startRun({ seed: career * 1000 + day, city: 'normal', loadout: loadoutFor(save), known, met, heard, trips: tripsIn(save), shown: save.shown, journeys: journeysOn(save), firstDay: day === 1, basics: onBasics(save), ...chaseFor(save, markedIn(save) ?? 'normal'), promised: promisedIn(save, 'normal') });
      play(run, HUMAN);
      save = bank(save, run);
      if (save.wanted[0]) save = chooseCompany(save, pick({ rng: career * 1000 + day }, save.wanted));
      while (perksOwed(save) > 0) save = takePerk(save, (perkChoices(save)[0] as { id: Parameters<typeof takePerk>[1] }).id);
      levels.push(levelFor(save.points).number);
    }
    return levels;
  });
  return Object.fromEntries(
    opens.map(([name, level]) => {
      const after = all.map((levels) => levels.findIndex((each) => each >= level) + 1 || Infinity).sort((a, b) => a - b);
      return [name, [after[Math.floor(after.length / 2)] ?? Infinity, after[Math.floor(after.length * 0.9)] ?? Infinity] as const];
    }),
  );
}

function prices({ days }: Extract<Job, { kind: 'prices' }>): Prices {
  const asks: Record<number, number[]> = {};
  for (let seed = 1; seed <= days; seed++) {
    const run = startRun({ seed: seed * 7907, city: 'normal', loadout: loadoutFor(newSave()), basics: true });
    perform(run, { type: 'start' });
    for (const offer of run.market.slots) if (offer) (asks[driver(offer.driver).stars] ??= []).push(offer.ask);
  }
  return Object.fromEntries(Object.entries(asks).map(([stars, list]) => [stars, list.sort((a, b) => a - b)[Math.floor(list.length / 2)] ?? 0]));
}

export function measure(job: Job): Solo | Day | Careers | Prices {
  switch (job.kind) {
    case 'solo':
      return solo(job);
    case 'day':
      return day(job);
    case 'careers':
      return careers(job);
    case 'prices':
      return prices(job);
  }
}
