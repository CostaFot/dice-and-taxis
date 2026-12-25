import type { NodeId } from './types.ts';

/**
 * Turns streets somebody drew into junctions and the roads between them. Wherever two streets on
 * the same level cross there's a junction, and a street that stops just short of another one is
 * joined up to it. Bends are junctions too, with only two ways out of them.
 */

export interface Point {
  x: number;
  y: number;
}

/** Main roads are quicker, so routes prefer them the way a real one would. Nobody prefers the ferry. */
export type RoadKind = 'main' | 'side' | 'lane' | 'ferry';

/** Under the ground, on it, or over it. */
export type Level = -1 | 0 | 1;

export interface Street {
  /** What it says on the sign. */
  name: string;
  kind: RoadKind;
  via: readonly (readonly [x: number, y: number])[];
  /** The last point joins up with the first. */
  loop?: boolean;
  /** Straight between its points, and not a curve through them. */
  sharp?: boolean;
  /** Streets only meet others on their own level. */
  level?: Level;
  /** It starts on one level and ends on another, and meets nothing on the way. */
  ramp?: readonly [from: Level, to: Level];
  /** It goes under everything between its ends. */
  tunnel?: boolean;
  /** No lights, no crossings and nobody parking, so it's over as quickly as a street this many times as long. Usually 1. */
  brisk?: number;
}

/** A roundabout. Streets go through the middle of one on paper, and round it on the map. */
export interface Island extends Point {
  name: string;
  r: number;
  kind: RoadKind;
  level?: Level;
}

export interface Road {
  a: NodeId;
  b: NodeId;
  kind: RoadKind;
  street: string;
  length: number;
  level: Level;
  /** It goes from one level to another. `level` is then the higher of the two. */
  ramp: boolean;
  tunnel: boolean;
  /** Not a road at all. You're at one end of it, and then you're at the other. */
  portal?: boolean;
}

/** A road that runs off the edge of the map. Only for show. */
export interface Stub {
  from: Point;
  to: Point;
  kind: RoadKind;
  level: Level;
}

export interface Junction extends Point {
  id: NodeId;
  level: Level;
}

/** Past this there are only stubs. */
export const EDGE = { low: -20, high: 1220 };

/** How near a street has to stop to another one to be joined up to it. */
const REACH = 20;
/** Two points closer than this are the same point. */
const SAME = 9;
/** How far a curve can be from its own corners before it needs another one. */
const ROUGH = 1.3;

interface Strand {
  street: Street;
  points: Point[];
  /** Null for a ramp or a tunnel, which only meets anything at its ends. */
  level: Level | null;
  ends: readonly [Level, Level];
  /** Where something joins it: how far along, in segments, and exactly where. */
  cuts: { at: number; p: Point }[];
}

const gap = (a: Point, b: Point): number => Math.hypot(a.x - b.x, a.y - b.y);

/** A smooth line through all of these. */
function curve(via: readonly Point[], loop: boolean): Point[] {
  const n = via.length;
  const get = (i: number): Point => (loop ? via[(i + n) % n] : via[Math.max(0, Math.min(n - 1, i))]) as Point;
  const out: Point[] = [];
  for (let i = 0; i < (loop ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [get(i - 1), get(i), get(i + 1), get(i + 2)];
    const steps = Math.max(2, Math.round(gap(p1, p2) / 8));
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const blend = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
      out.push({ x: blend(p0.x, p1.x, p2.x, p3.x), y: blend(p0.y, p1.y, p2.y, p3.y) });
    }
  }
  out.push({ ...get(loop ? 0 : n - 1) });
  return out;
}

function fromLine(p: Point, a: Point, b: Point): { away: number; share: number; p: Point } {
  const [dx, dy] = [b.x - a.x, b.y - a.y];
  const long = dx * dx + dy * dy;
  const share = long === 0 ? 0 : Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / long));
  const near = { x: a.x + dx * share, y: a.y + dy * share };
  return { away: gap(p, near), share, p: near };
}

