import type { BitId } from '../art/bits.ts';
import { type City, type Point, roadId } from '../game/city.ts';
import type { Trouble } from '../game/trouble.ts';
import { type Bit, toss } from './air.ts';
import { people, roofs } from './fantasy.ts';
import { among, type Happening, hides, inView, lot, onMap, onScreen, oval, point, put, type Scene, shadow, sized, solid, stand, thin, wash } from './ground.ts';
import { flood } from './normal.ts';
import type { Paint } from './paint.ts';
import { crowd, flying, jam, kerbs, spread, type Standing } from './streetlife.ts';
import { falling, fog, PUDDLES } from './weather.ts';

/** What goes on over Eldritch City. It's all been reported, and somebody's coming on Tuesday. */

const COATS: readonly Paint[] = ['teal', 'violet', 'orange', 'blue', 'cab', 'go'];
const DOORS: readonly Paint[] = ['teal', 'flame', 'blue', 'violet', 'go'];
const CARS: readonly Paint[] = ['cream', 'teal', 'orange', 'steel', 'cab', 'violet'];

/* The weather */

/** Here on business. Some of it's got a hat. */
export function visitingFog(city: City): Happening {
  const banks = fog();
  const spots = city.corners.filter(({ id }) => lot(id) < 0.34);
  return {
    under(scene) {
      banks.under?.(scene);
      const { now } = scene;
      const share = 0.34 * thin(scene);
      const all: Standing[] = [];
      for (const { id, x, y } of spots) {
        const own = lot(id * 7 + 3);
        // Up the road, a look at its watch, and back. It's early.
        const beat = now * 0.13 + own * 5;
        const far = Math.abs((((beat % 2) + 2) % 2) - 1);
        const at = onScreen(scene, { x: x + 14 + (far - 0.5) * 54, y: y + 8 });
        const here = among(lot(id), share);
        if (here > 0 && inView(scene, at, 40)) all.push({ at, paint: 'cream', size: sized(scene, 31) * here, flip: ((beat % 2) + 2) % 2 > 1, up: 2 + Math.sin(now * 2.2 + own * 30) * 2 });
      }
      crowd(scene, 'fogman', all);
    },
    over: banks.over && ((scene) => banks.over?.(scene)),
  };
}

/** It's come down for a look. It's looking at you. */
export function secondMoon({ corners }: City): Happening {
  const motes = falling({ look: 'glint', tints: ['cream', 'cab'], many: 12, size: [5, 10], speed: 12, sway: 22, spin: 0.1, alpha: 0.85 });
  let at: Point | undefined;
  return {
    under(scene) {
      const { context, color, now, since, focus, width, height } = scene;
      // Over your shoulder, wherever that is, and never quite in the way.
      const you = onScreen(scene, focus);
      const reach = Math.min(width * 0.32, 118);
      const wanted = onMap(scene, { x: you.x + (you.x > width / 2 ? -reach : reach), y: Math.max(44, Math.min(height - 40, you.y - Math.min(height * 0.24, 80))) });
      at ??= wanted;
      const ease = 1 - Math.exp(-since * 0.9);
      at = { x: at.x + (wanted.x - at.x) * ease, y: at.y + (wanted.y - at.y) * ease };
      const on = onScreen(scene, at);
      const size = sized(scene, 74);
      for (const [wide, alpha] of [[2.3, 0.14], [1.6, 0.18], [1, 0.24]] as const) {
        context.globalAlpha = alpha;
        context.fillStyle = color('golden');
        oval(context, on.x, on.y + size * 0.9, size * wide, size * wide * 0.5);
        context.fill();
        context.fill();
      }
      context.globalAlpha = 1;
      const share = 0.4 * thin(scene);
      for (const { id, x, y } of corners) {
        const own = lot(id);
        const beat = Math.sin(now * 1.3 + own * 40) ** 9;
        const corner = onScreen(scene, { x, y });
        if (own < share && beat > 0.02 && inView(scene, corner, 20)) put(scene, 'glint', 'cream', corner.x, corner.y - 6, 16 * beat, { turn: now * 0.4 });
      }
      motes(scene);
    },
    over(scene) {
      if (!at) return;
      const { now } = scene;
      const on = onScreen(scene, at);
      const size = sized(scene, 74);
      const y = on.y + Math.sin(now * 1.1) * 5;
      if (inView(scene, on, size)) put(scene, 'moon', 'cream', on.x, y, size, { turn: Math.sin(now * 0.7) * 0.12, alpha: solid(scene, { x: on.x, y }, size * 0.8) });
    },
  };
}

