import { PLANS } from '../content/cities.ts';
import { type Junction, type Level, type Island, type Point, type Road, type Street, type Stub, survey } from './streets.ts';
import type { DistrictId, LandmarkId, NodeId, CityId } from './types.ts';

/**
 * The four cities. Each is drawn as a list of named streets in its own `map.ts`, and turned into
 * junctions and roads the first time anybody looks at it. Rides are routed over those, which keeps
 * the map honest: a longer line takes longer.
 *
 * Every junction in every city has a number of its own, so anything that works along a route only
 * needs the route.
 */

export type { Point, Road, RoadKind, Stub } from './streets.ts';

export interface CityNode extends Junction {
  district: DistrictId;
}

export interface Park extends Point {
  name: string;
  rx: number;
  ry: number;
}

export interface Landmark {
  id: LandmarkId;
  name: string;
  /** For the map, where there's only room for a couple of words. */
  short: string;
  /** The middle of its front step. It's drawn upwards from there. */
  at: readonly [x: number, y: number];
  /** What the map says when you tap it. */
  line: string;
}

/** A city on paper. */
export interface Plan {
  id: CityId;
  /** Where your flat is. */
  home: readonly [x: number, y: number];
  river: readonly (readonly [x: number, y: number])[];
  riverWidth: number;
  /** Somebody dug it, so it has corners. */
  canal?: boolean;
  /** Any other water, all the way round the outside of it. */
  sea: readonly (readonly [x: number, y: number])[];
  parks: readonly Park[];
  /** Every point belongs to the nearest of these. The name goes there too, unless something's in the way. */
  centres: readonly (Point & { id: DistrictId; label?: readonly [x: number, y: number] })[];
  streets: readonly Street[];
  islands: readonly Island[];
  landmarks: readonly Landmark[];
  /** Where the football is, if there's any. It isn't one of the landmarks, but you can't miss it. */
  stadium?: readonly [x: number, y: number];
  /** Names of roads worth putting on the map, and where. */
  signs: readonly { says: string; at: readonly [x: number, y: number] }[];
  /** Streets that somebody's put a spell on. It's only for show. */
  enchanted?: readonly string[];
  /** Where a portal can open, and where you'd come out. They're no use to anybody until one does. */
  portals?: readonly (readonly [end: readonly [x: number, y: number], other: readonly [x: number, y: number]])[];
}

/** Past the edge of the streets, for anything that has to fill the screen. */
export const CITY_BOUNDS = { left: -1600, top: -1600, right: 2800, bottom: 2800 };

/** Main roads are quicker, lanes are slower, and the ferry leaves when it leaves. */
const COST: Record<Road['kind'], number> = { main: 0.8, side: 1, lane: 1.15, ferry: 2.6 };
/** How far out of its way a route goes to avoid a district. */
const AVOID_COST = 3.5;
/** Nobody drives down a road that's shut unless they're already standing in it. */
const SHUT_COST = 60;
/** How far it is through a portal. It's a step, so mind it. */
const THROUGH = 8;

/** Junctions are numbered from here, a thousand to each city. */
const FIRST: Record<CityId, NodeId> = { normal: 1000, future: 2000, fantasy: 3000, eldritch: 4000 };

export type RoadId = string;

/** How far somewhere is from the nearest part of a straight line. */
export function offLine(p: Point, a: Point, b: Point): number {
  const [dx, dy] = [b.x - a.x, b.y - a.y];
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(p.x - a.x - dx * t, p.y - a.y - dy * t);
}

/** The same road from either end. */
export const roadId = (a: NodeId, b: NodeId): RoadId => (a < b ? `${a} ${b}` : `${b} ${a}`);

interface Link {
  to: NodeId;
  road: Road;
  id: RoadId;
  /** Where the middle of it is. */
  district: DistrictId;
}

export class City {
  readonly id: CityId;
  readonly plan: Plan;
  readonly nodes: readonly CityNode[];
  /** Only the ones where there's a turning to take, and not every bend in the road. */
  readonly corners: readonly CityNode[];
  readonly roads: readonly Road[];
  readonly stubs: readonly Stub[];
  readonly river: readonly Point[];
  readonly sea: readonly Point[];
  private readonly byId: ReadonlyMap<NodeId, CityNode>;
  private readonly links: ReadonlyMap<NodeId, readonly Link[]>;
  private readonly portals = new Map<NodeId, Link[]>();
  /** Everywhere from everywhere, once somebody's asked. */
  private readonly known = new WeakMap<How, Map<NodeId, Tree>>();

