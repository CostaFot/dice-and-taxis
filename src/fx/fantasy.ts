import type { BitId } from '../art/bits.ts';
import { type City, type Point, roadId } from '../game/city.ts';
import type { Trouble } from '../game/trouble.ts';
import { type Bit, toss } from './air.ts';
import { among, type Happening, hides, inView, lot, onMap, onScreen, oval, point, put, type Scene, shadow, sized, solid, stand, thin, wash } from './ground.ts';
import type { Paint } from './paint.ts';
import { crowd, flying, jam, kerbs, procession, runs, spread, type Standing } from './streetlife.ts';
import { falling, heaps, raining } from './weather.ts';

/** What goes on over Fantasy City. All of it's been reported, on the wrong form. */

const LOADS: readonly Paint[] = ['go', 'orange', 'cream', 'violet', 'cab', 'teal'];
const TUNICS: readonly Paint[] = ['go', 'flame', 'cab', 'violet', 'orange', 'teal', 'cream'];
const ROBES: readonly Paint[] = ['violet', 'blue', 'teal', 'pink'];
const MAGIC: readonly Paint[] = ['pink', 'teal', 'cab', 'violet'];
const FROGS: readonly Paint[] = ['lime', 'go', 'lime'];

/** Who's standing about on these streets, and how far from the middle. */
export const people = (scene: Scene, spots: readonly { x: number; y: number; own: number }[], look: BitId, tints: readonly Paint[], size: number, pose: (own: number, i: number) => Omit<Standing, 'at' | 'paint' | 'size'> = () => ({})): Standing[] => {
  const share = 0.4 + 0.6 * thin(scene);
  return spots.flatMap(({ x, y, own }, i) => {
    const here = among(own, share);
    const at = onScreen(scene, { x, y });
    return here > 0 && inView(scene, at, 40) ? [{ at, paint: tints[i % tints.length] as Paint, look, size: sized(scene, size) * here, ...pose(own, i) }] : [];
  });
};

/* The weather */

/** Perfectly ordinary, for a pond. */
export function frogfall(city: City): Happening {
  const wet = raining(city, { over: 'wet', drop: 'rain', puddle: 'puddle' });
  const splat: Bit[] = [];
  const DOWN = 0.75;
  const all = Array.from({ length: 11 }, (_, i) => ({ x: 0, y: 0, turn: -1, away: 0, own: lot(i * 3 + 1), paint: FROGS[i % FROGS.length] as Paint }));
  return {
    under(scene) {
      const { now, width, height } = scene;
      wet.under?.(scene);
      const sat: Standing[] = [];
      const many = Math.min(all.length, 3 + (width * height) / 16_000);
      for (const [i, one] of all.entries()) {
        if (i >= many) break;
        const again = 3.1 + one.own * 1.6;
        const beat = now / again + one.own;
        const age = (beat % 1) * again;
        const turn = Math.floor(beat);
        if (one.turn !== turn) {
          const landed = one.turn >= 0 || age < DOWN;
          Object.assign(one, { ...onMap(scene, { x: Math.random() * width, y: 24 + Math.random() * (height - 24) }), turn: landed ? turn : -1, away: Math.random() * Math.PI * 2 });
          if (!landed) continue;
        }
        const size = sized(scene, 25);
        if (age < DOWN) {
          const at = onScreen(scene, one);
          const share = age / DOWN;
          shadow(scene, at.x, at.y, size * 0.3 * share);
          put(scene, 'frogDown', one.paint, at.x + (1 - share) * 26, at.y - size * 0.4 - (1 - share * share) * (at.y + 40), size, { turn: (1 - share) * 5 * (i % 2 ? 1 : -1) });
          continue;
        }
        if (age - scene.since < DOWN) toss(splat, { bit: 'dot', n: 9, colors: ['puddle', 'rain', 'foam'], size: [4, 8], life: [0.3, 0.5], speed: [40, 110], aim: 0, arc: 200, drag: 2, pull: 160 }, { x: one.x, y: one.y, width: 0, height: 0 });
        // Has a sit, remembers something, and off.
        const hops = Math.max(0, age - DOWN - 0.7) * 2.1;
        const far = (Math.floor(hops) + Math.min(1, (hops % 1) * 1.7)) * 17;
        const up = Math.sin(Math.min(1, (hops % 1) * 1.7) * Math.PI) * sized(scene, 12);
        const at = onScreen(scene, { x: one.x + Math.cos(one.away) * far, y: one.y + Math.sin(one.away) * far * 0.7 });
        if (inView(scene, at, 30)) sat.push({ at, paint: one.paint, size: size * Math.min(1, (again - age) * 4), up });
      }
      crowd(scene, 'frog', sat);
      flying(scene, splat);
    },
  };
}

