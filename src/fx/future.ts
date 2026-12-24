import type { BitId } from '../art/bits.ts';
import { type City, type Point, roadId } from '../game/city.ts';
import type { Trouble } from '../game/trouble.ts';
import { type Bit, toss } from './air.ts';
import { among, type Happening, inView, lot, onMap, onScreen, oval, put, type Scene, shadow, sized, stand, thin, wash } from './ground.ts';
import type { Paint } from './paint.ts';
import { crowd, flying, jam, kerbs, procession, runs, spread, type Standing } from './streetlife.ts';
import { falling, heaps, PUDDLES, raining } from './weather.ts';

/** What goes on over Future City, most of which is somebody's product. */

const CARS: readonly Paint[] = ['steel', 'teal', 'violet', 'cream', 'pink', 'blue'];
const CLOTHES: readonly Paint[] = ['violet', 'teal', 'orange', 'pink', 'cream', 'lime', 'sky'];
const TIES: readonly Paint[] = ['pink', 'cab', 'teal', 'flame'];

const point = ([x, y]: readonly [number, number]): Point => ({ x, y });

/** How far over the place itself its sign is, in pixels, and how much room that needs. */
const SIGN = { up: 36, room: 20 };

/** Whether something this wide on the screen would be in front of the sign. */
function hides(scene: Scene, site: Point, { x, y }: Point, wide: number): boolean {
  const at = onScreen(scene, site);
  return Math.abs(at.x - x) < SIGN.room + wide * 0.5 && Math.abs(at.y - SIGN.up - y) < SIGN.room + wide * 0.35;
}

/** How solid something in the air should be, so that you can always see yourself and where you're going. */
function solid(scene: Scene, { x, y }: Point, reach: number): number {
  const near = [scene.focus, scene.pin].map((spot) => {
    if (!spot) return 1;
    const at = onScreen(scene, spot);
    return Math.hypot(at.x - x, at.y - y) / reach;
  });
  return Math.max(0.24, Math.min(1, Math.min(...near) * 1.7 - 0.7));
}

/* The weather */

/** It's displaying something. It isn't advertising. */
export function aurora({ corners }: City): Happening {
  const BANDS: readonly { paint: Paint; down: number; wide: number; own: number }[] = [
    { paint: 'pink', down: 0.12, wide: 46, own: 0.1 },
    { paint: 'teal', down: 0.36, wide: 62, own: 0.45 },
    { paint: 'lime', down: 0.62, wide: 38, own: 0.7 },
    { paint: 'violet', down: 0.86, wide: 54, own: 0.9 },
  ];
  const motes = falling({ look: 'dot', tints: ['teal', 'pink', 'lime'], many: 22, size: [3, 6], speed: -11, sway: 22, alpha: 0.85 });
  return {
    under(scene) {
      const { context, width, height, now, color } = scene;
      context.lineCap = 'butt';
      for (const { paint, down, wide, own } of BANDS) {
        context.strokeStyle = color(paint);
        // Brighter towards the middle of the band.
        for (const [share, alpha] of [[1, 0.13], [0.62, 0.15], [0.26, 0.2]] as const) {
          context.globalAlpha = alpha * (0.8 + 0.2 * Math.sin(now * 0.9 + own * 30));
          context.lineWidth = wide * share;
          context.beginPath();
          for (let x = -20; x <= width + 20; x += 14) {
            const y = (down + 0.03 * Math.sin(now * 0.31 + own * 17)) * height + Math.sin(x * 0.017 + now * 0.62 + own * 9) * 20 + Math.sin(x * 0.041 - now * 0.44 + own * 5) * 9 - x * 0.09;
            if (x < 0) context.moveTo(x, y);
            else context.lineTo(x, y);
          }
          context.stroke();
        }
      }
      context.globalAlpha = 1;
      const share = 0.32 * thin(scene);
      for (const { id, x, y } of corners) {
        const own = lot(id);
        const beat = Math.sin(now * 0.55 + own * 60) ** 7;
        if (own > share || beat < 0.04) continue;
        const at = onScreen(scene, { x, y });
        // Now and then it says something it'll have to deny.
        const sale = id % 3 === 0;
        if (inView(scene, at, 24)) put(scene, sale ? 'offer' : 'glint', sale ? 'cab' : 'teal', at.x, at.y - sized(scene, 12), sized(scene, sale ? 25 : 17) * beat, { turn: sale ? -0.2 : now * 0.5, alpha: 0.95 });
      }
      motes(scene);
    },
  };
}

