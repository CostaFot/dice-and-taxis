import { encounter as encounterById } from '../content/encounters.ts';
import { refundOf, taken } from './money.ts';
import { atWork, meterMove } from './powers.ts';
import { oddsFor, sureOf, takesOver, whatComes } from './ride.ts';
import type { Band, Choice, Run } from './types.ts';

/** The least and the most it could be. */
export type Range = readonly [number, number];

/** What's at stake one way or the other. */
export interface Stake {
  /** Above zero is time lost. */
  minutes: Range;
  /** Above zero is money in, with whatever comes off the fare. */
  money: Range;
  /** How far it moves the driver's meter, when that's part of what the option's for. */
  meter?: Range;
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
  meter: number | null;
  stranded: boolean;
}

const rangeOf = (amounts: readonly number[]): Range => (amounts.length > 0 ? [Math.min(...amounts), Math.max(...amounts)] : [0, 0]);

function stakeOf(ways: readonly Way[]): Stake | null {
  if (ways.length === 0) return null;
  // Being put out of the car isn't an amount of anything, so it's said apart.
  const riding = ways.filter(({ stranded }) => !stranded);
  const meter = riding.flatMap((way) => (way.meter === null ? [] : [way.meter]));
  return {
    minutes: rangeOf(riding.map(({ minutes }) => minutes)),
    money: rangeOf(riding.map(({ money }) => money)),
    ...(meter.length > 0 ? { meter: rangeOf(meter) } : {}),
    onFoot: riding.length === ways.length ? 'never' : riding.length > 0 ? 'maybe' : 'surely',
  };
}

/**
 * What an option costs before anything's happened, as far as the player knows. What's certain about an option
 * without any dice is all in how it ends, so that's only the money.
 */
export function upFront(run: Run, option: Choice | undefined): Stakes['first'] {
  if (!option) return { minutes: 0, money: 0 };
  const { cost, minutes } = sureOf(run, option);
  return { minutes: option.certain || !option.minutes ? 0 : minutes, money: -cost };
}

/**
 * What an option can do to the player's time and money, as far as they can know. It asks the same rules that
 * settle it, once for each way it could go, so what a button says is what can happen.
 */
export function stakesFor(run: Run, choice: number | null): Stakes | null {
  const { ride, encounter } = run;
  if (!ride || !encounter) return null;
  const option = choice === null ? undefined : encounterById(encounter.id).choices?.[choice];
  const first = upFront(run, option);
  const { trait, bands, seen, trips, fire } = oddsFor(run, choice);
  // Whoever's seen the dice has seen everything else as well.
  const work = atWork(run, ride, seen !== null);
  // Any dice will do when a trait doesn't care what they say.
  const thrown: readonly (Band | null)[] = option?.certain ? [null] : trait ? ['fine'] : bands;
  // Every stop does something to a meter, and that's on the meter. This is for the ones where it's the point.
  const item = encounterById(encounter.id);
  const fills = [...Object.values(option?.outcomes ?? item.outcomes), option?.certain].some((outcome) => outcome?.meter);
  const ways = thrown.flatMap((band) =>
    [false, true].flatMap((luck) => ((band && trips?.[band]) || [false]).flatMap((tripped) => ((band && fire?.[band]) || [false]).map((alight): Way => {
      const { outcome, good, extras, went } = whatComes(run, ride, choice, band, work, () => luck, { tripped, alight });
      const { minutes = 0, money = 0, refund = 0, stranded = false } = outcome;
      const changes = taken(run.money + first.money, [money, refundOf(ride, refund), ...extras.map(({ amount }) => amount)]);
      const meter = fills ? meterMove(run, ride, { good, went, outcome, rolled: !option?.certain }) : null;
      return { good, minutes: minutes - first.minutes, money: changes.reduce((sum, amount) => sum + amount, 0), meter, stranded };
    }))),
  );
  return { first, well: stakeOf(ways.filter(({ good }) => good)), badly: stakeOf(ways.filter(({ good }) => !good)) };
}

/** Whether a trait the player knows about settles it whatever they press, which leaves nothing to choose. */
export function isForegone(run: Run): boolean {
  const { ride, encounter } = run;
  if (!ride || !encounter) return false;
  const item = encounterById(encounter.id);
  const work = atWork(run, ride, false);
  const [first, ...others] = (item.choices ?? []).map((_, i) => takesOver(item, i, work));
  return first !== undefined && others.length > 0 && others.every((special) => special === first);
}