/** From underneath. The splash comes first. */
export function risingRain({ corners }: City): Happening {
  const drops = Array.from({ length: 150 }, (_, i) => ({ x: lot(i * 3 + 1), y: lot(i * 7 + 2), near: i % 5 < 2 }));
  let shapes: Path2D[] | undefined;
  return {
    under(scene) {
      const { context, width, height, since, now, color, camera } = scene;
      wash(scene, 'wet');
      shapes ??= PUDDLES.map((d) => new Path2D(d));
      const share = 0.36 * thin(scene);
      for (const { id, x, y } of corners) {
        const own = lot(id);
        const size = Math.max(9, 19 * camera.scale) * (0.75 + own * 0.9) * among(own, share);
        const at = onScreen(scene, { x: x + own * 22 - 4, y: y + 5 });
        if (size < 1 || !inView(scene, at, 60)) continue;
        context.save();
        context.translate(at.x, at.y);
        context.scale(size, size * 0.8);
        context.fillStyle = color('puddle');
        context.fill(shapes[id % shapes.length] as Path2D);
        context.restore();
        // It leaves the way that it came in, last week.
        for (const i of [0, 1, 2]) {
          const rise = (now * 0.9 + lot(id * 5 + i)) % 1;
          put(scene, 'dot', i ? 'rain' : 'puddle', at.x + (lot(id + i * 9) - 0.5) * size * 1.3, at.y - rise * rise * size * 4.5, size * 0.42 * (1 - rise * 0.6), { alpha: 1 - rise * 0.7 });
        }
        // Issued for the feet.
        if (id % 3 === 0) {
          const bob = sized(scene, 5) * Math.sin(now * 1.6 + own * 20);
          const brolly = sized(scene, 27) * among(own, share);
          shadow(scene, at.x + size, at.y + 2, brolly * 0.3);
          put(scene, 'brolly', COATS[id % COATS.length] as Paint, at.x + size, at.y - brolly * 0.6 + bob, brolly, { turn: Math.sin(now * 1.2 + own * 9) * 0.14 });
        }
      }
      const count = Math.min(drops.length, (width * height) / 2100);
      context.lineCap = 'round';
      context.strokeStyle = color('rain');
      for (const near of [false, true]) {
        const [long, quick] = near ? [24, 620] : [14, 430];
        context.lineWidth = near ? 2.2 : 1.4;
        context.globalAlpha = near ? 0.85 : 0.55;
        context.beginPath();
        for (let i = 0; i < count; i++) {
          const drop = drops[i] as (typeof drops)[number];
          if (drop.near !== near) continue;
          drop.y -= (quick * since) / (height + 60);
          if (drop.y < 0) Object.assign(drop, { x: Math.random(), y: 1 + (drop.y % 1) });
          const y = drop.y * (height + 60) - 30;
          context.moveTo(drop.x * width, y);
          context.lineTo(drop.x * width, y + long);
        }
        context.stroke();
      }
      context.globalAlpha = 1;
    },
  };
}

/** What they've lined up as. Across and down, each about 2 wide. */
const SHAPES: readonly (readonly (readonly [number, number])[])[] = [
  // A kettle.
  [[-0.6, 0.6], [-0.7, -0.2], [-0.1, -0.5], [0.5, -0.2], [0.9, -0.5], [0.5, 0.2], [0.45, 0.6], [-0.6, 0.6]],
  // A duck. It's nearly always a duck.
  [[-1, 0], [-0.5, 0.5], [0.4, 0.5], [0.6, -0.1], [0.5, -0.6], [0.1, -0.6], [0.1, -0.1], [-1, 0]],
  // A tick. They were right.
  [[-0.8, 0], [-0.3, 0.6], [0.9, -0.7]],
  // A chair.
  [[-0.5, -0.9], [-0.5, 0.1], [-0.5, 0.8], [-0.5, 0.1], [0.5, 0.1], [0.5, 0.8]],
];

