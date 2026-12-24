import { type City, type Point, roadId } from '../game/city.ts';
import type { Trouble } from '../game/trouble.ts';
import { type Bit, toss } from './air.ts';
import { among, type Happening, inView, lot, onScreen, oval, put, shadow, sized, stand, thin, walk } from './ground.ts';
import type { Paint } from './paint.ts';
import { crowd, flying, jam, kerbs, procession, runs, spread, type Standing } from './streetlife.ts';

/** What Normal City gets up to, one street at a time. */

const CARS: readonly Paint[] = ['flame', 'blue', 'teal', 'cream', 'violet', 'lime'];
const CLOTHES: readonly Paint[] = ['pink', 'sky', 'cab', 'violet', 'teal', 'cream', 'flame'];

const point = ([x, y]: readonly [number, number]): Point => ({ x, y });

/** Walking about, then all up at once, round the square and down again. They voted on it. */
export function pigeons(_: City, { site }: Trouble): Happening {
  const middle = point(site.at);
  const FLOCK = 34;
  const AGAIN = 12;
  const DOWN = 7.5;
  const birds = Array.from({ length: FLOCK }, (_, i) => {
    const [round, out] = [lot(i) * Math.PI * 2, 14 + Math.sqrt(lot(i + 50)) * 62];
    return { x: middle.x + Math.cos(round) * out, y: middle.y + Math.sin(round) * out * 0.8, round, out, own: i / FLOCK };
  });
  const feathers: Bit[] = [];
  let was = 0;
  return {
    under(scene) {
      const { now } = scene;
      const beat = now % AGAIN;
      if (was < DOWN && beat >= DOWN) toss(feathers, { bit: 'feather', n: 10, colors: ['cream'], size: [7, 11], life: [1.4, 2.6], speed: [10, 60], drag: 1.6, pull: 9, spin: 0.5, over: 0.8 }, { x: middle.x - 40, y: middle.y - 40, width: 80, height: 80 });
      was = beat;
      flying(scene, feathers);
      const size = sized(scene, 19);
      const share = 0.4 + 0.6 * thin(scene);
      const ground: Standing[] = [];
      for (const { x, y, own } of birds) {
        const late = beat - own * 0.7;
        if (late >= DOWN && late < AGAIN - 0.7) continue;
        const strut = Math.sin(now * 0.8 + own * 30);
        // Mostly pecking.
        const peck = Math.max(0, Math.sin(now * 5 + own * 50)) ** 3;
        const at = onScreen(scene, { x: x + strut * 7, y });
        if (among(own, share) > 0 && inView(scene, at, 20)) ground.push({ at, paint: 'cream', size: size * among(own, share), turn: peck * 0.5, flip: Math.cos(now * 0.8 + own * 30) < 0 });
      }
      // The ones that lean forward lean the way they're facing.
      crowd(scene, 'pigeon', ground.map((bird) => ({ ...bird, turn: bird.flip ? -(bird.turn ?? 0) : bird.turn })));
      if (beat < DOWN) return;
      for (const { round, out, own } of birds) {
        const late = beat - own * 0.7;
        if (late < DOWN || late >= AGAIN - 0.7) continue;
        const share = (late - DOWN) / (AGAIN - 0.7 - DOWN);
        const high = Math.sin(share * Math.PI);
        const angle = round + share * Math.PI * 4;
        const at = onScreen(scene, { x: middle.x + Math.cos(angle) * (out + high * 34), y: middle.y + Math.sin(angle) * (out + high * 34) * 0.7 });
        if (!inView(scene, at, 60)) continue;
        shadow(scene, at.x, at.y, size * 0.25);
        put(scene, Math.sin(now * 22 + own * 40) > 0 ? 'pigeonUp' : 'pigeon', 'cream', at.x, at.y - high * sized(scene, 46), size * 1.1, { flip: Math.sin(angle) > 0 });
      }
    },
  };
}

