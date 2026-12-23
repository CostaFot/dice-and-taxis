import type { Light } from '../art/backdrops.tsx';
import type { Run } from '../game/types.ts';

export const time = (minutes: number): string => {
  const whole = Math.floor(minutes);
  return `${String(Math.floor(whole / 60) % 24).padStart(2, '0')}:${String(whole % 60).padStart(2, '0')}`;
};

export const money = (amount: number): string => (amount < 0 ? `−ƒ${-amount}` : `ƒ${amount}`);

export const signed = (amount: number): string => (amount < 0 ? `−${-amount}` : `+${amount}`);

/** Minutes, rounded against the player: nobody was ever early by rounding. */
export const mins = (minutes: number): string => `${Math.max(0, Math.ceil(minutes))} min`;

/** Minutes with the seconds showing, for when it's come to that. */
export const seconds = (minutes: number): string => {
  const whole = Math.max(0, Math.floor(minutes * 60));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
};

export const count = (n: number, one: string, many = `${one}s`): string => `${n} ${n === 1 ? one : many}`;

/** What time of day it is by the nth journey, counting from 0. */
export const lightAt = (journey: number): Light => (journey >= 4 ? 'night' : journey === 3 ? 'dusk' : 'day');

export const lightFor = (run: Run): Light => lightAt(run.index);
