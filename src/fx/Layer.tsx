import { type ComponentProps, type RefObject, useLayoutEffect } from 'react';

/**
 * A canvas that gives its picture back when it leaves the page. Firefox holds on to it otherwise, and
 * every screen has a map with two of them. `fit` gives it a size again if it's wanted.
 */
export function Layer({ ref, ...rest }: Omit<ComponentProps<'canvas'>, 'ref'> & { ref: RefObject<HTMLCanvasElement | null> }) {
  useLayoutEffect(() => {
    const canvas = ref.current;
    return () => {
      if (canvas) canvas.width = canvas.height = 0;
    };
  }, [ref]);
  return <canvas ref={ref} {...rest} />;
}
