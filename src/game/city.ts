import { random, type Rng } from './rng.ts';
import type { DistrictId, NodeId } from './types.ts';

/**
 * Meterborough. A warped grid with a river through it and the sea at one corner, built once
 * from a fixed seed, so it's the same city every time. Rides are routed over it, which keeps
 * the map honest: a longer line takes longer.
 */

export interface Point {
  x: number;
  y: number;
}

export interface CityNode extends Point {
  id: NodeId;
  district: DistrictId;
}

export interface Road {
  a: NodeId;
  b: NodeId;
  major: boolean;
  length: number;
}

/** A road that runs off the edge of the map. Only for show. */
export interface Stub {
  from: Point;
  to: Point;
  major: boolean;
}

const COLS = 13;
const ROWS = 13;
const GAP = 100;
const MAJOR_COLS = new Set([2, 6, 10]);
const MAJOR_ROWS = new Set([3, 8]);
const BRIDGE_COLS = new Set([2, 4, 6, 8, 10]);
/** Main roads are quicker, so routes prefer them the way a real one would. */
const MAJOR_COST = 0.8;
/** How far out of its way a route goes to avoid a district. */
const AVOID_COST = 3.5;

/** Past the edge of the grid, for anything that has to fill the screen. */
export const CITY_BOUNDS = { left: -1600, top: -1600, right: 2800, bottom: 2800 };

export const RIVER: readonly Point[] = [
  { x: -1600, y: 300 },
  { x: -60, y: 500 },
  { x: 170, y: 520 },
  { x: 340, y: 590 },
  { x: 560, y: 630 },
  { x: 760, y: 580 },
  { x: 940, y: 590 },
  { x: 1060, y: 640 },
  { x: 1240, y: 680 },
];
export const RIVER_WIDTH = 74;

/** The coast, then round the outside of the map. */
export const SEA: readonly Point[] = [
  { x: 2800, y: 340 },
  { x: 1420, y: 420 },
  { x: 1240, y: 470 },
  { x: 1150, y: 560 },
  { x: 1112, y: 660 },
  { x: 1130, y: 780 },
  { x: 1172, y: 880 },
  { x: 1140, y: 1010 },
  { x: 1060, y: 1110 },
  { x: 1010, y: 1230 },
  { x: 990, y: 1500 },
  { x: 990, y: 2800 },
  { x: 2800, y: 2800 },
];

export interface Park extends Point {
  name: string;
  rx: number;
  ry: number;
}

export const PARKS: readonly Park[] = [
  { name: 'Bollard Green', x: 852, y: 316, rx: 118, ry: 78 },
  { name: 'Gridlock Gardens', x: 268, y: 842, rx: 88, ry: 78 },
];

/** Every point belongs to the nearest of these. The label goes there too. */
export const DISTRICT_CENTRES: readonly (Point & { id: DistrictId })[] = [
  { id: 'contraflow', x: 150, y: 250 },
  { id: 'culDeSac', x: 560, y: 110 },
  { id: 'upperIdling', x: 1010, y: 130 },
  { id: 'oldToll', x: 560, y: 440 },
  { id: 'muchHonking', x: 640, y: 790 },
  { id: 'laybyOnSea', x: 1010, y: 740 },
  { id: 'hardShoulder', x: 170, y: 880 },
  { id: 'extraTime', x: 600, y: 1130 },
];

export const STADIUM: Point = { x: 548, y: 1052 };
export const AIRPORT: Point = { x: 1106, y: 236 };

export function districtAt(p: Point): DistrictId {
  let found: DistrictId = 'oldToll';
  let nearest = Infinity;
  for (const centre of DISTRICT_CENTRES) {
    const d = Math.hypot(centre.x - p.x, centre.y - p.y);
    if (d < nearest) {
      nearest = d;
      found = centre.id;
    }
  }
  return found;
}

/** The outline of a district: the whole map, cut down by every neighbour in turn. */
export function districtShape(id: DistrictId): Point[] {
  const own = DISTRICT_CENTRES.find((centre) => centre.id === id);
  if (!own) throw new Error(`No district ${id}`);
  const { left, top, right, bottom } = CITY_BOUNDS;
  let shape: Point[] = [
    { x: left, y: top },
    { x: right, y: top },
    { x: right, y: bottom },
    { x: left, y: bottom },
  ];
  for (const other of DISTRICT_CENTRES) {
    if (other.id === id) continue;
    const middle = { x: (own.x + other.x) / 2, y: (own.y + other.y) / 2 };
    const side = (p: Point) => (p.x - middle.x) * (own.x - other.x) + (p.y - middle.y) * (own.y - other.y);
    const cut: Point[] = [];
    shape.forEach((a, i) => {
      const b = shape[(i + 1) % shape.length] as Point;
      const [sa, sb] = [side(a), side(b)];
      if (sa >= 0) cut.push(a);
      if (sa >= 0 !== sb >= 0) {
        const t = sa / (sa - sb);
        cut.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      }
    });
    shape = cut;
  }
  return shape;
}

