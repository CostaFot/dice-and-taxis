import type { BitId } from '../art/bits.ts';
import { type City, nodeAt, type Point } from '../game/city.ts';
import type { NodeId } from '../game/types.ts';
import { type Happening, inView, lot, onScreen, oval, put, type Scene, shadow, sized, wash } from './ground.ts';

/** Who isn't from round here. */

/** How far apart ships like to be, in map units, and how high up they are, in pixels. */
const ELBOW_ROOM = 250;
const HIGH = 84;
const SAMPLES: readonly BitId[] = ['cone', 'sandwich', 'duck', 'welly', 'tyre', 'lid', 'picket'];

interface Ship extends Point {
  over: NodeId;
  /** Where it was before, while it's on its way. */
  was: Point;
  moving: number;
  /** Seconds until it moves on. */
  stays: number;
  /** How much higher it's gone to let you see your taxi, 0 to 1. */
  lift: number;
  own: number;
}

/** They hover over junctions, helping themselves. One of them takes an interest in your taxi. */
export function aliens({ corners }: City): Happening {
  // Each as far as it can get from the ones before, so the first few of them cover the city.
  const spots: NodeId[] = [corners[30]?.id ?? 0];
  const room = (id: NodeId) => Math.min(...spots.map((other) => Math.hypot(nodeAt(other).x - nodeAt(id).x, nodeAt(other).y - nodeAt(id).y)));
  for (;;) {
    const next = corners.reduce((best, { id }) => (room(id) > room(best) ? id : best), spots[0] as NodeId);
    if (room(next) < ELBOW_ROOM) break;
    spots.push(next);
  }
  const fleet = spots.map((over, i): Ship => {
    const { x, y } = nodeAt(over);
    return { x, y, over, was: { x, y }, moving: 1, stays: 4 + lot(i) * 9, lift: 0, own: lot(i * 11 + 3) };
  });
  /** As many as there's room for on the screen. */
  const out = ({ camera }: Scene) => fleet.slice(0, Math.max(3, Math.round(fleet.length * Math.min(1, ((ELBOW_ROOM * camera.scale) / 112) ** 2))));
  const curious = { x: 600, y: 600, share: 0 };

  function beam(scene: Scene, ground: Point, up: number, strong: number): void {
    const { context, color } = scene;
    const [wide, thin] = [sized(scene, 25), sized(scene, 9)];
    context.fillStyle = color('beam');
    for (const [share, alpha] of [[1, 0.4], [0.62, 0.45]] as const) {
      context.globalAlpha = alpha * strong;
      context.beginPath();
      context.moveTo(ground.x - thin * share, ground.y - up);
      context.lineTo(ground.x + thin * share, ground.y - up);
      context.lineTo(ground.x + wide * share, ground.y);
      context.ellipse(ground.x, ground.y, wide * share, wide * share * 0.42, 0, 0, Math.PI);
      context.closePath();
      context.fill();
    }
    context.globalAlpha = 1;
  }

  /** Not over where you're going. You'd never find it. */
  function blocks(scene: Scene, over: NodeId): boolean {
    if (!scene.pin) return false;
    const [ship, pin] = [onScreen(scene, nodeAt(over)), onScreen(scene, scene.pin)];
    return Math.abs(ship.x - pin.x) < 96 && ship.y > pin.y - 70 && ship.y < pin.y + sized(scene, HIGH) + 34;
  }

  /** Somewhere nobody else is, and not too far. */
  function elsewhere(scene: Scene, one: Ship): NodeId {
    const free = corners.filter(({ id, x, y }) => fleet.every((other) => other === one || Math.hypot(nodeAt(other.over).x - x, nodeAt(other.over).y - y) > ELBOW_ROOM * 0.7) && !blocks(scene, id));
    const near = free.filter(({ id, x, y }) => id !== one.over && Math.hypot(x - one.x, y - one.y) < 210);
    return near[Math.floor(Math.random() * near.length)]?.id ?? free[0]?.id ?? one.over;
  }

  /** The hazard lights are on. They won't be a minute. */
  function ship(scene: Scene, x: number, y: number, size: number, lean: number): void {
    put(scene, 'ufo', 'violet', x, y, size, { turn: lean });
    if (scene.now % 1.1 > 0.55) return;
    for (const side of [-1, 1]) put(scene, 'glint', 'orange', x + side * size * 0.44, y + size * 0.02, size * 0.24);
  }

  return {
    under(scene) {
      wash(scene, 'eerie');
      const { camera } = scene;
      for (const { x, y } of out(scene)) {
        const at = onScreen(scene, { x, y });
        if (inView(scene, at, 60)) shadow(scene, at.x, at.y, Math.max(16, 30 * camera.scale));
      }
    },
    over(scene) {
      const { now, since, focus, heading } = scene;
      const up = sized(scene, HIGH);
      const size = sized(scene, 66);
      for (const one of out(scene)) {
        one.stays -= since;
        if (one.stays < 0 || (one.moving === 1 && blocks(scene, one.over))) {
          const over = elsewhere(scene, one);
          Object.assign(one, { was: now < 0.1 ? nodeAt(over) : { x: one.x, y: one.y }, over, moving: now < 0.1 ? 1 : 0, stays: 7 + Math.random() * 8 });
        }
        one.moving = Math.min(1, one.moving + since / 1.8);
        const to = nodeAt(one.over);
        const share = one.moving < 0.5 ? 4 * one.moving ** 3 : 1 - (2 - 2 * one.moving) ** 3 / 2;
        one.x = one.was.x + (to.x - one.was.x) * share;
        one.y = one.was.y + (to.y - one.was.y) * share;
        const at = onScreen(scene, one);
        if (!inView(scene, at, up + size)) continue;
        const taxi = onScreen(scene, focus);
        const inTheWay = Math.abs(taxi.x - at.x) < size * 0.85 && Math.abs(taxi.y - at.y + up) < size * 0.62;
        one.lift += ((inTheWay ? 1 : 0) - one.lift) * (1 - Math.exp(-since * 5));
        const bob = Math.sin(now * 1.6 + one.own * 20) * 4 + one.lift * size * 0.95;
        const lean = one.moving < 1 ? (to.x > one.was.x ? 0.22 : -0.22) * Math.sin(one.moving * Math.PI) : Math.sin(now * 1.1 + one.own * 9) * 0.05;
        const settled = Math.max(0, one.moving * 4 - 3);
        // Double-parked.
        if (one.own > 0.5) ship(scene, at.x + size * 0.62, at.y - up - size * 0.3 - bob, size * 0.72, -lean);
        if (settled > 0) {
          beam(scene, at, up + bob, settled);
          // Up it goes, and then the next thing.
          const beat = now * 0.24 + one.own * 97;
          const t = beat % 1;
          const thing = SAMPLES[Math.floor(beat) % SAMPLES.length] as BitId;
          const risen = Math.max(0, t - 0.12) / 0.88;
          put(scene, thing, 'pink', at.x + Math.sin(now * 3 + one.own * 8) * 4, at.y - sized(scene, 9) - (up + bob - sized(scene, 22)) * risen ** 1.4, sized(scene, 25) * (1 - risen * 0.6) * Math.min(1, t * 12) * settled, { turn: risen * 7 });
        }
        ship(scene, at.x, at.y - up - bob, size, lean);
      }

      // Catches up with you a bit late, all the time.
      curious.share += ((heading === null ? 0 : 1) - curious.share) * (1 - Math.exp(-since * 1.6));
      const chase = 1 - Math.exp(-since * 1.5);
      if (curious.share < 0.02) Object.assign(curious, { x: focus.x + 260, y: focus.y - 260 });
      curious.x += (focus.x - curious.x) * chase;
      curious.y += (focus.y - curious.y) * chase;
      if (curious.share > 0.05) {
        const ground = onScreen(scene, focus);
        const at = onScreen(scene, curious);
        const { context, color } = scene;
        const [top, wide] = [at.y - up * 1.06, sized(scene, 28)];
        context.fillStyle = color('beam');
        context.globalAlpha = 0.42 * curious.share;
        context.beginPath();
        context.moveTo(at.x - 7, top);
        context.lineTo(at.x + 7, top);
        context.lineTo(ground.x + wide, ground.y);
        context.ellipse(ground.x, ground.y, wide, wide * 0.62, 0, 0, Math.PI);
        context.closePath();
        context.fill();
        context.globalAlpha = 1;
        ship(scene, at.x, top, size * 0.86 * curious.share, Math.max(-0.4, Math.min(0.4, (ground.x - at.x) / 90)));
      }
    },
  };
}

