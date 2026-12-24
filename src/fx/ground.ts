import { type BitId, stamp, STAMP_ROOM } from '../art/bits.ts';
import { type City, findRoute, nodeAt, type Point } from '../game/city.ts';
import type { Camera } from './canvas.ts';
import type { Paint } from './paint.ts';

/**
 * What everything going on outside is drawn with. Places are in map units, so they stay put when the
 * map moves. Sizes are in pixels on the screen.
 */

export interface Scene {
  context: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** Real pixels to a CSS one. */
  sharp: number;
  camera: Camera;
  color: (name: Paint) => string;
  /** Seconds since the last picture, and since the first. */
  since: number;
  now: number;
  /** You, or the car you're watching. */
  focus: Point;
  /** Where the pin is, if there is one. */
  pin: Point | undefined;
  /** Which way it's going, in degrees clockwise from straight up. Null when it isn't. */
  heading: number | null;
}

/** Something going on in the city. Each keeps track of itself from one picture to the next. */
export interface Happening {
  /** On the ground: under the route, the cars and you. */
  under?(scene: Scene): void;
  /** In the air, over all of them. */
  over?(scene: Scene): void;
  /** There's nothing to see until something moves. */
  quiet?(): boolean;
  /** It stands in front of the barriers. Most things are down between them. */
  tall?: boolean;
}

/** Things shrink with the map, but not as quickly, or you couldn't tell what they were. */
export const sized = ({ camera }: Scene, size: number): number => size * Math.min(1.05, 0.42 + camera.scale * 0.75);

export const onScreen = ({ camera }: Scene, { x, y }: Point): Point => ({ x: x * camera.scale + camera.x, y: y * camera.scale + camera.y });
export const onMap = ({ camera }: Scene, { x, y }: Point): Point => ({ x: (x - camera.x) / camera.scale, y: (y - camera.y) / camera.scale });
export const inView = ({ width, height }: Scene, { x, y }: Point, room: number): boolean => x > -room && y > -room && x < width + room && y < height + room;

/** A number between 0 and 1 for each junction, spread out so that taking the lowest few takes them from all over. */
export const lot = (id: number): number => (id * 0.6180339887) % 1;

/** How much of a thing there is when only so many of them fit. Nearly always 0 or 1, but it grows in as you get closer. */
export const among = (own: number, share: number): number => Math.max(0, Math.min(1, (share - own) * 200));

/** How many of the things there are to show. Fewer when the whole city's in view. */
export const thin = ({ camera }: Scene): number => Math.min(1, camera.scale * 1.15);

export const point = ([x, y]: readonly [number, number]): Point => ({ x, y });

/** How far over the place itself its sign is, in pixels, and how much room that needs. */
export const SIGN = { up: 36, room: 20 };

/** Whether something this wide on the screen would be in front of the sign. */
export function hides(scene: Scene, site: Point, { x, y }: Point, wide: number): boolean {
  const at = onScreen(scene, site);
  return Math.abs(at.x - x) < SIGN.room + wide * 0.5 && Math.abs(at.y - SIGN.up - y) < SIGN.room + wide * 0.35;
}

/** How solid something in the air should be, so that you can always see yourself and where you're going. */
export function solid(scene: Scene, { x, y }: Point, reach: number): number {
  const near = [scene.focus, scene.pin].map((spot) => {
    if (!spot) return 1;
    const at = onScreen(scene, spot);
    return Math.hypot(at.x - x, at.y - y) / reach;
  });
  return Math.max(0.24, Math.min(1, Math.min(...near) * 1.7 - 0.7));
}

/** Covers the whole map in something you can see through. */
export function wash({ context, width, height, color }: Scene, paint: Paint): void {
  context.fillStyle = color(paint);
  context.fillRect(0, 0, width, height);
}

interface Pose {
  /** Radians. */
  turn?: number;
  /** Facing left. */
  flip?: boolean;
  alpha?: number;
}

/** One of the small drawings, with its middle here on the screen. */
export function put({ context, sharp, color }: Scene, look: BitId, tint: Paint, x: number, y: number, size: number, { turn = 0, flip = false, alpha = 1 }: Pose = {}): void {
  if (size < 1 || alpha <= 0) return;
  const across = size * STAMP_ROOM * sharp;
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  context.setTransform(flip ? -cos : cos, flip ? -sin : sin, -sin, cos, x * sharp, y * sharp);
  context.globalAlpha = alpha;
  context.drawImage(stamp(look, tint, color, size * sharp), -across / 2, -across / 2, across, across);
  context.globalAlpha = 1;
  context.setTransform(sharp, 0, 0, sharp, 0, 0);
}

/** The same, standing here with a shadow. `up` is how far off the ground it is. */
export function stand(scene: Scene, look: BitId, tint: Paint, { x, y }: Point, size: number, { turn = 0, up = 0, ...pose }: Pose & { up?: number } = {}): void {
  // Too small to be anybody.
  if (size < 7) return;
  shadow(scene, x, y, size * 0.34 * (1 - Math.min(0.5, up / size / 4)));
  // Leans from its feet and not from its middle.
  const half = size * 0.44;
  put(scene, look, tint, x + Math.sin(turn) * half, y - up - Math.cos(turn) * half, size, { ...pose, turn });
}

export function shadow({ context, color }: Scene, x: number, y: number, half: number): void {
  context.globalAlpha = 0.24;
  context.fillStyle = color('outline');
  oval(context, x, y, half, half * 0.42);
  context.fill();
  context.globalAlpha = 1;
}

export function oval(context: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number): void {
  context.beginPath();
  context.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, Math.PI * 2);
}

/** A walk along real streets. */
export interface Trail {
  points: readonly Point[];
  /** How far along each of them is. */
  marks: readonly number[];
  long: number;
}

/** Past all of these, and home again if it's a `loop`. */
export function trail(city: City, via: readonly (readonly [x: number, y: number])[], loop = false): Trail {
  const stops = via.map(([x, y]) => city.near(x, y));
  if (loop) stops.push(stops[0] as number);
  const route = stops.flatMap((stop, i) => (i === 0 ? [stop] : findRoute(stops[i - 1] as number, stop).slice(1)));
  const points = route.map(nodeAt);
  let long = 0;
  const marks = points.map((point, i) => {
    const before = points[i - 1];
    if (before) long += Math.hypot(point.x - before.x, point.y - before.y);
    return long;
  });
  return { points, marks, long };
}

/** Where you'd be after walking this far, `aside` to the right of the middle of the road, and which way you'd face, in radians. */
export function walk({ points, marks, long }: Trail, far: number, aside = 0): Point & { angle: number } {
  const at = Math.max(0, Math.min(long, far));
  let i = 1;
  while (i < points.length - 1 && (marks[i] as number) < at) i++;
  const [from, to] = [points[i - 1] as Point, points[i] as Point];
  const [start, end] = [marks[i - 1] as number, marks[i] as number];
  const share = end > start ? (at - start) / (end - start) : 0;
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  return { x: from.x + (to.x - from.x) * share - Math.sin(angle) * aside, y: from.y + (to.y - from.y) * share + Math.cos(angle) * aside, angle };
}