/** Nobody's moving, and it's everybody else's fault. */
export function schoolRun(city: City, { site, slow }: Trouble): Happening {
  const cars = jam(city, slow, 'car', CARS, 33);
  const [x, y] = site.at;
  const steam: Bit[] = [];
  let due = 0;
  return {
    under(scene) {
      const { now, since } = scene;
      cars(scene);
      for (due += since * 5; due > 1; due--) {
        const at = kerbAt(city, slow, Math.random());
        toss(steam, { bit: 'spike', n: 3, colors: ['flame', 'cab'], size: [8, 12], life: [0.25, 0.4], speed: [30, 60], arc: 110, drag: 3, aimed: true }, { ...at, width: 0, height: 0 });
      }
      flying(scene, steam);
      const size = sized(scene, 25);
      const people: Standing[] = [{ at: onScreen(scene, { x: x - 13, y: y + 24 }), paint: 'lime', look: 'warden', size: size * 1.15, turn: Math.sin(now * 2) * 0.08 }];
      for (let i = 0; i < 6; i++) {
        // Across they go, two by two.
        const share = (now * 0.13 + Math.floor(i / 2) * 0.13) % 1;
        const here = Math.min(1, share * 8, (1 - share) * 8);
        people.push({ at: onScreen(scene, { x: x - 34 + share * 68, y: y + 17 + (i % 2) * 9 }), paint: CLOTHES[i % CLOTHES.length] as Paint, size: size * 0.8 * here, up: Math.abs(Math.sin(now * 7 + i)) * sized(scene, 3) });
      }
      crowd(scene, 'child', people);
    },
  };
}

const kerbAt = (city: City, roads: ReadonlySet<string>, share: number): Point => {
  const spots = kerbs(city, roads, 40, 5);
  return spots[Math.floor(share * spots.length)] ?? { x: 0, y: 0 };
};

/** Somebody's down there, and they're not worried enough. */
export function pothole(city: City, { site, slow }: Trouble): Happening {
  const hole = point(site.at);
  const queue = jam(city, slow, 'car', CARS, 46);
  return {
    under(scene) {
      const { now, camera } = scene;
      queue(scene);
      const at = onScreen(scene, hole);
      if (!inView(scene, at, 80)) return;
      const size = Math.max(30, 74 * camera.scale);
      put(scene, 'hole', 'steel', at.x, at.y + size * 0.1, size);
      // Up for a look, and back down.
      const up = Math.max(0, Math.min(1, Math.sin(now * 0.9) * 2.4));
      if (up > 0) {
        scene.context.save();
        scene.context.beginPath();
        scene.context.rect(at.x - size, at.y - size * 1.2, size * 2, size * 1.26);
        scene.context.clip();
        stand(scene, 'striker', 'orange', { x: at.x + size * 0.02, y: at.y + size * (0.42 - up * 0.3) }, size * 0.42);
        put(scene, 'hat', 'cab', at.x + size * 0.02, at.y + size * (0.42 - up * 0.3) - size * 0.37, size * 0.22);
        scene.context.restore();
      }
      for (const [x, y] of [[-0.6, 0.1], [0.62, 0.05], [-0.36, 0.46], [0.4, 0.44], [0.02, 0.56]] as const) stand(scene, 'cone', 'orange', { x: at.x + x * size, y: at.y + y * size }, size * 0.3);
    },
  };
}

/** Cones, a digger, and one person working. */
export function roadworks(city: City, { site, shut }: Trouble): Happening {
  const cones = kerbs(city, shut, 26, 8);
  const [x, y] = site.at;
  const dust: Bit[] = [];
  let due = 0;
  return {
    under(scene) {
      const { now, since } = scene;
      const size = sized(scene, 15);
      const share = 0.5 + 0.5 * thin(scene);
      for (const cone of cones) {
        const at = onScreen(scene, cone);
        if (among(cone.own, share) > 0 && inView(scene, at, 20)) stand(scene, 'cone', 'orange', at, size * among(cone.own, share));
      }
      for (due += since * 7; due > 1; due--) toss(dust, { bit: 'puff', n: 1, colors: ['cream', 'steel'], size: [7, 13], life: [0.6, 1.1], speed: [8, 26], arc: 120, drag: 1.4, grow: 1.7, ends: 'faint' }, { x: x - 10, y: y + 8, width: 8, height: 4 });
      stand(scene, 'digger', 'cab', onScreen(scene, { x: x - 30, y: y + 12 }), sized(scene, 44), { turn: Math.sin(now * 9) * 0.02 });
      flying(scene, dust);
      for (const i of [0, 1, 2]) {
        const spot = onScreen(scene, { x: x + 20 + i * 15, y: y + 14 + (i % 2) * 7 });
        stand(scene, 'striker', 'orange', spot, sized(scene, 23), { flip: i === 1, up: i === 0 ? Math.abs(Math.sin(now * 4)) * 2 : 0 });
        put(scene, 'hat', 'cab', spot.x, spot.y - sized(scene, 21), sized(scene, 11), { flip: i === 1 });
      }
    },
  };
}

