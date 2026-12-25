/**
 * Everything stops for a moment when something lands hard: what's moving in the picture, and the clock with it, so nothing
 * happens while nobody can see it. It runs out by itself, so nothing can leave it stopped.
 */
let until = 0;

export const isHeld = (now = performance.now()): boolean => now < until;

/** Stops whatever's moving in this for so many seconds. */
export function hold(what: HTMLElement, seconds: number): void {
  until = performance.now() + seconds * 1000;
  what.dataset.held = '';
  setTimeout(() => delete what.dataset.held, seconds * 1000);
}