/** Within acceptable parameters. */
export const acidRain = (city: City): Happening => raining(city, { over: 'acid-wet', drop: 'acid', puddle: 'acid-puddle', fizz: 'acid-puddle' });

/** The lights are all doing their best. */
export function surgeStorm({ corners }: City): Happening {
  const sparks: Bit[] = [];
  const LAMPS: readonly Paint[] = ['flame', 'cab', 'go'];
  let struck = -1;
  return {
    under(scene) {
      const { now, context, color } = scene;
      const share = 0.55 * thin(scene);
      const lights = corners.filter(({ id }) => lot(id) < share);
      for (const { id, x, y } of lights) {
        const at = onScreen(scene, { x: x + 11, y: y - 5 });
        const size = sized(scene, 27);
        if (!inView(scene, at, 30)) continue;
        stand(scene, 'signals', 'tarmac', at, size);
        // Red, amber, green, all of them, none of them.
        const beat = Math.floor(now * (2.2 + lot(id + 3) * 2.6) + id);
        for (const [i, lamp] of LAMPS.entries()) {
          if (lot(beat * 5 + i * 3 + id) > 0.52) continue;
          put(scene, 'dot', lamp, at.x, at.y - size * 0.44 + ((i - 1.75) * size * 6) / 32, size * 0.25);
        }
      }
      // Every couple of seconds, one of them gets the lot.
      const turn = Math.floor(now / 1.7);
      const age = now % 1.7;
      const seen = lights.filter((one) => inView(scene, onScreen(scene, one), -20));
      const target = seen[Math.floor(lot(turn * 13) * seen.length)];
      if (target && age < 0.34) {
        const at = onScreen(scene, target);
        const size = sized(scene, 62);
        if (struck !== turn) {
          struck = turn;
          toss(sparks, { bit: 'spike', n: 13, colors: ['cab', 'cream', 'violet'], size: [9, 17], life: [0.25, 0.5], speed: [60, 190], arc: 360, drag: 3, aimed: true }, { x: target.x, y: target.y, width: 0, height: 0 });
        }
        context.globalAlpha = 0.4 * (1 - age / 0.34);
        context.fillStyle = color('cab');
        oval(context, at.x, at.y, size * 0.6, size * 0.34);
        context.fill();
        context.globalAlpha = 1;
        put(scene, 'bolt', 'cab', at.x + size * 0.08, at.y - size * 0.46, size * (1 + 0.06 * Math.sin(age * 60)), { flip: turn % 2 === 0 });
      }
      flying(scene, sparks);
    },
  };
}