function distanceToSegment(p: Point, a: Point, b: Point): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
}

const nearLine = (p: Point, line: readonly Point[], distance: number): boolean =>
  line.some((a, i) => {
    const b = line[i + 1];
    return b !== undefined && distanceToSegment(p, a, b) < distance;
  });

function inShape(p: Point, shape: readonly Point[]): boolean {
  let inside = false;
  shape.forEach((a, i) => {
    const b = shape[(i + 1) % shape.length] as Point;
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  });
  return inside;
}

const inWater = (p: Point): boolean =>
  nearLine(p, RIVER, RIVER_WIDTH / 2 + 16) || inShape(p, SEA) || nearLine(p, SEA.slice(0, 12), 26);

const inPark = (p: Point): boolean =>
  PARKS.some((park) => ((p.x - park.x) / park.rx) ** 2 + ((p.y - park.y) / park.ry) ** 2 < 1);

const underStadium = (p: Point): boolean => Math.hypot((p.x - STADIUM.x) / 1.25, p.y - STADIUM.y) < 46;

function build(): { nodes: CityNode[]; roads: Road[]; stubs: Stub[] } {
  const r: Rng = { rng: 41 };
  const jitter = () => (random(r) - 0.5) * 34;
  const grid: (CityNode | null)[][] = [];
  let id = 0;

  for (let row = 0; row < ROWS; row++) {
    const line: (CityNode | null)[] = [];
    for (let col = 0; col < COLS; col++) {
      const x = col * GAP + jitter();
      const y = row * GAP + jitter();
      const p = {
        x: x + 26 * Math.sin(y / 230),
        y: y + 30 * Math.sin(x / 260 + 0.8),
      };
      const blocked = inWater(p) || inPark(p) || underStadium(p);
      line.push(blocked ? null : { id: id++, ...p, district: districtAt(p) });
    }
    grid.push(line);
  }

  const roads: Road[] = [];
  const connect = (a: CityNode, b: CityNode, major: boolean) =>
    roads.push({ a: a.id, b: b.id, major, length: Math.hypot(a.x - b.x, a.y - b.y) });

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS - 1; col++) {
      const a = grid[row]?.[col];
      const b = grid[row]?.[col + 1];
      const major = MAJOR_ROWS.has(row);
      const open = major || random(r) > 0.14;
      if (a && b && open) connect(a, b, major);
    }
  }
  for (let col = 0; col < COLS; col++) {
    let above: CityNode | null = null;
    let gap = false;
    for (let row = 0; row < ROWS; row++) {
      const open = random(r) > 0.14;
      const node = grid[row]?.[col] ?? null;
      if (!node) {
        gap = above !== null;
        continue;
      }
      if (above) {
        const major = MAJOR_COLS.has(col);
        const middle = { x: (above.x + node.x) / 2, y: (above.y + node.y) / 2 };
        const bridge = BRIDGE_COLS.has(col) && nearLine(middle, RIVER, RIVER_WIDTH);
        if (gap ? bridge : major || open) connect(above, node, major);
      }
      above = node;
      gap = false;
    }
  }
  // One diagonal, so it doesn't look like it was planned.
  for (const [row, col] of [[8, 6], [9, 7], [10, 8]] as const) {
    const a = grid[row]?.[col];
    const b = grid[row + 1]?.[col + 1];
    if (a && b) connect(a, b, true);
  }

  const stubs: Stub[] = [];
  const runOff = (from: CityNode | null | undefined, dx: number, dy: number, major: boolean) => {
    if (from) stubs.push({ from, to: { x: from.x + dx, y: from.y + dy }, major });
  };
  for (let col = 0; col < COLS; col++) {
    runOff(grid[0]?.[col], 0, -500, MAJOR_COLS.has(col));
    if (col < 10) runOff(grid[ROWS - 1]?.[col], 0, 500, MAJOR_COLS.has(col));
  }
  for (let row = 0; row < ROWS; row++) {
    runOff(grid[row]?.[0], -500, 0, MAJOR_ROWS.has(row));
    if (row < 4) runOff(grid[row]?.[COLS - 1], 500, 0, MAJOR_ROWS.has(row));
  }

  return { nodes: grid.flat().filter((node): node is CityNode => node !== null), roads, stubs };
}

const city = build();

interface Link {
  to: NodeId;
  length: number;
  cost: number;
}

const links = new Map<NodeId, Link[]>(city.nodes.map((node) => [node.id, []]));
for (const road of city.roads) {
  const cost = road.length * (road.major ? MAJOR_COST : 1);
  links.get(road.a)?.push({ to: road.b, length: road.length, cost });
  links.get(road.b)?.push({ to: road.a, length: road.length, cost });
}