/** The signposts keep changing their minds. */
export function spellstorm({ corners }: City): Happening {
  const motes = falling({ look: 'glint', tints: MAGIC, many: 26, size: [5, 11], speed: 34, sway: 24, spin: 0.2, alpha: 0.9 });
  const sparks: Bit[] = [];
  const AGAIN = 1.9;
  let struck = -1;
  return {
    under(scene) {
      const { now, context, color } = scene;
      wash(scene, 'eerie');
      const share = 0.42 * thin(scene);
      const turn = Math.floor(now / AGAIN);
      const age = now % AGAIN;
      const posts = corners.filter((one) => lot(one.id) < share && inView(scene, onScreen(scene, one), 30));
      const target = posts[Math.floor(lot(turn * 13 + 5) * posts.length)];
      const signs: Standing[] = posts.map(({ id, x, y }) => {
        const at = onScreen(scene, { x: x + 13, y: y - 4 });
        // That wasn't a signpost.
        if (id === target?.id && age > 0.12) return { at, paint: 'lime', look: 'frog', size: sized(scene, 22), up: Math.abs(Math.sin(age * 7)) * 4 };
        const beat = now * (0.5 + lot(id + 3) * 0.5) + lot(id) * 9;
        const late = beat % 1;
        return { at, paint: MAGIC[id % MAGIC.length] as Paint, size: sized(scene, 27), flip: Math.floor(beat) % 2 === 0, turn: late < 0.3 ? Math.sin(late * 42) * 0.3 * (1 - late / 0.3) : 0 };
      });
      crowd(scene, 'signpost', signs);
      if (target && age < 0.36) {
        const at = onScreen(scene, { x: target.x + 13, y: target.y - 4 });
        const size = sized(scene, 62);
        const paint = MAGIC[turn % MAGIC.length] as Paint;
        if (struck !== turn) {
          struck = turn;
          toss(sparks, { bit: ['glint', 'spike'], n: 14, colors: MAGIC, size: [8, 16], life: [0.35, 0.8], speed: [50, 170], arc: 360, drag: 2.6, spin: 0.6 }, { x: target.x + 13, y: target.y - 4, width: 0, height: 0 });
        }
        context.globalAlpha = 0.4 * (1 - age / 0.36);
        context.fillStyle = color(paint);
        oval(context, at.x, at.y, size * 0.6, size * 0.34);
        context.fill();
        context.globalAlpha = 1;
        put(scene, 'bolt', paint, at.x + size * 0.08, at.y - size * 0.46, size * (1 + 0.06 * Math.sin(age * 60)), { flip: turn % 2 === 0 });
      }
      motes(scene);
      flying(scene, sparks);
    },
  };
}

/** It's behind you, whichever way that is. */
export function tailwind(): Happening {
  const streaks = Array.from({ length: 34 }, (_, i) => ({ x: lot(i * 3 + 1), y: lot(i * 7 + 2), own: lot(i) }));
  const blown = Array.from({ length: 13 }, (_, i) => ({ x: lot(i * 5 + 2), y: lot(i * 11 + 4), own: lot(i + 7), look: (i % 5 === 1 ? 'pointyHat' : i % 5 === 3 ? 'paper' : 'leaf') as BitId }));
  let angle: number | undefined;
  return {
    under(scene) {
      const { context, width, height, now, since, color, heading } = scene;
      const wanted = heading === null ? (angle ?? -0.25) : ((heading - 90) * Math.PI) / 180;
      angle ??= wanted;
      // Comes round when you do, a bit after.
      const off = Math.atan2(Math.sin(wanted - angle), Math.cos(wanted - angle));
      angle += off * (1 - Math.exp(-since * 2.2));
      const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
      const [wide, high] = [width + 160, height + 160];
      const blow = (one: { x: number; y: number }, speed: number) => {
        one.x = (((one.x + (cos * speed * since) / wide) % 1) + 1) % 1;
        one.y = (((one.y + (sin * speed * since) / high) % 1) + 1) % 1;
        return { x: one.x * wide - 80, y: one.y * high - 80 };
      };
      context.strokeStyle = color('foam');
      context.lineCap = 'round';
      const count = Math.min(streaks.length, (streaks.length * width * height) / 130_000);
      for (const [i, one] of streaks.entries()) {
        if (i >= count) break;
        const { x, y } = blow(one, 240 + one.own * 190);
        const long = 34 + one.own * 52;
        const bend = Math.sin(now * 1.6 + one.own * 30) * 7;
        context.lineWidth = i % 3 ? 1.8 : 3;
        context.globalAlpha = i % 3 ? 0.75 : 0.5;
        context.beginPath();
        context.moveTo(x - cos * long, y - sin * long);
        context.quadraticCurveTo(x - cos * long * 0.5 - sin * bend, y - sin * long * 0.5 + cos * bend, x, y);
        // Some of them show off.
        if (i % 4 === 0) context.arc(x - sin * 5, y + cos * 5, 5, angle - Math.PI / 2, angle + Math.PI * 0.9);
        context.stroke();
      }
      context.globalAlpha = 1;
      for (const [i, one] of blown.entries()) {
        const { x, y } = blow(one, 105 + one.own * 80);
        const lift = Math.sin(now * 2.4 + one.own * 20) * 9;
        const size = sized(scene, one.look === 'pointyHat' ? 25 : 17);
        shadow(scene, x, y + size * 0.9, size * 0.24);
        put(scene, one.look, one.look === 'leaf' ? (['go', 'lime', 'cab'] as const)[i % 3] as Paint : (ROBES[i % ROBES.length] as Paint), x, y + lift, size, { turn: now * (1.6 + one.own * 2) + i });
      }
    },
  };
}