/** It's only come for its parking spaces. */
export function sandstorm(city: City): Happening {
  const streaks = Array.from({ length: 58 }, (_, i) => ({ x: lot(i * 3 + 1), y: lot(i * 7 + 2), own: lot(i) }));
  const weeds = Array.from({ length: 5 }, (_, i) => ({ x: lot(i * 5 + 2), y: 0.12 + (i / 5) * 0.86, own: lot(i + 9), look: (i === 3 ? 'cone' : 'tumbleweed') as BitId }));
  let shapes: Path2D[] | undefined;
  const drifts = heaps(
    city,
    0.5,
    (scene, at, size, id) => {
      const { context, color, sharp } = scene;
      shapes ??= PUDDLES.map((d) => new Path2D(d));
      context.setTransform(size * 1.35 * sharp, 0, 0, size * 0.95 * sharp, at.x * sharp, at.y * sharp);
      context.fillStyle = color('sand');
      context.fill(shapes[id % shapes.length] as Path2D);
      context.lineWidth = 0.13;
      context.strokeStyle = color('dust');
      context.beginPath();
      context.moveTo(-0.6, 0.1);
      context.quadraticCurveTo(-0.2, -0.25, 0.1, 0.05);
      context.quadraticCurveTo(0.35, 0.25, 0.7, 0);
      context.stroke();
      context.setTransform(sharp, 0, 0, sharp, 0, 0);
    },
    { bit: ['dot', 'puff'], n: 20, colors: ['sand'], size: [5, 13], life: [0.5, 1], speed: [60, 200], arc: 100, drag: 2.8, pull: 12, over: 0.12 },
  );
  return {
    under(scene) {
      const { context, width, height, now, since, color } = scene;
      wash(scene, 'dust');
      drifts(scene);
      context.strokeStyle = color('sand');
      context.lineCap = 'round';
      const count = Math.min(streaks.length, (streaks.length * width * height) / 130_000);
      for (const heavy of [false, true]) {
        context.lineWidth = heavy ? 5 : 2.2;
        context.globalAlpha = heavy ? 0.4 : 0.75;
        context.beginPath();
        for (const [i, one] of streaks.entries()) {
          if (i >= count) break;
          if (i % 4 === 0 !== heavy) continue;
          one.x += (since * (heavy ? 250 : 410) * (0.75 + one.own * 0.5)) / (width + 160);
          if (one.x > 1) Object.assign(one, { x: one.x % 1, y: Math.random() });
          const long = (heavy ? 60 : 34) + one.own * 40;
          const x = one.x * (width + 160) - 90;
          const y = one.y * height + Math.sin(x * 0.018 + one.own * 20) * 7;
          context.moveTo(x, y);
          context.quadraticCurveTo(x + long * 0.5, y + 5 * Math.sin(now * 2 + one.own * 30), x + long, y - 2);
        }
        context.stroke();
      }
      context.globalAlpha = 1;
      for (const one of weeds) {
        one.x += (since * (92 + one.own * 70)) / (width + 120);
        if (one.x > 1) Object.assign(one, { x: 0, y: 0.08 + Math.random() * 0.88 });
        const x = one.x * (width + 120) - 60;
        const y = one.y * height;
        const up = Math.abs(Math.sin(now * 3.1 + one.own * 20)) * 17;
        const size = sized(scene, 23);
        shadow(scene, x, y + size * 0.4, size * 0.32 * (1 - up / 60));
        put(scene, one.look, 'orange', x, y - up, size, { turn: now * 4.4 + one.own * 6 });
      }
    },
  };
}

/** Complimentary. It comes from particular clouds, and they've got the name on. */
export function paidRain(): Happening {
  const AGAIN = 460;
  const clouds = Array.from({ length: 24 }, (_, i) => ({ x: lot(i * 3 + 2) * AGAIN * 3, y: (i / 24) * AGAIN * 3, own: lot(i) }));
  const nearest = (value: number, here: number): number => here + ((((value - here) % (AGAIN * 3)) + AGAIN * 4.5) % (AGAIN * 3)) - AGAIN * 1.5;
  return {
    over(scene) {
      const { context, color, camera, now, width, height } = scene;
      const middle = onMap(scene, { x: width / 2, y: height / 2 });
      const size = sized(scene, 58);
      const up = sized(scene, 62);
      const share = 0.35 + 0.65 * Math.min(1, camera.scale * 1.1);
      for (const { x, y, own } of clouds) {
        const here = among(own, share);
        const at = onScreen(scene, { x: nearest(x + now * (7 + own * 6), middle.x), y: nearest(y, middle.y) });
        if (here === 0 || !inView(scene, at, size + up)) continue;
        const big = size * (0.8 + own * 0.4) * here;
        const top = at.y - up;
        // You can see through it if you're under it. That's extra, normally.
        const alpha = solid(scene, { x: at.x, y: at.y - up * 0.6 }, big);
        context.globalAlpha = 0.26 * alpha;
        context.fillStyle = color('puddle');
        oval(context, at.x, at.y, big * 0.44, big * 0.2);
        context.fill();
        context.globalAlpha = 0.95 * alpha;
        context.strokeStyle = color('rain');
        context.lineWidth = 2.1;
        context.lineCap = 'round';
        context.beginPath();
        for (let i = 0; i < 9; i++) {
          const fall = (now * 1.9 + lot(i + 1) + own) % 1;
          const dx = (i / 8 - 0.5) * big * 0.74;
          const dy = top + big * 0.22 + fall * (at.y - top - big * 0.2);
          context.moveTo(at.x + dx, dy);
          context.lineTo(at.x + dx - 1.5, dy + 8);
        }
        context.stroke();
        context.globalAlpha = 1;
        put(scene, 'adCloud', 'pink', at.x, top + Math.sin(now * 1.3 + own * 20) * 2.5, big, { alpha });
      }
    },
  };
}

/* What's in the road */

