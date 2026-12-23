import type { BitId } from '../art/bits.ts';
import { CONDITIONS } from '../content/conditions.ts';
import { type City, nodeAt, type Point, type Road } from '../game/city.ts';
import type { DistrictId, NodeId } from '../game/types.ts';
import { type Bit, drift, toss } from './air.ts';
import { paintAir } from './canvas.ts';
import { among, type Happening, inView, lot, onMap, onScreen, put, type Scene, shadow, sized, stand, thin, trail, walk, wash } from './ground.ts';
import type { Paint } from './paint.ts';

/** Who's out on the streets. */

const PARTY: readonly Paint[] = ['pink', 'sky', 'cab', 'lime', 'teal', 'cream'];

function flying(scene: Scene, air: Bit[]): void {
  const { context, sharp, color, camera, since } = scene;
  drift(air, since);
  paintAir(context, air, sharp, color, camera);
  context.setTransform(sharp, 0, 0, sharp, 0, 0);
}

interface Standing {
  at: Point;
  paint: Paint;
  size: number;
  up: number;
  turn: number;
}

/** Whoever's nearest is in front. */
function crowd(scene: Scene, look: BitId, people: Standing[]): void {
  for (const { at, paint, size, up, turn } of people.sort((a, b) => a.at.y - b.at.y)) stand(scene, look, paint, at, size, { up, turn });
}

/** Three parades going round and round, everybody with a lid over their head and a Mexican wave going down the line. */
export function festival(city: City): Happening {
  const way = trail(city, [[480, 330], [700, 400], [690, 800], [430, 780]], true);
  const PARADES = 3;
  const ROWS = 11;
  const inside = new Set<DistrictId>(CONDITIONS.festival.districts);
  const confetti: Bit[] = [];
  let due = 0;
  return {
    under(scene) {
      const { camera, now, since, width, height } = scene;
      for (due += since * 26; due > 1; due--) {
        const at = onMap(scene, { x: Math.random() * width, y: Math.random() * height });
        if (!inside.has(city.districtAt(at))) continue;
        toss(confetti, { bit: ['flake', 'ribbon', 'dot'], n: 1, colors: PARTY, size: [6, 10], life: [1.4, 2.4], speed: [6, 26], drag: 0.6, pull: 16, spin: 0.5, tumble: true }, { ...at, width: 0, height: 0 });
      }
      flying(scene, confetti);
      const size = sized(scene, 25);
      const gap = Math.max(18, (size * 0.95) / camera.scale);
      // From further off there's only room for the front of each.
      const rows = Math.min(ROWS, Math.floor(((way.long / PARADES) * 0.7) / gap));
      const line: Standing[] = [];
      for (let parade = 0; parade < PARADES; parade++) {
        const head = (now * 19 + (way.long * parade) / PARADES) % way.long;
        for (let row = 0; row < rows; row++) {
          const far = (((head - row * gap) % way.long) + way.long) % way.long;
          // Up they go, one row after another.
          const up = Math.max(0, Math.sin(now * 4.2 - row * 0.62)) ** 4;
          // Whoever's in front has got the big one.
          for (const side of row === 0 ? [0] : [-1, 1]) {
            const at = onScreen(scene, walk(way, far, side * gap * 0.42));
            const paint = PARTY[(row + (side > 0 ? 3 : 0) + parade) % PARTY.length] as Paint;
            if (inView(scene, at, 40)) line.push({ at, paint, size: size * (row === 0 ? 1.5 : 1), up: up * size * 0.4, turn: Math.sin(now * 5 + row * 2 + side) * 0.07 });
          }
        }
      }
      crowd(scene, 'reveller', line);
    },
  };
}