/** Subject to availability. */
export function wishes({ corners }: City): Happening {
  // It comes down in the Lower Quarter, and somebody's queueing for it.
  const [middle, wide] = [{ x: 600, y: 1010 }, 640];
  const BANDS: readonly Paint[] = ['flame', 'orange', 'cab', 'go', 'blue', 'violet'];
  const GRANTED: readonly BitId[] = ['crown', 'sandwich', 'duck', 'coin', 'welly', 'pointyHat', 'cheeseFloat'];
  const sparks: Bit[] = [];
  const was = new Map<number, number>();
  return {
    under(scene) {
      const { context, color, camera, now } = scene;
      const at = onScreen(scene, middle);
      const band = Math.max(7, 17 * camera.scale);
      context.lineCap = 'butt';
      context.lineWidth = band + 0.6;
      context.globalAlpha = 0.34;
      for (const [i, paint] of BANDS.entries()) {
        context.strokeStyle = color(paint);
        context.beginPath();
        context.arc(at.x, at.y, Math.max(0, wide * camera.scale - i * band), Math.PI, Math.PI * 2);
        context.stroke();
      }
      context.globalAlpha = 1;
      const share = 0.3 * thin(scene);
      const AGAIN = 6.5;
      for (const { id, x, y } of corners) {
        const own = lot(id);
        if (own > share) continue;
        const spot = { x: x + 12, y: y + 5 };
        const on = onScreen(scene, spot);
        if (!inView(scene, on, 60)) continue;
        const beat = now / AGAIN + lot(id * 7 + 1);
        const age = (beat % 1) * AGAIN;
        const thing = GRANTED[(id + Math.floor(beat)) % GRANTED.length] as BitId;
        const size = sized(scene, 24);
        if (age < 0.7) {
          const left = 1 - age / 0.7;
          put(scene, 'star', 'cab', on.x - left * 70, on.y - size * 0.4 - left * 120, size * 0.8, { turn: age * 9 });
        } else if (age < 3.4) {
          if ((was.get(id) ?? 9) < 0.7) toss(sparks, { bit: ['glint', 'dot'], n: 9, colors: MAGIC, size: [6, 12], life: [0.4, 0.8], speed: [30, 90], arc: 360, drag: 2.2, spin: 0.4 }, { ...spot, width: 0, height: 0 });
          const here = Math.min(1, (age - 0.7) * 6, (3.4 - age) * 5);
          stand(scene, thing, 'cab', on, size * here * (1 + 0.25 * Math.max(0, 1.1 - age)), { up: Math.abs(Math.sin(age * 4)) * 5 * (1.6 - Math.min(1.6, age - 0.7)) });
        }
        was.set(id, age);
      }
      flying(scene, sparks);
    },
  };
}

/** It'll be in the upholstery for years. */
export function glitterhail(city: City): Happening {
  const PIECES: readonly Paint[] = ['pink', 'teal', 'cab', 'violet', 'cream'];
  const down = falling({ look: 'gem', tints: PIECES, many: 62, size: [8, 15], speed: 190, slant: 0.14, spin: 0.7 });
  const piles = heaps(
    city,
    0.55,
    (scene, at, size, id) => {
      for (let i = 0; i < 6; i++) put(scene, 'gem', PIECES[(id + i) % PIECES.length] as Paint, at.x + (lot(id + i) - 0.5) * size * 1.7, at.y + (lot(id * 3 + i) - 0.5) * size * 0.9, size * (0.6 + lot(i + 2) * 0.3), { turn: lot(id + i * 5) * 3 });
      const beat = Math.sin(scene.now * 2.1 + lot(id) * 40) ** 9;
      if (beat > 0.03) put(scene, 'glint', 'cream', at.x + size * 0.3, at.y - size * 0.35, size * beat, { turn: scene.now });
    },
    { bit: 'gem', n: 14, colors: PIECES, size: [6, 11], life: [0.6, 1.2], speed: [70, 210], arc: 110, drag: 2.4, pull: 60, spin: 0.9 },
  );
  const bounce: Bit[] = [];
  let due = 0;
  return {
    under(scene) {
      const { width, height, since } = scene;
      piles(scene);
      for (due += since * Math.min(16, (width * height) / 9000); due > 1; due--) {
        toss(bounce, { bit: 'gem', n: 1, colors: PIECES, size: [6, 10], life: [0.35, 0.55], speed: [45, 80], aim: 0, arc: 70, pull: 330, spin: 1 }, { ...onMap(scene, { x: Math.random() * width, y: Math.random() * height }), width: 0, height: 0 });
      }
      flying(scene, bounce);
      down(scene);
    },
  };
}