/** What do they want? To be asked. */
export function parkingRevolt(city: City, { site, slow }: Trouble): Happening {
  const spots = spread(kerbs(city, slow, 34, 6), 34);
  const traffic = jam(city, slow, 'car', CARS, 66);
  const middle = point(site.at);
  const change: Bit[] = [];
  let due = 0;
  return {
    under(scene) {
      const { now, since } = scene;
      traffic(scene);
      const share = 0.35 + 0.65 * thin(scene);
      const out: Standing[] = [];
      spots.forEach(({ x, y, own }, i) => {
        const here = among(own, share);
        const at = onScreen(scene, { x, y });
        if (here === 0 || !inView(scene, at, 40)) return;
        // Up and down on the spot, all at once, more or less.
        const jump = Math.max(0, Math.sin(now * 6.5 + own * 1.4)) * sized(scene, 7);
        out.push({ at, paint: i % 4 === 1 ? 'flame' : 'blue', size: sized(scene, 27) * here, up: jump, turn: Math.sin(now * 3.2 + own * 20) * 0.1 });
        if (i % 5 === 2) out.push({ at: { x: at.x + sized(scene, 13), y: at.y + 1 }, paint: 'pink', look: 'picket', size: sized(scene, 24) * here, up: jump, turn: Math.sin(now * 4 + own * 9) * 0.16 });
      });
      crowd(scene, 'meter', out);
      // Nobody's in that one.
      const round = now * 1.5;
      const loose = onScreen(scene, { x: middle.x + Math.cos(round) * 17, y: middle.y + Math.sin(round) * 15 });
      put(scene, 'car', 'flame', loose.x, loose.y, Math.max(13, 27 * scene.camera.scale), { turn: round + Math.PI / 2 + 0.25 });
      if (now % 0.8 < 0.4) put(scene, 'glint', 'cab', loose.x, loose.y, sized(scene, 13));
      for (due += since * 6; due > 1; due--) {
        const spot = spots[Math.floor(Math.random() * spots.length)];
        if (spot) toss(change, { bit: 'coin', n: 2, colors: ['cab'], size: [7, 11], life: [0.6, 1], speed: [40, 95], aim: 0, arc: 80, drag: 0.8, pull: 170, tumble: true, spin: 1 }, { x: spot.x, y: spot.y - 14, width: 0, height: 0 });
      }
      flying(scene, change);
    },
  };
}

/** Everybody's delighted, and it's in their contracts. */
export function merger(city: City, { site, shut }: Trouble): Happening {
  const ways = runs(city, site.shut);
  const parade = procession(ways, [
    { look: 'suit', paint: 'flame', size: 23, gap: 1, aside: -0.8 },
    { look: 'suit', paint: 'cab', size: 23, gap: 1.6, aside: 0.8 },
    { look: 'rings', paint: 'pink', size: 45, gap: 2.4 },
    { look: 'limo', paint: 'pink', size: 34, above: true, gap: 2.4 },
    { look: 'suit', paint: 'teal', size: 23, gap: 1, aside: -0.8 },
    { look: 'suit', paint: 'pink', size: 23, gap: 1.6, aside: 0.8 },
    { look: 'limo', paint: 'cab', size: 34, above: true, gap: 2.4 },
    { look: 'suit', paint: 'flame', size: 23, gap: 1, aside: 0.8 },
    { look: 'suit', paint: 'violet', size: 23, gap: 2.6, aside: -0.8 },
  ], 24, 1.6);
  const staff = kerbs(city, shut, 27, 18);
  const paper: Bit[] = [];
  let due = 0;
  return {
    under(scene) {
      const { now, since } = scene;
      const share = 0.5 + 0.5 * thin(scene);
      // All together. Clap, clap, stop.
      const beat = now % 2.4;
      const up = beat < 1.2 ? Math.abs(Math.sin(beat * Math.PI * 2.5)) * sized(scene, 5) : 0;
      const people: Standing[] = [];
      staff.forEach(({ x, y, own }, i) => {
        const at = onScreen(scene, { x, y });
        if (among(own, share) > 0 && inView(scene, at, 30)) people.push({ at, paint: TIES[i % TIES.length] as Paint, size: sized(scene, 19), up });
      });
      crowd(scene, 'suit', people);
      parade(scene);
      for (due += since * 7; due > 1; due--) {
        const spot = staff[Math.floor(Math.random() * staff.length)];
        if (spot) toss(paper, { bit: ['paper', 'flake'], n: 2, colors: ['pink', 'cab', 'cream'], size: [7, 11], life: [1.1, 1.9], speed: [16, 52], aim: 0, arc: 90, drag: 1, pull: 32, spin: 0.5, tumble: true }, { ...spot, width: 0, height: 0 });
      }
      flying(scene, paper);
    },
  };
}

