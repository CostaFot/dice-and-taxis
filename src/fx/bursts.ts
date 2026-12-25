import type { Throw } from './air.ts';
import type { Paint } from './paint.ts';

/**
 * What goes up at each moment. Three sizes, so the big ones stay big: a flick for things that
 * happen all the time, a proper burst when a ride turns on it, and a show for the end of the day.
 */

const PARTY: readonly Paint[] = ['cab', 'pink', 'sky', 'lime', 'cream'];

const bursts = {
  /* Flicks */

  /** Another number lands on the dice. */
  tick: [{ bit: 'spike', n: 6, colors: ['cab', 'pink'], size: [12, 18], life: [0.2, 0.34], speed: [90, 190], from: 'edge', arc: 50, drag: 5, aimed: true }],
  /** The driver's said yes. */
  yes: [
    { bit: 'spike', n: 12, colors: ['cab', 'pink', 'cream'], size: [18, 30], life: [0.28, 0.45], speed: [160, 320], from: 'edge', arc: 30, drag: 5, aimed: true },
    { bit: 'star', n: 6, colors: ['cab', 'pink', 'sky'], size: [16, 24], life: [0.5, 0.8], speed: [120, 260], from: 'edge', arc: 60, drag: 2.4, pull: 420, spin: 0.7 },
  ],
  /** Money leaves the purse. */
  spend: [{ bit: 'coin', n: 4, colors: ['cab'], size: [15, 19], life: [0.6, 0.85], speed: [60, 130], from: 'bottom', aim: 180, arc: 130, over: 0.12, pull: 760, tumble: true, spin: 0.4 }],
  /** Money comes in. */
  earn: [
    { bit: 'coin', n: 9, colors: ['cab'], size: [18, 22], life: [0.42, 0.6], speed: [0, 0], gathers: [90, 190], aim: 205, arc: 95, over: 0.3, tumble: true },
    { bit: 'glint', n: 5, colors: ['cab', 'cream'], size: [12, 20], life: [0.25, 0.4], speed: [60, 150], from: 'edge', arc: 60, wait: 0.55, over: 0.2, drag: 3 },
  ],
  /** One star on the receipt. */
  star: [{ bit: 'spike', n: 7, colors: ['star', 'orange'], size: [12, 18], life: [0.24, 0.38], speed: [90, 190], drag: 4.5, aimed: true }],
  /** Whoever brought you, turning up in their report. */
  face: [
    { bit: 'spike', n: 14, colors: ['car', 'cream'], size: [20, 36], life: [0.26, 0.44], speed: [180, 380], from: 'edge', arc: 30, drag: 4.8, aimed: true },
    { bit: 'star', n: 5, colors: ['car', 'cream'], size: [14, 22], life: [0.5, 0.8], speed: [140, 300], from: 'edge', arc: 60, drag: 1.8, pull: 620, spin: 0.7 },
  ],
  /** Off the back wheels of the taxi when it brakes. Up is behind it. */
  skid: [{ bit: 'puff', n: 6, colors: ['cream'], size: [11, 19], life: [0.35, 0.65], speed: [40, 110], arc: 80, over: 0.22, drag: 2.6, grow: 1.7, ends: 'faint' }],
  /** Off the end of the level bar while it's filling up. */
  grind: [{ bit: 'spike', n: 3, colors: ['star', 'cab', 'orange'], size: [10, 18], life: [0.2, 0.4], speed: [120, 280], aim: 35, arc: 90, drag: 2, pull: 500, aimed: true }],
  fine: [
    { bit: 'spike', n: 10, colors: ['go', 'cab'], size: [14, 24], life: [0.26, 0.42], speed: [130, 260], from: 'edge', arc: 40, drag: 5, aimed: true },
    { bit: 'star', n: 4, colors: ['cab', 'cream'], size: [14, 20], life: [0.45, 0.7], speed: [110, 210], from: 'edge', arc: 60, drag: 2.4, pull: 380, spin: 0.6 },
  ],
  rough: [{ bit: 'puff', n: 5, colors: ['cream'], size: [16, 26], life: [0.45, 0.75], speed: [30, 90], from: 'edge', arc: 60, drag: 2.5, grow: 1.7, ends: 'faint' }],
  /** They cancelled. */
  gone: [{ bit: 'puff', n: 9, colors: ['cream'], size: [16, 30], life: [0.6, 1], speed: [60, 150], from: 'top', arc: 150, over: 0.15, drag: 2.4, pull: -110, grow: 1.8, ends: 'faint' }],

  /* What the city does when it's tapped. See `nearby.ts`. */

  splash: [{ bit: 'dot', n: 6, colors: ['sky', 'cream'], size: [6, 10], life: [0.35, 0.6], speed: [90, 180], arc: 100, pull: 620 }],
  duck: [
    { bit: 'duck', n: 1, colors: ['cab'], size: [24, 24], life: [0.75, 0.75], speed: [110, 110], arc: 30, pull: 300 },
    { bit: 'dot', n: 4, colors: ['sky', 'cream'], size: [5, 8], life: [0.3, 0.5], speed: [80, 150], arc: 110, pull: 620 },
  ],
  leaves: [{ bit: 'leaf', n: 4, colors: ['go', 'lime'], size: [12, 17], life: [0.6, 0.95], speed: [70, 150], arc: 150, drag: 1.6, pull: 190, spin: 0.5 }],
  /** It wasn't doing any harm. */
  bird: [
    { bit: 'pigeonUp', n: 1, colors: ['cream'], size: [24, 24], life: [0.9, 0.9], speed: [150, 190], aim: 48, arc: 40, pull: -70, ends: 'faint' },
    { bit: 'feather', n: 1, colors: ['cream'], size: [12, 12], life: [0.9, 0.9], speed: [40, 60], arc: 120, drag: 1.5, pull: 60, spin: 0.4 },
  ],
  dust: [{ bit: 'puff', n: 4, colors: ['cream'], size: [9, 15], life: [0.35, 0.6], speed: [25, 70], from: 'edge', arc: 60, drag: 2.5, grow: 1.6, ends: 'faint' }],
  windows: [{ bit: 'glint', n: 4, colors: ['cab', 'cream'], size: [11, 18], life: [0.3, 0.5], speed: [0, 12], from: 'inside', over: 0.3 }],
  litter: [{ bit: 'paper', n: 2, colors: ['cream'], size: [13, 16], life: [0.8, 1.1], speed: [90, 150], arc: 100, drag: 1.4, pull: 120, tumble: true }],
  frog: [{ bit: 'frog', n: 1, colors: ['go'], size: [24, 24], life: [0.62, 0.62], speed: [170, 170], aim: 24, arc: 20, pull: 540 }],
  /** Whoever was walking past. They thought it was going to rain. */
  shopper: [{ bit: 'shopper', n: 1, colors: ['pink', 'teal', 'violet'], size: [26, 26], life: [0.6, 0.6], speed: [130, 130], arc: 0, pull: 460 }],
  suit: [{ bit: 'suit', n: 1, colors: ['steel', 'blue'], size: [26, 26], life: [0.6, 0.6], speed: [130, 130], arc: 0, pull: 460 }],
  townie: [{ bit: 'townie', n: 1, colors: ['orange', 'teal', 'violet'], size: [26, 26], life: [0.6, 0.6], speed: [130, 130], arc: 0, pull: 460 }],
  /** Somebody who lives down there. They thought that you'd knocked. */
  lowTider: [
    { bit: 'swimmer', n: 1, colors: ['orange', 'violet', 'go'], size: [27, 27], life: [0.8, 0.8], speed: [130, 130], arc: 0, pull: 340 },
    { bit: 'dot', n: 4, colors: ['sky', 'cream'], size: [5, 8], life: [0.3, 0.5], speed: [80, 150], arc: 110, pull: 620 },
  ],
  robed: [{ bit: 'robed', n: 1, colors: ['violet', 'teal'], size: [27, 27], life: [0.6, 0.6], speed: [130, 130], arc: 0, pull: 460 }],
  /** Nobody's behind it. It only wanted to know who that was. */
  door: [{ bit: 'door', n: 1, colors: ['teal', 'flame', 'blue', 'violet'], size: [27, 27], life: [0.6, 0.6], speed: [130, 130], arc: 0, pull: 460 }],

  /* Bursts */

  brilliant: [
    { bit: 'ring', n: 1, colors: ['cream'], size: [360, 360], life: [0.42, 0.42], speed: [0, 0] },
    { bit: 'spike', n: 18, colors: ['cab', 'pink', 'cream'], size: [28, 52], life: [0.3, 0.5], speed: [300, 600], from: 'edge', arc: 40, drag: 4.5, aimed: true },
    { bit: 'star', n: 18, colors: ['cab', 'pink', 'sky'], size: [20, 36], life: [0.9, 1.4], speed: [300, 680], aim: -18, arc: 150, drag: 1.3, pull: 860, spin: 0.8 },
    { bit: ['flake', 'ribbon', 'dot'], n: 34, colors: PARTY, size: [10, 16], life: [1.1, 1.8], speed: [340, 820], aim: -18, arc: 130, drag: 1.9, pull: 560, spin: 0.8, tumble: true },
  ],
  disaster: [
    { bit: 'ring', n: 1, colors: ['flame'], size: [280, 280], life: [0.36, 0.36], speed: [0, 0] },
    { bit: 'shard', n: 18, colors: ['flame', 'orange', 'cream', 'steel'], size: [16, 32], life: [0.7, 1.1], speed: [280, 640], from: 'edge', arc: 70, drag: 1.4, pull: 1100, spin: 1.6 },
    { bit: 'puff', n: 9, colors: ['steel', 'cream', 'steel'], size: [22, 40], life: [0.7, 1.2], speed: [50, 190], arc: 200, over: 0.2, drag: 2, pull: -90, grow: 2, ends: 'faint' },
  ],
  onTime: [
    { bit: 'spike', n: 18, colors: ['go', 'cab', 'cream'], size: [22, 40], life: [0.28, 0.46], speed: [220, 460], from: 'edge', arc: 24, drag: 5, aimed: true },
    { bit: 'star', n: 9, colors: ['cab', 'pink', 'sky'], size: [16, 28], life: [0.7, 1.1], speed: [200, 420], from: 'edge', arc: 60, drag: 1.5, pull: 720, spin: 0.8 },
    { bit: ['flake', 'ribbon', 'dot'], n: 18, colors: PARTY, size: [8, 14], life: [0.9, 1.5], speed: [200, 460], from: 'edge', arc: 80, drag: 2, pull: 480, spin: 0.8, tumble: true },
  ],
  missed: [
    { bit: 'puff', n: 9, colors: ['cream'], size: [18, 32], life: [0.5, 0.9], speed: [70, 170], from: 'edge', arc: 40, drag: 3, grow: 1.8, ends: 'faint' },
  ],
  /** What they'd been hiding is out. The question marks don't need to stay. */
  secret: [
    { bit: 'query', n: 7, colors: ['secret', 'pink', 'violet'], size: [20, 34], life: [0.7, 1.1], speed: [140, 300], from: 'edge', arc: 60, drag: 1.8, pull: 300, spin: 0.35 },
    { bit: 'glint', n: 10, colors: ['violet', 'pink', 'cream'], size: [12, 26], life: [0.4, 0.8], speed: [80, 240], from: 'edge', arc: 50, over: 0.2, drag: 2.6 },
  ],
  /** A driver's turned into something else. */
  turn: [
    { bit: 'ring', n: 1, colors: ['cream'], size: [230, 230], life: [0.36, 0.36], speed: [0, 0] },
    { bit: 'puff', n: 9, colors: ['cream', 'steel'], size: [20, 34], life: [0.5, 0.9], speed: [70, 190], from: 'edge', arc: 50, drag: 2.8, grow: 1.8, ends: 'faint' },
    { bit: 'spike', n: 16, colors: ['cab', 'pink', 'cream'], size: [22, 42], life: [0.28, 0.46], speed: [220, 460], from: 'edge', arc: 30, drag: 4.8, aimed: true },
  ],
  /** Something that hardly ever happens is happening. */
  strange: [
    { bit: 'glint', n: 16, colors: ['lime', 'violet', 'cream'], size: [12, 30], life: [0.7, 1.4], speed: [20, 90], from: 'edge', arc: 40, over: 0.7, drag: 1, pull: -40 },
  ],
  level: [
    { bit: 'ring', n: 1, colors: ['star'], size: [240, 240], life: [0.4, 0.4], speed: [0, 0] },
    { bit: 'star', n: 16, colors: ['star', 'cab', 'pink'], size: [16, 30], life: [0.7, 1.2], speed: [200, 460], arc: 200, drag: 1.4, pull: 700, spin: 0.8 },
    { bit: 'spike', n: 12, colors: ['star', 'cream'], size: [20, 36], life: [0.28, 0.45], speed: [220, 420], drag: 4.5, aimed: true },
  ],

  /* The end of the day. Both of these come up from the bottom corners. */

  done: [
    { bit: ['flake', 'ribbon', 'dot'], n: 60, colors: PARTY, size: [9, 16], life: [1.8, 2.8], speed: [800, 1700], arc: 30, over: 0.3, drag: 1.8, pull: 560, spin: 0.7, tumble: true },
    { bit: 'star', n: 12, colors: ['cab', 'pink', 'sky'], size: [18, 30], life: [1.6, 2.3], speed: [800, 1500], arc: 26, over: 0.25, drag: 1.6, pull: 700, spin: 0.8 },
  ],
  perfect: [
    { bit: ['flake', 'ribbon', 'dot'], n: 90, colors: PARTY, size: [9, 17], life: [1.9, 3], speed: [800, 1800], arc: 34, over: 1.4, drag: 1.7, pull: 540, spin: 0.7, tumble: true },
    { bit: ['star', 'die', 'coin'], n: 30, colors: ['cab', 'pink', 'sky', 'teal'], size: [20, 34], life: [1.7, 2.5], speed: [850, 1600], arc: 28, over: 1.5, drag: 1.5, pull: 700, spin: 0.8 },
  ],
  /** All that was left in the purse. */
  moth: [{ bit: 'moth', n: 1, colors: ['cream'], size: [30, 30], life: [3.2, 3.2], speed: [58, 58], aim: 28, arc: 10, tumble: true }],

  /* The boot. See `src/ui/Boot.tsx`. */

  /** The lid jumps while it's still shut. */
  peek: [{ bit: 'glint', n: 5, colors: ['cab', 'cream'], size: [12, 24], life: [0.4, 0.8], speed: [90, 220], from: 'inside', arc: 110, over: 0.12, drag: 1.8, pull: 60 }],
  /** The lid goes up, and everything in there with it. */
  boot: [
    { bit: 'ring', n: 1, colors: ['cream'], size: [620, 620], life: [0.5, 0.5], speed: [0, 0] },
    { bit: 'spike', n: 26, colors: ['cab', 'pink', 'cream'], size: [40, 80], life: [0.3, 0.55], speed: [500, 1000], arc: 190, drag: 3.6, aimed: true },
    { bit: 'coin', n: 30, colors: ['cab'], size: [24, 36], life: [1.6, 2.2], speed: [700, 1450], arc: 60, over: 0.8, drag: 0.4, pull: 1700, spin: 0.5, tumble: true },
    { bit: ['cone', 'welly', 'sandwich', 'lid', 'duck', 'tyre'], n: 8, colors: ['teal', 'pink', 'sky'], size: [44, 62], life: [1.7, 2.3], speed: [860, 1400], arc: 62, over: 0.6, drag: 0.3, pull: 1700, spin: 0.8 },
    { bit: ['star', 'die'], n: 12, colors: ['pink', 'sky', 'teal', 'cab'], size: [24, 38], life: [1.5, 2.1], speed: [700, 1450], arc: 66, over: 0.7, drag: 0.4, pull: 1600, spin: 0.9 },
  ],
  /** Another one, when there's more than one to pick. */
  again: [
    { bit: 'spike', n: 18, colors: ['cab', 'pink', 'cream'], size: [34, 64], life: [0.3, 0.5], speed: [420, 820], arc: 190, drag: 3.8, aimed: true },
    { bit: 'coin', n: 22, colors: ['cab'], size: [22, 30], life: [1.5, 2], speed: [700, 1300], arc: 52, over: 0.6, drag: 0.4, pull: 1700, spin: 0.5, tumble: true },
    { bit: ['cone', 'welly', 'sandwich', 'lid', 'duck', 'tyre'], n: 4, colors: ['teal', 'pink', 'sky'], size: [42, 56], life: [1.6, 2.1], speed: [860, 1250], arc: 56, over: 0.4, drag: 0.3, pull: 1700, spin: 0.8 },
  ],
  /** One of the three stops going round. */
  lands: [
    { bit: 'ring', n: 1, colors: ['cream'], size: [190, 190], life: [0.34, 0.34], speed: [0, 0] },
    { bit: 'spike', n: 14, colors: ['cab', 'cream', 'pink'], size: [24, 42], life: [0.26, 0.44], speed: [260, 460], from: 'edge', arc: 30, drag: 4.8, aimed: true },
    { bit: 'star', n: 6, colors: ['cab', 'cream'], size: [16, 26], life: [0.5, 0.8], speed: [180, 320], from: 'edge', arc: 60, drag: 1.8, pull: 700, spin: 0.8 },
  ],
  /** And that's the last of the three. */
  last: [
    { bit: 'coin', n: 20, colors: ['cab'], size: [22, 32], life: [1.4, 2], speed: [900, 1500], arc: 44, over: 0.16, drag: 0.4, pull: 1900, spin: 0.5, tumble: true },
    { bit: 'star', n: 14, colors: ['pink', 'sky', 'cab', 'lime'], size: [24, 40], life: [1.2, 1.9], speed: [900, 1500], arc: 56, over: 0.16, drag: 0.5, pull: 1800, spin: 0.9 },
  ],
  /* What's new at the end of a day. See `src/ui/Unlocks.tsx`. */

  /** Somebody's card turns over. */
  unlock: [
    { bit: 'spike', n: 14, colors: ['car', 'cream'], size: [24, 44], life: [0.28, 0.46], speed: [240, 480], from: 'edge', arc: 30, drag: 4.8, aimed: true },
    { bit: 'star', n: 8, colors: ['car', 'car', 'cream'], size: [16, 28], life: [0.6, 1], speed: [200, 420], from: 'edge', arc: 60, drag: 1.5, pull: 760, spin: 0.8 },
    { bit: ['flake', 'ribbon', 'dot'], n: 12, colors: ['car', 'car', 'cream'], size: [8, 14], life: [0.8, 1.3], speed: [180, 420], from: 'edge', arc: 80, drag: 2, pull: 480, spin: 0.8, tumble: true },
  ],
  /** The ring round it, which not every one of them gets. It's a flash, and there can only be so many of those in a second. */
  unlockRing: [{ bit: 'ring', n: 1, colors: ['car'], size: [230, 230], life: [0.36, 0.36], speed: [0, 0] }],
  /** One face out of a lot of them. */
  arrives: [{ bit: 'spike', n: 5, colors: ['car', 'cream'], size: [13, 21], life: [0.2, 0.34], speed: [100, 210], from: 'edge', arc: 50, drag: 5, aimed: true }],
  /** A whole city. Nothing else on the page gets this much. */
  city: [
    { bit: 'spike', n: 28, colors: ['cab', 'pink', 'cream'], size: [36, 72], life: [0.3, 0.55], speed: [380, 800], from: 'edge', arc: 30, drag: 4, aimed: true },
    { bit: ['star', 'die', 'coin'], n: 26, colors: ['cab', 'pink', 'sky', 'teal'], size: [22, 38], life: [1.2, 1.9], speed: [500, 1150], from: 'top', arc: 80, over: 0.35, drag: 0.8, pull: 1200, spin: 0.9 },
    { bit: ['flake', 'ribbon', 'dot'], n: 60, colors: PARTY, size: [9, 16], life: [1.5, 2.6], speed: [500, 1300], from: 'top', arc: 90, over: 0.5, drag: 1.7, pull: 620, spin: 0.8, tumble: true },
  ],
  cityRing: [{ bit: 'ring', n: 1, colors: ['sky'], size: [420, 420], life: [0.5, 0.5], speed: [0, 0] }],

  /** That one, then. */
  pick: [
    { bit: 'spike', n: 24, colors: ['cab', 'pink', 'cream'], size: [26, 48], life: [0.28, 0.48], speed: [260, 520], from: 'edge', arc: 24, drag: 4.8, aimed: true },
    { bit: 'star', n: 14, colors: ['cab', 'pink', 'sky'], size: [18, 32], life: [0.6, 1], speed: [240, 460], from: 'edge', arc: 60, drag: 1.5, pull: 820, spin: 0.9 },
  ],
} satisfies Record<string, readonly Throw[]>;

export type BurstId = keyof typeof bursts;
export const BURSTS: Record<BurstId, readonly Throw[]> = bursts;
