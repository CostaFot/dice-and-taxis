import type { BitId } from '../art/bits.ts';
import type { Paint } from './paint.ts';

/**
 * Things in the air: how they're thrown and how they move. No canvas here and nothing about the
 * game, so it can be tested. Distances are in whatever the camera uses: pixels on the screen, map
 * units on the map.
 */

export type Range = readonly [from: number, to: number];

/** A shock wave is the only thing in the air that isn't a drawing. */
export type Look = BitId | 'ring';

/** A handful of the same sort of thing, thrown together. What goes up when is in `bursts.ts`. */
export interface Throw {
  bit: Look | readonly Look[];
  n: number;
  /** One is picked for each. */
  colors: readonly Paint[];
  /** Across, in pixels. */
  size: Range;
  /** Seconds in the air. */
  life: Range;
  /** Per second, on the way out. */
  speed: Range;
  /** The middle of the arc they leave in, in degrees clockwise from straight up, and its width. */
  aim?: number;
  arc?: number;
  /** Where on the thing they come from. From an edge, they leave away from it. */
  from?: 'middle' | 'edge' | 'inside' | 'top' | 'bottom';
  /** Seconds before the first, and seconds until the last. */
  wait?: number;
  over?: number;
  /** Downwards, per second per second. */
  pull?: number;
  /** How quickly they slow down. 0 doesn't, 5 stops almost at once. */
  drag?: number;
  /** Turns per second, either way. */
  spin?: number;
  /** Shows its edge as it falls, like a coin or a scrap of paper. */
  tumble?: boolean;
  /** Points the way it's going. */
  aimed?: boolean;
  /** Its size by the end, as a share of what it started at. */
  grow?: number;
  /** How it goes: smaller, or fainter. */
  ends?: 'small' | 'faint';
  /** Starts this far out and ends up where it would have come from. */
  gathers?: Range;
}

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Bit {
  look: Look;
  color: Paint;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  turn: number;
  spin: number;
  flip: number;
  tumble: number;
  /** Below zero, it hasn't been thrown yet. */
  age: number;
  life: number;
  pull: number;
  drag: number;
  grow: number;
  aimed: boolean;
  faint: boolean;
  /** Where it's being drawn to, and where it set off from. */
  to: { x: number; y: number; fromX: number; fromY: number } | null;
  /** What it looks like, once somebody's had to draw it. */
  image: HTMLCanvasElement | null;
}

/** More than this at once is a mess, and slow. The oldest go first. */
export const MOST = 320;

type Random = () => number;

const between = (random: Random, [from, to]: Range) => from + (to - from) * random();
const oneOf = <T>(random: Random, all: readonly T[]): T => all[Math.floor(random() * all.length)] as T;

/** Somewhere to leave from, and which way is out from there, in radians clockwise from straight up. */
function leave(box: Box, from: Throw['from'], random: Random): { x: number; y: number; out: number } {
  const middle = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  const [across, down] = [random(), random()];
  if (from === 'inside') return { x: box.x + box.width * across, y: box.y + box.height * down, out: 0 };
  if (from === 'top') return { x: box.x + box.width * across, y: box.y, out: 0 };
  if (from === 'bottom') return { x: box.x + box.width * across, y: box.y + box.height, out: 0 };
  if (from !== 'edge') return { ...middle, out: 0 };
  // Round the outline, so a long side gets its share.
  let along = random() * (box.width + box.height) * 2;
  const spot = { ...middle };
  if (along < box.width) Object.assign(spot, { x: box.x + along, y: box.y });
  else if ((along -= box.width) < box.height) Object.assign(spot, { x: box.x + box.width, y: box.y + along });
  else if ((along -= box.height) < box.width) Object.assign(spot, { x: box.x + along, y: box.y + box.height });
  else Object.assign(spot, { x: box.x, y: box.y + along - box.width });
  return { ...spot, out: Math.atan2(spot.x - middle.x, middle.y - spot.y) };
}

/** `share` throws fewer of them, for phones that are struggling. */
export function toss(air: Bit[], thrown: Throw, box: Box, share = 1, random: Random = Math.random): void {
  const { bit, colors, wait = 0, over = 0, aim = 0, arc = 360, pull = 0, drag = 0, spin = 0, grow = 1, gathers } = thrown;
  const n = Math.max(1, Math.round(thrown.n * share));
  for (let i = 0; i < n; i++) {
    const { x, y, out } = leave(box, thrown.from, random);
    const angle = out + ((aim + (random() - 0.5) * arc) * Math.PI) / 180;
    const speed = between(random, thrown.speed);
    const far = gathers ? between(random, gathers) : 0;
    const start = { x: x + Math.sin(angle) * far, y: y - Math.cos(angle) * far };
    air.push({
      look: typeof bit === 'string' ? bit : oneOf(random, bit),
      color: oneOf(random, colors),
      ...start,
      vx: Math.sin(angle) * speed,
      vy: -Math.cos(angle) * speed,
      size: between(random, thrown.size),
      turn: spin ? random() * Math.PI * 2 : 0,
      spin: (random() - 0.5) * 2 * spin * Math.PI * 2,
      flip: thrown.tumble ? random() * Math.PI * 2 : 0,
      tumble: thrown.tumble ? 5 + random() * 9 : 0,
      age: -wait - (n > 1 ? (over * i) / (n - 1) : 0),
      life: between(random, thrown.life),
      pull,
      drag,
      grow,
      aimed: thrown.aimed ?? false,
      faint: thrown.ends === 'faint',
      to: gathers ? { x, y, fromX: start.x, fromY: start.y } : null,
      image: null,
    });
  }
  if (air.length > MOST) air.splice(0, air.length - MOST);
}

/** Lets time pass, and drops whatever has had its turn. */
export function drift(air: Bit[], seconds: number): void {
  let kept = 0;
  for (const bit of air) {
    bit.age += seconds;
    if (bit.age >= bit.life) continue;
    air[kept++] = bit;
    if (bit.age < 0) continue;
    bit.turn += bit.spin * seconds;
    bit.flip += bit.tumble * seconds;
    if (bit.to) {
      // Hangs back, then can't wait.
      const share = (bit.age / bit.life) ** 2.2;
      bit.x = bit.to.fromX + (bit.to.x - bit.to.fromX) * share;
      bit.y = bit.to.fromY + (bit.to.y - bit.to.fromY) * share;
      continue;
    }
    const slow = Math.exp(-bit.drag * seconds);
    bit.vx *= slow;
    bit.vy = bit.vy * slow + bit.pull * seconds;
    bit.x += bit.vx * seconds;
    bit.y += bit.vy * seconds;
    if (bit.aimed) bit.turn = Math.atan2(bit.vy, bit.vx);
  }
  air.length = kept;
}

/** How big it is right now, and how solid. Everything pops in, then shrinks or fades away. */
export function shown(bit: Bit): { size: number; alpha: number } {
  const share = bit.age / bit.life;
  const arriving = Math.min(1, 0.35 + bit.age / 0.09);
  const leaving = Math.min(1, (1 - share) / (bit.faint ? 0.55 : 0.28));
  const size = bit.size * (1 + (bit.grow - 1) * (1 - (1 - share) ** 2)) * arriving;
  return bit.faint ? { size, alpha: leaving } : { size: size * leaving, alpha: 1 };
}