/** Hold still. It's only got the one eye, and it's on you. */
export function calibration(city: City, { site, slow }: Trouble): Happening {
  const queue = jam(city, slow, 'car', CARS, 40);
  const middle = point(site.at);
  const gates = city.roads
    .filter(({ a, b }) => slow.has(roadId(a, b)))
    .map(({ a, b }) => {
      const [from, to] = [city.node(a), city.node(b)];
      return { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2, angle: Math.atan2(to.y - from.y, to.x - from.x), own: lot(a * 3 + b) };
    });
  return {
    under(scene) {
      const { context, camera, color, now } = scene;
      queue(scene);
      const size = Math.max(17, 37 * camera.scale);
      for (const { x, y, angle, own } of gates) {
        if (among(own, 0.45 + 0.55 * thin(scene)) === 0) continue;
        const at = onScreen(scene, { x, y });
        if (!inView(scene, at, 50)) continue;
        // A line of light, up the road and back down it.
        const far = Math.sin(now * 1.8 + own * 20) * size * 0.95;
        context.save();
        context.translate(at.x, at.y);
        context.rotate(angle);
        context.fillStyle = color('sky');
        context.globalAlpha = 0.3;
        context.fillRect(Math.min(0, far), -size * 0.4, Math.abs(far), size * 0.8);
        context.globalAlpha = 0.95;
        context.fillRect(far - 1.4, -size * 0.42, 2.8, size * 0.84);
        context.restore();
        context.globalAlpha = 1;
        put(scene, 'gate', Math.floor(now * 1.1 + own * 9) % 3 === 0 ? 'flame' : 'go', at.x, at.y, size, { turn: angle + Math.PI / 2 });
      }
    },
    over(scene) {
      const { context, color, now, focus } = scene;
      const at = onScreen(scene, middle);
      const you = onScreen(scene, focus);
      const size = sized(scene, 60);
      const up = SIGN.up + SIGN.room + size * 0.36 + Math.sin(now * 1.2) * 3;
      if (!inView(scene, at, up + size)) return;
      const away = Math.hypot(you.x - at.x, you.y - at.y + up);
      // You're where it is. It lets you see.
      const alpha = Math.min(1, Math.max(0.25, away / size - 0.15));
      const turn = Math.atan2(you.y - at.y + up, you.x - at.x);
      const far = Math.min(1, away / 90);
      const sweep = now * 0.8;
      const [bx, by] = [at.x + Math.cos(sweep) * size * 0.75, at.y + Math.sin(sweep) * size * 0.36];
      context.fillStyle = color('sky');
      context.globalAlpha = 0.34 * alpha;
      context.beginPath();
      context.moveTo(at.x - 4, at.y - up);
      context.lineTo(at.x + 4, at.y - up);
      context.lineTo(bx + size * 0.26, by);
      context.ellipse(bx, by, size * 0.26, size * 0.12, 0, 0, Math.PI);
      context.closePath();
      context.fill();
      context.globalAlpha = 1;
      // It has to blink. It resents it.
      const shutting = now % 4.6 < 0.16;
      shadow(scene, at.x, at.y, size * 0.26);
      put(scene, 'eye', 'cream', at.x, at.y - up, size, { alpha });
      if (!shutting) put(scene, 'pupil', 'sky', at.x + Math.cos(turn) * size * 0.17 * far, at.y - up + Math.sin(turn) * size * 0.07 * far, size * 0.36, { alpha });
    },
  };
}

