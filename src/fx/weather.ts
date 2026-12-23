import type { City, Point } from '../game/city.ts';
import { type Bit, drift, toss } from './air.ts';
import { paintAir } from './canvas.ts';
import { among, type Happening, inView, lot, onMap, onScreen, oval, type Scene, sized, thin, wash } from './ground.ts';

/** What falls out of the sky. */

/** Pixels sideways for every one down. */
const SLANT = -0.2;
/** A drop for every this many square pixels of map, and a splash a second for every this many. */
const ROOM = { drop: 1900, splash: 2300 };
const MOST_DROPS = 170;
/** Seconds a splash lasts. */
const SPLASH = 0.42;

/** Outlines of puddles, about 2 across. */
const PUDDLES = [
  'M-.95.05C-1-.4-.45-.5-.1-.42.2-.7.95-.5.98-.05 1 .4.5.42.2.4-.2.62-.9.5-.95.05z',
  'M-1-.1C-.9-.55-.2-.62.15-.5.6-.55 1.05-.2.95.15.85.55.2.6-.1.45-.5.6-1.05.4-1-.1z',
  'M-.9.2C-1.1-.2-.6-.5-.2-.45.1-.65.7-.6.8-.25 1.15 0 .8.5.4.45 0 .65-.7.6-.9.2z',
];

export function rain(city: City): Happening {
  const drops = Array.from({ length: MOST_DROPS }, (_, i) => ({ x: Math.random(), y: Math.random(), near: i % 5 < 2 }));
  const splashes: (Point & { age: number })[] = [];
  const spray: Bit[] = [];
  let due = 0;
  let wet = -1;
  let shapes: Path2D[] | undefined;

  /** Puddles stay where they are, at about a third of the junctions. */
  function puddles(scene: Scene): void {
    const { context, camera, color, now, focus, heading } = scene;
    shapes ??= PUDDLES.map((d) => new Path2D(d));
    const share = 0.38 * thin(scene);
    for (const { id, x, y } of city.corners) {
      const own = lot(id);
      const size = Math.max(9, 19 * camera.scale) * (0.75 + own * 0.9) * among(own, share);
      const at = onScreen(scene, { x: x + own * 22 - 4, y: y + 5 });
      if (size < 1 || !inView(scene, at, 40)) continue;
      context.save();
      context.translate(at.x, at.y);
      context.scale(size, size * 0.8);
      context.fillStyle = color('puddle');
      context.fill(shapes[id % shapes.length] as Path2D);
      context.lineWidth = 1.5 / size;
      context.strokeStyle = color('rain');
      // A ring, somewhere else every time.
      const beat = now * 1.4 + own * 9;
      const wide = beat % 1;
      const where = lot(Math.floor(beat) * 7 + id);
      context.globalAlpha = 1 - wide;
      oval(context, where * 0.9 - 0.45, lot(id + Math.floor(beat)) * 0.4 - 0.2, wide * 0.4, wide * 0.3);
      context.stroke();
      context.restore();
      // You went through it.
      if (heading !== null && wet !== id && Math.hypot(focus.x - x, focus.y - y) < 15) {
        wet = id;
        for (const side of [-90, 90]) {
          toss(spray, { bit: 'dot', n: 20, colors: ['puddle', 'puddle', 'rain', 'foam'], size: [6, 12], life: [0.45, 0.8], speed: [80, 230], arc: 95, aim: heading + side, drag: 3.2, pull: 40, over: 0.12 }, { ...focus, width: 0, height: 0 });
        }
      }
    }
  }

  function splash(scene: Scene): void {
    const { context, width, height, since, color } = scene;
    for (due += (since * width * height) / ROOM.splash; due > 1; due--) splashes.push({ ...onMap(scene, { x: Math.random() * width, y: Math.random() * height }), age: 0 });
    context.strokeStyle = context.fillStyle = color('rain');
    context.lineWidth = 1.4;
    for (const drop of splashes) {
      const share = (drop.age += since) / SPLASH;
      if (share >= 1) continue;
      const { x, y } = onScreen(scene, drop);
      context.globalAlpha = 0.9 * (1 - share);
      oval(context, x, y, 1.5 + share * 7.5, 0.8 + share * 3.8);
      context.stroke();
      // A bit of it jumps.
      if (share < 0.4) context.fillRect(x - 1 + share * 6, y - 1 - Math.sin(share * 7.8) * 8, 2, 2);
    }
    context.globalAlpha = 1;
    while (splashes[0] && splashes[0].age >= SPLASH) splashes.shift();
  }

  function falling({ context, width, height, since, color }: Scene): void {
    const count = Math.min(MOST_DROPS, (width * height) / ROOM.drop);
    const wide = width - SLANT * height;
    context.strokeStyle = color('rain');
    for (const near of [false, true]) {
      const [long, quick] = near ? [25, 1050] : [14, 760];
      context.lineWidth = near ? 2 : 1.3;
      context.globalAlpha = near ? 0.8 : 0.5;
      context.beginPath();
      for (let i = 0; i < count; i++) {
        const drop = drops[i] as (typeof drops)[number];
        if (drop.near !== near) continue;
        drop.y += (quick * since) / (height + 60);
        if (drop.y > 1) Object.assign(drop, { x: Math.random(), y: drop.y % 1 });
        const y = drop.y * (height + 60) - 30;
        const x = drop.x * wide + SLANT * y;
        context.moveTo(x, y);
        context.lineTo(x - SLANT * long, y - long);
      }
      context.stroke();
    }
    context.globalAlpha = 1;
  }

  return {
    under(scene) {
      const { context, sharp, color, camera, since } = scene;
      context.lineCap = 'round';
      wash(scene, 'wet');
      puddles(scene);
      splash(scene);
      drift(spray, since);
      paintAir(context, spray, sharp, color, camera);
      context.setTransform(sharp, 0, 0, sharp, 0, 0);
      falling(scene);
    },
  };
}