/** You can get anything here, except past. */
export function market(city: City, { slow }: Trouble): Happening {
  const stalls = spread(kerbs(city, slow, 46, 14), 46);
  return {
    under(scene) {
      const { now } = scene;
      const share = 0.3 + 0.7 * thin(scene);
      const people: Standing[] = [];
      stalls.forEach(({ x, y, own }, i) => {
        const here = among(own, share);
        const at = onScreen(scene, { x, y });
        if (here === 0 || !inView(scene, at, 50)) return;
        people.push({ at, paint: CARS[i % CARS.length] as Paint, look: 'stall', size: sized(scene, 27) * here });
        for (const side of i % 3 === 0 ? [-1, 1] : [1]) {
          const wander = Math.sin(now * 0.5 + own * 40 + side) * 16;
          people.push({ at: onScreen(scene, { x: x + wander + side * 6, y: y + 11 + lot(i + side) * 5 }), paint: CLOTHES[(i + side + 7) % CLOTHES.length] as Paint, size: sized(scene, 18) * here, up: Math.abs(Math.sin(now * 5 + own * 30)) * 1.5, flip: Math.cos(now * 0.5 + own * 40 + side) < 0 });
        }
      });
      crowd(scene, 'shopper', people);
    },
  };
}

/** Six cars, for one mayor. */
export function motorcade(city: City, { site, shut }: Trouble): Happening {
  const ways = runs(city, site.shut);
  const cars = procession(ways, [
    { look: 'car', paint: 'blue', size: 27, above: true, gap: 2.2 },
    { look: 'limo', paint: 'flame', size: 31, above: true, gap: 2.2 },
    { look: 'limo', paint: 'cab', size: 38, above: true, gap: 2.6 },
    { look: 'limo', paint: 'flame', size: 31, above: true, gap: 2.2 },
    { look: 'car', paint: 'blue', size: 27, above: true, gap: 2.2 },
    { look: 'car', paint: 'blue', size: 27, above: true, gap: 2 },
  ], 30);
  const cheering = kerbs(city, shut, 30, 17);
  const flash: Bit[] = [];
  let due = 0;
  return {
    under(scene) {
      const { now, since } = scene;
      const share = 0.5 + 0.5 * thin(scene);
      const people: Standing[] = [];
      cheering.forEach(({ x, y, own }, i) => {
        const at = onScreen(scene, { x, y });
        if (among(own, share) > 0 && inView(scene, at, 30)) people.push({ at, paint: CLOTHES[i % CLOTHES.length] as Paint, size: sized(scene, 19), up: Math.max(0, Math.sin(now * 5 + own * 30)) * 4 });
      });
      crowd(scene, 'fan', people);
      cars(scene);
      for (due += since * 8; due > 1; due--) {
        const spot = cheering[Math.floor(Math.random() * cheering.length)];
        if (spot) toss(flash, { bit: ['flake', 'ribbon'], n: 2, colors: ['flame', 'cream', 'blue'], size: [5, 8], life: [0.9, 1.6], speed: [16, 50], aim: 0, arc: 90, drag: 1, pull: 40, spin: 0.6, tumble: true }, { ...spot, width: 0, height: 0 });
      }
      flying(scene, flash);
    },
  };
}