/** Somebody's pressed all the buttons. */
export function liftFailure(city: City, { site, shut }: Trouble): Happening {
  const middle = point(site.at);
  // One lift each way up, however many bits of road that is, and not behind the sign.
  const ramps = city.roads.filter(({ a, b }) => shut.has(roadId(a, b)));
  const lifts = [...new Set(ramps.map(({ street }) => street))].map((street, i) => {
    const ends = ramps.filter((road) => road.street === street).flatMap(({ a, b }) => [city.node(a), city.node(b)]);
    const [x, y] = [ends.reduce((sum, end) => sum + end.x, 0) / ends.length, ends.reduce((sum, end) => sum + end.y, 0) / ends.length];
    return { x: Math.abs(x - middle.x) < 46 ? middle.x - 46 : x, y, own: lot(i + 1) };
  });
  const sparks: Bit[] = [];
  const was = lifts.map(() => 0);
  return {
    under(scene) {
      const { now } = scene;
      const people: Standing[] = [];
      const AGAIN = 5;
      for (const [n, { x, y, own }] of lifts.entries()) {
        const at = onScreen(scene, { x, y });
        if (!inView(scene, at, 90)) continue;
        // Up a bit. Up a bit more. All the way back down.
        const late = (now + own * AGAIN) % AGAIN;
        const climb = late < 1 ? late * 0.4 : late < 2 ? 0.4 : late < 3 ? 0.4 + (late - 2) * 0.6 : late < 3.9 ? 1 : late < 4.15 ? 1 - (late - 3.9) * 4 : 0;
        const size = sized(scene, 38);
        people.push({ at: { x: at.x, y: at.y - 2 }, paint: 'steel', look: 'cabin', size, up: climb * size * 0.9, turn: late > 3 && late < 3.9 ? Math.sin(now * 40) * 0.05 : 0 });
        for (const i of [0, 1, 2]) people.push({ at: { x: at.x - size * (0.55 + i * 0.36), y: at.y + size * (0.12 + (i % 2) * 0.1) }, paint: TIES[i % TIES.length] as Paint, size: sized(scene, 19), turn: -0.06 - climb * 0.12 });
        // That's the bottom.
        if (late >= 4.15 && (was[n] ?? 0) < 4.15) toss(sparks, { bit: ['puff', 'spike'], n: 11, colors: ['cream', 'cab'], size: [8, 14], life: [0.35, 0.7], speed: [30, 90], arc: 200, drag: 2.4, from: 'inside' }, { x: x - 10, y: y - 2, width: 20, height: 4 });
        was[n] = late;
      }
      crowd(scene, 'suit', people);
      flying(scene, sparks);
    },
  };
}

/** One bucket each. The fountain isn't part of it. */
export function rationing(city: City, { site, slow }: Trouble): Happening {
  const queue = kerbs(city, slow, 19, 13).filter(({ side }) => side === 1);
  const tankers = jam(city, slow, 'tanker', ['sky', 'teal'], 88);
  const middle = point(site.at);
  const jets: Bit[] = [];
  let due = 0;
  return {
    under(scene) {
      const { context, color, now, since } = scene;
      tankers(scene);
      const share = 0.5 + 0.5 * thin(scene);
      const people: Standing[] = [];
      queue.forEach(({ x, y, angle, own }, i) => {
        const here = among(own, share);
        // Everybody shuffles up, a moment after whoever's in front.
        const step = ((now * 0.35 + i * 0.045) % 1) ** 6 * 19;
        const at = onScreen(scene, { x: x + Math.cos(angle) * step, y: y + Math.sin(angle) * step });
        if (here > 0 && inView(scene, at, 30)) people.push({ at, paint: CLOTHES[i % CLOTHES.length] as Paint, size: sized(scene, 20) * here, up: step > 3 && step < 17 ? 2 : 0 });
      });
      // It's still on.
      const at = onScreen(scene, middle);
      const size = sized(scene, 27);
      context.fillStyle = color('steel');
      oval(context, at.x, at.y, size * 1.02, size * 0.56);
      context.fill();
      context.lineWidth = 2;
      context.strokeStyle = color('outline');
      context.stroke();
      context.fillStyle = color('sky');
      oval(context, at.x, at.y - 1, size * 0.8, size * 0.4);
      context.fill();
      context.stroke();
      for (due += since * 46; due > 1; due--) toss(jets, { bit: 'dot', n: 1, colors: ['sky', 'foam', 'puddle'], size: [4, 8], life: [0.6, 0.85], speed: [62, 104], aim: 0, arc: 42, drag: 0.4, pull: 230 }, { ...middle, width: 0, height: 0 });
      flying(scene, jets);
      crowd(scene, 'queuer', people);
    },
  };
}

