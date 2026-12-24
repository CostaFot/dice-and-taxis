import type { BitId } from '../art/bits.ts';
import type { City, Point } from '../game/city.ts';
import { type Bit, drift, type Throw, toss } from './air.ts';
import { paintAir } from './canvas.ts';
import { among, type Happening, inView, lot, onMap, onScreen, oval, put, type Scene, sized, stand, thin, wash } from './ground.ts';
import type { Paint } from './paint.ts';

/** What falls out of the sky. */

/** Pixels sideways for every one down. */
const SLANT = -0.2;
/** A drop for every this many square pixels of map, and a splash a second for every this many. */
const ROOM = { drop: 1900, splash: 2300 };
const MOST_DROPS = 170;
/** Seconds a splash lasts. */
const SPLASH = 0.42;

/** Outlines of puddles, about 2 across. */
export const PUDDLES = [
  'M-.95.05C-1-.4-.45-.5-.1-.42.2-.7.95-.5.98-.05 1 .4.5.42.2.4-.2.62-.9.5-.95.05z',
  'M-1-.1C-.9-.55-.2-.62.15-.5.6-.55 1.05-.2.95.15.85.55.2.6-.1.45-.5.6-1.05.4-1-.1z',
  'M-.9.2C-1.1-.2-.6-.5-.2-.45.1-.65.7-.6.8-.25 1.15 0 .8.5.4.45 0 .65-.7.6-.9.2z',
];

/** What it's raining. */
interface Wet {
  over: Paint;
  drop: Paint;
  puddle: Paint;
  /** Puddles that are up to something. */
  fizz?: Paint;
}

export const rain = (city: City): Happening => raining(city, { over: 'wet', drop: 'rain', puddle: 'puddle' });

export function raining(city: City, { over, drop: falls, puddle, fizz }: Wet): Happening {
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
      context.fillStyle = color(puddle);
      context.fill(shapes[id % shapes.length] as Path2D);
      context.lineWidth = 1.5 / size;
      context.strokeStyle = color(falls);
      // A ring, somewhere else every time.
      const beat = now * 1.4 + own * 9;
      const wide = beat % 1;
      const where = lot(Math.floor(beat) * 7 + id);
      context.globalAlpha = 1 - wide;
      oval(context, where * 0.9 - 0.45, lot(id + Math.floor(beat)) * 0.4 - 0.2, wide * 0.4, wide * 0.3);
      context.stroke();
      context.restore();
      if (fizz) {
        for (const i of [0, 1, 2]) {
          const rise = (now * 0.7 + lot(id * 5 + i)) % 1;
          put(scene, 'dot', fizz, at.x + (lot(id + i * 9) - 0.5) * size * 1.3, at.y - rise * size * 1.1, size * 0.34 * Math.sin(rise * Math.PI), { alpha: 0.9 });
        }
      }
      // You went through it.
      if (heading !== null && wet !== id && Math.hypot(focus.x - x, focus.y - y) < 15) {
        wet = id;
        for (const side of [-90, 90]) {
          toss(spray, { bit: 'dot', n: 20, colors: [puddle, puddle, falls, 'foam'], size: [6, 12], life: [0.45, 0.8], speed: [80, 230], arc: 95, aim: heading + side, drag: 3.2, pull: 40, over: 0.12 }, { ...focus, width: 0, height: 0 });
        }
      }
    }
  }

  function splash(scene: Scene): void {
    const { context, width, height, since, color } = scene;
    for (due += (since * width * height) / ROOM.splash; due > 1; due--) splashes.push({ ...onMap(scene, { x: Math.random() * width, y: Math.random() * height }), age: 0 });
    context.strokeStyle = context.fillStyle = color(falls);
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

  function drizzle({ context, width, height, since, color }: Scene): void {
    const count = Math.min(MOST_DROPS, (width * height) / ROOM.drop);
    const wide = width - SLANT * height;
    context.strokeStyle = color(falls);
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
      wash(scene, over);
      puddles(scene);
      splash(scene);
      drift(spray, since);
      paintAir(context, spray, sharp, color, camera);
      context.setTransform(sharp, 0, 0, sharp, 0, 0);
      drizzle(scene);
    },
  };
}

export interface Falling {
  look: BitId;
  tints: readonly Paint[];
  /** How many there are on a full screen. */
  many: number;
  size: readonly [from: number, to: number];
  /** Pixels a second, down and sideways. */
  speed: number;
  slant?: number;
  /** Pixels it swings from side to side, and times a second. */
  sway?: number;
  /** Turns a second. */
  spin?: number;
  alpha?: number;
}

