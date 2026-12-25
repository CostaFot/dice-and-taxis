import { FEEL } from '../feel.ts';
import { refundOf, taken } from '../game/money.ts';
import { advanceEncounter } from '../game/ride.ts';
import type { Run } from '../game/types.ts';

/** What a bad result took off somebody. */
export interface Loss {
  minutes: number;
  money: number;
  stranded: boolean;
}

/**
 * What's gone wrong, or what's about to, once the dice have been thrown. A run's own dice say the same thing every time
 * they're asked, so a copy that's gone on ahead knows. It's nothing at all if it went well.
 */
export function lossIn(run: Run): Loss | null {
  if (!run.ride || !run.encounter || run.encounter.stage === 'setup') return null;
  const then = run.encounter.stage === 'rolling' ? structuredClone(run) : run;
  if (then.encounter?.stage === 'rolling') advanceEncounter(then, then.encounter.timer);
  const { ride, encounter: active } = then;
  if (!ride || !active?.outcome || active.good) return null;
  const { minutes = 0, money = 0, refund = 0, stranded = false } = active.outcome;
  const changes = taken(then.money, [money, refundOf(ride, refund), ...(active.extras ?? []).map(({ amount }) => amount)]);
  return { minutes: Math.max(0, minutes), money: Math.max(0, -changes.reduce((sum, amount) => sum + amount, 0)), stranded };
}

const { usual, least, most, freeze, buzz, short } = FEEL.losses;

/** How hard to take it. One is what every Disaster used to get. */
export const weightOf = ({ minutes, money, stranded }: Loss): number => (stranded ? most : Math.max(least, Math.min(most, minutes / usual.minutes + money / usual.money)));

/** Seconds that everything stops for. */
export const freezeFor = (weight: number): number => freeze[0] + ((freeze[1] - freeze[0]) * (weight - least)) / (most - least);

/** What a phone does about it, in milliseconds on and off. */
export const buzzFor = (weight: number): number[] => {
  const [first, gap, last] = buzz.map((ms) => Math.round(ms * weight)) as [number, number, number];
  return weight < short ? [last] : [first, gap, last];
};