/** They're not moving. They've brought a flask. */
export function drones(city: City, { site, slow }: Trouble): Happening {
  const sitting = spread(kerbs(city, slow, 25, 6), 24);
  const traffic = jam(city, slow, 'car', CARS, 70);
  const [x, y] = site.at;
  const falls = Array.from({ length: 7 }, (_, i) => {
    const aside = (lot(i * 3 + 1) - 0.5) * 230;
    return { x: x + aside + Math.sign(aside) * 32, y: y + (lot(i * 5 + 2) - 0.5) * 210, own: i / 7 };
  });
  return {
    under(scene) {
      const { now } = scene;
      traffic(scene);
      const share = 0.4 + 0.6 * thin(scene);
      const out: Standing[] = [];
      sitting.forEach(({ x: sx, y: sy, own }, i) => {
        const here = among(own, share);
        const at = onScreen(scene, { x: sx, y: sy });
        if (here === 0 || !inView(scene, at, 40)) return;
        const size = sized(scene, 24) * here;
        out.push({ at, paint: i % 3 ? 'teal' : 'orange', size, turn: Math.sin(now * 2 + own * 30) * 0.06 });
        if (i % 6 === 1) out.push({ at: { x: at.x + size * 0.6, y: at.y + 1 }, paint: 'flame', look: 'picket', size: size * 0.95, turn: Math.sin(now * 3 + own * 9) * 0.12 });
      });
      crowd(scene, 'drone', out);
    },
    over(scene) {
      const { now } = scene;
      const AGAIN = 6.3;
      const high = sized(scene, 84);
      for (const { x: px, y: py, own } of falls) {
        const beat = (now + own * AGAIN) % AGAIN;
        const at = onScreen(scene, { x: px, y: py });
        if (!inView(scene, at, high)) continue;
        const size = sized(scene, 17);
        // It's let go of it. It's somebody's now.
        const drop = beat < 2 ? 1 : Math.max(0, 1 - ((beat - 2) / 0.62) ** 2);
        const there = beat > 5.8 ? (AGAIN - beat) * 2 : 1;
        if (beat > 1.4) {
          shadow(scene, at.x, at.y, size * 0.4 * (1 - drop * 0.4));
          put(scene, 'parcel', 'orange', at.x, at.y - size * 0.35 - drop * high, size, { turn: drop > 0 && drop < 1 ? (1 - drop) * 3 : 0.06, alpha: there });
        }
        if (beat < 3.4) {
          const over = beat < 1.4 ? (1.4 - beat) * -52 : beat > 2.4 ? (beat - 2.4) * 95 : 0;
          put(scene, 'drone', 'teal', at.x + over, at.y - high - size * 0.95 + Math.sin(now * 8 + own * 9) * 2, size * 1.35, { turn: over * 0.004, alpha: Math.min(1, beat * 2, (3.4 - beat) * 2) });
        }
      }
    },
  };
}

/** It was over there yesterday. */
export function buildingMoved(city: City, { site, spots }: Trouble): Happening {
  const middle = point(site.at);
  const across = Math.max(...spots.map(({ x }) => Math.abs(x - middle.x))) > Math.max(...spots.map(({ y }) => Math.abs(y - middle.y)));
  // On the road and clear of the sign, on whichever side has less there already. If the road goes up and down, that's below it.
  const taken = [...city.plan.landmarks.map(({ at }) => point(at)), ...city.nodes.filter(({ level }) => level > 0)];
  const room = (side: number) => Math.min(...taken.map(({ x, y }) => Math.hypot(x - middle.x - side * 74, y - middle.y)));
  const [aside, below] = across ? [room(1) > room(-1) ? 74 : -74, 26] : [0, 102];
  const dust: Bit[] = [];
  let due = 0;
  return {
    tall: true,
    under(scene) {
      const { now, since, camera } = scene;
      const size = Math.max(44, 118 * camera.scale);
      // Shuffle, shuffle, pretend you didn't.
      const beat = now % 5.2;
      const going = beat < 2.2;
      const far = going ? Math.sin((beat / 2.2) * Math.PI * 0.5) : beat < 4 ? 1 : 1 - (beat - 4) / 1.2;
      const spot = { x: middle.x + aside - 11 + far * 22, y: middle.y + below };
      const moving = going || beat > 4;
      const at = onScreen(scene, spot);
      if (inView(scene, at, size)) {
        // The street it's left, on the ground behind it.
        shadow(scene, at.x + size * 0.04, at.y, size * 0.44);
        put(scene, 'tower', 'steel', at.x, at.y - size * 0.44, size, { turn: moving ? Math.sin(now * 24) * 0.012 : 0 });
        if (!moving) for (const side of [-1, 1]) stand(scene, 'cone', 'orange', { x: at.x + side * size * 0.52, y: at.y + size * 0.05 }, sized(scene, 17));
      }
      if (moving) for (due += since * 26; due > 1; due--) toss(dust, { bit: 'puff', n: 1, colors: ['cream', 'steel'], size: [9, 17], life: [0.5, 1], speed: [14, 44], aim: 0, arc: 170, drag: 1.6, grow: 1.6, ends: 'faint', from: 'inside' }, { x: spot.x - 40, y: spot.y - 2, width: 80, height: 6 });
      flying(scene, dust);
    },
  };
}