/** They're right about most things. */
export function starsRight(city: City): Happening {
  const middles = spread(city.corners.map(({ id, x, y }) => ({ x: x + 30, y: y - 34, angle: 0, side: 1 as const, own: lot(id) })), 190);
  const looking = city.corners.filter(({ id }) => lot(id + 11) < 0.3);
  return {
    under(scene) {
      const { now } = scene;
      wash(scene, 'eerie');
      const share = 0.3 * thin(scene);
      const all: Standing[] = [];
      for (const { id, x, y } of looking) {
        const own = lot(id + 11);
        const here = among(own, share);
        const at = onScreen(scene, { x: x + 13, y: y + 7 });
        if (here > 0 && inView(scene, at, 40)) all.push({ at, paint: (['violet', 'blue', 'teal'] as const)[id % 3] as Paint, size: sized(scene, 27) * here, flip: own * 9 % 1 > 0.5, up: Math.max(0, Math.sin(now * 2.4 + own * 40)) ** 5 * 4 });
      }
      crowd(scene, 'robed', all);
    },
    over(scene) {
      const { context, color, now } = scene;
      const reach = sized(scene, 46);
      for (const [i, { x, y, own }] of middles.entries()) {
        const at = onScreen(scene, { x, y });
        if (!inView(scene, at, reach * 1.4)) continue;
        const shape = SHAPES[i % SHAPES.length] as (typeof SHAPES)[number];
        const stars = shape.map(([sx, sy]) => ({ x: at.x + sx * reach, y: at.y + sy * reach }));
        // Joined up one at a time, so that you can guess.
        const drawn = ((now * 0.24 + own * 3) % 1.5) * stars.length;
        const alpha = solid(scene, at, reach * 1.2);
        context.strokeStyle = color('cab');
        context.lineWidth = 2;
        context.setLineDash([2, 5]);
        context.lineCap = 'round';
        context.globalAlpha = 0.9 * alpha;
        context.beginPath();
        for (const [n, star] of stars.entries()) {
          if (n === 0) context.moveTo(star.x, star.y);
          else if (n < drawn) context.lineTo(star.x, star.y);
        }
        context.stroke();
        context.setLineDash([]);
        context.lineCap = 'butt';
        context.globalAlpha = 1;
        for (const [n, star] of stars.entries()) put(scene, 'star', 'cab', star.x, star.y, sized(scene, 13) * (n < drawn ? 1.15 : 0.8) * (1 + Math.sin(now * 3 + n * 2) * 0.1), { alpha, turn: Math.sin(now + n) * 0.2 });
      }
    },
  };
}

/** Everybody's out in it. */
export function greenSun(city: City): Happening {
  const motes = falling({ look: 'dot', tints: ['lime', 'cream'], many: 22, size: [3, 6], speed: -12, sway: 24, alpha: 0.75 });
  const TOWELS: readonly Paint[] = ['pink', 'cab', 'teal', 'orange', 'violet'];
  return {
    under(scene) {
      const { context, width, height, now, color } = scene;
      wash(scene, 'acid-wet');
      context.fillStyle = color('acid-wet');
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
      const share = 0.42 * thin(scene);
      const all: Standing[] = [];
      for (const { id, x, y } of city.corners) {
        const own = lot(id);
        const here = among(own, share);
        const at = onScreen(scene, { x: x + 15, y: y + 12 });
        if (here > 0 && inView(scene, at, 40)) all.push({ at, paint: TOWELS[id % TOWELS.length] as Paint, size: sized(scene, 31) * here, flip: id % 2 === 0, look: id % 5 === 0 ? 'duck' : 'lounger' });
      }
      crowd(scene, 'lounger', all);
      motes(scene);
    },
  };
}

/* What's in the road */

/** It'll wait. It's brought people to wait with. */
export function highTide(city: City, trouble: Trouble): Happening {
  const water = flood(city, trouble);
  const swimmers = spread(kerbs(city, trouble.shut, 52, 9), 46);
  const FINS: readonly Paint[] = ['orange', 'pink', 'cab', 'violet'];
  const THINGS: readonly BitId[] = ['armchair', 'door', 'brolly'];
  return {
    under(scene) {
      const { now } = scene;
      water.under?.(scene);
      crowd(
        scene,
        'swimmer',
        people(scene, swimmers, 'swimmer', FINS, 27, (own, i) => ({ up: Math.sin(now * 1.7 + own * 30) * 2, turn: Math.sin(now * 1.3 + own * 20) * 0.1, flip: own > 0.5, ...(i % 4 === 2 ? { look: THINGS[i % THINGS.length] as BitId } : {}) })),
      );
    },
  };
}

