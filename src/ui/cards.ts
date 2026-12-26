import { useSyncExternalStore } from 'react';

/**
 * The cards that explain things: gauges, badges, debts, whatever's going on in the city. They're all popovers, so the
 * browser opens and closes them, one at a time. This only keeps an eye on it, because the clock waits while somebody's
 * reading, however the card was opened and however it goes away. One that isn't there to be read is `manual`, like what a
 * mouse gets for going past an emblem, and none of this knows about it.
 */

let card: Element | null = null;

const CARD = '[popover="auto"]';

/** Whether there's a card open. One that's gone from the page isn't, so nothing can leave the clock stopped. */
export const reading = (): boolean => card?.matches(`${CARD}:popover-open`) === true;

/** Shuts whichever's open, for anything that isn't a tap on it. */
export const shutCard = (): void => {
  if (reading()) (card as HTMLElement).hidePopover();
};

export const useReading = (): boolean =>
  useSyncExternalStore((changed) => {
    // It doesn't bubble.
    document.addEventListener('toggle', changed, true);
    return () => document.removeEventListener('toggle', changed, true);
  }, reading);

/** Whether the finger that's down is on its way to closing a card. */
let away = false;

/** A tap outside a card closes it, and that's all it does. By itself it would press whatever's behind the card as well. */
const outside = ({ target }: Event): boolean => reading() && !(target instanceof Node && card?.contains(target));

export function watchCards(): void {
  document.addEventListener(
    'beforetoggle',
    (event) => {
      if (event.newState === 'open' && event.target instanceof Element && event.target.matches(CARD)) card = event.target;
    },
    true,
  );
  window.addEventListener(
    'pointerdown',
    (event) => {
      away = outside(event);
      if (away) event.stopImmediatePropagation();
    },
    true,
  );
  window.addEventListener('pointercancel', () => (away = false), true);
  window.addEventListener(
    'click',
    (event) => {
      // One with no finger behind it came from a keyboard.
      if (!away || event.detail === 0) return;
      away = false;
      event.preventDefault();
      event.stopImmediatePropagation();
      // The browser's closed it already, unless this was the button that opened it.
      if (reading()) (card as HTMLElement).hidePopover();
    },
    true,
  );
}