/** Cheapest way from one junction to every other, steering clear of `avoid` where it can. */
function explore(from: NodeId, avoid?: ReadonlySet<DistrictId>) {
  const best = new Map<NodeId, { cost: number; previous: NodeId | null }>([[from, { cost: 0, previous: null }]]);
  const open = new Set<NodeId>([from]);
  while (open.size > 0) {
    let current = -1;
    let lowest = Infinity;
    for (const id of open) {
      const cost = best.get(id)?.cost ?? Infinity;
      if (cost < lowest) {
        lowest = cost;
        current = id;
      }
    }
    open.delete(current);
    for (const link of links.get(current) ?? []) {
      const penalty = avoid?.has(allNodes.get(link.to)?.district as DistrictId) ? AVOID_COST : 1;
      const cost = lowest + link.cost * penalty;
      if (cost < (best.get(link.to)?.cost ?? Infinity)) {
        best.set(link.to, { cost, previous: current });
        open.add(link.to);
      }
    }
  }
  return best;
}

const allNodes = new Map(city.nodes.map((node) => [node.id, node]));

// A few back roads lead nowhere once the water and parks are cut out. Drop them.
const reachable = explore(nearest(city.nodes, 400, 400).id);

export const NODES: readonly CityNode[] = city.nodes.filter((node) => reachable.has(node.id));
export const ROADS: readonly Road[] = city.roads.filter((road) => reachable.has(road.a) && reachable.has(road.b));
export const STUBS: readonly Stub[] = city.stubs;

function nearest(nodes: readonly CityNode[], x: number, y: number): CityNode {
  let found: CityNode | undefined;
  let distance = Infinity;
  for (const node of nodes) {
    const d = Math.hypot(node.x - x, node.y - y);
    if (d < distance) {
      distance = d;
      found = node;
    }
  }
  if (!found) throw new Error('The city has no junctions');
  return found;
}

export const nodeNear = (x: number, y: number): NodeId => nearest(NODES, x, y).id;

export function nodeAt(id: NodeId): CityNode {
  const node = allNodes.get(id);
  if (!node) throw new Error(`No junction ${id}`);
  return node;
}

export function findRoute(from: NodeId, to: NodeId, avoid?: ReadonlySet<DistrictId>): NodeId[] {
  const best = explore(from, avoid);
  const route: NodeId[] = [];
  let at: NodeId | null = to;
  while (at !== null) {
    route.unshift(at);
    at = best.get(at)?.previous ?? null;
  }
  if (route[0] !== from) throw new Error(`No way from ${from} to ${to}`);
  return route;
}

export interface Stretch {
  from: CityNode;
  to: CityNode;
  length: number;
  district: DistrictId;
}

/** A route as pieces of road, each in one district. */
export function stretches(route: readonly NodeId[]): Stretch[] {
  const out: Stretch[] = [];
  for (let i = 1; i < route.length; i++) {
    const from = nodeAt(route[i - 1] as NodeId);
    const to = nodeAt(route[i] as NodeId);
    out.push({
      from,
      to,
      length: Math.hypot(from.x - to.x, from.y - to.y),
      district: districtAt({ x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 }),
    });
  }
  return out;
}

export const routeLength = (route: readonly NodeId[]): number =>
  stretches(route).reduce((sum, stretch) => sum + stretch.length, 0);

/** The point a share of the way along a route, and which way it's heading in degrees. */
export function alongRoute(route: readonly NodeId[], share: number): Point & { angle: number } {
  const pieces = stretches(route);
  const total = pieces.reduce((sum, piece) => sum + piece.length, 0);
  let target = Math.max(0, Math.min(1, share)) * total;
  for (const [i, piece] of pieces.entries()) {
    if (target <= piece.length || i === pieces.length - 1) {
      const t = piece.length === 0 ? 0 : Math.min(1, target / piece.length);
      return {
        x: piece.from.x + (piece.to.x - piece.from.x) * t,
        y: piece.from.y + (piece.to.y - piece.from.y) * t,
        angle: (Math.atan2(piece.to.y - piece.from.y, piece.to.x - piece.from.x) * 180) / Math.PI,
      };
    }
    target -= piece.length;
  }
  const only = nodeAt(route[0] as NodeId);
  return { x: only.x, y: only.y, angle: 0 };
}

/** The junction on a route closest to a share of the way along it. */
export function junctionAlong(route: readonly NodeId[], share: number): NodeId {
  const p = alongRoute(route, share);
  return nearest(route.map(nodeAt), p.x, p.y).id;
}

/** Junctions whose drive to `to` is between two lengths, for placing taxis nearby. */
export function junctionsWithin(to: NodeId, shortest: number, longest: number): NodeId[] {
  const best = explore(to);
  return NODES.filter((node) => {
    const cost = best.get(node.id)?.cost ?? Infinity;
    return cost >= shortest && cost <= longest;
  }).map((node) => node.id);
}