/** The other half of the street's up there. They've dropped something. */
export function refolded(city: City, { site, shut, slow }: Trouble): Happening {
  const traffic = jam(city, slow, 'car', CARS, 60);
  const upstairs = spread([...kerbs(city, shut, 24, 26), ...kerbs(city, slow, 64, 32)], 54);
  const lost = spread(kerbs(city, slow, 34, 16), 44);
  const middle = point(site.at);
  const hats: Bit[] = [];
  let due = 0;
  return {
    tall: true,
    under(scene) {
      const { now } = scene;
      traffic(scene);
      const all = people(scene, lost, 'townie', COATS, 22, (own) => ({ turn: Math.sin(now * 1.4 + own * 30) * 0.08 }));
      crowd(scene, 'townie', all);
      // They've each got a map. None of them's the same one.
      all.forEach(({ at, size }, i) => {
        if (i % 2 === 0) put(scene, 'mapSheet', i % 4 ? 'teal' : 'flame', at.x, at.y - size * 0.28, size * 0.9, { turn: Math.floor(now * 0.4 + i * 0.3) * (Math.PI / 2) });
      });
    },
    over(scene) {
      const { now, since } = scene;
      const share = 0.45 + 0.55 * thin(scene);
      upstairs.forEach(({ x, y, own }, i) => {
        const here = among(own, share);
        const size = sized(scene, 34) * here;
        const ground = onScreen(scene, { x, y });
        const at = { x: ground.x, y: ground.y - sized(scene, 20) + Math.sin(now * 1.1 + own * 20) * 3 };
        if (here === 0 || !inView(scene, at, 50) || hides(scene, middle, at, size)) return;
        put(scene, 'roofDown', COATS[i % COATS.length] as Paint, at.x, at.y, size, { turn: Math.sin(now * 0.8 + own * 20) * 0.07, alpha: solid(scene, at, size * 1.2) });
      });
      for (due += since * 1.6; due > 1; due--) {
        const from = upstairs[Math.floor(Math.random() * upstairs.length)];
        if (from) toss(hats, { bit: ['pointyHat', 'paper', 'welly'], n: 1, colors: COATS, size: [12, 17], life: [0.9, 1.3], speed: [8, 20], aim: 180, arc: 40, pull: 90, spin: 0.5 }, { x: from.x, y: from.y - 20, width: 0, height: 0 });
      }
      flying(scene, hats);
    },
  };
}

/** Most of it's walked. */
export function returnsDay(city: City, { site, slow }: Trouble): Happening {
  const middle = point(site.at);
  const queue = spread(kerbs(city, slow, 25, 10), 24);
  const traffic = jam(city, slow, 'car', CARS, 90);
  const receipts: Bit[] = [];
  let due = 0;
  return {
    under(scene) {
      const { now, since } = scene;
      traffic(scene);
      const share = 0.4 + 0.6 * thin(scene);
      const all: Standing[] = [];
      queue.forEach(({ x, y, own, angle, side }, i) => {
        const here = among(own, share);
        // A step forward, and a think.
        const step = (now * 0.5 + own * 7) % 1;
        const far = Math.sin(now * 0.3 + own * 20) * 7;
        const at = onScreen(scene, { x: x + Math.cos(angle) * far, y: y + Math.sin(angle) * far });
        if (here === 0 || !inView(scene, at, 40)) return;
        const look: BitId = i % 5 === 1 ? 'townie' : i % 5 === 3 ? 'bathtub' : i % 7 === 2 ? 'door' : 'armchair';
        all.push({ at, look, paint: (['violet', 'orange', 'teal', 'pink', 'go'] as const)[i % 5] as Paint, size: sized(scene, look === 'townie' ? 22 : 27) * here, up: step < 0.3 ? Math.sin((step / 0.3) * Math.PI) * sized(scene, 7) : 0, turn: step < 0.3 ? Math.sin((step / 0.3) * Math.PI * 2) * 0.12 : 0, flip: side > 0 });
      });
      // There's one person on the desk. It's her first day.
      const desk = onScreen(scene, { x: middle.x + 4, y: middle.y + 30 });
      if (inView(scene, desk, 40)) all.push({ at: desk, look: 'clerk', paint: 'teal', size: sized(scene, 32), up: Math.abs(Math.sin(now * 5)) * 2 });
      crowd(scene, 'armchair', all);
      for (due += since * 2.2; due > 1; due--) toss(receipts, { bit: 'paper', n: 1, colors: ['cream'], size: [8, 12], life: [1.2, 2], speed: [30, 70], aim: 0, arc: 120, drag: 1.2, pull: 30, spin: 0.5, tumble: true }, { x: middle.x + 4, y: middle.y + 16, width: 0, height: 0 });
      flying(scene, receipts);
    },
  };
}

/** Lumps of one, as shares of whatever's going into it: where they are, and how big. */
const CLOUD = [[-0.62, 0.12, 0.4], [0.62, 0.14, 0.38], [-0.24, -0.26, 0.5], [0.32, -0.2, 0.46], [0, 0.22, 0.46]] as const;

