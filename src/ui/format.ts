import type { Light } from '../art/backdrops.tsx';
import { slotOf } from '../game/run.ts';
import { hurryFor } from '../game/time.ts';
import type { Run } from '../game/types.ts';

export const time = (minutes: number): string => {
  const whole = Math.floor(minutes);
  return `${String(Math.floor(whole / 60) % 24).padStart(2, '0')}:${String(whole % 60).padStart(2, '0')}`;
};

export const money = (amount: number): string => (amount < 0 ? `−ƒ${-amount}` : `ƒ${amount}`);

/** The same, for what's come in or gone out. */
export const signedMoney = (amount: number): string => (amount > 0 ? `+${money(amount)}` : money(amount));

export const signed = (amount: number): string => (amount < 0 ? `−${-amount}` : `+${amount}`);

/** Minutes, rounded against the player: nobody was ever early by rounding. */
export const mins = (minutes: number): string => `${Math.max(0, Math.ceil(minutes))} min`;

/** Minutes with the seconds showing, for when it's come to that. */
export const seconds = (minutes: number): string => {
  const whole = Math.max(0, Math.floor(minutes * 60));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
};

/** Whole minutes early, or late if it's below zero. The nudge is because these don't change on the road, give or take a rounding error. */
export const minutesOff = (spare: number): number => Math.abs(Math.floor(spare + 1e-6));

/** How an arrival compares with when you have to be there, in the same words on every screen. */
export const margin = (spare: number): string => {
  const hurry = hurryFor(spare);
  return hurry === 'last' ? 'On the limit' : `${minutesOff(spare)} min ${hurry === 'late' ? 'late' : 'early'}`;
};

/** When you'd get there. Rounded up, so taking it from the deadline gives the number of minutes it says. */
export const arriving = (minutes: number): string => time(Math.ceil(minutes - 1e-6));

/** A date the way anybody would say it. It's the same day wherever they are. */
export const day = (date: string): string => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const count = (n: number, one: string, many = `${one}s`): string => `${n} ${n === 1 ? one : many}`;

/** What time of day it is by the nth journey, counting from 0. */
export const lightAt = (journey: number): Light => (journey >= 4 ? 'night' : journey === 3 ? 'dusk' : 'day');

export const lightFor = (run: Run): Light => lightAt(slotOf(run));

/** Whether all of it's in quote marks already, because it's two people talking to each other. */
export const isDialogue = (says: string): boolean => /^“.*”$/.test(says);

/** Something that's going inside quote marks, with any it's got of its own made into the other kind. */
export const nested = (says: string): string => says.replaceAll('“', '‘').replaceAll('”', '’');