  constructor(plan: Plan) {
    this.id = plan.id;
    this.plan = plan;
    const points = (line: Plan['river']) => line.map(([x, y]) => ({ x, y }));
    this.river = points(plan.river);
    this.sea = points(plan.sea);
    const { nodes, roads, stubs } = survey(plan.streets, plan.islands, FIRST[plan.id]);
    this.stubs = stubs;

    const links = new Map<NodeId, Link[]>(nodes.map(({ id }) => [id, []]));
    const places = new Map(nodes.map((node) => [node.id, node]));
    for (const road of roads) {
      const [a, b] = [places.get(road.a) as Junction, places.get(road.b) as Junction];
      const link = { road, id: roadId(road.a, road.b), district: this.districtAt({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }) };
      links.get(road.a)?.push({ to: road.b, ...link });
      links.get(road.b)?.push({ to: road.a, ...link });
    }
    this.links = links;
    this.byId = new Map(nodes.map((node) => [node.id, { ...node, district: this.districtAt(node) }]));
    // Anything you can't drive to from home isn't really there.
    const all = [...this.byId.values()];
    const reachable = this.explore(nearest(all, ...plan.home).id).cost;
    this.nodes = all.filter(({ id }) => reachable.has(id));
    this.corners = this.nodes.filter(({ id, level }) => level === 0 && links.get(id)?.length !== 2);
    this.roads = roads.filter(({ a }) => reachable.has(a));

    for (const [end, other] of plan.portals ?? []) {
      const [a, b] = [this.near(...end), this.near(...other)];
      const road: Road = { a, b, kind: 'lane', street: '', length: THROUGH, level: 0, ramp: false, tunnel: false, portal: true };
      for (const [from, to] of [[a, b], [b, a]] as const) this.portals.set(from, [...(this.portals.get(from) ?? []), { to, road, id: roadId(a, b), district: this.node(to).district }]);
    }
  }

  districtAt(p: Point): DistrictId {
    // This gets asked a hundred thousand times when a city's built, and `Math.hypot` takes its time. It's only needed for
    // somewhere exactly halfway, which has always gone by its rounding.
    const { centres } = this.plan;
    let found = centres[0] as (typeof centres)[number];
    let closest = Infinity;
    for (const centre of centres) {
      const [dx, dy] = [centre.x - p.x, centre.y - p.y];
      const away = dx * dx + dy * dy;
      if (away < closest || (away === closest && Math.hypot(dx, dy) < Math.hypot(found.x - p.x, found.y - p.y))) {
        closest = away;
        found = centre;
      }
    }
    return found.id;
  }

