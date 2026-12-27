import { useSyncExternalStore } from 'react';
import type { CutIn } from '../game/types.ts';
import { play } from '../sound/desk.ts';

/**
 * The card that cuts in when a driver gets round something (`CutIn.tsx`). Nobody has to tap it. The clock stops for
 * as long as it's there, and it takes itself away, so nothing can leave the clock stopped. It isn't kept: coming
 * back to a day doesn't show it again.
 */
export const LASTS = 2600;

let showing: CutIn | null = null;
let away: ReturnType<typeof setTimeout> | undefined;

const watching = new Set<() => void>();
const changed = () => {
  for (const tell of watching) tell();
};

export const cuttingIn = (): boolean => showing !== null;

export const useCutIn = (): CutIn | null =>
  useSyncExternalStore(
    (tell) => {
      watching.add(tell);
      return () => watching.delete(tell);
    },
    () => showing,
  );

export function cutIn(card: CutIn): void {
  clearTimeout(away);
  showing = card;
  away = setTimeout(dropCutIn, LASTS);
  changed();
  // The die, when there is one.
  if (card.die !== undefined) play([{ play: 'clack', over: true }]);
}

export function dropCutIn(): void {
  clearTimeout(away);
  if (!showing) return;
  showing = null;
  changed();
}