/** It's up to the ducks' knees. */
export function flood(city: City, { shut, slow }: Trouble): Happening {
  const wet = city.roads.filter(({ a, b }) => shut.has(roadId(a, b))).map(({ a, b }) => [city.node(a), city.node(b)] as const);
  const ducks = kerbs(city, shut, 44, 5);
  const pools = kerbs(city, slow, 60, 6);
  return {
    under(scene) {
      const { context, camera, color, now } = scene;
      context.lineCap = 'round';
      const wide = Math.max(9, 34 * camera.scale);
      const line = (width: number, paint: Paint, alpha: number) => {
        context.globalAlpha = alpha;
        context.lineWidth = width;
        context.strokeStyle = color(paint);
        context.beginPath();
        for (const [from, to] of wet) {
          const [a, b] = [onScreen(scene, from), onScreen(scene, to)];
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
        }
        context.stroke();
      };
      line(wide + 5, 'foam', 0.7);
      line(wide, 'water', 0.74);
      context.globalAlpha = 1;
      context.lineWidth = 1.6;
      context.strokeStyle = color('foam');
      for (const { x, y, own } of [...ducks, ...pools]) {
        const at = onScreen(scene, { x, y });
        if (!inView(scene, at, 40)) continue;
        const wave = (now * 0.8 + own * 7) % 1;
        context.globalAlpha = 0.7 * (1 - wave);
        oval(context, at.x, at.y + 3, sized(scene, 6 + wave * 15), sized(scene, 3 + wave * 8));
        context.stroke();
      }
      context.globalAlpha = 1;
      for (const { x, y, own, side } of ducks) {
        const far = Math.sin(now * 0.35 + own * 20) * 16;
        const at = onScreen(scene, { x: x + far, y: y + Math.sin(now * 1.6 + own * 30) * 1.5 });
        if (among(own, 0.4 + 0.6 * thin(scene)) > 0 && inView(scene, at, 30)) put(scene, 'duck', 'cab', at.x, at.y - sized(scene, 7), sized(scene, 19), { flip: Math.cos(now * 0.35 + own * 20) > 0, turn: Math.sin(now * 2.2 + own * 9) * 0.12 * side });
      }
    },
  };
}

/** Forty people who thought it was a queue. */
export function marathon(city: City, { site }: Trouble): Happening {
  const ways = runs(city, site.shut);
  const sweat: Bit[] = [];
  let due = 0;
  return {
    under(scene) {
      const { now, since } = scene;
      const people: Standing[] = [];
      for (const [w, way] of ways.entries()) {
        // Room for one every so often, or you can't see their numbers.
        const many = Math.floor(way.long / 17);
        for (let i = 0; i < many; i++) {
          const own = lot(i + w * 5);
          const aside = (lot(i * 3) - 0.5) * 13;
          const paint = CLOTHES[i % CLOTHES.length] as Paint;
          const far = (((now * 25 + (i / many) * way.long + Math.sin(now * 0.6 + own * 40) * 9) % way.long) + way.long) % way.long;
          const here = Math.min(1, far / 12, (way.long - far) / 12) * among(own, 0.45 + 0.55 * thin(scene));
          const spot = walk(way, far, aside);
          const at = onScreen(scene, spot);
          if (here <= 0 || !inView(scene, at, 40)) continue;
          people.push({ at, paint, size: sized(scene, 25) * here, up: Math.abs(Math.sin(now * 8 + own * 30)) * sized(scene, 5), flip: Math.cos(spot.angle) < 0 });
        }
      }
      crowd(scene, 'runner', people);
      for (due += since * 5; due > 1; due--) {
        const one = people[Math.floor(Math.random() * people.length)];
        const { camera } = scene;
        if (one) toss(sweat, { bit: 'dot', n: 2, colors: ['puddle'], size: [3, 5], life: [0.3, 0.6], speed: [16, 40], arc: 140, drag: 1, pull: 70 }, { x: (one.at.x - camera.x) / camera.scale, y: (one.at.y - one.size * 0.8 - camera.y) / camera.scale, width: 0, height: 0 });
      }
      flying(scene, sweat);
    },
  };
}
