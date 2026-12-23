import type { Paint } from '../fx/paint.ts';
import { FUR } from './Dice.tsx';

/**
 * Small things that fly about, drawn on a canvas because there are a lot of them at once. Same
 * ink and flat colour as the rest of the drawings, 32 × 32 around their middle.
 *
 * A canvas can't use the paints by name, so they're looked up when it's drawn.
 */

/** `tint` is whatever colour it was thrown in. */
type Fill = Paint | 'tint' | `#${string}`;

interface Layer {
  d: string;
  fill?: Fill;
  /** Outline. Left out, there isn't one. */
  line?: number;
  stroke?: Fill;
}

const ink = (d: string, fill?: Fill, line = 2.6): Layer => ({ d, fill, line });
const flat = (d: string, fill: Fill = 'tint'): Layer => ({ d, fill });
const mark = (d: string, stroke: Fill = 'outline', line = 2.2): Layer => ({ d, stroke, line });
const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z`;

const art = {
  /* What you're after */
  coin: [
    ink(circle(0, 0, 13), 'tint', 2.8),
    mark('M-8.5-2.5c.8-3.4 3-5.4 6-6', '#fff', 2.4),
    mark('M5.5-7c-5.5-2-5.6 1.8-6.2 6S-1.8 7.8-6 6.5M-3.8-1.2h7.6', 'outline', 2.8),
  ],
  star: [ink('M0-14l4.2 8.9 9.8 1.2-7.2 6.7 1.9 9.7L0 7.8l-8.7 4.7 1.9-9.7L-14-3.9l9.8-1.2z', 'tint')],
  die: [
    ink(FUR, 'tint', 2.8),
    ...[[-6.5, -6.5], [6.5, -6.5], [0, 0], [-6.5, 6.5], [6.5, 6.5]].map(([x = 0, y = 0]) => flat(circle(x, y, 2.9), 'outline')),
  ],

  /* Party */
  flake: [flat('M-6-12h12v24H-6z')],
  dot: [flat(circle(0, 0, 11))],
  ribbon: [mark('M-14 0q4.7-10 9.4 0t9.3 0T14 0', 'tint', 6)],

  /* Punctuation */
  spike: [flat('M-16 0Q0-5.5 16 0 0 5.5-16 0z')],
  glint: [ink('M0-15q2.6 12.4 15 15Q2.6 2.6 0 15q-2.6-12.4-15-15Q-2.6-2.6 0-15z', 'tint', 2.4)],
  query: [
    mark('M-5.5-6c0-8.5 12.5-8 11.5 0C5.3-1 0-.5 0 4.5M0 11.5v.01', 'outline', 9),
    mark('M-5.5-6c0-8.5 12.5-8 11.5 0C5.3-1 0-.5 0 4.5M0 11.5v.01', 'tint', 4.4),
  ],

  /* Trouble */
  puff: [ink(circle(0, 0, 14), 'tint', 2), mark('M-8.5-3.5c1.4-3.2 3.6-5 6.5-5.4', '#ffffff90', 2.6)],
  shard: [ink('M-10 9L-3-13 11 5z', 'tint', 2.4)],
  moth: [
    ink('M-1 1C-5-13-17-13-15-3c.6 4 7 6 14 4zM1 1C5-13 17-13 15-3c-.6 4-7 6-14 4z', '#D9C7A3', 2),
    ink('M-1 2c-6 0-11 4-8 9 3 3 8-2 8-8zM1 2c6 0 11 4 8 9-3 3-8-2-8-8z', '#C4AE85', 2),
    ink('M0-6c3 0 3 14 0 15-3-1-3-15 0-15z', '#7A6248', 1.8),
    mark('M-1-6q-3-5-6-5M1-6q3-5 6-5', 'outline', 1.6),
  ],

  /* What people keep in a boot */
  cone: [
    ink('M-9 11l7-25h4l7 25z', 'orange'),
    ink('M-5.6-1h11.2l1.5 5.4H-7.1z', '#fff', 2),
    ink('M-14 10h28v4.5h-28z', 'orange'),
  ],
  welly: [
    ink('M-9-14H4V2c1 3 10 2 10 9v3H-9z', 'tint'),
    ink('M-9-14H4v5H-9z', '#fff', 2.2),
    mark('M-9 9.5h22', 'outline', 2.2),
  ],
  sandwich: [
    ink('M-15 5L0-14 15 5z', '#F6DDB0', 2.4),
    ink('M-15 6h30v7.5h-30z', '#D28633', 2.4),
    mark('M-13.5 6q3.4 4.4 6.8 0T.1 6t6.7 0 6.7 0', 'go', 4),
  ],
  lid: [
    ink(circle(0, 0, 14), 'tint', 2.6),
    mark(circle(0, 0, 9.4), '#00000040', 1.8),
    mark('M-9.4-3.6c1-3.4 3.4-5.6 6.4-6.3', '#fff', 2.6),
    ink(circle(0, 0, 3.8), 'outline', 1),
  ],
  duck: [
    ink('M-13 3C-14-4-7-5-3-3c-3-11 13-14 13-3 0 2-1 3-1 4 6 3 5 15-7 15-9 0-14-3-15-10z', 'cab'),
    ink('M9-8l6 2-5 3z', 'orange', 2),
    flat(circle(4.5, -7.5, 1.9), 'outline'),
    mark('M-6 4q4 4 8 1', 'outline', 2.2),
  ],
  tyre: [ink(circle(0, 0, 14), 'leather'), ink(circle(0, 0, 6.6), 'steel', 2.4), mark('M0-6v12M-6 0H6', 'outline', 1.8)],
  feather: [ink('M-13 11C-13-4-1-14 13-13 14 0 4 10-9 9z', '#fff', 2.2), mark('M-14 13L7-7M-6 5l1-7M-1 0l1-6M-2 1l7 0', 'outline', 1.7)],

  /* On the map */
  ball: [
    ink(circle(0, 0, 13), '#fff'),
    flat('M0-6l5.7 4.1-2.2 6.7h-7L-5.7-1.9z', 'outline'),
    mark('M0-6v-7M5.7-1.9l6.6-2.4M3.5 4.8l4.3 6M-3.5 4.8l-4.3 6M-5.7-1.9l-6.6-2.4', 'outline', 2),
  ],
  picket: [
    mark('M0-1v16', 'outline', 5.6),
    mark('M0-1v15', '#D28633', 2.6),
    ink('M-13-14h26V1h-26z', 'tint'),
    mark('M-6-10.5l12 8M6-10.5l-12 8', '#fff', 3.2),
  ],
  /* A supporter, scarf up. */
  fan: [
    mark('M-3.5 7v7M3.5 7v7', 'outline', 5.6),
    ink('M-7-1H7v10H-7z', 'tint', 2.4),
    mark('M-6.5 1l-4.5-10M6.5 1L11-9', 'outline', 5.4),
    mark('M-6.5 1l-4.5-10M6.5 1L11-9', '#F4C292', 2.4),
    ink(circle(0, -5.4, 5.4), '#F4C292', 2.4),
    ink('M-14-15.5h28v5.4h-28z', 'tint', 2.2),
    mark('M-7.5-14.4v3.2M0-14.4v3.2M7.5-14.4v3.2', '#fff', 3),
  ],
  /* Somebody at the Festival of Lids, with theirs. */
  reveller: [
    mark('M-3.6 7.5v7M3.6 7.5v7', 'outline', 5.6),
    ink('M-7 0H7v10H-7z', 'tint', 2.4),
    mark('M-6 2.5L-11-8M6 2.5L11-8', 'outline', 5.6),
    mark('M-6 2.5L-11-8M6 2.5L11-8', 'tint', 2.6),
    ink(circle(0, -3.4, 5.4), '#D98F5C', 2.4),
    ink('M-14-8.4a14 7.4 0 0 1 28 0z', 'steel', 2.4),
    ink(circle(0, -16.2, 2.2), 'tint', 2),
    mark('M-8.4-10.6c1.4-1.8 3.4-2.7 5.6-3', '#fff', 1.8),
  ],
  /* Somebody who'd normally be driving a bus. */
  striker: [
    mark('M-3.6 7v7M3.6 7v7', 'outline', 5.8),
    ink('M-7.5-2h15V9.5h-15z', 'tint', 2.4),
    mark('M-6 3.6H6', 'lime', 3.2),
    mark('M6.4 1l5.4-6', 'outline', 5.4),
    mark('M6.4 1l5.4-6', 'tint', 2.4),
    ink(circle(0, -7.4, 5.8), '#E8AE7C', 2.4),
    flat('M-6-8.4a6 6 0 0 1 12 0z', 'outline'),
  ],
  zombie: [
    mark('M-4 7v7M4 7v7', 'outline', 6.4),
    mark('M-4 7v6M4 7v6', 'tarmac', 3),
    ink('M-7.5-2h15v11h-15z', 'steel', 2.4),
    mark('M4 1h9M4 5h9', 'outline', 6),
    mark('M4 1h9M4 5h9', 'steel', 2.8),
    ink(circle(0, -8, 7), '#95CC7F', 2.4),
    ink(circle(-1.4, -9, 2.4), '#fff', 1.4),
    ink(circle(4, -8.6, 1.8), '#fff', 1.4),
    mark('M-1-4.4l1.6 1.2L2.2-4.4l1.6 1.2', 'outline', 1.5),
  ],
  ufo: [
    ink('M-8-3c0-14 16-14 16 0z', '#CCFBF1', 2.4),
    ink('M-16 0c2-7 30-7 32 0-2 7-30 7-32 0z', '#C29BFF', 2.4),
    flat(circle(-8.5, 0.6, 1.8), 'cab'),
    flat(circle(0, 2, 1.8), 'cab'),
    flat(circle(8.5, 0.6, 1.8), 'cab'),
  ],
} satisfies Record<string, readonly Layer[]>;

export type BitId = keyof typeof art;
export const BITS: Record<BitId, readonly Layer[]> = art;

/** The outline sticks out a little. */
const BOX = 40;
/** So a stamp is this much wider than the thing drawn on it. */
export const STAMP_ROOM = BOX / 32;

type Color = (name: Paint) => string;

const made = new Map<string, HTMLCanvasElement>();

/** Only made in a few sizes, and shrunk to fit. One for every size would be hundreds of them. */
const SIZES = [24, 36, 54, 80, 120, 180, 270];

/** The drawing at this many pixels across or a bit more, kept so it's only drawn once. */
export function stamp(id: BitId, tint: Paint, color: Color, pixels: number): HTMLCanvasElement {
  const wanted = pixels * STAMP_ROOM;
  const size = SIZES.find((each) => each >= wanted) ?? Math.ceil(wanted);
  const key = `${id} ${color(tint)} ${size}`;
  let canvas = made.get(key);
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const context = canvas.getContext('2d') as CanvasRenderingContext2D;
    context.scale(size / BOX, size / BOX);
    context.translate(BOX / 2, BOX / 2);
    draw(context, id, tint, color);
    made.set(key, canvas);
  }
  return canvas;
}

export function draw(context: CanvasRenderingContext2D, id: BitId, tint: Paint, color: Color): void {
  const mix = (fill: Fill) => (fill.startsWith('#') ? fill : color(fill === 'tint' ? tint : (fill as Paint)));
  context.lineCap = context.lineJoin = 'round';
  for (const { d, fill, line, stroke = 'outline' } of BITS[id]) {
    const path = new Path2D(d);
    if (fill) {
      context.fillStyle = mix(fill);
      context.fill(path);
    }
    if (line) {
      context.lineWidth = line;
      context.strokeStyle = mix(stroke);
      context.stroke(path);
    }
  }
}