/* What's in the road */

/** It's about how you say it. */
export function wizardsWar(city: City, { shut, slow }: Trouble): Happening {
  // One lot on each side of the street, and no further apart than that.
  const sides = spread(kerbs(city, shut, 27, 17), 23);
  const traffic = jam(city, slow, 'cart', LOADS, 62);
  const spells: { from: Point; to: number; paint: Paint; age: number }[] = [];
  const frogs = new Map<number, number>();
  const air: Bit[] = [];
  const FLIGHT = 0.42;
  let due = 0;
  return {
    under(scene) {
      const { now, since } = scene;
      traffic(scene);
      for (due += since * 3.4; due > 1; due--) {
        const by = Math.floor(Math.random() * sides.length);
        const from = sides[by];
        if (!from || (frogs.get(by) ?? 0) > now) continue;
        const others = sides.flatMap((one, i) => (one.side !== from.side && Math.hypot(one.x - from.x, one.y - from.y) < 90 ? [i] : []));
        const to = others[Math.floor(Math.random() * others.length)];
        if (to !== undefined) spells.push({ from, to, paint: MAGIC[Math.floor(Math.random() * MAGIC.length)] as Paint, age: 0 });
      }
      crowd(scene, 'wizard', people(scene, sides, 'wizard', ['violet'], 27, (own, i) => {
        const left = (frogs.get(i) ?? 0) - now;
        if (left > 0) return { look: 'frog', paint: 'lime', up: Math.abs(Math.sin(left * 6)) * 4 };
        const cast = Math.max(0, Math.sin(now * 2.6 + own * 40)) ** 6;
        return { paint: sides[i]?.side === 1 ? 'violet' : 'teal', turn: cast * 0.22 * (i % 2 ? 1 : -1), up: cast * 3 };
      }));
      let kept = 0;
      for (const spell of spells) {
        spell.age += since;
        const to = sides[spell.to] as Point;
        const share = Math.min(1, spell.age / FLIGHT);
        const at = onScreen(scene, { x: spell.from.x + (to.x - spell.from.x) * share, y: spell.from.y + (to.y - spell.from.y) * share });
        if (share < 1) {
          spells[kept++] = spell;
          put(scene, 'glint', spell.paint, at.x, at.y - sized(scene, 17) - Math.sin(share * Math.PI) * 9, sized(scene, 17), { turn: now * 12 });
          continue;
        }
        toss(air, { bit: ['spike', 'glint'], n: 8, colors: [spell.paint, 'cream'], size: [7, 14], life: [0.25, 0.55], speed: [40, 130], arc: 360, drag: 3 }, { x: to.x, y: to.y - 12, width: 0, height: 0 });
        // Mostly, though, it's paperwork.
        if (Math.random() < 0.34) frogs.set(spell.to, now + 2.6);
        else toss(air, { bit: 'paper', n: 3, colors: ['cream'], size: [8, 12], life: [1, 1.7], speed: [20, 60], aim: 0, arc: 120, drag: 1.2, pull: 34, spin: 0.5, tumble: true }, { x: to.x, y: to.y - 10, width: 0, height: 0 });
      }
      spells.length = kept;
      flying(scene, air);
    },
  };
}

