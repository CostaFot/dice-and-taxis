import type { BitId } from '../art/bits.ts';
import { type City, type Point, roadId, type RoadId } from '../game/city.ts';
import type { Trouble } from '../game/trouble.ts';
import type { Patch } from '../game/types.ts';
import { type Bit, drift } from './air.ts';
import { paintAir } from './canvas.ts';
import { among, type Happening, inView, lot, onScreen, put, type Scene, sized, stand, thin, type Trail, trail, walk } from './ground.ts';
import type { Paint } from './paint.ts';

/** What most of the things that go on in one street have in common. */

/** Moves whatever's in the air and draws it. */
export function flying(scene: Scene, air: Bit[]): void {
  const { context, sharp, color, camera, since } = scene;
  drift(air, since);
  paintAir(context, air, sharp, color, camera);
  context.setTransform(sharp, 0, 0, sharp, 0, 0);
}

export interface Standing {
  at: Point;
  paint: Paint;
  size: number;
  look?: BitId;
  up?: number;
  turn?: number;
  flip?: boolean;
}

/** Whoever's nearest is in front. */
export function crowd(scene: Scene, look: BitId, people: Standing[]): void {
  for (const { at, paint, size, look: own = look, ...pose } of people.sort((a, b) => a.at.y - b.at.y)) stand(scene, own, paint, at, size, pose);
}

/** A walk along each stretch of road that goes from one place to another. */
export const runs = (city: City, patches: readonly Patch[] = []): Trail[] => patches.flatMap(({ along }) => (along ? [trail(city, along)] : []));

/** Somewhere at the side of a road, or in a queue on it. */
export interface Kerb extends Point {
  /** The way the road goes, in radians. */
  angle: number;
  side: 1 | -1;
  /** From 0 to 1, and different for each. */
  own: number;
}

/** Spots down both sides of these roads, this far apart and this far from the middle. */
export function kerbs(city: City, roads: ReadonlySet<RoadId>, apart: number, aside: number): Kerb[] {
  const spots: Kerb[] = [];
  for (const { a, b } of city.roads) {
    if (!roads.has(roadId(a, b))) continue;
    const [from, to] = [city.node(a), city.node(b)];
    const long = Math.hypot(to.x - from.x, to.y - from.y);
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    const many = Math.floor((long - 12) / apart);
    for (let i = 0; i <= many; i++) {
      for (const side of [1, -1] as const) {
        const far = (long - many * apart) / 2 + (i + (side > 0 ? 0.25 : -0.25)) * apart;
        const share = Math.max(0.06, Math.min(0.94, far / long));
        spots.push({ x: from.x + (to.x - from.x) * share - Math.sin(angle) * aside * side, y: from.y + (to.y - from.y) * share + Math.cos(angle) * aside * side, angle, side, own: lot(spots.length + 1) });
      }
    }
  }
  return spots;
}

/** Only as many of these as there's room for, if they need this much each. */
export function spread(spots: readonly Kerb[], room: number): Kerb[] {
  const kept: Kerb[] = [];
  for (const spot of [...spots].sort((a, b) => a.own - b.own)) if (kept.every(({ x, y }) => Math.hypot(x - spot.x, y - spot.y) >= room)) kept.push(spot);
  return kept.sort((a, b) => a.y - b.y);
}

/** What stops you going down a road that's shut. It's in front of whatever's going on there. */
export function barriers({ barriers: all }: Trouble): Happening {
  return {
    under(scene) {
      const size = Math.max(15, 34 * scene.camera.scale);
      for (const spot of all) {
        const at = onScreen(scene, spot);
        if (inView(scene, at, 30)) put(scene, 'barrier', 'flame', at.x, at.y, size, { turn: spot.angle + Math.PI / 2 });
      }
    },
  };
}

/** Everybody nose to tail, inching along on both sides. From above, like the taxis. */
export function jam(city: City, roads: ReadonlySet<RoadId>, look: BitId, tints: readonly Paint[], apart = 34) {
  const cars = kerbs(city, roads, apart, 5.5);
  return (scene: Scene): void => {
    const { now } = scene;
    const share = 0.3 + 0.6 * thin(scene);
    const size = Math.max(11, 25 * scene.camera.scale);
    cars.forEach(({ x, y, angle, side, own }, i) => {
      const here = among(own, share);
      // Forward a bit, stop, sigh.
      const creep = 5 * Math.sin(now * 0.7 + own * 20) ** 3;
      const facing = side > 0 ? angle + Math.PI : angle;
      const at = onScreen(scene, { x: x + Math.cos(facing) * creep, y: y + Math.sin(facing) * creep });
      if (here === 0 || !inView(scene, at, 30)) return;
      put(scene, look, tints[i % tints.length] as Paint, at.x, at.y, size * here, { turn: facing });
    });
  };
}

/** One after another down a road that's been shut for them, and round again from the start. */
export function procession(ways: readonly Trail[], members: readonly { look: BitId; paint: Paint; size: number; above?: boolean; gap?: number; aside?: number }[], speed: number, hop = 0) {
  const long = members.reduce((sum, { gap = 1 }) => sum + gap, 0);
  return (scene: Scene): void => {
    const { now, camera } = scene;
    const people: Standing[] = [];
    for (const [w, way] of ways.entries()) {
      const unit = Math.max(16, sized(scene, 20) / camera.scale);
      const whole = way.long + long * unit + 30;
      const head = (now * speed + w * 60) % whole;
      let behind = 0;
      for (const [i, { look, paint, size, above, gap = 1, aside = 0 }] of members.entries()) {
        const far = head - behind * unit;
        behind += gap;
        if (far < 0 || far > way.long) continue;
        const here = Math.min(1, far / 14, (way.long - far) / 14);
        const spot = walk(way, far, (aside * unit) / 3);
        const at = onScreen(scene, spot);
        if (!inView(scene, at, 50)) continue;
        const big = Math.max(12, sized(scene, size)) * here;
        if (above) put(scene, look, paint, at.x, at.y, big, { turn: spot.angle });
        else people.push({ at, paint, size: big, look, up: Math.abs(Math.sin(now * 6 + i * 1.7)) * hop * sized(scene, 1), flip: Math.cos(spot.angle) < 0, turn: Math.sin(now * 5 + i) * 0.05 });
      }
    }
    crowd(scene, 'fan', people);
  };
}