/** It isn't all here yet. */
export function longThing(city: City, { site, slow }: Trouble): Happening {
  const middle = point(site.at);
  const traffic = jam(city, slow, 'car', CARS, 44);
  const waiting = spread(kerbs(city, slow, 26, 16), 27).filter(({ x, y }) => Math.hypot(x - middle.x, y - middle.y) > 30);
  // Across whatever road's nearest, because that's what it's doing.
  const nearest = city.roads
    .filter(({ a, b }) => slow.has(roadId(a, b)))
    .map(({ a, b }) => [city.node(a), city.node(b)] as const)
    .sort(([a, b], [c, d]) => Math.hypot((a.x + b.x) / 2 - middle.x, (a.y + b.y) / 2 - middle.y) - Math.hypot((c.x + d.x) / 2 - middle.x, (c.y + d.y) / 2 - middle.y))[0];
  const across = nearest ? Math.atan2(nearest[1].y - nearest[0].y, nearest[1].x - nearest[0].x) + Math.PI / 2 : 0;
  // Always from left to right, or it'd be upside down.
  const way = Math.cos(across) < 0 ? across + Math.PI : across;
  const LONG = 104;
  const notes: Bit[] = [];
  let due = 0;

  const along = (scene: Scene, share: number): Point => {
    const far = share * LONG;
    const bend = Math.sin(share * 5 + scene.now * 0.9) * 9;
    return onScreen(scene, { x: middle.x + Math.cos(way) * far - Math.sin(way) * bend, y: middle.y + 26 + Math.sin(way) * far + Math.cos(way) * bend });
  };

  return {
    tall: true,
    under(scene) {
      const { context, color, now, since } = scene;
      traffic(scene);
      crowd(scene, 'townie', people(scene, waiting, 'townie', COATS, 21, (own) => ({ up: Math.max(0, Math.sin(now * 2 + own * 30)) ** 8 * 4 })));
      const thick = Math.max(14, sized(scene, 34));
      const body = () => {
        context.beginPath();
        for (let i = -10; i <= 10; i++) {
          const at = along(scene, i / 10);
          if (i === -10) context.moveTo(at.x, at.y);
          else context.lineTo(at.x, at.y);
        }
        context.stroke();
      };
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.save();
      context.translate(0, thick * 0.24);
      context.globalAlpha = 0.24;
      context.strokeStyle = color('outline');
      context.lineWidth = thick;
      body();
      context.restore();
      context.globalAlpha = 1;
      for (const [paint, wide] of [['outline', thick + 5], ['blue', thick]] as const) {
        context.strokeStyle = color(paint);
        context.lineWidth = wide;
        body();
      }
      // It's going that way. You can tell by the stripes.
      context.lineCap = 'butt';
      context.strokeStyle = color('cream');
      context.lineWidth = Math.max(3, thick * 0.2);
      for (let i = 0; i < 9; i++) {
        const share = (((i / 9 + now * 0.045) % 1) - 0.5) * 1.92;
        const [at, next] = [along(scene, share), along(scene, share + 0.02)];
        const angle = Math.atan2(next.y - at.y, next.x - at.x) + Math.PI / 2;
        context.beginPath();
        context.moveTo(at.x - Math.cos(angle) * thick * 0.46, at.y - Math.sin(angle) * thick * 0.46);
        context.lineTo(at.x + Math.cos(angle) * thick * 0.46, at.y + Math.sin(angle) * thick * 0.46);
        context.stroke();
      }
      // The rest of it's round the corner, both ways.
      for (const [i, share] of [-1, 1].entries()) {
        const at = along(scene, share);
        // One cloud, with one edge round all of it.
        const lumps = CLOUD.map(([x, y, r], n) => [at.x + x * thick * (i ? 1 : -1), at.y + y * thick, r * thick * (1 + 0.05 * Math.sin(now * 2 + n * 2))] as const);
        for (const [paint, more] of [['outline', 2.4], ['cream', 0]] as const) {
          context.fillStyle = color(paint);
          for (const [x, y, r] of lumps) {
            context.beginPath();
            context.arc(x, y, r + more, 0, Math.PI * 2);
            context.fill();
          }
        }
      }
      const somewhere = onMap(scene, along(scene, Math.sin(now) * 0.7));
      for (due += since * 1.3; due > 1; due--) {
        toss(notes, { bit: 'glint', n: 1, colors: ['cab', 'pink'], size: [9, 14], life: [1, 1.6], speed: [22, 38], aim: 0, arc: 50, drag: 0.4, spin: 0.2 }, { x: somewhere.x, y: somewhere.y - 18, width: 0, height: 0 });
      }
      flying(scene, notes);
    },
  };
}

