import { type MouseEvent, type PointerEvent, type RefObject, useEffect, useLayoutEffect, useRef, useState } from 'react';

/** The size of an element, kept up to date. */
export function useShape(ref: RefObject<HTMLElement | null>): { width: number; height: number } {
  const [shape, setShape] = useState({ width: 390, height: 320 });
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = element;
      if (width > 0 && height > 0) setShape((was) => (was.width === width && was.height === height ? was : { width, height }));
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(element);
    return () => watch.disconnect();
  }, [ref]);
  return shape;
}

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