interface Arm {
  root: Point;
  /** Which way it leaves the water, in radians, how long it is in map units, and how it curls. */
  way: number;
  long: number;
  thick: number;
  curl: number;
  own: number;
}

const arm = (x: number, y: number, way: number, long: number, thick: number, curl: number): Arm => ({ root: { x, y }, way, long, thick, curl, own: lot(x + y) });

/** Out of the harbour and over the roads. */
const ARMS: readonly Arm[] = [
  arm(1262, 505, -2.6, 175, 30, -2.2),
  arm(1185, 628, -3.3, 220, 38, 2.1),
  arm(1160, 724, -2.95, 240, 42, -2.4),
  arm(1184, 880, -3.35, 230, 40, 2.2),
  arm(1196, 985, -3, 235, 38, -2.3),
  arm(1110, 1130, -2.6, 195, 32, 2.4),
];
/** It's a long river. */
const FINGERS: readonly Arm[] = [
  arm(60, 512, -1.4, 58, 17, 2.6),
  arm(262, 560, -1.75, 70, 19, -2.6),
  arm(455, 616, -1.35, 54, 16, 2.8),
  arm(660, 604, -1.8, 66, 18, -2.5),
  arm(860, 584, -1.3, 62, 18, 2.7),
  arm(1010, 616, -1.7, 78, 21, -2.6),
];
const EYE: Point = { x: 1212, y: 776 };
const JOINTS = 16;