/** How far apart the banks of fog repeat, in map units. */
const AGAIN = 1500;
const BANKS = 40;
/** Whichever copy of it is nearest to here. */
const nearest = (value: number, here: number): number => here + ((((value - here) % AGAIN) + AGAIN * 1.5) % AGAIN) - AGAIN / 2;
/** The lumps in one: across, down, and how big, as a share of its width. */
const LUMPS = [
  [-0.86, 0.06, 0.26],
  [-0.46, -0.1, 0.38],
  [0.04, -0.2, 0.46],
  [0.5, -0.04, 0.36],
  [0.88, 0.08, 0.24],
  [-0.2, 0.14, 0.3],
  [0.3, 0.16, 0.28],
] as const;

export function fog(): Happening {
  const banks = Array.from({ length: BANKS }, (_, i) => ({
    x: ((i * 0.7548776662) % 1) * AGAIN,
    y: ((i * 0.569840291) % 1) * AGAIN,
    wide: 90 + lot(i) * 95,
    quick: 9 + lot(i + 5) * 13,
  }));

  /** All the banks in one go, or they'd be darker where they overlap. */
  function outline(scene: Scene, down: number): Path2D {
    const { camera, width, height, now } = scene;
    const middle = onMap(scene, { x: width / 2, y: height / 2 });
    const path = new Path2D();
    for (const bank of banks) {
      const at = onScreen(scene, { x: nearest(bank.x + now * bank.quick, middle.x), y: nearest(bank.y, middle.y) });
      const wide = bank.wide * camera.scale;
      if (!inView(scene, at, wide * 1.4)) continue;
      for (const [x, y, r] of LUMPS) {
        path.moveTo(at.x + (x + r) * wide, at.y + y * wide + down);
        path.arc(at.x + x * wide, at.y + y * wide + down, r * wide, 0, Math.PI * 2);
      }
    }
    return path;
  }

  return {
    under(scene) {
      const { context, width, height, color, now, focus } = scene;
      const back = outline(scene, Math.max(4, 9 * scene.camera.scale));
      const front = outline(scene, 0);
      const you = onScreen(scene, focus);
      const clear = sized(scene, 50) * (1 + Math.sin(now * 1.7) * 0.03);
      // You can see as far as the nearest lamp post, and less well for a bit after that.
      for (const [hole, strong] of [[clear, 0.45], [clear * 1.5, 1]] as const) {
        context.save();
        const seen = new Path2D();
        seen.rect(0, 0, width, height);
        seen.moveTo(you.x + hole, you.y);
        seen.arc(you.x, you.y, hole, 0, Math.PI * 2);
        context.clip(seen, 'evenodd');
        context.fillStyle = color('fog');
        context.globalAlpha = 0.34 * strong;
        context.fillRect(0, 0, width, height);
        context.fillStyle = color('fog-shade');
        context.globalAlpha = 0.5 * strong;
        context.fill(back);
        context.fillStyle = color('fog');
        context.globalAlpha = 0.72 * strong;
        context.fill(front);
        context.restore();
      }
    },
  };
}
