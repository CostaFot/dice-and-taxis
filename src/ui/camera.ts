import { useRef } from 'react';
import type { View } from '../art/CityMap.tsx';
import { FEEL } from '../feel.ts';
import { alongRoute, type Point, routeLength } from '../game/city.ts';
import type { NodeId } from '../game/types.ts';

/** Where the map's looking from while there's a car to follow. */

/** Map units across the screen while following a car. */
export const CLOSE_UP = 470;
/** How much of the way there it goes in a second, more or less. */
const FOLLOWS = 3.2;

/** Near enough to the right zoom that nobody would see the rest, which would otherwise take it another ten seconds. */
const THERE = 0.005;
export const nearly = (view: View, width: number): boolean => Math.abs(width - view.width) < width * THERE;

/** How far past the car to look, in map units. It's less and less as they get there, so that ends up in the middle. */
export function lookAhead(route: readonly NodeId[], done: number, shape: { width: number; height: number }, chased: boolean): Point {
  const { across, along, road, chased: less } = FEEL.ahead;
  const car = alongRoute(route, done);
  const next = alongRoute(route, done + road / routeLength(route));
  // It can be further away than the road is long, on the other side of a portal.
  const far = Math.max(road, Math.hypot(next.x - car.x, next.y - car.y));
  const share = chased ? less : 1;
  return { x: ((next.x - car.x) / far) * across * CLOSE_UP * share, y: ((next.y - car.y) / far) * along * CLOSE_UP * (shape.height / shape.width) * share };
}

/** How much closer to get in this many seconds, for something that's as good as there after `takes`. */
const eased = (seconds: number, takes: number): number => 1 - Math.exp((-seconds * 3) / takes);

/**
 * Follows a moving target smoothly, from wherever it is once the map's been `measured`. Still views are left to CSS. It can
 * look `ahead` of the target as well, and that swings round by itself, or the whole city would jump at every corner.
 */
export function useCamera(target: View, following: boolean, measured: boolean, ahead?: Point): View {
  const camera = useRef<View>(null);
  const looking = useRef<Point>({ x: 0, y: 0 });
  const then = useRef(0);
  const now = performance.now();
  if (!measured) return target;
  if (!following || !camera.current) {
    camera.current = target;
    looking.current = { x: 0, y: 0 };
  } else {
    const seconds = Math.min(100, now - then.current) / 1000;
    const swing = eased(seconds, FEEL.ahead.swing);
    const { x = 0, y = 0 } = ahead ?? {};
    const was = looking.current;
    looking.current = { x: was.x + (x - was.x) * swing, y: was.y + (y - was.y) * swing };
    const ease = 1 - Math.exp(-seconds * (ahead ? FEEL.ahead.follows : FOLLOWS));
    const from = camera.current;
    camera.current = {
      x: from.x + (target.x + looking.current.x - from.x) * ease,
      y: from.y + (target.y + looking.current.y - from.y) * ease,
      width: nearly(from, target.width) ? target.width : from.width + (target.width - from.width) * ease,
    };
  }
  then.current = now;
  return camera.current;
}