  /** The outline of a district: the whole map, cut down by every neighbour in turn. */
  districtShape(id: DistrictId): Point[] {
    const own = this.plan.centres.find((centre) => centre.id === id);
    if (!own) throw new Error(`No district ${id} in ${this.id}`);
    const { left, top, right, bottom } = CITY_BOUNDS;
    let shape: Point[] = [
      { x: left, y: top },
      { x: right, y: top },
      { x: right, y: bottom },
      { x: left, y: bottom },
    ];
    for (const other of this.plan.centres) {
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

  /** The junction nearest to a point. On the ground, unless there's nothing on the ground. */
  near(x: number, y: number): NodeId {
    const ground = this.nodes.filter(({ level }) => level === 0);
    return nearest(ground.length > 0 ? ground : this.nodes, x, y).id;
  }

  has(id: NodeId): boolean {
    return this.byId.has(id);
  }

  node(id: NodeId): CityNode {
    const node = this.byId.get(id);
    if (!node) throw new Error(`No junction ${id} in ${this.id}`);
    return node;
  }

  road(a: NodeId, b: NodeId): Pick<Link, 'road' | 'district'> {
    const link = this.link(a, b);
    if (!link) throw new Error(`No road from ${a} to ${b}`);
    return link;
  }

  private link(a: NodeId, b: NodeId): Link | undefined {
    return [this.links, this.portals].flatMap((links) => links.get(a) ?? []).find(({ to }) => to === b);
  }

  /** Whether every step of a route is a road that's really there. */
  joins(route: readonly NodeId[]): boolean {
    return route.every((id, i) => this.byId.has(id) && (i === 0 || this.link(route[i - 1] as NodeId, id) !== undefined));
  }

  /** Every road that meets at a junction. */
  roadsAt(id: NodeId): RoadId[] {
    return (this.links.get(id) ?? []).map((link) => link.id);
  }

  /** The cheapest way from one junction to every other. Ask with the same `how` and it remembers. */
  ways(from: NodeId, how: How = CLEAR): Tree {
    const known = this.known.get(how) ?? new Map<NodeId, Tree>();
    this.known.set(how, known);
    const tree = known.get(from) ?? this.explore(from, how);
    known.set(from, tree);
    return tree;
  }

  private explore(from: NodeId, { avoid, slow, shut, portals }: How = CLEAR): Tree {
    const cost = new Map<NodeId, number>([[from, 0]]);
    const previous = new Map<NodeId, NodeId>();
    const settled = new Set<NodeId>();
    const open = new Heap();
    open.push(0, from);
    for (let next = open.pop(); next; next = open.pop()) {
      const [spent, current] = next;
      if (settled.has(current)) continue;
      settled.add(current);
      const through = (this.portals.get(current) ?? []).filter(({ id }) => portals?.has(id));
      for (const { to, road, id } of [...(this.links.get(current) ?? []), ...through]) {
        let price = road.length * COST[road.kind];
        if (avoid?.has(this.byId.get(to)?.district as DistrictId) || slow?.has(id)) price *= AVOID_COST;
        if (shut?.has(id)) price *= SHUT_COST;
        if (spent + price >= (cost.get(to) ?? Infinity)) continue;
        cost.set(to, spent + price);
        previous.set(to, current);
        open.push(spent + price, to);
      }
    }
    return { cost, previous };
  }
}

/** What a route has to know about the streets. */
export interface How {
  /** Places and roads to steer clear of. */
  avoid?: ReadonlySet<DistrictId>;
  slow?: ReadonlySet<RoadId>;
  shut?: ReadonlySet<RoadId>;
  /** The ones that are open. */
  portals?: ReadonlySet<RoadId>;
}

/** An ordinary day, with nothing in the way. */
const CLEAR: How = {};

interface Tree {
  cost: ReadonlyMap<NodeId, number>;
  previous: ReadonlyMap<NodeId, NodeId>;
}

/** The smallest one first. */
class Heap {
  private readonly items: [cost: number, id: NodeId][] = [];

  push(cost: number, id: NodeId): void {
    const { items } = this;
    let at = items.push([cost, id]) - 1;
    while (at > 0) {
      const up = (at - 1) >> 1;
      if ((items[up] as [number, NodeId])[0] <= cost) break;
      items[at] = items[up] as [number, NodeId];
      at = up;
    }
    items[at] = [cost, id];
  }

  pop(): [cost: number, id: NodeId] | undefined {
    const { items } = this;
    const top = items[0];
    const last = items.pop();
    if (!top || !last || items.length === 0) return top;
    let at = 0;
    for (;;) {
      let down = at * 2 + 1;
      if (down >= items.length) break;
      if (down + 1 < items.length && (items[down + 1] as [number, NodeId])[0] < (items[down] as [number, NodeId])[0]) down++;
      if ((items[down] as [number, NodeId])[0] >= last[0]) break;
      items[at] = items[down] as [number, NodeId];
      at = down;
    }
    items[at] = last;
    return top;
  }
}

function nearest(nodes: readonly CityNode[], x: number, y: number): CityNode {
  let found: CityNode | undefined;
  let distance = Infinity;
  for (const node of nodes) {
    const d = Math.hypot(node.x - x, node.y - y);
    if (d < distance) [distance, found] = [d, node];
  }
  if (!found) throw new Error('The city has no junctions');
  return found;
}

const built = new Map<CityId, City>();

export function cityOf(id: CityId): City {
  const city = built.get(id) ?? new City(PLANS[id]);
  built.set(id, city);
  return city;
}

/** The city a junction is in. */
export function cityWith(id: NodeId): City {
  for (const city of Object.keys(FIRST) as CityId[]) if (id >= FIRST[city] && id < FIRST[city] + 1000) return cityOf(city);
  throw new Error(`No junction ${id}`);
}

export const nodeAt = (id: NodeId): CityNode => cityWith(id).node(id);

/** Whether a route from a saved day can still be driven. */
export function drivable(route: readonly NodeId[]): boolean {
  const [first] = route;
  try {
    return first !== undefined && cityWith(first).joins(route);
  } catch {
    return false;
  }
}

export function findRoute(from: NodeId, to: NodeId, how: How = CLEAR): NodeId[] {
  const { previous } = cityWith(from).ways(from, how);
  const route: NodeId[] = [to];
  for (let at = to; at !== from; ) {
    const back = previous.get(at);
    if (back === undefined) throw new Error(`No way from ${from} to ${to}`);
    route.unshift(back);
    at = back;
  }
  return route;
}

export interface Stretch {
  from: CityNode;
  to: CityNode;
  road: Road;
  district: DistrictId;
}

/** A route as pieces of road, each in one district. */
export function stretches(route: readonly NodeId[]): Stretch[] {
  const [first] = route;
  if (first === undefined) return [];
  const city = cityWith(first);
  return route.slice(1).map((id, i) => {
    const from = city.node(route[i] as NodeId);
    const to = city.node(id);
    const { road, district } = city.road(from.id, id);
    return { from, to, road, district };
  });
}

export const routeLength = (route: readonly NodeId[]): number =>
  stretches(route).reduce((sum, { road }) => sum + road.length, 0);

/** The point a share of the way along a route, which way it's heading in degrees, and what level it's on. */
export function alongRoute(route: readonly NodeId[], share: number): Point & { angle: number; level: Level } {
  const pieces = stretches(route);
  const total = pieces.reduce((sum, piece) => sum + piece.road.length, 0);
  let target = Math.max(0, Math.min(1, share)) * total;
  for (const [i, { from, to, road }] of pieces.entries()) {
    const { length } = road;
    if (target <= length || i === pieces.length - 1) {
      const t = length === 0 ? 0 : Math.min(1, target / length);
      return {
        x: from.x + (to.x - from.x) * t,
        y: from.y + (to.y - from.y) * t,
        angle: (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI,
        level: road.tunnel ? -1 : road.level,
      };
    }
    target -= length;
  }
  const { x, y, level } = nodeAt(route[0] as NodeId);
  return { x, y, angle: 0, level };
}

/**
 * The part of a route that's been driven, up to where `alongRoute` puts the car. Some roads are quicker than they
 * look, so it can't go by how far that is on the map. It's in more than one piece if there was a portal.
 */
export function driven(route: readonly NodeId[], share: number): Point[][] {
  const pieces: Point[][] = [];
  let left = Math.max(0, Math.min(1, share)) * routeLength(route);
  let through = true;
  for (const { from, to, road } of stretches(route)) {
    if (left <= 0) break;
    if (!road.portal) {
      if (through) pieces.push([from]);
      const t = Math.min(1, left / road.length);
      pieces[pieces.length - 1]?.push({ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t });
    }
    through = road.portal === true;
    left -= road.length;
  }
  return pieces;
}

/** Somewhere, with enough about it to say what's going on there. */
export interface Spot extends Point {
  district: DistrictId;
  level: Level;
}

/** The place a share of the way along a route. */
export function spotOn(route: readonly NodeId[], share: number): Spot {
  const { x, y, level } = alongRoute(route, share);
  return { x, y, level, district: cityWith(route[0] as NodeId).districtAt({ x, y }) };
}

/** The corner on a route closest to a share of the way along it: somewhere you could be left standing. */
export function junctionAlong(route: readonly NodeId[], share: number): NodeId {
  const p = alongRoute(route, share);
  const corners = cityWith(route[0] as NodeId).corners.filter(({ id }) => route.includes(id));
  return nearest(corners.length > 0 ? corners : route.map(nodeAt), p.x, p.y).id;
}

/** Corners whose drive to `to` is between two lengths, for placing taxis nearby. */
export function junctionsWithin(to: NodeId, shortest: number, longest: number, how: How = CLEAR): NodeId[] {
  const city = cityWith(to);
  const { cost } = city.ways(to, how);
  return city.corners
    .filter(({ id }) => {
      const away = cost.get(id) ?? Infinity;
      return away >= shortest && away <= longest;
    })
    .map(({ id }) => id);
}