/** The fewest corners that still look like the curve. */
function thinned(points: readonly Point[]): Point[] {
  const [first, last] = [points[0] as Point, points[points.length - 1] as Point];
  if (points.length < 3) return [...points];
  let worst = 0;
  let index = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const { away } = fromLine(points[i] as Point, first, last);
    if (away > worst) [worst, index] = [away, i];
  }
  if (worst <= ROUGH) return [first, last];
  return [...thinned(points.slice(0, index + 1)).slice(0, -1), ...thinned(points.slice(index))];
}

function strandOf(street: Street): Strand {
  const via = street.via.map(([x, y]) => ({ x, y }));
  const loop = street.loop === true;
  let points: Point[];
  if (street.sharp || via.length < 3) points = loop ? [...via, { ...(via[0] as Point) }] : via;
  else {
    const smooth = curve(via, loop);
    // A loop starts where it ends, so it's thinned in two halves.
    const half = Math.floor(smooth.length / 2);
    points = loop ? [...thinned(smooth.slice(0, half + 1)).slice(0, -1), ...thinned(smooth.slice(half))] : thinned(smooth);
  }
  const { level = 0, ramp, tunnel } = street;
  if (ramp) return { street, points, level: null, ends: ramp, cuts: [] };
  return { street, points, level: tunnel ? null : level, ends: [level, level], cuts: [] };
}

/** What's left of a street once a roundabout's been dug out of it. */
function around(strand: Strand, island: Island): Strand[] {
  const { x, y, r, level = 0 } = island;
  if (strand.level !== level) return [strand];
  const inside = (p: Point) => gap(p, island) < r - 0.5;
  if (!strand.points.some((p, i) => i > 0 && fromLine({ x, y }, strand.points[i - 1] as Point, p).away < r - 0.5)) return [strand];
  // Finely enough to see where the edge is.
  const fine = strand.points.flatMap((p, i) => {
    const next = strand.points[i + 1];
    if (!next) return [p];
    const steps = Math.max(1, Math.ceil(gap(p, next) / 3));
    return Array.from({ length: steps }, (_, s) => ({ x: p.x + ((next.x - p.x) * s) / steps, y: p.y + ((next.y - p.y) * s) / steps }));
  });
  const pieces: Point[][] = [];
  let piece: Point[] = [];
  for (const p of fine) {
    if (!inside(p)) piece.push(p);
    else if (piece.length > 0) {
      pieces.push(piece);
      piece = [];
    }
  }
  pieces.push(piece);
  return pieces.filter((points) => points.length > 1).map((points) => ({ ...strand, street: { ...strand.street, loop: false }, points: thinned(points), cuts: [] }));
}

const ringOf = ({ name, x, y, r, kind, level = 0 }: Island): Strand =>
  strandOf({ name, kind, level, loop: true, via: Array.from({ length: 8 }, (_, i) => [x + r * Math.cos((i * Math.PI) / 4), y + r * Math.sin((i * Math.PI) / 4)] as const) });

/** Where two streets cross, marked on both of them. */
function cross(one: Strand, other: Strand): void {
  for (let i = 0; i < one.points.length - 1; i++) {
    const [a, b] = [one.points[i] as Point, one.points[i + 1] as Point];
    for (let j = 0; j < other.points.length - 1; j++) {
      const [c, d] = [other.points[j] as Point, other.points[j + 1] as Point];
      const across = (b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x);
      if (Math.abs(across) < 1e-9) continue;
      const t = ((c.x - a.x) * (d.y - c.y) - (c.y - a.y) * (d.x - c.x)) / across;
      const u = ((c.x - a.x) * (b.y - a.y) - (c.y - a.y) * (b.x - a.x)) / across;
      if (t < 0 || t > 1 || u < 0 || u > 1) continue;
      const p = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
      one.cuts.push({ at: i + t, p });
      other.cuts.push({ at: j + u, p });
    }
  }
}