/** What's got up in the harbour. It's seen you. */
export function deepOne(): Happening {
  const look = { x: 0, y: 0 };

  function ripples({ context, color, now }: Scene, at: Point, size: number, own: number): void {
    context.strokeStyle = color('foam');
    context.lineWidth = 2;
    for (const late of [0, 0.5]) {
      const share = (now * 0.45 + own + late) % 1;
      context.globalAlpha = 1 - share;
      oval(context, at.x, at.y, size * (0.6 + share * 0.9), size * (0.3 + share * 0.45));
      context.stroke();
    }
    context.globalAlpha = 1;
  }

  /** Through all of these without a corner. */
  function along(path: Path2D, points: readonly Point[]): void {
    points.forEach(({ x, y }, i) => {
      const next = points[i + 1];
      if (next) path.quadraticCurveTo(x, y, (x + next.x) / 2, (y + next.y) / 2);
      else path.lineTo(x, y);
    });
  }

  function reach(scene: Scene, { root, way, long, thick, curl, own }: Arm): void {
    const { context, camera, color, now } = scene;
    const from = onScreen(scene, root);
    const scale = Math.max(camera.scale, 0.24);
    if (!inView(scene, from, (long + thick) * scale + 20)) return;
    ripples(scene, from, thick * scale * 1.1, own);
    const spine: (Point & { angle: number; half: number })[] = [];
    let { x, y } = from;
    for (let i = 0; i <= JOINTS; i++) {
      const share = i / JOINTS;
      // Straight up out of the water, then over.
      const bent = Math.min(1, share * 3);
      const angle = -Math.PI / 2 + (way + Math.PI / 2) * bent * bent * (3 - 2 * bent) + Math.sin(now * 1.1 + own * 17 - share * 3.4) * 0.42 * share + curl * share ** 3;
      spine.push({ x, y, angle, half: (thick * scale * (1 - share * 0.86)) / 2 });
      x += (Math.cos(angle) * long * scale) / JOINTS;
      y += (Math.sin(angle) * long * scale) / JOINTS;
    }
    const edge = (side: number) => spine.map((joint): Point => ({ x: joint.x - Math.sin(joint.angle) * joint.half * side, y: joint.y + Math.cos(joint.angle) * joint.half * side }));
    const outline = new Path2D();
    const tip = spine[JOINTS] as (typeof spine)[number];
    const [near, far] = [edge(1), edge(-1).reverse()];
    outline.moveTo((near[0] as Point).x, (near[0] as Point).y);
    along(outline, near);
    outline.arc(tip.x, tip.y, tip.half, tip.angle + Math.PI / 2, tip.angle - Math.PI / 2, true);
    along(outline, far);
    const half = (thick * scale) / 2;
    outline.ellipse(from.x, from.y, half, half * 0.4, 0, Math.PI, 0, true);
    outline.closePath();
    context.lineJoin = 'round';
    // It's a long way up off the road.
    context.save();
    context.translate(4 * scale, 9 * scale);
    context.globalAlpha = 0.22;
    context.fillStyle = color('outline');
    context.fill(outline);
    context.restore();
    context.fillStyle = color('violet');
    context.fill(outline);
    context.lineWidth = Math.max(1.8, 3 * scale);
    context.strokeStyle = color('outline');
    context.stroke(outline);
    context.fillStyle = color('sucker');
    context.beginPath();
    for (const { x, y, angle, half } of spine.slice(2, -2)) {
      const side = half * (curl > 0 ? 0.42 : -0.42);
      const [px, py] = [x - Math.sin(angle) * side, y + Math.cos(angle) * side];
      context.moveTo(px + half * 0.3, py);
      context.arc(px, py, half * 0.3, 0, Math.PI * 2);
    }
    context.fill();
    context.strokeStyle = color('foam');
    context.lineWidth = Math.max(2, 3.4 * scale);
    context.beginPath();
    context.ellipse(from.x, from.y + 1.5 * scale, half * 1.22, half * 0.55, 0, 0.1, Math.PI - 0.1);
    context.stroke();
  }

  function eye(scene: Scene): void {
    const { context, camera, color, now, since, focus } = scene;
    const at = onScreen(scene, EYE);
    const size = 58 * Math.max(camera.scale, 0.3);
    if (!inView(scene, at, size * 2)) return;
    ripples(scene, { x: at.x, y: at.y + size * 0.5 }, size * 1.2, 0.3);
    // As much of its head as anybody's seen.
    context.lineWidth = Math.max(2, size * 0.055);
    context.strokeStyle = color('outline');
    context.fillStyle = color('violet');
    context.beginPath();
    context.moveTo(at.x - size * 1.25, at.y + size * 0.62);
    context.bezierCurveTo(at.x - size * 1.3, at.y - size * 1.25, at.x + size * 1.3, at.y - size * 1.25, at.x + size * 1.25, at.y + size * 0.62);
    context.quadraticCurveTo(at.x, at.y + size * 0.95, at.x - size * 1.25, at.y + size * 0.62);
    context.fill();
    context.stroke();
    // Blinks when it remembers to.
    const blink = now % 5.3;
    const open = blink < 0.36 ? Math.abs(blink - 0.18) / 0.18 : 1;
    context.save();
    oval(context, at.x, at.y, size * 0.72, Math.max(2, size * 0.5 * open));
    context.fillStyle = color('cab');
    context.fill();
    context.stroke();
    context.clip();
    const way = Math.atan2(focus.y - EYE.y, focus.x - EYE.x);
    const ease = 1 - Math.exp(-since * 4);
    look.x += (Math.cos(way) * 0.34 - look.x) * ease;
    look.y += (Math.sin(way) * 0.2 - look.y) * ease;
    oval(context, at.x + look.x * size, at.y + look.y * size, size * 0.15, size * 0.4);
    context.fillStyle = color('outline');
    context.fill();
    context.restore();
  }

  return {
    under(scene) {
      wash(scene, 'eerie');
      for (const finger of FINGERS) reach(scene, finger);
      eye(scene);
      for (const each of ARMS) reach(scene, each);
    },
  };
}