/** Supporters from all over the city on their way to the ground, flares, and a couple of balls that got out. */
export function derby(city: City): Happening {
  const [x, y] = city.plan.stadium ?? [0, 0];
  const STADIUM: Point = { x, y };
  const sides = [
    { paint: 'flame', smoke: -38, ways: [trail(city, [[90, 90], [240, 700], [230, 1010], [470, 1110]]), trail(city, [[640, 60], [590, 700], [560, 960]])] },
    { paint: 'blue', smoke: 38, ways: [trail(city, [[1100, 90], [960, 420], [760, 740], [660, 1040]]), trail(city, [[1110, 860], [880, 1000], [640, 1100]])] },
  ] as const;
  /** They go about in groups, this far apart. */
  const APART = 165;
  const TOGETHER = 6;
  const smoke: Bit[] = [];
  const balls = [0, 0.5].map((late) => ({ from: STADIUM, to: STADIUM, hop: 3, share: late }));
  let due = 0;
  return {
    under(scene) {
      const { now, since, camera } = scene;
      for (due += since * 26; due > 1; due--) {
        const side = sides[Math.random() < 0.5 ? 0 : 1];
        toss(smoke, { bit: 'dot', n: 1, colors: [side.paint], size: [sized(scene, 9), sized(scene, 17)], life: [1.3, 2.4], speed: [16, 44], aim: side.smoke / 3, arc: 44, drag: 0.6, pull: -16, grow: 2.4, ends: 'faint' }, { x: STADIUM.x + side.smoke, y: STADIUM.y - 14, width: 0, height: 0 });
      }
      flying(scene, smoke);

      const size = sized(scene, 21);
      const gap = Math.max(11, (size * 0.62) / camera.scale);
      const fans: Standing[] = [];
      for (const { ways, paint } of sides) {
        for (const way of ways) {
          const groups = Math.floor(way.long / APART);
          for (let i = 0; i < groups * TOGETHER; i++) {
            const group = Math.floor(i / TOGETHER);
            const far = (now * 13 + group * (way.long / groups) + (i % TOGETHER) * gap * 0.55) % way.long;
            // Gone once they're through the turnstile.
            const here = Math.min(1, far / 20, (way.long - far) / 20) * among(lot(i), 0.35 + 0.65 * thin(scene));
            const at = onScreen(scene, walk(way, far, (i % 2 ? 0.4 : -0.4) * gap + lot(i) * 5));
            if (here <= 0 || !inView(scene, at, 30)) continue;
            const up = Math.abs(Math.sin(now * 5 + lot(i) * 6));
            fans.push({ at, paint, size: size * here, up: up * size * 0.22, turn: Math.sin(up * 3) * 0.08 });
          }
        }
      }
      crowd(scene, 'fan', fans);

      for (const ball of balls) {
        // Each bounce is lower and shorter than the last.
        const low = 0.55 ** ball.hop;
        ball.share += since / (0.95 * Math.sqrt(low));
        if (ball.share >= 1) {
          ball.share = 0;
          ball.from = ball.to;
          ball.hop += 1;
          if (ball.hop > 3) {
            ball.hop = 0;
            ball.from = STADIUM;
            const way = Math.random() * Math.PI * 2;
            ball.to = { x: STADIUM.x + Math.cos(way) * 120, y: STADIUM.y + Math.sin(way) * 90 };
          } else {
            const { x, y } = ball.from;
            const out = Math.atan2(y - STADIUM.y, x - STADIUM.x) + (Math.random() - 0.5) * 0.8;
            ball.to = { x: x + Math.cos(out) * 95 * low * 1.8, y: y + Math.sin(out) * 95 * low * 1.8 };
          }
        }
        const { from, to, share: t } = ball;
        const at = onScreen(scene, { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t });
        if (!inView(scene, at, 90)) continue;
        const up = 4 * t * (1 - t) * low;
        shadow(scene, at.x, at.y, sized(scene, 9) * (1 - up * 0.4));
        put(scene, 'ball', 'cream', at.x, at.y - sized(scene, 9) - up * sized(scene, 78), sized(scene, 20) * (1 + up * 0.55), { turn: now * 5 });
      }
    },
  };
}

const PLACARDS: readonly Paint[] = ['flame', 'blue', 'violet', 'teal'];

/** A picket at about a quarter of the junctions. They wave harder if you drive past. */
export function strike({ corners }: City): Happening {
  return {
    under(scene) {
      const { now, focus } = scene;
      const share = 0.3 * thin(scene);
      const [person, sign] = [sized(scene, 20), sized(scene, 27)];
      for (const { id, x, y } of corners) {
        const here = among(lot(id), share);
        const at = onScreen(scene, { x: x + 17, y: y + 14 });
        if (here === 0 || !inView(scene, at, 60)) continue;
        const cross = Math.hypot(focus.x - x, focus.y - y) < 55 ? 2.4 : 1;
        for (let i = 0; i < 2 + (id % 2); i++) {
          const own = lot(id * 5 + i * 3);
          const beat = Math.sin(now * (4 + own * 2) * cross + own * 9);
          const feet = { x: at.x + (i - 0.8) * person * 0.74, y: at.y + (i % 2) * 5 };
          const up = Math.max(0, beat) * 3 * cross;
          put(scene, 'picket', PLACARDS[(id + i) % PLACARDS.length] as Paint, feet.x + person * 0.3 + beat * 3, feet.y - up - person * 0.95, sign * here, { turn: beat * 0.2 });
          stand(scene, 'striker', 'orange', feet, person * here, { up, flip: i % 2 === 1 });
        }
      }
    },
  };
}

