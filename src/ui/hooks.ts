import { type MouseEvent, type PointerEvent, type RefObject, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';

/**
 * What `useShape` says before it's looked. A map that's drawn at this size first spends its first second
 * sliding to the right one, and in Firefox that's a second of drawing the whole city over and over.
 */
export const UNMEASURED = { width: 390, height: 320 };

/** The size of an element, kept up to date. */
export function useShape(ref: RefObject<HTMLElement | null>): { width: number; height: number } {
  const [shape, setShape] = useState(UNMEASURED);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = element;
      if (width > 0 && height > 0) setShape((was) => (was !== UNMEASURED && was.width === width && was.height === height ? was : { width, height }));
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(element);
    return () => watch.disconnect();
  }, [ref]);
  return shape;
}

/**
 * A phone that's been turned on its side. Nothing fits, and the drivers don't get any room at all. A
 * small window on a computer isn't one, and neither is half a phone's screen, which can be wider than
 * it's tall and still the right way up.
 */
const ON_ITS_SIDE = '(orientation: landscape) and (min-width: 520px) and (max-height: 500px) and (pointer: coarse)';

let turned: MediaQueryList | undefined;
const query = () => (turned ??= window.matchMedia(ON_ITS_SIDE));
export const sideways = (): boolean => query().matches;

export const useSideways = (): boolean =>
  useSyncExternalStore((changed) => {
    query().addEventListener('change', changed);
    return () => query().removeEventListener('change', changed);
  }, sideways);

/** The strip along the top of every screen but the first. `--strip-colour` in palette.css. */
export const STRIP = '#1c060d';
/** And the field of the ones with no strip, at each time of day. */
export const FIELD = { day: '#ffd60a', dusk: '#ff5a92', night: '#2b0d1f' };

/** Colours in the phone's own status bar, to match whatever is at the top of the screen. */
export function useStatusBar(colour: string): void {
  useEffect(() => {
    const bar = document.querySelector('meta[name="theme-color"]');
    const was = bar?.getAttribute('content') ?? colour;
    bar?.setAttribute('content', colour);
    return () => bar?.setAttribute('content', was);
  }, [colour]);
}

/** How far a finger has to go sideways to turn a page, in pixels. */
const FLICK = 45;

/** Props for something with pages, turned by a finger going across it: 1 for the next of them and -1 for the one before. A mouse has buttons for that. */
export function useFlick(onFlick?: (way: -1 | 1) => void) {
  const from = useRef<{ x: number; y: number } | null>(null);
  return {
    onPointerDown: ({ pointerType, isPrimary, clientX: x, clientY: y }: PointerEvent) => {
      from.current = pointerType === 'mouse' || !isPrimary ? null : { x, y };
    },
    onPointerUp: ({ clientX, clientY }: PointerEvent) => {
      if (!from.current) return;
      const [across, along] = [clientX - from.current.x, clientY - from.current.y];
      from.current = null;
      if (Math.abs(across) >= FLICK && Math.abs(across) > 1.5 * Math.abs(along)) onFlick?.(across < 0 ? 1 : -1);
    },
    // It's scrolling instead.
    onPointerCancel: () => {
      from.current = null;
    },
  };
}

/** Props for a button that repeats while it's held down. */
export function useHold(action: () => void) {
  const latest = useRef(action);
  latest.current = action;
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const stop = () => clearTimeout(timer.current);
  useEffect(() => stop, []);
  return {
    onPointerDown: (event: PointerEvent<HTMLButtonElement>) => {
      if (event.button !== 0) return;
      const button = event.currentTarget;
      const again = () => {
        // It switches itself off at the end of the range, and never hears the finger lift.
        if (button.disabled) return;
        latest.current();
        timer.current = setTimeout(again, 75);
      };
      stop();
      latest.current();
      timer.current = setTimeout(again, 380);
    },
    onPointerUp: stop,
    onPointerLeave: stop,
    onPointerCancel: stop,
    // A click with no pointer behind it came from the keyboard or a screen reader.
    onClick: (event: MouseEvent) => {
      if (event.detail === 0) latest.current();
    },
    onContextMenu: (event: MouseEvent) => event.preventDefault(),
  };
}