/** A boat's been asked to leave. */
export function regatta(city: City, { site, slow }: Trouble): Happening {
  const middle = point(site.at);
  const traffic = jam(city, slow, 'car', CARS, 70);
  const cheering = spread(kerbs(city, slow, 25, 17), 27);
  // The bit of the river that's nearest, and as much of it as you'd want to row.
  const river = city.river;
  const close = river.reduce((best, { x, y }, i) => (Math.hypot(x - middle.x, y - middle.y) < Math.hypot((river[best] as Point).x - middle.x, (river[best] as Point).y - middle.y) ? i : best), 0);
  const course: Point[] = [river[close] as Point];
  for (const way of [-1, 1] as const) {
    let long = 0;
    for (let i = close + way; river[i] && long < 190; i += way) {
      const [last, next] = [river[i - way] as Point, river[i] as Point];
      const step = Math.hypot(next.x - last.x, next.y - last.y);
      // The river's drawn in long strokes, so it's cut off where the race is.
      const share = Math.min(1, (190 - long) / (step || 1));
      const at = { x: last.x + (next.x - last.x) * share, y: last.y + (next.y - last.y) * share };
      if (way < 0) course.unshift(at);
      else course.push(at);
      long += step;
    }
  }
  const lengths = course.slice(1).map((to, i) => Math.hypot(to.x - (course[i] as Point).x, to.y - (course[i] as Point).y));
  const long = lengths.reduce((sum, each) => sum + each, 0);
  const row = (far: number) => {
    let left = Math.max(0, Math.min(long, far));
    for (const [i, step] of lengths.entries()) {
      const [from, to] = [course[i] as Point, course[i + 1] as Point];
      if (left <= step || i === lengths.length - 1) return { x: from.x + ((to.x - from.x) * left) / (step || 1), y: from.y + ((to.y - from.y) * left) / (step || 1), angle: Math.atan2(to.y - from.y, to.x - from.x) };
      left -= step;
    }
    return { ...middle, angle: 0 };
  };
  const ENTRIES = [
    { look: 'wardrobe', paint: 'cream', size: 40 },
    { look: 'bathtub', paint: 'pink', size: 34 },
    { look: 'armchair', paint: 'violet', size: 31 },
    { look: 'door', paint: 'teal', size: 33 },
    { look: 'brolly', paint: 'cab', size: 31 },
    { look: 'duck', paint: 'cab', size: 25 },
  ] as const;
  const wake: Bit[] = [];
  let due = 0;
  return {
    under(scene) {
      const { now, since } = scene;
      traffic(scene);
      const racing: Standing[] = [];
      ENTRIES.forEach(({ look, paint, size }, i) => {
        const far = (((now * 17 + (i * long) / ENTRIES.length + Math.sin(now * 0.5 + i * 2) * 14) % long) + long) % long;
        const here = Math.min(1, far / 18, (long - far) / 18);
        const { angle, ...spot } = row(far);
        const aside = (lot(i * 3 + 1) - 0.5) * 20;
        const on = { x: spot.x - Math.sin(angle) * aside, y: spot.y + Math.cos(angle) * aside };
        const at = onScreen(scene, on);
        if (here <= 0 || !inView(scene, at, 50)) return;
        racing.push({ at, look, paint, size: sized(scene, size) * here, up: Math.sin(now * 2.4 + i * 2) * 2, turn: Math.sin(now * 1.9 + i) * 0.11, flip: Math.cos(angle) > 0 });
        for (due += since * 1.4; due > 1; due--) toss(wake, { bit: 'dot', n: 2, colors: ['foam', 'puddle'], size: [4, 8], life: [0.5, 0.9], speed: [8, 26], arc: 360, drag: 1.4, grow: 1.4, ends: 'faint' }, { ...on, width: 14, height: 6 });
      });
      flying(scene, wake);
      crowd(scene, 'wardrobe', racing);
      crowd(scene, 'fan', people(scene, cheering, 'fan', COATS, 23, (own, i) => ({ up: Math.max(0, Math.sin(now * 5 + own * 40)) * 6, ...(i % 4 === 0 ? { look: 'swimmer' as const, paint: 'orange' as const } : {}) })));
    },
  };
}