/** Joins the end of a street to whatever it nearly reaches. */
function join(strand: Strand, strands: readonly Strand[]): void {
  if (strand.street.loop) return;
  for (const end of [0, 1] as const) {
    const index = end === 0 ? 0 : strand.points.length - 1;
    const from = strand.points[index] as Point;
    let best: { away: number; at: number; p: Point; other: Strand } | null = null;
    for (const other of strands) {
      if (other === strand || other.level !== strand.ends[end]) continue;
      for (let j = 0; j < other.points.length - 1; j++) {
        const near = fromLine(from, other.points[j] as Point, other.points[j + 1] as Point);
        if (near.away < REACH && (!best || near.away < best.away)) best = { away: near.away, at: j + near.share, p: near.p, other };
      }
    }
    if (!best) continue;
    strand.points[index] = best.p;
    best.other.cuts.push({ at: best.at, p: best.p });
  }
}

/** Everything along a street in order, with anything too close together made into one. */
function along({ points, cuts }: Strand): Point[] {
  const all = [...points.map((p, i) => ({ at: i, p, fixed: i === 0 || i === points.length - 1 })), ...cuts.map((cut) => ({ ...cut, fixed: true }))].sort((a, b) => a.at - b.at);
  const out: typeof all = [];
  for (const next of all) {
    const last = out[out.length - 1];
    if (last && gap(last.p, next.p) < SAME) {
      if (next.fixed && !last.fixed) out[out.length - 1] = next;
      // Two real junctions this close become one further down.
      else if (next.fixed) out.push(next);
      continue;
    }
    out.push(next);
  }
  return out.map(({ p }) => p);
}

const outside = ({ x, y }: Point): boolean => x < EDGE.low || y < EDGE.low || x > EDGE.high || y > EDGE.high;

export interface Survey {
  nodes: Junction[];
  roads: Road[];
  stubs: Stub[];
}

export function survey(streets: readonly Street[], islands: readonly Island[], first: NodeId): Survey {
  const strands = [...islands.reduce((all, island) => all.flatMap((strand) => around(strand, island)), streets.map(strandOf)), ...islands.map(ringOf)];
  for (const [i, one] of strands.entries()) {
    if (one.level === null) continue;
    for (const other of strands.slice(i + 1)) if (other.level === one.level) cross(one, other);
  }
  for (const strand of strands) join(strand, strands);

  const nodes: Junction[] = [];
  const nodeAt = (p: Point, level: Level): Junction => {
    let found: Junction | undefined;
    let nearest = SAME;
    for (const node of nodes) {
      // Nearly all of them are nowhere near, and that's quicker to see than how far off they are.
      if (node.level !== level || Math.abs(node.x - p.x) >= SAME || Math.abs(node.y - p.y) >= SAME) continue;
      const away = gap(node, p);
      if (away < nearest) [nearest, found] = [away, node];
    }
    if (found) return found;
    const node = { id: first + nodes.length, x: p.x, y: p.y, level };
    nodes.push(node);
    return node;
  };

  const roads = new Map<string, Road>();
  const stubs: Stub[] = [];
  for (const strand of strands) {
    const { street, ends } = strand;
    const ramp = street.ramp !== undefined;
    const level = Math.max(...ends) as Level;
    const points = along(strand);
    points.slice(1).forEach((to, i) => {
      const from = points[i] as Point;
      if (outside(from) || outside(to)) {
        // Drawn from the inside out.
        if (!(outside(from) && outside(to))) stubs.push({ ...(outside(from) ? { from: to, to: from } : { from, to }), kind: street.kind, level });
        else stubs.push({ from, to, kind: street.kind, level });
        return;
      }
      const a = nodeAt(from, i === 0 ? ends[0] : level);
      const b = nodeAt(to, i === points.length - 2 ? ends[1] : level);
      const key = `${Math.min(a.id, b.id)} ${Math.max(a.id, b.id)}`;
      if (a === b || roads.has(key)) return;
      roads.set(key, { a: a.id, b: b.id, kind: street.kind, street: street.name, length: gap(a, b) * (street.brisk ?? 1), level, ramp, tunnel: street.tunnel === true });
    });
  }
  return { nodes, roads: [...roads.values()], stubs };
}
