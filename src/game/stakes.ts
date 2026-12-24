import { encounter as encounterById } from '../content/encounters.ts';
import { TRAITS } from '../content/traits.ts';
import { knownTraits, oddsFor, told, turnsOut } from './ride.ts';
import type { Ride, Run } from './types.ts';

/** The least and the most it could be. */
export type Range = readonly [number, number];

/** What's at stake one way or the other. */
export interface Stake {
  /** Above zero is time lost. */
  minutes: Range;
  /** Above zero is money in, with whatever comes off the fare. */
  money: Range;
  /** Whether it can leave you at the side of the road. */
  onFoot: 'never' | 'maybe' | 'surely';
}

export interface Stakes {
  /** What the option costs before anything's happened. */
  first: { minutes: number; money: number };
  /** If it goes well, and if it doesn't. Null when it can't. */
  well: Stake | null;
  badly: Stake | null;
}

interface Way {
  good: boolean;
  minutes: number;
  money: number;
  stranded: boolean;
}

const rangeOf = (amounts: readonly number[]): Range => (amounts.length > 0 ? [Math.min(...amounts), Math.max(...amounts)] : [0, 0]);

function stakeOf(ways: readonly Way[]): Stake | null {
  if (ways.length === 0) return null;
  // Being put out of the car isn't an amount of anything, so it's said apart.
  const riding = ways.filter(({ stranded }) => !stranded);
  return {
    minutes: rangeOf(riding.map(({ minutes }) => minutes)),
    money: rangeOf(riding.map(({ money }) => money)),
    onFoot: riding.length === ways.length ? 'never' : riding.length > 0 ? 'maybe' : 'surely',
  };
}

/** What a share of the fare comes to, going by what's left of it. */
const back = (ride: Ride, share: number): number => Math.min(Math.round(ride.fare * share), ride.fare - ride.refunded);

/**
 * What an option can do to the player's time and money, as far as they can know. It reads the same
 * outcomes the dice pick from, so what a button says is what can happen.
 */
export function stakesFor(run: Run, choice: number | null): Stakes | null {
  const { ride, encounter } = run;
  if (!ride || !encounter) return null;
  const item = told(encounterById(encounter.id), encounter.conditions);
  const option = choice === null ? undefined : item.choices?.[choice];
  const traits = knownTraits(run, ride.driver);
  const { trait, bands } = oddsFor(run, choice);
  const ways = (option?.certain || trait ? [null] : bands).map((band): Way => {
    const { outcome, good } = turnsOut(ride, item, choice, band, traits);
    let { minutes = 0, money = 0, refund = 0, stranded = false } = outcome;
    for (const id of traits) {
      const { guilt = 0, fines = 1 } = TRAITS[id];
      if (!good && refund < 1) refund = Math.min(1, refund + guilt);
      if (money < 0 && item.tags.includes('police')) money *= fines;
    }
    return { good, minutes, money: money + back(ride, refund), stranded };
  });
  return {
    first: { minutes: option?.minutes ?? 0, money: -(option?.cost ?? 0) },
    well: stakeOf(ways.filter(({ good }) => good)),
    badly: stakeOf(ways.filter(({ good }) => !good)),
  };
}

/** Whether a trait the player knows about settles it whatever they press, which leaves nothing to choose. */
export function isForegone(run: Run): boolean {
  const { ride, encounter } = run;
  if (!ride || !encounter) return false;
  const item = told(encounterById(encounter.id), encounter.conditions);
  const traits = knownTraits(run, ride.driver);
  const ends = (item.choices ?? []).map((_, i) => (oddsFor(run, i).trait ? turnsOut(ride, item, i, null, traits).outcome : null));
  return ends.length > 1 && ends.every((outcome) => outcome !== null && outcome === ends[0]);
}