/** Things coming down in front of the map, not quite straight. */
export function falling({ look, tints, many, size: [small, large], speed, slant = 0, sway = 0, spin = 0, alpha = 1 }: Falling) {
  const all = Array.from({ length: many }, (_, i) => ({ x: lot(i * 3 + 1), y: lot(i * 7 + 2), own: lot(i), tint: tints[i % tints.length] as Paint }));
  return (scene: Scene): void => {
    const { width, height, now, since } = scene;
    const count = Math.min(many, (many * width * height) / 130_000);
    const wide = width + Math.abs(slant) * height + 40;
    for (const [i, one] of all.entries()) {
      if (i >= count) break;
      one.y += (since * speed * (0.7 + one.own * 0.6)) / (height + 60);
      if (one.y > 1 || one.y < 0) Object.assign(one, { x: Math.random(), y: one.y - Math.floor(one.y) });
      const y = one.y * (height + 60) - 30;
      const x = one.x * wide - 20 - Math.max(0, slant * height) + slant * y + Math.sin(now * 1.7 + one.own * 40) * sway;
      put(scene, look, one.tint, x, y, small + (large - small) * one.own, { turn: one.own * 6 + now * spin * Math.PI * 2 * (i % 2 ? 1 : -1), alpha });
    }
  };
}

/** What's settled at the corners. It goes everywhere when you drive through it. */
export function heaps(city: City, share: number, draw: (scene: Scene, at: Point, size: number, id: number) => void, spill: Omit<Throw, 'aim'>) {
  const air: Bit[] = [];
  let through = -1;
  return (scene: Scene): void => {
    const { camera, focus, heading } = scene;
    for (const { id, x, y } of city.corners) {
      const own = lot(id);
      const size = Math.max(9, 21 * camera.scale) * (0.8 + own) * among(own, share * thin(scene));
      const at = onScreen(scene, { x: x + own * 24 - 6, y: y + 6 });
      if (size < 1 || !inView(scene, at, 40)) continue;
      draw(scene, at, size, id);
      if (heading !== null && through !== id && Math.hypot(focus.x - x, focus.y - y) < 15) {
        through = id;
        for (const side of [-90, 90]) toss(air, { ...spill, aim: heading + side }, { ...focus, width: 0, height: 0 });
      }
    }
    drift(air, scene.since);
    paintAir(scene.context, air, scene.sharp, scene.color, camera);
    scene.context.setTransform(scene.sharp, 0, 0, scene.sharp, 0, 0);
  };
}

const AUTUMN: readonly Paint[] = ['orange', 'flame', 'cab', 'orange'];

/** They've all come down at once. */
export function leaves(city: City): Happening {
  const down = falling({ look: 'leaf', tints: AUTUMN, many: 46, size: [10, 19], speed: 62, slant: 0.35, sway: 16, spin: 0.16 });
  const piles = heaps(
    city,
    0.5,
    (scene, at, size, id) => {
      for (let i = 0; i < 5; i++) put(scene, 'leaf', AUTUMN[(id + i) % AUTUMN.length] as Paint, at.x + (lot(id + i) - 0.5) * size * 1.5, at.y + (lot(id * 3 + i) - 0.5) * size, size * 0.85, { turn: lot(id + i * 5) * 6 });
    },
    { bit: 'leaf', n: 9, colors: AUTUMN, size: [10, 16], life: [0.7, 1.4], speed: [50, 170], arc: 110, drag: 2.6, pull: 26, spin: 0.9 },
  );
  return {
    under(scene) {
      piles(scene);
      down(scene);
    },
  };
}

/** Nobody saw it coming, apart from the forecast. */
export function snow(city: City): Happening {
  const down = falling({ look: 'dot', tints: ['snow'], many: 90, size: [3, 8], speed: 74, slant: 0.12, sway: 11, alpha: 0.95 });
  let shapes: Path2D[] | undefined;
  const drifts = heaps(
    city,
    0.62,
    (scene, at, size, id) => {
      const { context, color, sharp } = scene;
      shapes ??= PUDDLES.map((d) => new Path2D(d));
      context.setTransform(size * 1.25 * sharp, 0, 0, size * sharp, at.x * sharp, at.y * sharp);
      context.fillStyle = color('snow');
      context.fill(shapes[id % shapes.length] as Path2D);
      context.setTransform(sharp, 0, 0, sharp, 0, 0);
      if (id % 6 === 0) stand(scene, 'snowman', id % 4 ? 'flame' : 'teal', { x: at.x, y: at.y - size * 0.1 }, sized(scene, 27));
    },
    { bit: 'dot', n: 22, colors: ['snow'], size: [5, 11], life: [0.4, 0.8], speed: [60, 210], arc: 95, drag: 3, pull: 40, over: 0.12 },
  );
  return {
    under(scene) {
      wash(scene, 'frost');
      drifts(scene);
      down(scene);
    },
  };
}

