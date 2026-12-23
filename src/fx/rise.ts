import { useEffect, useState } from 'react';
import { still } from './Burst.tsx';

interface Rise {
  /** Seconds before it starts, and how long it takes. */
  wait: number;
  takes: number;
}

/** A number on its way from one thing to another, slowly enough to watch. */
export function useRise(from: number, to: number, { wait, takes }: Rise): number {
  const [now, setNow] = useState(from);
  useEffect(() => {
    if (from === to || still()) {
      setNow(to);
      return;
    }
    const start = performance.now() + wait * 1000;
    let frame = requestAnimationFrame(function step(time) {
      const share = Math.max(0, Math.min(1, (time - start) / takes / 1000));
      setNow(Math.round(from + (to - from) * (1 - (1 - share) ** 3)));
      if (share < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [from, to]);
  return now;
}
