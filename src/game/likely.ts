import { LIKELY } from './tuning.ts';

/**
 * What the player is told about a chance, anywhere in the app: one of these three, and never the
 * number. When there's nothing left to chance, say what's going to happen instead of calling it high.
 */
export type Likely = 'high' | 'even' | 'low';

export const likely = (chance: number): Likely => (chance >= LIKELY.high ? 'high' : chance <= LIKELY.low ? 'low' : 'even');