/** For an hour, all of it looks as if it was meant to. */
export function golden({ corners }: City): Happening {
  const motes = falling({ look: 'dot', tints: ['cab', 'cream'], many: 26, size: [3, 6], speed: -13, sway: 26, alpha: 0.8 });
  return {
    under(scene) {
      const { context, width, height, now, color } = scene;
      wash(scene, 'golden');
      // Long light, coming in low from one side.
      context.fillStyle = color('golden');
      for (const i of [0, 1, 2, 3]) {
        const x = ((i * 0.31 + now * 0.012) % 1.3) * (width + 160) - 160;
        const wide = 26 + lot(i) * 46;
        context.beginPath();
        context.moveTo(x, -10);
        context.lineTo(x + wide, -10);
        context.lineTo(x + wide - height * 0.6, height + 10);
        context.lineTo(x - height * 0.6, height + 10);
        context.fill();
      }
      const share = 0.4 * thin(scene);
      for (const { id, x, y } of corners) {
        const own = lot(id);
        const at = onScreen(scene, { x, y });
        const beat = Math.sin(now * 1.3 + own * 40) ** 9;
        if (own < share && beat > 0.02 && inView(scene, at, 20)) put(scene, 'glint', 'cab', at.x, at.y - 6, 17 * beat, { turn: now * 0.4 });
      }
      motes(scene);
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

/** One bank of fog, drawn once in each colour it's been. After that it's a picture that gets moved: filling the shapes is what a phone can't keep up with. */
const banked = new Map<string, HTMLCanvasElement>();
/** How big that picture is, in bank widths. */
const ACROSS = 2.4;
const TALL = 4 / 3;

function bankIn(paint: string): HTMLCanvasElement {
  let picture = banked.get(paint);
  if (!picture) {
    picture = document.createElement('canvas');
    const wide = 300;
    picture.width = wide * ACROSS;
    picture.height = wide * TALL;
    const pen = picture.getContext('2d') as CanvasRenderingContext2D;
    pen.setTransform(wide, 0, 0, wide, picture.width / 2, wide * 0.7);
    pen.fillStyle = paint;
    for (const [x, y, r] of LUMPS) {
      pen.moveTo(x + r, y);
      pen.arc(x, y, r, 0, Math.PI * 2);
    }
    pen.fill();
    banked.set(paint, picture);
  }
  return picture;
}

/**
 * Two to paint on out of sight: all the banks, solid, so that they're no darker where they overlap, and then the whole
 * fog. Every map shares them, because Firefox is slow to give a canvas back.
 */
let hidden: [HTMLCanvasElement, HTMLCanvasElement] | undefined;

export function fog(): Happening {
  const banks = Array.from({ length: BANKS }, (_, i) => ({
    x: ((i * 0.7548776662) % 1) * AGAIN,
    y: ((i * 0.569840291) % 1) * AGAIN,
    wide: 90 + lot(i) * 95,
    quick: 9 + lot(i + 5) * 13,
  }));

  return {
    under(scene) {
      const { context, sharp, camera, width, height, color, now, focus } = scene;
      hidden ??= [document.createElement('canvas'), document.createElement('canvas')];
      const [solidly, whole] = hidden;
      const [all, own] = hidden.map((canvas) => {
        if (canvas.width !== context.canvas.width || canvas.height !== context.canvas.height) {
          canvas.width = context.canvas.width;
          canvas.height = context.canvas.height;
        }
        const pen = canvas.getContext('2d') as CanvasRenderingContext2D;
        pen.setTransform(sharp, 0, 0, sharp, 0, 0);
        pen.globalAlpha = 1;
        pen.globalCompositeOperation = 'source-over';
        pen.clearRect(0, 0, width, height);
        return pen;
      }) as [CanvasRenderingContext2D, CanvasRenderingContext2D];

      const bank = bankIn(color('fog'));
      const middle = onMap(scene, { x: width / 2, y: height / 2 });
      for (const one of banks) {
        const at = onScreen(scene, { x: nearest(one.x + now * one.quick, middle.x), y: nearest(one.y, middle.y) });
        const wide = one.wide * camera.scale;
        if (inView(scene, at, wide * 1.4)) all.drawImage(bank, at.x - (wide * ACROSS) / 2, at.y - wide * 0.7, wide * ACROSS, wide * TALL);
      }

      // As thick as two coats, and only painted once.
      const thickly = (alpha: number) => 1 - (1 - alpha * 0.45) * (1 - alpha);
      own.globalAlpha = thickly(0.5);
      own.drawImage(solidly, 0, Math.max(4, 9 * camera.scale), width, height);
      own.globalAlpha = 1;
      own.globalCompositeOperation = 'source-in';
      own.fillStyle = color('fog-shade');
      own.fillRect(0, 0, width, height);
      own.globalCompositeOperation = 'source-over';
      own.globalAlpha = thickly(0.72);
      own.drawImage(solidly, 0, 0, width, height);
      own.globalCompositeOperation = 'destination-over';
      own.globalAlpha = thickly(0.34);
      own.fillStyle = color('fog');
      own.fillRect(0, 0, width, height);

      // You can see as far as the nearest lamp post, and less well for a bit after that.
      const you = onScreen(scene, focus);
      const clear = sized(scene, 50) * (1 + Math.sin(now * 1.7) * 0.03);
      own.globalCompositeOperation = 'destination-out';
      for (const [far, gone] of [[clear * 1.5, 0.45], [clear, 1]] as const) {
        own.globalAlpha = gone;
        own.beginPath();
        own.arc(you.x, you.y, far, 0, Math.PI * 2);
        own.fill();
      }
      context.drawImage(whole, 0, 0, width, height);
    },
  };
}