/** Every one of them's on a different setting. */
export function climateWorks(city: City, { site, slow }: Trouble): Happening {
  const middle = point(site.at);
  const over = spread(kerbs(city, slow, 60, 4), 62);
  const WEATHER = [
    { cloud: 'steel', bit: 'rain' },
    { cloud: 'violet', bit: 'bolt' },
    { cloud: 'cream', bit: 'snow' },
    { cloud: 'steel', bit: 'rain' },
    { cloud: 'orange', bit: 'sand' },
  ] as const;
  const traffic = jam(city, slow, 'car', CARS, 58);
  return {
    under(scene) {
      const { now } = scene;
      traffic(scene);
      const share = 0.4 + 0.6 * thin(scene);
      const people: Standing[] = [];
      over.forEach(({ x, y, own, side }, i) => {
        const at = onScreen(scene, { x: x + side * 17, y: y + 15 });
        if (i % 3 !== 0 || among(own, share) === 0 || !inView(scene, at, 30)) return;
        people.push({ at, paint: 'orange', size: sized(scene, 22), up: Math.abs(Math.sin(now * 4 + own * 9)) * 2 });
      });
      crowd(scene, 'striker', people);
      for (const { at, size } of people) put(scene, 'hat', 'cab', at.x, at.y - size * 0.88, size * 0.48);
    },
    over(scene) {
      const { context, color, now } = scene;
      const share = 0.4 + 0.6 * thin(scene);
      const high = sized(scene, 42);
      over.forEach(({ x, y, own }, i) => {
        const here = among(own, share);
        const at = onScreen(scene, { x, y });
        const size = sized(scene, 41) * here;
        if (here === 0 || !inView(scene, at, high + size) || hides(scene, middle, { x: at.x, y: at.y - high }, size)) return;
        const { cloud, bit } = WEATHER[i % WEATHER.length] as (typeof WEATHER)[number];
        const top = at.y - high + Math.sin(now * 1.4 + own * 20) * 2;
        const room = at.y - top - size * 0.2;
        const alpha = solid(scene, { x: at.x, y: top + room * 0.3 }, size * 1.15);
        if (bit === 'rain') {
          context.strokeStyle = color('rain');
          context.lineWidth = 2;
          context.lineCap = 'round';
          context.beginPath();
          for (let n = 0; n < 6; n++) {
            const fall = (now * 2.1 + lot(n + i * 7)) % 1;
            const dx = (n / 5 - 0.5) * size * 0.72;
            context.moveTo(at.x + dx, top + size * 0.2 + fall * room);
            context.lineTo(at.x + dx - 1, top + size * 0.2 + fall * room + 7);
          }
          context.stroke();
          rings(scene, at, size, own);
        } else if (bit === 'bolt') {
          if ((now + own * 3) % 1.9 < 0.22) put(scene, 'bolt', 'cab', at.x, at.y - room * 0.45, size * 0.72);
        } else {
          for (let n = 0; n < 6; n++) {
            const fall = (now * (bit === 'snow' ? 0.7 : 1.3) + lot(n + i * 7)) % 1;
            put(scene, 'dot', bit, at.x + (n / 5 - 0.5) * size * 0.8 + Math.sin(now * 3 + n) * 3, top + size * 0.2 + fall * room, 5.5);
          }
        }
        put(scene, 'cloud', cloud, at.x, top, size, { alpha });
      });
    },
  };
}

function rings(scene: Scene, at: Point, size: number, own: number): void {
  const { context, now } = scene;
  const wave = (now * 1.3 + own * 7) % 1;
  context.globalAlpha = 0.8 * (1 - wave);
  context.lineWidth = 1.5;
  oval(context, at.x, at.y, size * (0.1 + wave * 0.4), size * (0.05 + wave * 0.2));
  context.stroke();
  context.globalAlpha = 1;
}