/** They know where you live. It's on the card. */
export function bookCollection(city: City, { site, slow }: Trouble): Happening {
  const middle = point(site.at);
  const traffic = jam(city, slow, 'car', CARS, 74);
  const calling = spread(kerbs(city, slow, 30, 16), 34);
  const homes = kerbs(city, slow, 26, 26);
  const books: { from: Point; age: number; paint: Paint; own: number }[] = [];
  const COVERS: readonly Paint[] = ['flame', 'violet', 'go', 'blue', 'orange'];
  const FLIGHT = 2.1;
  let due = 0;
  return {
    under(scene) {
      const { now } = scene;
      traffic(scene);
      const all = people(scene, calling, 'librarian', ['teal', 'violet', 'blue'], 25, (own, i) => (i % 3 === 2 ? { look: 'townie', paint: COATS[i % COATS.length] as Paint, turn: Math.sin(now * 2 + own * 20) * 0.08 } : { flip: own > 0.5, turn: Math.sin(now * 1.1 + own * 30) * 0.05 }));
      // The pile. She's checking it for biscuit.
      const at = onScreen(scene, { x: middle.x + 2, y: middle.y + 32 });
      const size = sized(scene, 26);
      if (inView(scene, at, 60)) {
        shadow(scene, at.x, at.y + 2, size * 0.7);
        for (const i of [0, 1, 2, 3]) put(scene, 'book', COVERS[i % COVERS.length] as Paint, at.x + (lot(i) - 0.5) * 5, at.y - size * (0.2 + i * 0.27), size, { turn: (lot(i * 3) - 0.5) * 0.3 });
        all.push({ at: { x: at.x + size * 1.15, y: at.y + 3 }, paint: 'violet', look: 'librarian', size: sized(scene, 31) });
      }
      crowd(scene, 'librarian', all);
    },
    over(scene) {
      const { now, since } = scene;
      for (due += since * 1.7; due > 1; due--) {
        const from = homes[Math.floor(Math.random() * homes.length)];
        if (from) books.push({ from, age: 0, paint: COVERS[Math.floor(Math.random() * COVERS.length)] as Paint, own: Math.random() });
      }
      let kept = 0;
      for (const book of books) {
        book.age += since;
        if (book.age >= FLIGHT) continue;
        books[kept++] = book;
        const share = book.age / FLIGHT;
        const ease = share * share * (3 - 2 * share);
        const on = onScreen(scene, { x: book.from.x + (middle.x + 2 - book.from.x) * ease, y: book.from.y + (middle.y + 10 - book.from.y) * ease });
        const at = { x: on.x, y: on.y - Math.sin(share * Math.PI) * sized(scene, 44) - Math.sin(now * 11 + book.own * 20) * 3 };
        const size = sized(scene, 23) * Math.min(1, share * 6, (1 - share) * 8);
        // Flaps, by getting narrower.
        if (inView(scene, at, 30) && !hides(scene, middle, at, size)) put(scene, 'book', book.paint, at.x, at.y, size * (0.88 + 0.16 * Math.sin(now * 11 + book.own * 20)), { turn: Math.sin(now * 4 + book.own * 30) * 0.25, alpha: solid(scene, at, size * 1.3) });
      }
      books.length = kept;
    },
  };
}

