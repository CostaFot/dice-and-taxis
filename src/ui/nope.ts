import { FEEL } from '../feel.ts';
import { still } from '../fx/Burst.tsx';
import { now } from './store.ts';

/**
 * A button that can't be used shakes its head when it's tapped, so that nobody's left wondering whether they missed it. The
 * browser doesn't say when somebody clicks one of those, but it does say when a finger goes down on it.
 */
const SHAKE = [0, -4, 4, -3, 2, 0].map((x) => ({ transform: `translateX(${x}px)` }));

export function shakeHeads(): void {
  document.addEventListener(
    'pointerdown',
    ({ target }) => {
      if (!now().feel.taps || still() || !(target instanceof Element)) return;
      target.closest('button:is(:disabled, [aria-disabled="true"])')?.animate(SHAKE, FEEL.taps.shakes * 1000);
    },
    { capture: true, passive: true },
  );
}
