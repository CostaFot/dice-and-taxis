import { useSyncExternalStore } from 'react';
import { RED_LIGHT } from '../sound/cues.ts';

/**
 * Whether everybody's waiting at a red light. There's something to look at, so the taxi doesn't move and the clock
 * doesn't either, the same as for an open card (`cards.ts`). The light turns this on itself when it's put on the map,
 * so nobody waits for one that isn't there. It runs out by itself, so nothing can leave the clock stopped.
 */

/** When it's all over, by the browser's clock. */
let until = 0;

/** Seconds of it left. */
export const redFor = (now = performance.now()): number => Math.max(0, until - now) / 1000;

export const atRedLight = (): boolean => redFor() > 0;

const watching = new Set<() => void>();
const changed = () => {
  for (const tell of watching) tell();
};

/** The same, for whatever has to look different while it's red. Nothing else is moving, so nothing else would say. */
export const useRedLight = (): boolean =>
  useSyncExternalStore((tell) => {
    watching.add(tell);
    return () => watching.delete(tell);
  }, atRedLight);

/** It's on the map. Call what comes back when it's been taken away. */
export function turnRed(now = performance.now()): () => void {
  const lasts = (RED_LIGHT.starts + RED_LIGHT.lasts) * 1000;
  until = now + lasts;
  changed();
  const green = setTimeout(changed, lasts + 1);
  return () => {
    clearTimeout(green);
    until = 0;
    changed();
  };
}
