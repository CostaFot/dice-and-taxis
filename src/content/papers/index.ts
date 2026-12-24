import type { Press } from '../../game/edition.ts';
import type { CityId } from '../../game/types.ts';

/**
 * Each city's two newspapers. There's a lot to read and most days don't need it, so each comes in a
 * piece of its own and only when it's asked for.
 */
export const PRESSES: Record<CityId, () => Promise<Press>> = {
  normal: () => import('./normal.ts').then(({ NORMAL }) => NORMAL),
  future: () => import('./future.ts').then(({ FUTURE }) => FUTURE),
  fantasy: () => import('./fantasy.ts').then(({ FANTASY }) => FANTASY),
  eldritch: () => import('./eldritch.ts').then(({ ELDRITCH }) => ELDRITCH),
};