interface Walker extends Point {
  from: NodeId;
  to: NodeId;
  /** How far along that street they are. */
  gone: number;
  aside: number;
  own: number;
  quick: number;
  left: boolean;
  /** Seconds since you drove into them. */
  hit: number;
  fell: 1 | -1;
}

const HORDE = 120;
/** Seconds it takes one to come down again, and to get up. */
const FLIGHT = 0.7;
const DAZED = 1.6;

/** They're coming towards you, but not quickly. */
export function zombies({ nodes, roads }: City): Happening {
  const next = new Map<NodeId, NodeId[]>(nodes.map((node) => [node.id, []]));
  for (const { a, b } of roads) {
    next.get(a)?.push(b);
    next.get(b)?.push(a);
  }
  const horde = Array.from({ length: HORDE }, (_, i): Walker => {
    const road = roads[Math.floor(lot(i) * roads.length)] as Road;
    const own = lot(i + 40);
    return { x: 0, y: 0, from: road.a, to: road.b, gone: own * road.length, aside: (lot(i * 7) - 0.5) * 13, own: i / HORDE, quick: 8 + own * 8, left: false, hit: Infinity, fell: 1 };
  });
  return {
    under(scene) {
      const { since, now, focus, heading } = scene;
      wash(scene, 'undead');
      const size = sized(scene, 27);
      const share = 0.12 + 0.88 * thin(scene);
      const shown: { at: Point; one: Walker; here: number }[] = [];
      for (const one of horde) {
        const [from, to] = [nodeAt(one.from), nodeAt(one.to)];
        const long = Math.hypot(to.x - from.x, to.y - from.y);
        one.hit += since;
        const up = one.hit > FLIGHT + DAZED;
        // A step, then a think.
        if (up) one.gone += since * one.quick * (0.35 + 1.3 * Math.max(0, Math.sin(now * 2.6 + one.own * 40)));
        const t = Math.min(1, one.gone / long);
        const angle = Math.atan2(to.y - from.y, to.x - from.x);
        one.x = from.x + (to.x - from.x) * t - Math.sin(angle) * one.aside;
        one.y = from.y + (to.y - from.y) * t + Math.cos(angle) * one.aside;
        if (Math.abs(to.x - from.x) > 12) one.left = to.x < from.x;
        if (one.gone >= long) {
          const ways = (next.get(one.to) ?? []).filter((id) => id !== one.from);
          const closer = [...ways].sort((a, b) => far(a, focus) - far(b, focus));
          const choice = Math.random() < 0.72 ? closer[0] : ways[Math.floor(Math.random() * ways.length)];
          [one.from, one.to, one.gone] = [one.to, choice ?? one.from, 0];
        }
        if (heading !== null && up && Math.hypot(one.x - focus.x, one.y - focus.y) < 15) {
          one.hit = 0;
          one.fell = one.x < focus.x ? -1 : 1;
        }
        const here = among(one.own, share);
        const at = onScreen(scene, one);
        if (here > 0 && inView(scene, at, 60)) shown.push({ at, one, here });
      }
      for (const { at, one, here } of shown.sort((a, b) => a.at.y - b.at.y)) {
        const lean = Math.sin(now * 2.6 + one.own * 40) * 0.13;
        if (one.hit > FLIGHT + DAZED) {
          stand(scene, 'zombie', 'cream', at, size * here, { flip: one.left, turn: lean });
          continue;
        }
        // Over the bonnet, a lie down, and back to work.
        const t = Math.min(1, one.hit / FLIGHT);
        const rising = Math.max(0, (one.hit - FLIGHT - DAZED * 0.75) / (DAZED * 0.25));
        const turn = one.fell * (Math.PI / 2) * (t < 1 ? t * 5 : 1 - rising);
        const aside = one.fell * sized(scene, 24) * t * (1 - rising);
        const high = 4 * t * (1 - t) * sized(scene, 46);
        shadow(scene, at.x + aside, at.y, size * 0.34);
        put(scene, 'zombie', 'cream', at.x + aside, at.y - size * (0.2 + 0.24 * rising) - high, size * here, { flip: one.left, turn });
      }
    },
  };
}

const far = (id: NodeId, { x, y }: Point) => {
  const node = nodeAt(id);
  return Math.hypot(node.x - x, node.y - y);
};