/** You go in at one, and come out at the other. Wipe your feet. */
export function wrongDoors(city: City, { site }: Trouble): Happening {
  const [way, out] = [point(site.at), point(site.out ?? site.at)];
  const long = Math.hypot(out.x - way.x, out.y - way.y);
  const angle = Math.atan2(out.y - way.y, out.x - way.x);
  const others = city.corners.filter(({ id, x, y }) => lot(id) < 0.16 && [way, out].every((end) => Math.hypot(end.x - x, end.y - y) > 60));
  const THINGS: readonly BitId[] = ['townie', 'armchair', 'duck', 'clerk', 'swimmer', 'sandwich', 'townie', 'fogman'];
  const AGAIN = 3.6;
  return {
    tall: true,
    under(scene) {
      const { context, color, now } = scene;
      const share = 0.16 * thin(scene);
      const all: Standing[] = others.flatMap(({ id, x, y }) => {
        const here = among(lot(id), share);
        const at = onScreen(scene, { x: x + 13, y: y + 3 });
        // Somebody's knocking. From which side, nobody can say.
        const knock = (now * 0.4 + lot(id * 3)) % 1;
        return here > 0 && inView(scene, at, 40) ? [{ at, paint: DOORS[id % DOORS.length] as Paint, look: 'door' as const, size: sized(scene, 30) * here, turn: knock < 0.2 ? Math.sin(knock * 160) * 0.06 : 0 }] : [];
      });
      crowd(scene, 'door', all);

      // Wet footprints, from one to the other.
      context.fillStyle = color('teal');
      const gap = 15;
      const step = Math.floor(now * 3.2);
      for (let i = 1; i * gap < long - 12; i++) {
        const lit = 1 - (((step - i) % 12) + 12) % 12 / 12;
        const side = i % 2 ? 1 : -1;
        const at = onScreen(scene, { x: way.x + Math.cos(angle) * i * gap - Math.sin(angle) * side * 4, y: way.y + Math.sin(angle) * i * gap + Math.cos(angle) * side * 4 });
        if (!inView(scene, at, 10)) continue;
        context.globalAlpha = 0.35 + 0.65 * lit;
        context.beginPath();
        context.ellipse(at.x, at.y, sized(scene, 5.2), sized(scene, 2.9), angle, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = color('cream');
        context.lineWidth = 1.4;
        context.stroke();
      }
      context.globalAlpha = 1;

      for (const [i, end] of [way, out].entries()) {
        const ground = onScreen(scene, { x: end.x, y: end.y + 16 });
        const size = sized(scene, 52);
        // Beside the sign, and not behind it.
        const at = { x: ground.x + (i ? 1 : -1) * size * 0.72, y: ground.y };
        if (!inView(scene, at, size * 2)) continue;
        context.fillStyle = color('cab');
        context.globalAlpha = 0.3 + 0.08 * Math.sin(now * 3 + i);
        oval(context, at.x, at.y, size * 0.8, size * 0.36);
        context.fill();
        context.globalAlpha = 1;
        const beat = now / AGAIN + (i === 0 ? 0 : -0.34);
        const t = ((beat % 1) + 1) % 1;
        const thing = THINGS[((Math.floor(beat) % THINGS.length) + THINGS.length) % THINGS.length] as BitId;
        const going = t < 0.3 ? t / 0.3 : -1;
        const ajar = going >= 0 ? Math.sin(going * Math.PI) * 0.09 : 0;
        const walker = () => {
          const off = (i === 0 ? 1 - going : going) * size * 1.15;
          stand(scene, thing, COATS[Math.floor(beat + 60) % COATS.length] as Paint, { x: at.x + off * (i ? 1 : -1), y: at.y + 4 }, sized(scene, 27) * Math.min(1, 0.35 + off / size), { up: Math.abs(Math.sin(t * 40)) * 4 });
        };
        stand(scene, 'door', i ? 'flame' : 'teal', at, size, { turn: ajar });
        if (going >= 0) walker();
      }
    },
  };
}

/** He's got to be able to see all of them at once, so nobody's to move. */
export function roofCount(city: City, { site, slow }: Trouble): Happening {
  const middle = point(site.at);
  const traffic = jam(city, slow, 'car', CARS, 66);
  const seats = [middle, { x: middle.x + 74, y: middle.y - 40 }, { x: middle.x - 74, y: middle.y + 46 }].flatMap((from) => roofs(city, from));
  const apart = seats.filter((one, i) => seats.findIndex((other) => Math.hypot(one.x - other.x, one.y - other.y) < 26) === i);
  const counting = spread(kerbs(city, slow, 34, 20), 52);
  const COLORS: readonly Paint[] = ['violet', 'go', 'orange', 'pink', 'blue'];
  return {
    under(scene) {
      const { now } = scene;
      traffic(scene);
      crowd(scene, 'counter', people(scene, counting, 'counter', ['teal', 'orange', 'violet'], 30, (own, i) => (i % 4 === 3 ? { look: 'townie', size: sized(scene, 21) } : { turn: Math.sin(now * 1.2 + own * 30) * 0.05, flip: own > 0.5 })));
    },
    over(scene) {
      const { now } = scene;
      apart.forEach((spot, i) => {
        const own = lot(i + 3);
        const on = onScreen(scene, spot);
        const size = sized(scene, 30) * (0.85 + own * 0.3);
        // One of them always moves.
        const beat = (now * 0.33 + own * 5) % 1;
        const hop = i % 3 === 0 && beat < 0.24 ? Math.sin((beat / 0.24) * Math.PI) : 0;
        const at = { x: on.x + (hop ? Math.sin((beat / 0.24) * Math.PI * 2) * 5 : 0), y: on.y - size * 0.42 - hop * sized(scene, 12) };
        if (!inView(scene, at, size) || hides(scene, middle, at, size)) return;
        shadow(scene, on.x, on.y, size * 0.3);
        put(scene, 'roofer', COLORS[i % COLORS.length] as Paint, at.x, at.y, size, { flip: Math.sin(now * 0.7 + own * 20) > 0, alpha: solid(scene, at, size * 1.1) });
        if (hop > 0) put(scene, 'query', 'flame', at.x + size * 0.5, at.y - size * 0.6, size * 0.55);
      });
    },
  };
}