/** How far this is from the line between those two. */
function off({ x, y }: Point, from: Point, to: Point): number {
  const [dx, dy] = [to.x - from.x, to.y - from.y];
  const t = Math.max(0, Math.min(1, ((x - from.x) * dx + (y - from.y) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(x - from.x - dx * t, y - from.y - dy * t);
}

/** The best roofs round here: off the road, out of the river, and not somebody important's. Either side of the sign, so you can see who it's about. */
export function roofs(city: City, { x, y }: Point): Point[] {
  const river = city.river.slice(1).map((to, i) => [city.river[i] as Point, to] as const);
  const all = Array.from({ length: 72 }, (_, i) => {
    const [round, far] = [(i / 24) * Math.PI * 2, 48 + Math.floor(i / 24) * 14];
    const spot = { x: x + Math.cos(round) * far, y: y + 16 + Math.sin(round) * far * 0.8 };
    const wet = river.some(([from, to]) => off(spot, from, to) < city.plan.riverWidth / 2 + 6);
    const grand = city.plan.landmarks.some(({ at: [lx, ly] }) => Math.abs(spot.x - lx) < 42 && spot.y > ly - 60 && spot.y < ly + 34);
    const room = Math.min(...city.roads.map(({ a, b }) => off(spot, city.node(a), city.node(b))));
    return { spot, room: Math.min(room, 24) - (wet ? 90 : 0) - (grand ? 60 : 0) - (Math.abs(spot.x - x) < 34 ? 40 : 0) };
  }).sort((a, b) => b.room - a.room);
  const best: Point[] = [];
  for (const { spot } of all) if (best.length < 4 && best.every((one) => Math.hypot(one.x - spot.x, one.y - spot.y) > 44)) best.push(spot);
  return best;
}

/** It isn't dangerous. It's just big, and it's sitting on somebody's house. */
export function dragon(city: City, { site, slow }: Trouble): Happening {
  const middle = point(site.at);
  const traffic = jam(city, slow, 'cart', LOADS, 60);
  const seats = roofs(city, middle);
  const looking = spread(kerbs(city, slow, 30, 15), 38).filter(({ own }) => own < 0.6);
  const smoke: Bit[] = [];
  const [SITS, FLIES] = [4.6, 1.9];
  let due = 0;
  const where = (now: number) => {
    const beat = now / (SITS + FLIES);
    const [turn, age] = [Math.floor(beat), (beat % 1) * (SITS + FLIES)];
    const [from, to] = [seats[turn % seats.length] as Point, seats[(turn + 1) % seats.length] as Point];
    const share = Math.max(0, (age - SITS) / FLIES);
    const ease = share * share * (3 - 2 * share);
    // Goes the long way round. It's enjoying itself.
    const aside = Math.sin(share * Math.PI) * 34;
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    return { x: from.x + (to.x - from.x) * ease + Math.sin(angle) * aside, y: from.y + (to.y - from.y) * ease - Math.cos(angle) * aside, share, angle: angle + Math.cos(share * Math.PI) * -0.9, age };
  };
  return {
    under(scene) {
      const { now } = scene;
      traffic(scene);
      const dragonAt = onScreen(scene, where(now));
      const folk = people(scene, looking, 'townie', TUNICS, 21, (own) => ({ up: Math.max(0, Math.sin(now * 3 + own * 30)) ** 5 * 4 }));
      for (const [i, one] of folk.entries()) {
        one.flip = one.at.x > dragonAt.x;
        // From the Tax Office, with a form.
        if (i % 4 === 1) Object.assign(one, { look: 'clerk', paint: 'violet' });
      }
      crowd(scene, 'townie', folk);
      const { share } = where(now);
      if (share > 0) put(scene, 'dragonUp', 'outline', dragonAt.x + 6, dragonAt.y + 6, sized(scene, 70), { turn: where(now).angle, alpha: 0.28 });
      else shadow(scene, dragonAt.x, dragonAt.y, sized(scene, 24));
    },
    over(scene) {
      const { now, since } = scene;
      const { share, angle, age, ...spot } = where(now);
      const at = onScreen(scene, spot);
      const size = sized(scene, 62);
      if (share > 0) {
        const up = Math.sin(share * Math.PI) * sized(scene, 46);
        const high = { x: at.x, y: at.y - up - size * 0.2 };
        if (inView(scene, high, size)) put(scene, 'dragonUp', 'flame', high.x, high.y, size * (1.15 + Math.sin(now * 13) * 0.07), { turn: angle, alpha: solid(scene, high, size * 0.7) });
      } else if (inView(scene, at, size)) {
        const breath = 1 + Math.sin(now * 2.2) * 0.02;
        const land = age < 0.3 ? 1.12 - age * 0.4 : 1;
        put(scene, 'dragon', 'flame', at.x, at.y - size * 0.42, size * breath * land, { alpha: solid(scene, { x: at.x, y: at.y - size * 0.42 }, size * 0.7), flip: Math.floor(now / 3.1) % 2 === 0 });
        // Only smoke. The other thing's on its record.
        const top = onMap(scene, { x: at.x, y: at.y - size * 0.92 });
        for (due += since * 2.4; due > 1; due--) toss(smoke, { bit: 'puff', n: 1, colors: ['steel', 'cream'], size: [6, 11], life: [0.8, 1.4], speed: [18, 32], aim: 25, arc: 40, drag: 0.7, grow: 1.7, ends: 'faint' }, { ...top, width: 4, height: 0 });
      }
      flying(scene, smoke);
    },
  };
}

/** There's an order to it. That's what the complaint's about. */
export function guildsProcession(city: City, { site, shut }: Trouble): Happening {
  const ways = runs(city, site.shut);
  const parade = procession(ways, [
    { look: 'banner', paint: 'violet', size: 34, gap: 1.6 },
    { look: 'townie', paint: 'violet', size: 23, gap: 0.6, aside: -1 },
    { look: 'townie', paint: 'violet', size: 23, gap: 1.6, aside: 1 },
    { look: 'bootFloat', paint: 'flame', size: 44, gap: 2.4 },
    { look: 'banner', paint: 'flame', size: 34, gap: 1.6 },
    { look: 'townie', paint: 'flame', size: 23, gap: 0.6, aside: 1 },
    { look: 'townie', paint: 'flame', size: 23, gap: 1.6, aside: -1 },
    { look: 'cheeseFloat', paint: 'cab', size: 46, gap: 2.4 },
    { look: 'banner', paint: 'go', size: 34, gap: 1.6 },
    { look: 'townie', paint: 'go', size: 23, gap: 0.6, aside: -1 },
    { look: 'townie', paint: 'go', size: 23, gap: 1.6, aside: 1 },
    // They weren't asked. They come every year.
    { look: 'goat', paint: 'cream', size: 22, gap: 1.1, aside: 0.4 },
    { look: 'goat', paint: 'cream', size: 22, gap: 3, aside: -0.6 },
  ], 21, 1.8);
  const watching = kerbs(city, shut, 23, 19);
  const thrown: Bit[] = [];
  let due = 0;
  return {
    tall: true,
    under(scene) {
      const { now, since } = scene;
      crowd(scene, 'townie', people(scene, watching, 'townie', TUNICS, 19, (own) => ({ up: Math.max(0, Math.sin(now * 6 + own * 40)) * 4 })));
      parade(scene);
      for (due += since * 6; due > 1; due--) {
        const spot = watching[Math.floor(Math.random() * watching.length)];
        if (spot) toss(thrown, { bit: ['flake', 'leaf'], n: 2, colors: ['violet', 'flame', 'go', 'cab'], size: [6, 10], life: [1, 1.8], speed: [18, 54], aim: 0, arc: 90, drag: 1, pull: 32, spin: 0.5, tumble: true }, { ...spot, width: 0, height: 0 });
      }
      flying(scene, thrown);
    },
  };
}

/** In at one end, out at the other. Don't stop in the middle, there isn't one. */
export function portal(_: City, { site }: Trouble): Happening {
  const [way, out] = [point(site.at), point(site.out ?? site.at)];
  const ends = [way, out];
  const long = Math.hypot(out.x - way.x, out.y - way.y);
  const THINGS: readonly BitId[] = ['duck', 'welly', 'goat', 'sandwich', 'pointyHat', 'frog', 'cheeseFloat', 'cone'];
  const sparks: Bit[] = [];
  let due = 0;
  const AGAIN = 3.4;

  /** The back half of a ring goes behind whatever's coming through it, and the front half in front. */
  function ring(scene: Scene, at: Point, size: number, front: boolean): void {
    const { context, color, now } = scene;
    const [from, to] = front ? [0, Math.PI] : [Math.PI, Math.PI * 2];
    for (const [share, paint, wide] of [[1, 'outline', 9.5], [1, 'teal', 5.5], [0.72, 'violet', 4]] as const) {
      context.strokeStyle = color(paint);
      context.lineWidth = (wide * size) / 46;
      context.globalAlpha = paint === 'violet' ? 0.7 + 0.3 * Math.sin(now * 5) : 1;
      context.beginPath();
      context.ellipse(at.x, at.y, size * 0.62 * share, size * 0.34 * share, 0, from, to);
      context.stroke();
    }
    context.globalAlpha = 1;
  }

  return {
    under(scene) {
      const { context, color, now, since } = scene;
      const size = sized(scene, 58);
      // Which one goes to which.
      const [from, to] = [onScreen(scene, way), onScreen(scene, out)];
      context.lineCap = 'round';
      for (const [paint, wide, alpha, gap] of [['teal', 9, 0.32, 0], ['cream', 3, 0.9, 13]] as const) {
        context.strokeStyle = color(paint);
        context.lineWidth = sized(scene, wide);
        context.globalAlpha = alpha;
        context.setLineDash(gap ? [0.1, sized(scene, gap)] : []);
        context.lineDashOffset = -now * sized(scene, 40);
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.lineTo(to.x, to.y);
        context.stroke();
      }
      context.setLineDash([]);
      context.lineCap = 'butt';
      for (let far = (now * 70) % 52; far < long; far += 52) {
        const at = onScreen(scene, { x: way.x + ((out.x - way.x) * far) / long, y: way.y + ((out.y - way.y) * far) / long });
        if (inView(scene, at, 10)) put(scene, 'glint', Math.round((far - now * 70) / 52) % 2 ? 'teal' : 'violet', at.x, at.y, sized(scene, 13), { turn: now * 3 + far, alpha: 0.9 * Math.min(1, far / 30, (long - far) / 30) });
      }
      for (const [i, end] of ends.entries()) {
        const at = onScreen(scene, end);
        if (!inView(scene, at, size * 2)) continue;
        context.fillStyle = color('teal');
        context.globalAlpha = 0.24 + 0.08 * Math.sin(now * 3 + i);
        oval(context, at.x, at.y, size * 0.92, size * 0.52);
        context.fill();
        context.globalAlpha = 0.9;
        context.fillStyle = color('violet');
        oval(context, at.x, at.y, size * 0.6, size * 0.33);
        context.fill();
        // It goes round, and so does whatever's in it.
        context.strokeStyle = color('cream');
        context.lineWidth = 2.4;
        context.globalAlpha = 0.6;
        for (const arm of [0, 1, 2]) {
          context.beginPath();
          for (let t = 0; t <= 1; t += 0.1) {
            const round = now * 2.4 + (arm * Math.PI * 2) / 3 + t * 3.6;
            const [x, y] = [at.x + Math.cos(round) * size * 0.52 * t, at.y + Math.sin(round) * size * 0.28 * t];
            if (t === 0) context.moveTo(x, y);
            else context.lineTo(x, y);
          }
          context.stroke();
        }
        context.globalAlpha = 1;
        ring(scene, at, size, false);
        // In here, and out over there a moment later.
        const beat = now / AGAIN + (i === 0 ? 0 : -0.3);
        const t = ((beat % 1) + 1) % 1;
        const thing = THINGS[((Math.floor(beat) % THINGS.length) + THINGS.length) % THINGS.length] as BitId;
        if (t < 0.3) {
          const share = i === 0 ? 1 - t / 0.3 : t / 0.3;
          const across = i === 0 ? -share : share;
          const up = Math.sin(share * Math.PI) * size * 0.9;
          put(scene, thing, 'cab', at.x + across * size * 1.3, at.y - up - 4, sized(scene, 25) * Math.min(1, 0.25 + share * 1.2), { turn: t * 24 });
        }
        ring(scene, at, size, true);
      }
      for (due += since * 15; due > 1; due--) {
        const end = ends[Math.floor(Math.random() * ends.length)] as Point;
        const reach = size / scene.camera.scale;
        toss(sparks, { bit: ['glint', 'dot'], n: 1, colors: ['teal', 'violet', 'cream'], size: [5, 10], life: [0.5, 1], speed: [22, 52], aim: 0, arc: 40, drag: 0.8, spin: 0.4 }, { x: end.x + (Math.random() - 0.5) * reach * 1.1, y: end.y, width: 0, height: 0 });
      }
      flying(scene, sparks);
    },
  };
}

/** He'd like a less insulting bridge. */
export function trollStrike(city: City, { site, slow }: Trouble): Happening {
  const middle = point(site.at);
  const traffic = jam(city, slow, 'cart', LOADS, 40);
  // Whoever'd like to get across, and hasn't been told it's a strike.
  const waiting = spread(kerbs(city, slow, 28, 14), 28).filter(({ x, y }) => Math.hypot(x - middle.x, y - middle.y) > 34);
  // A little way down the bridge from the sign, so that it isn't on his face.
  const deck = city.roads
    .filter(({ a, b }) => slow.has(roadId(a, b)))
    .map(({ a, b }) => ({ from: city.node(a), to: city.node(b) }))
    .reduce((best, road) => (off(middle, road.from, road.to) < off(middle, best.from, best.to) ? road : best));
  const down = Math.atan2(deck.to.y - deck.from.y, deck.to.x - deck.from.x) + (deck.to.y < deck.from.y ? Math.PI : 0);
  const seat = { x: middle.x + Math.cos(down) * 40, y: middle.y + Math.sin(down) * 40 };
  const coins: Bit[] = [];
  let due = 0;
  return {
    under(scene) {
      const { now, since } = scene;
      traffic(scene);
      const all = people(scene, waiting, 'townie', TUNICS, 21, (own, i) => (i % 3 === 1 ? { look: 'goat', flip: own > 0.5, up: Math.max(0, Math.sin(now * 5 + own * 30)) ** 4 * 5 } : { up: Math.max(0, Math.sin(now * 3 + own * 30)) ** 6 * 3 }));
      const size = sized(scene, 58);
      const at = onScreen(scene, seat);
      // He's brought a sign of his own.
      const his = { x: at.x, y: at.y + size * 0.4 };
      if (inView(scene, his, size)) {
        const cross = Math.sin(now * 3.4);
        all.push({ at: his, paint: 'orange', look: 'troll', size, turn: Math.sin(now * 1.7) * 0.04 });
        all.push({ at: { x: his.x + size * 0.56, y: his.y + 2 }, paint: 'flame', look: 'picket', size: size * 0.66, turn: cross * 0.18, up: Math.max(0, cross) * 6 });
      }
      crowd(scene, 'townie', all);
      // They've started throwing money. It isn't helping.
      for (due += since * 3; due > 1; due--) toss(coins, { bit: 'coin', n: 1, colors: ['cab'], size: [7, 10], life: [0.7, 1.1], speed: [60, 110], aim: Math.random() < 0.5 ? 50 : -50, arc: 30, drag: 0.4, pull: 210, tumble: true, spin: 1 }, { x: middle.x, y: middle.y + 24, width: 0, height: 0 });
      flying(scene, coins);
    },
  };
}

/** Everybody on a broom, one behind another, with somewhere to be. */
function brooms(city: City, slow: Trouble['slow'], apart: number) {
  const queue = spread(kerbs(city, slow, apart, 8), apart * 0.8);
  return {
    queue,
    /** Nobody's going to notice you down here. */
    shadows(scene: Scene): void {
      const share = 0.4 + 0.6 * thin(scene);
      for (const { x, y, own } of queue) {
        const at = onScreen(scene, { x, y });
        if (among(own, share) > 0 && inView(scene, at, 40)) shadow(scene, at.x, at.y, sized(scene, 9));
      }
    },
    riders(scene: Scene, middle: Point, each?: (at: Point, size: number, own: number, i: number) => void): void {
      const { now } = scene;
      const share = 0.4 + 0.6 * thin(scene);
      const high = sized(scene, 38);
      queue.forEach(({ x, y, own, angle, side }, i) => {
        const here = among(own, share);
        const creep = 4 * Math.sin(now * 0.8 + own * 20) ** 3;
        const ground = onScreen(scene, { x: x + creep, y });
        const size = sized(scene, 31) * here;
        const at = { x: ground.x, y: ground.y - high * (0.8 + own * 0.5) + Math.sin(now * 2.3 + own * 30) * 3 };
        if (here === 0 || !inView(scene, at, high) || hides(scene, middle, at, size)) return;
        const left = Math.cos(angle) * side > 0;
        put(scene, 'broom', ROBES[i % ROBES.length] as Paint, at.x, at.y, size, { flip: left, turn: Math.sin(now * 1.9 + own * 20) * 0.1, alpha: solid(scene, at, size * 1.1) });
        each?.(at, size, own, i);
      });
    },
  };
}

/** The queue has formed a committee. */
export function broomJam(city: City, { site, slow }: Trouble): Happening {
  const middle = point(site.at);
  const { shadows, riders } = brooms(city, slow, 42);
  const traffic = jam(city, slow, 'cart', LOADS, 130);
  const looking = spread(kerbs(city, slow, 34, 17), 58);
  return {
    under(scene) {
      const { now } = scene;
      traffic(scene);
      shadows(scene);
      crowd(scene, 'townie', people(scene, looking, 'townie', TUNICS, 20, (own) => ({ turn: Math.sin(now * 1.2 + own * 30) * 0.08 })));
    },
    over(scene) {
      const { now } = scene;
      riders(scene, middle, (at, size, own, i) => {
        // Somebody's always got their bell on.
        if ((now * 0.6 + own * 7) % 1 < 0.18) put(scene, i % 2 ? 'query' : 'glint', i % 2 ? 'flame' : 'cab', at.x + size * 0.45, at.y - size * 0.55, size * 0.5);
      });
    },
  };
}

/** They've all got their hands up. */
export function deadQuestions(city: City, { site, slow }: Trouble): Happening {
  const middle = point(site.at);
  const meeting = spread(kerbs(city, slow, 21, 8), 20);
  const traffic = jam(city, slow, 'cart', LOADS, 84);
  return {
    under(scene) {
      const { now } = scene;
      traffic(scene);
      const SCARVES: readonly Paint[] = ['violet', 'flame', 'teal', 'orange', 'pink'];
      const all = people(scene, meeting, 'skeleton', SCARVES, 25, (own) => ({ turn: Math.sin(now * 2.2 + own * 40) * 0.07, up: Math.max(0, Math.sin(now * 4 + own * 40)) ** 3 * 4, flip: own > 0.5 }));
      // Somebody's taking the minutes. They've been taking them since the flood.
      const chair = onScreen(scene, { x: middle.x + 6, y: middle.y + 30 });
      if (inView(scene, chair, 40)) all.push({ at: chair, paint: 'violet', look: 'clerk', size: sized(scene, 29) });
      crowd(scene, 'skeleton', all);
      all.forEach(({ at, size, look }, i) => {
        const beat = (now * 0.42 + lot(i * 3 + 1) * 5) % 1;
        if (look === 'clerk' || beat > 0.3) return;
        const here = Math.sin((beat / 0.3) * Math.PI);
        put(scene, 'query', i % 3 ? 'cab' : 'pink', at.x, at.y - size * 1.25 - here * 4, size * 0.62 * here);
      });
    },
  };
}

/** Everything's getting a tick or a cross. */
export function broomInspection(city: City, { site, slow }: Trouble): Happening {
  const middle = point(site.at);
  const { shadows, riders } = brooms(city, slow, 54);
  const traffic = jam(city, slow, 'cart', LOADS, 70);
  const staff = spread(kerbs(city, slow, 40, 16), 66);
  const verdict = (scene: Scene, x: number, y: number, size: number, own: number) => {
    const beat = scene.now * 0.34 + own * 9;
    const age = beat % 1;
    if (age > 0.36) return;
    const here = Math.min(1, age * 12, (0.36 - age) * 14);
    put(scene, lot(Math.floor(beat) * 3 + Math.floor(own * 90)) < 0.55 ? 'tick' : 'cross', 'go', x, y, size * here, { turn: -0.1 });
  };
  return {
    under(scene) {
      const { now } = scene;
      traffic(scene);
      shadows(scene);
      const all = people(scene, staff, 'clerk', ['blue', 'violet'], 26, (own) => ({ turn: Math.sin(now * 1.5 + own * 30) * 0.09, flip: Math.sin(now * 0.7 + own * 30) > 0 }));
      crowd(scene, 'clerk', all);
      all.forEach(({ at, size }, i) => verdict(scene, at.x + size * 0.1, at.y - size * 1.2, size * 0.62, lot(i * 5 + 2)));
    },
    over(scene) {
      riders(scene, middle, (at, size, own) => verdict(scene, at.x + size * 0.1, at.y - size * 0.72, size * 0.55, own));
    },
  };
}
