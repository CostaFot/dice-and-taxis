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

  /* Normal City */
  leaf: [ink('M-12 10C-15-6-1-15 13-13 14 2 3 14-12 10z', 'tint', 2.2), mark('M-14 13L6-6M-6 5l-1-7M-1 0l7 1', 'outline', 1.8)],
  snowman: [
    ink(circle(0, 6.5, 8), '#fff'),
    ink(circle(0, -5, 5.8), '#fff'),
    ink('M-6.5-9h13M-4-9v-6h8v6z', 'outline', 2.2),
    ink('M0-5l7 1.4L0-2.6z', 'orange', 1.6),
    mark('M-2-6.4v.01M2-6.4v.01M0 4v.01M0 8.5v.01', 'outline', 2.6),
    mark('M-7.5 4l-6-4M7.5 4l6-4', 'outline', 2),
    ink('M-5-1.5q5 3 10 0v3q-5 2.5-10 0z', 'tint', 1.8),
  ],
  pigeon: [
    mark('M-1 9v5M4 9v5', 'pink', 2.4),
    ink('M-14 5c5 0 7-3 9-8C-4-11 0-15 5-15s8 4 6 9c5 8 2 17-7 17-6 0-12-1-18-6z', '#9DB4D6', 2.4),
    flat('M-7 1c0 7 8 9 13 4-3-6-7-7-13-4z', '#7C93BC'),
    mark('M2-6.5q4 3 9 .5', 'teal', 3.2),
    ink('M11-11.5l5 2-5 1.8z', 'orange', 1.6),
    ink(circle(6.5, -10.5, 2.2), 'orange', 1.4),
    // They've all got a name badge.
    ink('M3 1.5h6v5H3z', '#fff', 1.6),
  ],
  pigeonUp: [
    ink('M-5-1C-12-15-3-18 5-4z', '#7C93BC', 2.2),
    ink('M-15 3c5 0 7-5 13-6 4-6 14-6 14 1 0 7-9 10-15 9-5 0-9-1-12-4z', '#9DB4D6', 2.4),
    ink('M-3-1C-2-16 9-18 7-1z', '#B9CBE6', 2.2),
    ink('M12-3.5l4 1.8-4 1.7z', 'orange', 1.6),
    mark('M8.5-3v.01', 'outline', 2.6),
  ],
  child: [
    mark('M-2.8 8v6M2.8 8v6', 'outline', 5),
    ink('M-5.5-1h11v10h-11z', 'tint', 2.2),
    ink('M-11-1.5h6v9h-6z', 'flame', 2),
    ink(circle(0, -6, 5.6), '#E8AE7C', 2.2),
    flat('M-6-7a6 6 0 0 1 12 0z', '#7A3E1D'),
  ],
  warden: [
    mark('M10 14V-6', 'outline', 4.4),
    mark('M10 13V-6', '#fff', 1.8),
    mark('M-3.6 9v5M3.6 9v5', 'outline', 5.6),
    ink('M-7-2H7v12H-7z', 'lime', 2.4),
    mark('M-6 4H6', '#fff', 3),
    ink(circle(0, -7, 5.6), '#F4C292', 2.2),
    flat('M-6.5-8a6.5 6 0 0 1 13 0z', 'outline'),
    ink(circle(10, -9.5, 6), 'cab', 2.2),
    mark('M7-9.5h6', 'flame', 2.6),
  ],
  /* From above, like the taxis. */
  car: [
    ink('M-9-9h5v3h-5zM5-9h5v3H5zM-9 6h5v3h-5zM5 6h5v3H5z', 'outline', 1),
    ink('M-15-4c0-3 1-4 4-4h19c5 0 8 3 8 8s-3 8-8 8h-19c-3 0-4-1-4-4z', 'tint', 2.4),
    ink('M3-6.5c3 3 3 10 0 13l4-1c2-4 2-7 0-11zM-10-5.5c-1 3-1 8 0 11l3 .5c-1-4-1-8 0-12z', '#4A2B3A', 1.4),
    flat('M-6-5.5h8v11h-8z', '#ffffff50'),
  ],
  limo: [
    ink('M-11-7.5h5v2h-5zM6-7.5h5v2H6zM-11 5.5h5v2h-5zM6 5.5h5v2H6z', 'outline', 1),
    ink('M-16-4c0-2 1-3 3-3h23c4 0 6 3 6 7s-2 7-6 7h-23c-2 0-3-1-3-3z', '#3B3350', 2.2),
    ink('M5-5c2 3 2 7 0 10l3-1c1-3 1-5 0-8zM-12-4.5v9M-8-5h11v10H-8z', '#8D86A8', 1.4),
    ink('M11-7v-6l6 2-6 2zM11 7v6l6-2-6-2z', 'tint', 1.6),
  ],
  hole: [
    ink('M-15 1C-16-7-8-9-3-8 3-13 14-9 15-2 17 6 9 10 3 9-4 13-14 9-15 1z', 'steel', 2),
    ink('M-11 1c0-5 5-6 9-5 5-3 13-1 13 4 0 5-6 6-10 5-5 2-12 1-12-4z', 'outline', 1),
    mark('M-4 10V-13M4 10V-13M-4-9h8M-4-3h8M-4 3h8', 'cab', 2.6),
  ],
  barrier: [
    ink('M-16-5h32V5h-32z', '#fff', 2.6),
    flat('M-14.7 3.7l5-7.4h6l-5 7.4zM-3.7 3.7l5-7.4h6l-5 7.4zM7.3 3.7l5-7.4h2.4v3.9l-2.4 3.5z', 'flame'),
  ],
  hat: [ink('M-9 4c0-14 18-14 18 0z', 'cab', 2.4), mark('M-12 4h24', 'outline', 5), mark('M-11 4h22', 'cab', 2.2), mark('M0-6v8', 'outline', 1.8)],
  digger: [
    ink('M-14 7h20v6h-20z', 'leather', 2.4),
    mark('M-9 10v.01M-4 10v.01M1 10v.01', 'steel', 3.4),
    ink('M-13-1H5v8h-18z', 'tint', 2.4),
    ink('M-10-11H0v10h-10z', '#CFF3FF', 2.4),
    mark('M4 1l6-13 5 10', 'outline', 6),
    mark('M4 1l6-13 5 10', 'tint', 2.8),
    ink('M11-3h8l-2 8h-5z', 'steel', 2),
  ],
  stall: [
    mark('M-12-3v17M12-3v17', 'outline', 3.4),
    ink('M-14 3h28v9h-28z', '#D28633', 2.4),
    flat('M-11 4a3 3 0 0 1 6 0zM-4 4a3 3 0 0 1 6 0zM3 4a3 3 0 0 1 6 0z', 'go'),
    ink('M-12-14h24l4 11h-32z', '#fff', 2.4),
    flat('M-7.5-13l-2.5 9h6l1-9zM3.5-13l.5 9h6l-2-9z', 'tint'),
  ],
  shopper: [
    mark('M-3.2 8v6M3.2 8v6', 'outline', 5.4),
    ink('M-6.5-1h13v10h-13z', 'tint', 2.4),
    ink(circle(0, -6.5, 5.6), '#D98F5C', 2.2),
    flat('M-6-7.5a6 6 0 0 1 12 0z', 'outline'),
    ink('M6 3h8l1 9H5z', '#fff', 2.2),
    mark('M8 3c0-4 4-4 4 0M7 1c0-6-2-8 1-9', 'go', 2.4),
  ],
  runner: [
    mark('M0 6l-7 3-5-2M1 6l5 4-2 4', 'outline', 5.4),
    mark('M0 6l-7 3-5-2M1 6l5 4-2 4', '#E8AE7C', 2.4),
    ink('M-4.5-5l9 1-1 11h-8z', 'tint', 2.4),
    ink('M-2.5-1.5h5.5v5h-5.5z', '#fff', 1.5),
    mark('M4-2l6 3 2-5M-4-3l-6 4-4-2', 'outline', 4.6),
    mark('M4-2l6 3 2-5M-4-3l-6 4-4-2', '#E8AE7C', 2),
    ink(circle(1.5, -9.5, 5), '#E8AE7C', 2.2),
    mark('M-3-11.5h9', 'flame', 2.6),
  ],

  /* Future City */
  /* What the sky isn't advertising. */
  offer: [
    ink('M-15 0l8-10h21v20H-7z', 'tint', 2.4),
    ink(circle(-8.5, 0, 2), '#fff', 1.6),
    mark('M0 6L8-6', 'outline', 2.6),
    mark('M0.5-4.5v.01M7.5 4.5v.01', 'outline', 4.6),
  ],
  bolt: [ink('M4-16L-9 2h7l-4 14L10-4H2.5l4.5-12z', 'tint', 2.6)],
  tumbleweed: [
    ink(circle(0, 0, 12.5), '#E0B064', 2.2),
    mark('M-11-3c7-8 15-4 21 3M-10 6c6 4 14 3 19-3M-3-12c-6 8-4 17 3 23M5-11c4 7 3 15-2 21', '#7A4B1E', 2),
  ],
  /* It says who it's from. */
  adCloud: [ink('M-8 9C-18 9-17-3-9-3-8-13 7-14 9-4 18-4 17 9 9 9z', '#fff', 2.4), mark(circle(0.5, 1.5, 3.8), 'pink', 3.2)],
  cloud: [ink('M-8 9C-18 9-17-3-9-3-8-13 7-14 9-4 18-4 17 9 9 9z', 'tint', 2.4), mark('M-10 2c1-2 3-3 5-3', '#ffffff90', 2)],
  /* It'd like to be asked how it is. */
  meter: [
    mark('M-7 3l-6-8M7 3l6-8', 'outline', 5.6),
    mark('M-7 3l-6-8M7 3l6-8', 'steel', 2.6),
    ink('M-8 14V-4C-8-17 8-17 8-4v18z', 'tint', 2.4),
    flat(circle(-3.4, -3.4, 2.7) + circle(3.4, -3.4, 2.7), '#fff'),
    flat(circle(-2.9, -2.9, 1.2) + circle(2.9, -2.9, 1.2), 'outline'),
    mark('M-6.5-8.5l4.5 2M6.5-8.5l-4.5 2', 'outline', 2),
    mark('M-3.5 3h7', 'outline', 2.6),
    ink('M-3.5 7.5h7v4h-7z', '#fff', 1.6),
  ],
  suit: [
    mark('M-3 8v6M3 8v6', 'outline', 5.4),
    ink('M-6.5-2h13v11.5h-13z', '#4B4468', 2.4),
    flat('M-3.5-2h7L0 4z', '#fff'),
    mark('M0-1v6', 'tint', 2.6),
    ink(circle(0, -7.5, 5.4), '#E8AE7C', 2.2),
    flat('M-5.8-8.5a5.8 5.8 0 0 1 11.6 0c-4 .5-7-1-11.6 0z', 'outline'),
    ink('M7 4.5h8v7H7z', '#905826', 2),
  ],
  paper: [ink('M-9-12H4l5 5v19H-9z', '#fff', 2.2), mark('M-5-4H4M-5 1h9M-5 6h6', 'steel', 2)],
  /* Two companies, very happy together. */
  rings: [
    mark(circle(-5.5, 1, 8), 'outline', 7.4),
    mark(circle(-5.5, 1, 8), 'pink', 3.4),
    mark(circle(5.5, 1, 8), 'outline', 7.4),
    mark(circle(5.5, 1, 8), 'cab', 3.4),
    mark('M-1.5-5.5A8 8 0 0 1 2.5 1', 'pink', 3.4),
  ],
  /* From above, across the road. */
  gate: [
    ink('M-13-3h26V3h-26z', 'steel', 2.4),
    mark('M-8 0H8', 'tint', 2.6),
    ink('M-16-6h7V6h-7zM9-6h7V6H9z', '#4B5563', 2.4),
    ink(circle(0, 0, 4), '#fff', 2),
    flat(circle(0, 0, 1.8), 'flame'),
  ],
  eye: [ink('M-16 0Q0-19 16 0 0 19-16 0z', '#fff', 2.4)],
  pupil: [ink(circle(0, 0, 13), 'tint', 3.2), flat(circle(0, 0, 6), 'outline'), flat(circle(-4.5, -5, 2.8), '#fff')],
  /* Everybody's facing the front. */
  cabin: [
    mark('M0-13v-4', 'outline', 3),
    ink('M-11-13h22v27h-22z', 'steel', 2.6),
    ink('M-7-8H7v22H-7z', '#FFE45C', 2.2),
    flat(`${circle(-3.2, 1, 2.6)}${circle(3.2, 1, 2.6)}M-6 14V8c0-4 5.5-4 5.5 0v6zM.5 14V8c0-4 5.5-4 5.5 0v6z`, '#4A2B3A'),
    mark('M0-8v22', 'outline', 1.6),
    flat(circle(0, -10.6, 1.5), 'flame'),
  ],
  queuer: [
    mark('M-4 8v6M2 8v6', 'outline', 5.4),
    ink('M-7.5-1H5v10H-7.5z', 'tint', 2.4),
    ink(circle(-1, -6.5, 5.6), '#E8AE7C', 2.2),
    flat('M-7-7.5a6 6 0 0 1 12 0z', 'outline'),
    ink('M5 5h10l-1.5 8.5h-7z', 'sky', 2.2),
    mark('M6 5c0-6 8-6 8 0', 'outline', 1.8),
  ],
  /* From above. It isn't stopping. */
  tanker: [
    ink('M-13-8.5h5v3h-5zM-5-8.5h5v3h-5zM9-8.5h4v3H9zM-13 5.5h5v3h-5zM-5 5.5h5v3h-5zM9 5.5h4v3H9z', 'outline', 1),
    ink('M-16-3.5c0-2 1-3.5 3-3.5H4v14h-17c-2 0-3-1.5-3-3.5z', 'tint', 2.4),
    ink('M6-6h6c3 0 4 2.5 4 6s-1 6-4 6H6z', '#fff', 2.2),
    mark('M10.5-4c1.5 2.5 1.5 5.5 0 8', 'outline', 2),
    mark('M-12-3H1', '#ffffffb0', 2.4),
  ],
  /* Arms folded. */
  drone: [
    mark('M-16-11h10M6-11h10', 'outline', 2.8),
    mark('M-11-11v4h22v-4', 'outline', 2.8),
    ink('M-8-8H8l3.5 7L7 9H-7l-4.5-10z', 'tint', 2.4),
    ink(circle(0, -2, 3.8), '#fff', 2),
    flat(circle(0, -1.4, 1.6), 'outline'),
    mark('M-4.5-7.5l3 1.5M4.5-7.5l-3 1.5', 'outline', 1.8),
    mark('M-10 3L6 8.5M10 3L-6 8.5', 'outline', 5),
    mark('M-10 3L6 8.5M10 3L-6 8.5', 'steel', 2.2),
    mark('M-4 11v3M4 11v3', 'outline', 2.6),
  ],
  parcel: [ink('M-12-9h24V11h-24z', '#D28633', 2.4), flat('M-3-7.8h6v17.6h-6z', '#FFE0A8'), mark('M5 6.5h4', 'outline', 1.8)],
  /* It denies this is unusual. */
  tower: [
    ink('M-11-12h5v-3.5h4v3.5h13v26h-22z', '#B7A9C9', 1.5),
    flat('M7-11.3h3.3v24.6H7z', '#8F7FA8'),
    ...[-8, -3.5, 1, 5.5].flatMap((y) => [flat(`M-8.5 ${y}h2.8v2.4h-2.8z`, 'cab'), flat(`M-3.8 ${y}h2.8v2.4h-2.8z`, y === 1 ? 'pink' : '#5A4A72'), flat(`M.9 ${y}h2.8v2.4H.9z`, y === -8 ? '#5A4A72' : 'cab')]),
    ink('M-3.5 14v-4h3.5v4z', '#905826', 1),
    mark('M-4.5-15.5v-1.5', 'outline', 1.2),
  ],
  signals: [
    mark('M0 5v10', 'outline', 4.4),
    ink('M-6-15H6V6H-6z', 'tarmac', 2.6),
    flat(circle(0, -10.5, 2.9), '#6B2A32'),
    flat(circle(0, -4.5, 2.9), '#6A5320'),
    flat(circle(0, 1.5, 2.9), '#24552F'),
  ],

  /* Fantasy City */
  frog: [
    mark('M-9.5 12h-4M9.5 12h4', 'outline', 5.6),
    mark('M-9.5 12h-4M9.5 12h4', 'tint', 2.4),
    ink('M-11 8C-13-5 13-5 11 8 9 15-9 15-11 8z', 'tint', 2.4),
    ink(circle(-5.6, -4.6, 4.3), '#fff', 2),
    ink(circle(5.6, -4.6, 4.3), '#fff', 2),
    flat(circle(-5.2, -4.2, 1.9) + circle(5.2, -4.2, 1.9), 'outline'),
    mark('M-5.5 5.5q5.5 3.6 11 0', 'outline', 2.2),
  ],
  /* It's not worried. It does this most weeks. */
  frogDown: [
    mark('M-6-4l-6-4-1-6M6-4l6-4 1-6M-6 6l-7 1-1 7M6 6l7 1 1 7', 'outline', 5.6),
    mark('M-6-4l-6-4-1-6M6-4l6-4 1-6M-6 6l-7 1-1 7M6 6l7 1 1 7', 'tint', 2.6),
    ink('M-7-5C-6-11 6-11 7-5 10 2 6 11 0 11S-10 2-7-5z', 'tint', 2.4),
    ink(circle(-4.4, -8.6, 3.2), '#fff', 1.8),
    ink(circle(4.4, -8.6, 3.2), '#fff', 1.8),
    flat(circle(-4.4, -8.8, 1.4) + circle(4.4, -8.8, 1.4), 'outline'),
  ],
  wizard: [
    mark('M10.5 14V-7', 'outline', 4.4),
    mark('M10.5 13V-7', '#D28633', 1.8),
    ink(circle(10.5, -9.5, 2.8), 'cab', 1.8),
    ink('M-9 14C-8.5 4-6-1 0-1s8.5 5 9 15z', 'tint', 2.4),
    ink(circle(0, -3.4, 5.4), '#F4C292', 2),
    ink('M-5.4-1C-6 6-2.5 10 0 12.5 2.5 10 6 6 5.4-1 3 .8-3 .8-5.4-1z', '#fff', 2),
    flat(circle(-2.2, -3.2, 1.2) + circle(2.2, -3.2, 1.2), 'outline'),
    ink('M-9.5-6.2C-5.5-7.5-4-12.5 3-16.5c-.6 3.6 2.4 8 6.5 10.3-4.5 2.4-14.5 2.4-19 0z', 'tint', 2.2),
  ],
  /* Somebody with somewhere to be, and a hat. */
  townie: [
    mark('M-3 9v5M3 9v5', 'outline', 5.6),
    ink('M-6-2H6l2.4 12H-8.4z', 'tint', 2.4),
    mark('M-7 4.4H7', '#7A4A2E', 2.4),
    ink(circle(0, -6.8, 5.4), '#E8AE7C', 2.2),
    ink('M-7.4-8.4c.6-8 14.2-8.6 14.8-.4-4.4-1.8-10.2-1.8-14.8.4z', '#7A4A2E', 2),
  ],
  clerk: [
    ink('M-8 14C-7.5 4-5.5-2 0-2s7.5 6 8 16z', 'tint', 2.4),
    ink(circle(0, -6.4, 5.2), '#E8AE7C', 2.2),
    ink('M-7.5-8.4l1.5-5h12l1.5 5z', 'outline', 1.6),
    mark('M4.5-12.5q2-3.5 5.5-3.5', 'cab', 2.8),
    ink('M2.5 1.5h10.5v11H2.5z', '#fff', 2),
    mark('M5 5h5.5M5 8.6h5.5', 'steel', 1.8),
  ],
  banner: [
    mark('M1 9v5M6 9v5', 'outline', 5),
    ink('M-1.5 1h10l1 9.5h-12z', 'tint', 2.2),
    mark('M8-15V8', 'outline', 4.4),
    mark('M8-14.5V7.5', '#D28633', 1.8),
    ink(circle(2.5, -2.4, 4.6), '#E8AE7C', 2),
    ink('M8-15.5H-15l4 5-4 5H8z', 'tint', 2.2),
    ink(circle(-3.5, -10.5, 2.4), 'cab', 1.4),
  ],
  /* What the cobblers have brought. */
  bootFloat: [
    ink('M-7-15H2.5v9.5c2 3 10.5 2.5 10.5 11H-7z', 'tint', 2.4),
    ink('M-8-15.5H3.5v4H-8z', '#fff', 2),
    mark('M-1.5-7.5h4M-1.5-4h4.5', 'cab', 2),
    ink('M-15.5 5h31v4.5h-31z', '#D28633', 2.2),
    ink(circle(-9, 11.6, 3.4), '#7A4A2E', 2),
    ink(circle(9, 11.6, 3.4), '#7A4A2E', 2),
  ],
  /* And the cheesemongers. It's a year's work, and it's started to sweat. */
  cheeseFloat: [
    ink('M-13 5v-8L9-13.5c4 3 4 12 3.5 18.5z', 'cab', 2.4),
    mark('M-13-3h25', 'outline', 2),
    flat(circle(-6, 1, 1.9) + circle(2, 1.8, 1.5) + circle(8, .4, 2) + circle(5, -7, 1.5), '#C98A00'),
    ink('M-15.5 5h31v4.5h-31z', '#D28633', 2.2),
    ink(circle(-9, 11.6, 3.4), '#7A4A2E', 2),
    ink(circle(9, 11.6, 3.4), '#7A4A2E', 2),
  ],
  /* From above, like the taxis. */
  cart: [
    mark('M-3-4H9M-3 4H9', 'outline', 2),
    ink('M-13.5-8.5h7v3h-7zM-13.5 5.5h7v3h-7z', 'outline', 1),
    ink('M-16-6.5H-1V6.5h-15z', '#C08040', 2.2),
    ink('M-13.5-4h10v8h-10z', 'tint', 1.6),
    ink('M3-3c3-1.6 6.5-1.3 8.5-.4L15.5-2c1.2 1 1.2 3 0 4l-4 1.4C9.5 4.3 6 4.6 3 3 1.5 1.5 1.5-1.5 3-3z', '#8A5A38', 2),
    mark('M4.5 0h7', '#4A2B1A', 2),
  ],
  goat: [
    mark('M-8 5v8M-4 6v7M3 6v7M7 5v8', 'outline', 3.4),
    ink('M-12 5C-13-2-8-4 0-3.5c3-.5 6-1 8 .5C11 0 11 5 9 7c-6 1.5-15 1.5-21-2z', '#F6F0DF', 2.2),
    mark('M7-11C6-15 3-16 0-14.5M10-11.5c0-3-1-4.5-3-5', 'outline', 2.6),
    ink('M4-3C3-9 6-12.5 10.5-11.5l5 4c0 2.5-2 3.5-4.5 3-1 2.5-4 3.5-7 1.5z', '#F6F0DF', 2.2),
    mark('M10-8v.01', 'outline', 2.8),
    mark('M11.5-4v3.5', 'outline', 2),
  ],
  /* He's not moving either. */
  troll: [
    mark('M-6 10v3.5M6 10v3.5', 'outline', 8.4),
    mark('M-6 10v3M6 10v3', '#93A98A', 4.6),
    ink('M-11 11C-13-1-8-5 0-5S13-1 11 11z', 'tint', 2.2),
    mark('M-11 0l-2.5 7 5.5 3M11 0l2.5 7-5.5 3', 'outline', 6.2),
    mark('M-11 0l-2.5 7 5.5 3M11 0l2.5 7-5.5 3', '#93A98A', 3.2),
    mark('M-4-13.5l-1.5-2.5M0-14v-2.5M4-13.5l1.5-2.5', 'outline', 2.6),
    ink('M-8-7.5c-.5-9 16.5-9 16 0 1.5-1 3-.5 3 1S9-4 7.5-4.5C6.5.5-6.5.5-7.5-4.5-9-4-11-5-11-6.5s1.5-2 3-1z', '#A8BD9C', 2.2),
    mark('M-5.5-9.5q2.2-1.3 4 .3M5.5-9.5q-2.2-1.3-4 .3', 'outline', 2),
    flat(circle(-3.2, -7.2, 1.2) + circle(3.2, -7.2, 1.2), 'outline'),
    ink('M-1.4-7.5h2.8l1 3.5h-4.8z', '#C9D8BA', 1.4),
    mark('M-3.5-1.6q3.5-1.8 7 0', 'outline', 1.8),
  ],
  /* On a roof. It's only having a sit. */
  dragon: [
    mark('M5 12c8 3 11-3 8-7', 'outline', 5.6),
    mark('M5 12c8 3 11-3 8-7', 'tint', 2.8),
    ink('M-3 3L-8-9l-8 4.5 2.5 3.5L-16 3l4 1-.5 4.5 8.5-2zM3 3L8-9l8 4.5-2.5 3.5L16 3l-4 1 .5 4.5-8.5-2z', 'tint', 2.2),
    ink('M-7.5 14C-9 5-5-2 0-2s9 7 7.5 16z', 'tint', 2.4),
    ink('M-4 13.5C-4.5 7-2.5 3 0 3s4.5 4 4 10.5z', '#FFE0A8', 1.6),
    ink('M-5-11l-3.5-5 6 2.5zM5-11l3.5-5-6 2.5z', '#FFE0A8', 1.8),
    ink('M-7-6C-7-15 7-15 7-6c0 4.5-3 6.5-7 6.5S-7-1.5-7-6z', 'tint', 2.2),
    ink(circle(-3.2, -7.5, 2.3), '#fff', 1.5),
    ink(circle(3.2, -7.5, 2.3), '#fff', 1.5),
    flat(circle(-3, -7.2, 1.1) + circle(3, -7.2, 1.1), 'outline'),
    mark('M-1.7-2.6v.01M1.7-2.6v.01', 'outline', 1.8),
  ],
  /* Going to a better roof. From above. */
  dragonUp: [
    ink('M4-2C2-10-3-15-11-16.5c2 3 1.5 5.5-.5 7.5 3 0 4 1.5 4 4.5 3-1 5 .5 6 3.5z', 'tint', 2.2),
    ink('M4 2C2 10-3 15-11 16.5c2-3 1.5-5.5-.5-7.5 3 0 4-1.5 4-4.5 3 1 5-.5 6-3.5z', 'tint', 2.2),
    ink('M16.5 0c-.5-2.5-3-3.5-5-3C10.5-5 7-5 4-4.5-2-3.5-9-1.5-16.5 0-9 1.5-2 3.5 4 4.5 7 5 10.5 5 11.5 3c2 .5 4.5-.5 5-3z', 'tint', 2.2),
    mark('M-9 0H8', '#FFE0A8', 2),
    flat(circle(12, -1.8, 1) + circle(12, 1.8, 1), 'outline'),
  ],
  /* And whoever's on it. */
  broom: [
    mark('M-7 6.5H15', 'outline', 4.8),
    mark('M-7 6.5H14.5', '#D28633', 2),
    ink('M-6 6.5c-3-1-6-3.5-10-5-.8 3.5-.8 7 0 10 4-1 7-3.5 10-5z', '#F2C14E', 2),
    ink('M-4.5 6.5C-5-2-1.5-4.5 1.5-4.5S7 0 7 6.5z', 'tint', 2.2),
    mark('M4-.5l5.5 5.5', 'outline', 4.6),
    mark('M4-.5l5.5 5.5', 'tint', 2),
    ink(circle(3, -6.5, 4.2), '#F4C292', 2),
    ink('M-4-7.5C-1-9-2-13.5-6-15.5c6-.5 13 3 15.5 7-4 2-9.5 2.5-13.5 1z', 'tint', 2),
  ],
  /* One with a question. */
  skeleton: [
    mark('M-2.6 8.5V14M2.6 8.5V14', 'outline', 5),
    mark('M-2.6 8.5v5M2.6 8.5v5', '#F6F0DF', 2),
    mark('M4.5.5L10.5-4v-9M-4.5.5L-9.5 7', 'outline', 5),
    mark('M4.5.5L10.5-4v-9M-4.5.5L-9.5 7', '#F6F0DF', 2),
    ink('M-5-1H5L3.5 8.5h-7z', '#F6F0DF', 2.2),
    mark('M-3 3.2h6M-2.5 6h5', 'outline', 1.6),
    ink('M-6-9.5c0-8 12-8 12 0 0 2-1 3-2 3.5V-3h-8v-3c-1-.5-2-1.5-2-3.5z', '#F6F0DF', 2.2),
    flat(circle(-2.5, -9.5, 1.8) + circle(2.5, -9.5, 1.8), 'outline'),
    mark('M-1.3-4.5v1M1.3-4.5v1', 'outline', 1.2),
    mark('M-4-.6h8', 'tint', 3),
  ],
  /* It said the other way a minute ago. */
  signpost: [
    mark('M0-14v28', 'outline', 5.2),
    mark('M0-14v27', '#D28633', 2.4),
    ink('M-3.5-12.5H10l4.5 4-4.5 4H-3.5z', 'tint', 2.2),
    ink('M3.5-2.5H-10l-4.5 4 4.5 4H3.5z', '#fff', 2.2),
    mark('M0-8.5h8M0 1.5h-8', 'outline', 1.8),
  ],
  pointyHat: [
    ink('M-7 8C-6-3-3-12 7-15c-3 4-1 12 1 23z', 'tint', 2.4),
    ink('M-16 9Q0 3 16 9 12 14 0 14T-16 9z', 'tint', 2.4),
    mark('M-6.5 5.5Q0 3.5 7 5.5', 'cab', 3),
  ],
  crown: [ink('M-12 10l-2.5-17 8 6L0-11l6.5 10 8-6L12 10z', 'cab', 2.6), flat(circle(0, 4, 2.2), 'flame'), flat(circle(-7, 5, 1.6) + circle(7, 5, 1.6), 'teal')],
  gem: [ink('M0-13L11 0 0 13-11 0z', 'tint', 2.6), mark('M-5-2L0-8', '#fff', 2.4)],
  tick: [mark('M-9 1l6 7L10-8', 'outline', 9.5), mark('M-9 1l6 7L10-8', 'go', 4.8)],
  cross: [mark('M-8-8L8 8M8-8L-8 8', 'outline', 9.5), mark('M-8-8L8 8M8-8L-8 8', 'flame', 4.8)],

  /* Eldritch City */
  /* Here on business. */
  fogman: [
    ink('M-9 13c-6 0-6-7-1-8-3-6 2-10 6-9 1-5 9-5 10 0 5 0 7 5 4 9 5 2 4 8-2 8z', '#E6EEE6', 2.2),
    ink('M-5.4-6.4c-.6-8.6 11-8.6 10.4 0z', '#22355C', 2),
    ink('M-9.5-6.8H9l-1.5 3H-8z', '#22355C', 1.8),
    flat(circle(-2.8, -0.4, 1.3) + circle(2.6, -0.4, 1.3), 'outline'),
    mark('M8 4.5v-2.5h5v2.5', 'outline', 2),
    ink('M4.5 4.5h12v8.5h-12z', '#905826', 2),
  ],
  /* The new one. It's got the better figure. */
  moon: [
    ink(circle(0, 0, 14), '#FFF6D4', 2.6),
    flat('M3-12.6a13 13 0 0 1 0 25.2 17 17 0 0 0 0-25.2z', '#DCE3C2'),
    flat(circle(-5, -2, 1.9) + circle(4, -2, 1.9), 'outline'),
    mark('M-4 5q3.5 3 7 0', 'outline', 2),
    flat(circle(-8.5, 2.5, 2) + circle(7.5, 2.5, 2), 'pink'),
  ],
  /* The right way up, for here. */
  brolly: [
    mark('M0 5v-16q0-3.5-3.5-3.5T-7-11', 'outline', 4),
    mark('M0 5v-16q0-3.5-3.5-3.5T-7-11', '#D28633', 1.6),
    ink('M-14-2C-12 9-6 13 0 13S12 9 14-2c-3 3-6 3-9 0-3 3-7 3-10 0-3 3-6 3-9 0z', 'tint', 2.4),
    mark('M-5-1Q-4 8 0 12.5 4 8 5-1', 'outline', 1.4),
  ],
  robed: [
    ink('M-9 14C-8.5 2-6-3 0-3s8.5 5 9 17z', 'tint', 2.4),
    ink('M-7-3C-9-14-3-16 0-16s9 2 7 13c-2 3-12 3-14 0z', 'tint', 2.2),
    ink('M-4.4-4.5c-1.5-9 10.3-9 8.8 0-1.5 2.5-7.3 2.5-8.8 0z', '#E8AE7C', 1.8),
    flat(circle(-1.9, -6.5, 1.1) + circle(1.9, -6.5, 1.1), 'outline'),
    mark('M7 2l7-10', 'outline', 4.6),
    mark('M7 2l7-10', 'tint', 2),
  ],
  lounger: [
    ink('M-15 11l5-9h25l-5 9z', 'tint', 2.2),
    mark('M-9.5 10.5l4-8M-1 10.5l4-8M7 10.5l4-8', '#fff', 2.2),
    mark('M2 4h8M2 5l4-6 4 6', 'outline', 5),
    mark('M2 4h8M2 5l4-6 4 6', '#E8AE7C', 2.4),
    ink('M-6 0h9v6h-9z', 'blue', 2),
    ink(circle(-8.5, 1.5, 4.6), '#E8AE7C', 2),
    mark('M-11 .8h4.5', 'outline', 2.8),
  ],
  armchair: [
    mark('M-8 11v3M8 11v3', 'outline', 4.4),
    ink('M-9 5c-3-12-2-19 9-19S12-7 9 5z', 'tint', 2.4),
    ink('M-14 11V1c0-5 6-5 6 0v3H8V1c0-5 6-5 6 0v10z', 'tint', 2.4),
    flat(circle(-3.5, -5.5, 1.7) + circle(3.5, -5.5, 1.7), 'outline'),
    mark('M-6-9l4 1.5M6-9L2-7.5M-2 0q2-1.6 4 0', 'outline', 1.8),
  ],
  /* In the lead. */
  wardrobe: [
    ink('M-13 1l24-4 4 4-3 9-23 2-4-4z', '#B46A34', 2.4),
    mark('M-13 1l2 11M1-1l1 12M-7 4.5l5-.6M5 3.5l5-.6', 'outline', 1.6),
    mark('M-1-1v-13', 'outline', 3),
    ink('M-1-14.5l-7 3-2.5 5 3 1.5 1.5-1.5V-1l11-1.5V-7l2 1 2-3.5-5-5z', 'tint', 2),
  ],
  bathtub: [
    ink(circle(0, -8, 4.4), '#E8AE7C', 2),
    mark('M-5-1q-5-3-4-9M5-1q5-3 4-9', 'outline', 5),
    mark('M-5-1q-5-3-4-9M5-1q5-3 4-9', '#E8AE7C', 2.4),
    flat(circle(-1.5, -8.5, 1) + circle(1.7, -8.5, 1), 'outline'),
    ink('M-13 0h26c0 8-4 11-8 11H-5c-4 0-8-3-8-11z', '#fff', 2.4),
    mark('M-14.5 0h29', 'outline', 5),
    mark('M-14.5 0h29', 'tint', 2.2),
  ],
  door: [
    ink('M-9.5 14v-25q9.5-7 19 0v25z', '#FFF3DC', 2.4),
    ink('M-6.5 14v-23h13v23z', 'tint', 2),
    mark('M-3.5-5.5h7v6h-7zM-3.5 4.5h7v5h-7z', 'outline', 1.4),
    flat(circle(4.2, 2.5, 1.5), 'cab'),
    ink('M-12 13.5h24', 'outline', 2.4),
  ],
  book: [
    ink('M0 6c-4-3-9-3-14-1v-13c5-2 10-2 14 1 4-3 9-3 14-1V5C9 3 4 3 0 6z', '#fff', 2.2),
    mark('M-14 6.5c5-2 10-2 14 1.5C4 4.5 9 4.5 14 6.5', 'tint', 3.6),
    mark('M0-7V6M-10.5-4.5q3-.8 6 .5M-10.5-.5q3-.8 6 .5M4.5-4q3-1.3 6-.5M4.5 0q3-1.3 6-.5', 'outline', 1.3),
  ],
  librarian: [
    ink('M-8 14C-7.5 4-5.5-2 0-2s7.5 6 8 16z', 'tint', 2.4),
    ink(circle(0, -12.5, 3), '#C9D3CF', 1.8),
    ink(circle(0, -6.4, 5.2), '#E8AE7C', 2.2),
    ink('M-5.5-7.5c.6-6 10.4-6 11 0-3-2.2-8-2.2-11 0z', '#C9D3CF', 1.8),
    flat(circle(-2.1, -5.8, 1.5) + circle(2.1, -5.8, 1.5), 'outline'),
    ink('M1.5 2h10v10.5h-10z', 'flame', 2),
    mark('M4 5h5M4 7.8h3', '#fff', 1.4),
  ],
  /* What's on the roofs. This one's down as “other”. */
  roofer: [
    ink('M-9 13C-12-2-8-13 0-13S12-2 9 13c-3 2-15 2-18 0z', 'tint', 2.4),
    ink(circle(-3.4, -4, 3), '#fff', 1.6),
    ink(circle(3.4, -4, 3), '#fff', 1.6),
    flat(circle(-2.7, -3.6, 1.3) + circle(4.1, -3.6, 1.3), 'outline'),
    mark('M-2 3q2 1.5 4 0', 'outline', 1.6),
  ],
  counter: [
    mark('M-7 14L-3-6M7 14L3-6M-6 9.5h12M-5 5h10', 'outline', 3.6),
    mark('M-7 14L-3-6M7 14L3-6M-6 9.5h12M-5 5h10', '#D28633', 1.4),
    ink('M-5 4c0-7 1-10 5-10s5 3 5 10z', 'tint', 2.2),
    ink(circle(0, -9, 4.6), '#E8AE7C', 2),
    ink('M-5-10.5c.5-6 9.5-6 10 0z', 'cab', 1.8),
    ink('M2.5-3.5h8v8.5h-8z', '#fff', 1.8),
    mark('M4.8-1.5v3.5M6.6-1.5v3.5M8.4-1.5v3.5', 'outline', 1.1),
  ],
  /* From Low Tide. They thought the street was a bit dry. */
  swimmer: [
    ink('M-6-4.5c-5-4-8-4-10-2.5 3 2 3 4 3 6 3 0 5 1 6 3zM6-4.5c5-4 8-4 10-2.5-3 2-3 4-3 6-3 0-5 1-6 3z', 'tint', 1.8),
    ink('M-4-9c-1-5 2-7 6-7-1 3 1 4 2 7z', 'tint', 1.8),
    ink(circle(0, -2.5, 6.6), '#5FBFB2', 2.2),
    flat(circle(-2.5, -3, 1.4) + circle(2.5, -3, 1.4), 'outline'),
    mark('M-2 .8q2 1.8 4 0', 'outline', 1.6),
    flat('M-14 11q0-6 5-6 2 0 3 1.5 6 2 12 0Q7 5 9 5q5 0 5 6z', 'foam'),
  ],
  mapSheet: [
    ink('M-14-9l9 3 10-4 9 3V9l-9-3L-5 10l-9-3z', '#FFF3DC', 2.4),
    mark('M-5-6v16M5-10V6', 'outline', 1.6),
    mark('M-11-3l4 5 5-3M1-2l3 4 7-4', 'tint', 2.4),
    mark('M8 1l3 3M11 1L8 4', 'flame', 1.8),
  ],
  /* Upside down. It's somebody's street. */
  roofDown: [
    // Its chimney's underneath, and its front door's at the top.
    ink('M4 5h4.6v8.6H4z', '#F5ECD2', 2),
    ink('M-9.5-14.5h19v16h-19z', '#F5ECD2', 2.4),
    ink('M-14 1h28L0 15z', 'tint', 2.4),
    ink('M-6.5-14.5h5.4v8.6h-5.4z', 'outline', 1),
    ink('M2-8.6h4.6v4.6H2z', 'cab', 1.6),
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
