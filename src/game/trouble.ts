import { CONDITIONS } from '../content/conditions.ts';
import { type City, cityOf, findRoute, type How, type Point, type Road, roadId, type RoadId, type Spot, type Stretch, stretches } from './city.ts';
import { NEARBY, SHUT } from './tuning.ts';
import type { ActiveCondition, Condition, NodeId, Patch, Site } from './types.ts';

/**
 * What a condition with `sites` has done to the streets. The day keeps which site it's at, and
 * everything else follows from that: which roads are shut or slow, which portal's open, and what's close enough
 * to notice.
 */
export interface Trouble {
  site: Site;
  shut: ReadonlySet<RoadId>;
  slow: ReadonlySet<RoadId>;
  /** The one that's open, if there is one. */
  portals: ReadonlySet<RoadId>;
  /** For finding the way with only this going on. */
  streets: How;
  /** The middle of every road in it, and of the thing itself. For a portal that's the way in and the way out. */
  spots: readonly Point[];
  /** Where you'd have to stop: a little way into everything that's shut, and which way that goes, in radians. */
  barriers: readonly (Point & { angle: number })[];
}

const middle = (city: City, { a, b }: Pick<Road, 'a' | 'b'>): Point => {
  const [from, to] = [city.node(a), city.node(b)];
  return { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
};

/** The pairs of junctions next to each other on a route. */
export const steps = (route: readonly NodeId[]): RoadId[] => route.slice(1).map((id, i) => roadId(route[i] as NodeId, id));

function roadsIn(city: City, { street, along, around }: Patch): RoadId[] {
  if (along) {
    const stops = along.map(([x, y]) => city.near(x, y));
    return stops.slice(1).flatMap((stop, i) => steps(findRoute(stops[i] as NodeId, stop)));
  }
  return city.roads
    .filter((road) => {
      if (street ? road.street !== street : road.level !== 0 || road.tunnel || road.ramp) return false;
      if (!around) return true;
      const { x, y } = middle(city, road);
      return Math.hypot(x - around[0], y - around[1]) <= around[2];
    })
    .map(({ a, b }) => roadId(a, b));
}

/** How far into a shut road the barrier is, in map units. */
const BARRIER = 15;

const barriersOn = (city: City, shut: ReadonlySet<RoadId>) =>
  city.roads
    .filter(({ a, b }) => shut.has(roadId(a, b)))
    .flatMap(({ a, b }) => [[a, b], [b, a]] as const)
    .filter(([near]) => city.roadsAt(near).some((id) => !shut.has(id)))
    .map(([near, far]) => {
      const [from, to] = [city.node(near), city.node(far)];
      const share = Math.min(0.5, BARRIER / Math.hypot(to.x - from.x, to.y - from.y));
      return { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share, angle: Math.atan2(to.y - from.y, to.x - from.x) };
    });

const known = new Map<string, Trouble>();

/** Two of these are the same when the same thing's going on in the same place. */
export const keyOf = ({ id, site }: Pick<ActiveCondition, 'id' | 'site'>): string => (site === undefined ? id : `${id}@${site}`);

/** And back again. */
export function unkey(key: string): Pick<ActiveCondition, 'id' | 'site'> {
  const [id, site] = key.split('@') as [ActiveCondition['id'], string?];
  return site === undefined ? { id } : { id, site: Number(site) };
}

/** Nothing, for a condition that leaves the roads where they are. */
export function troubleOf(item: Pick<ActiveCondition, 'id' | 'site'>): Trouble | null {
  const condition = CONDITIONS[item.id];
  const site = condition.sites?.[item.site ?? 0];
  if (!site) return null;
  const key = keyOf({ id: item.id, site: item.site ?? 0 });
  const found = known.get(key);
  if (found) return found;

  const city = cityOf(condition.city);
  const all = (patches: readonly Patch[] = []) => new Set(patches.flatMap((patch) => roadsIn(city, patch)));
  const shut = all(site.shut);
  const slow = new Set([...all(site.slow)].filter((id) => !shut.has(id)));
  const portals = new Set(site.out ? [roadId(city.near(...site.at), city.near(...site.out))] : []);
  const ends = [site.at, ...(site.out ? [site.out] : [])].map(([x, y]) => ({ x, y }));
  const spots = city.roads.filter(({ a, b }) => [shut, slow].some((roads) => roads.has(roadId(a, b)))).map((road) => middle(city, road));
  const trouble = { site, shut, slow, portals, streets: { shut, portals }, spots: [...spots, ...ends], barriers: barriersOn(city, shut) };
  known.set(key, trouble);
  return trouble;
}

const maps = new Map<string, How>();
const OPEN: How = {};

/** What every route has to go by today: nobody gets through what's shut, and everyone takes a portal. */
export function streetsNow(active: readonly ActiveCondition[]): How {
  const local = active.filter(({ id }) => CONDITIONS[id].sites);
  if (local.length === 0) return OPEN;
  const key = local.map(keyOf).join();
  const found = maps.get(key);
  if (found) return found;
  const troubles = local.flatMap((item) => troubleOf(item) ?? []);
  const how = { shut: new Set(troubles.flatMap(({ shut }) => [...shut])), portals: new Set(troubles.flatMap(({ portals }) => [...portals])) };
  maps.set(key, how);
  return how;
}

/** The same, for somebody who'd sooner keep out of some of it. */
export function streetsRound(active: readonly ActiveCondition[], some: readonly ActiveCondition[]): How {
  const key = [active, some].map((items) => items.map(keyOf).join()).join('/');
  const found = maps.get(key);
  if (found) return found;
  const how = {
    ...streetsNow(active),
    avoid: new Set(some.flatMap(({ id }) => CONDITIONS[id].districts ?? [])),
    slow: new Set(some.flatMap((item) => [...(troubleOf(item)?.slow ?? [])])),
  };
  maps.set(key, how);
  return how;
}

/** Whether a condition can be felt somewhere. */
export function reaches(item: ActiveCondition, spot: Spot): boolean {
  const { districts, outdoors } = CONDITIONS[item.id];
  if (outdoors && spot.level < 0) return false;
  const trouble = troubleOf(item);
  if (trouble) return trouble.spots.some(({ x, y }) => Math.hypot(x - spot.x, y - spot.y) <= NEARBY);
  return !districts || districts.includes(spot.district);
}

export const conditionsAt = (active: readonly ActiveCondition[], spot: Spot): Condition[] =>
  active.filter((item) => reaches(item, spot)).map(({ id }) => CONDITIONS[id]);

/** What's said about a condition, with the name of wherever it is. */
export function told(item: Pick<ActiveCondition, 'id' | 'site'>, text: string): string {
  const place = troubleOf(item)?.site.place ?? '';
  return text.replaceAll('{place}', place).replaceAll('{Place}', place.charAt(0).toUpperCase() + place.slice(1));
}

/** Whether a stretch of road is one of those a condition's in, and not just near it. Weather isn't in any of them. */
export function isIn(item: ActiveCondition, { from, to, district }: Stretch): boolean {
  const trouble = troubleOf(item);
  if (!trouble) return CONDITIONS[item.id].districts?.includes(district) === true;
  const id = roadId(from.id, to.id);
  return trouble.shut.has(id) || trouble.slow.has(id);
}

/** Where a route goes into a portal, if it does. */
export function wayInto(item: ActiveCondition, route: readonly NodeId[]): Point | undefined {
  const portals = troubleOf(item)?.portals;
  return portals?.size ? stretches(route).find(({ from, to }) => portals.has(roadId(from.id, to.id)))?.from : undefined;
}

/** The middle of a stretch of road. */
export const spotIn = ({ from, to, district, road }: Stretch): Spot => ({
  x: (from.x + to.x) / 2,
  y: (from.y + to.y) / 2,
  district,
  level: road.tunnel ? -1 : road.level,
});

/** How many times longer than usual a stretch of road takes. */
export function delayOn(active: readonly ActiveCondition[], stretch: Stretch): number {
  return active.reduce((all, item) => {
    const { traffic = 1 } = CONDITIONS[item.id];
    const trouble = troubleOf(item);
    if (!trouble) return reaches(item, spotIn(stretch)) ? all * traffic : all;
    const id = roadId(stretch.from.id, stretch.to.id);
    if (trouble.shut.has(id)) return all * SHUT;
    return trouble.slow.has(id) ? all * traffic : all;
  }, 1);
}
