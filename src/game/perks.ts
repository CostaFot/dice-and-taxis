import { PERK_LIST } from '../content/perks.ts';
import { toFive } from './money.ts';
import type { Due, Loadout, Title } from './types.ts';

/** What the player's got to their name. A day that started before there were any hasn't got one. */
export const titlesOf = ({ perks = {} }: Loadout): Title[] => PERK_LIST.flatMap(({ id, titles }) => titles?.[(perks[id] ?? 0) - 1] ?? []);

/** What they're owed for being this many minutes early, if it comes to anything. */
export const forBeingEarly = (loadout: Loadout, spare: number): Due[] =>
  titlesOf(loadout)
    .map(({ name, early }) => ({ label: name, amount: early && spare > 0 ? early.pays * Math.floor(spare / early.every) : 0 }))
    .filter(({ amount }) => amount > 0);

/** What's still paid for an appointment that's been missed, with a good enough reason. */
export const excusedPay = ({ excuse = 0 }: Loadout, fee: number): number => toFive(fee * excuse);

/** What it comes to when a driver cancels, which is it going badly before there are any dice. */
export const forBeingLeft = (loadout: Loadout): number => titlesOf(loadout).reduce((sum, { tips }) => sum + (tips?.bad ?? 0), 0);
