import { useEffect, useState } from 'react';
import { FEEL } from '../feel.ts';
import { still } from '../fx/Burst.tsx';
import type { Point } from '../game/city.ts';
import type { Run } from '../game/types.ts';
import { game, useStore } from './store.ts';

const { turns, leaves } = FEEL.getaway;

const heading = (from: Point, to: Point): number => (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;

/**
 * Where a car is this many seconds after calling it off. It spins round, goes back the way it came, and carries on in a
 * straight line for `reach` past the end of that, which should be enough to take it out of sight. `came` is the road
 * behind it, ending where it is now, and `angle` is which way it was facing.
 */
export function fleeing(came: readonly Point[], angle: number, reach: number, seconds: number): Point & { angle: number } {
  const car = came[came.length - 1] as Point;
  if (seconds < turns) return { x: car.x, y: car.y, angle: angle + 180 * (Math.max(0, seconds) / turns) };
  const back = [...came].reverse().filter((point, i, all) => i === 0 || Math.hypot(point.x - (all[i - 1] as Point).x, point.y - (all[i - 1] as Point).y) > 0);
  // There's no road behind it yet, so it's straight back the way it wasn't facing.
  if (back.length < 2) back.push({ x: car.x - Math.cos((angle * Math.PI) / 180), y: car.y - Math.sin((angle * Math.PI) / 180) });
  const [before, end] = back.slice(-2) as [Point, Point];
  const way = (heading(before, end) * Math.PI) / 180;
  back.push({ x: end.x + Math.cos(way) * reach, y: end.y + Math.sin(way) * reach });

  const pieces = back.slice(1).map((to, i) => {
    const from = back[i] as Point;
    return { from, to, length: Math.hypot(to.x - from.x, to.y - from.y) };
  });
  // Faster all the time.
  let left = pieces.reduce((sum, { length }) => sum + length, 0) * Math.min(1, (seconds - turns) / leaves) ** 2;
  for (const [i, { from, to, length }] of pieces.entries()) {
    if (left <= length || i === pieces.length - 1) {
      const t = Math.min(1, left / length);
      return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t, angle: heading(from, to) };
    }
    left -= length;
  }
  return { x: car.x, y: car.y, angle };
}

/** The last one that's been watched all the way out, so that coming back to it doesn't do it again. */
let watched = '';

/** Seconds since they cancelled, while they can still be seen leaving. There's nothing once they've gone. */
export function useGetaway(run: Run): number | undefined {
  const { feel } = useStore();
  const which = `${run.seed} ${run.index} ${run.rode.length}`;
  const going = run.phase === 'cancelled' && feel.getaway === true && watched !== which && !still();
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!going) return;
    let frame = 0;
    let began: number | undefined;
    const step = (now: number) => {
      began ??= now;
      const gone = (now - began) / 1000;
      if (gone >= turns + leaves) {
        watched = which;
        // The button's only just turned up.
        game.settle();
      } else frame = requestAnimationFrame(step);
      setSeconds(gone);
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      setSeconds(0);
    };
  }, [going, which]);
  return going ? seconds : undefined;
}
