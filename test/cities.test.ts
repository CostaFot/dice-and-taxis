import { describe, expect, it } from 'vitest';
import { APPOINTMENTS } from '../src/content/appointments.ts';
import { PLANS } from '../src/content/cities.ts';
import { CONDITION_LIST } from '../src/content/conditions.ts';
import { DISTRICTS, forDistrict, nearestTo } from '../src/content/districts.ts';
import { FORMS } from '../src/content/powers.ts';
import { TRAITS } from '../src/content/traits.ts';
import { alongRoute, cityOf, driven, findRoute, routeLength, roadId, type RoadId } from '../src/game/city.ts';
import { minutesFor, waysBetween } from '../src/game/run.ts';
import { keyOf, steps, streetsNow, told, type Trouble, troubleOf, wayInto } from '../src/game/trouble.ts';
import { LONGEST_DIVERSION, TIERS } from '../src/game/tuning.ts';
import type { CityId, NodeId } from '../src/game/types.ts';

const cities = (Object.keys(PLANS) as CityId[]).map(cityOf);

/** Everywhere you might be setting off from or trying to get to. */
const placesIn = (id: CityId): NodeId[] => [
  cityOf(id).near(...PLANS[id].home),
  ...APPOINTMENTS.filter((item) => (item.city ?? 'normal') === id).map(({ at }) => cityOf(id).near(...at)),
];

describe.each(cities.map((city) => [city.id, city] as const))('the streets of %s', (id, city) => {
  const { plan } = city;

  it('get you from anywhere to anywhere, and back in the same time', () => {
    const home = city.near(...plan.home);
    for (const node of city.nodes) {
      const there = findRoute(home, node.id);
      expect(there.at(-1)).toBe(node.id);
      expect(routeLength(there)).toBeCloseTo(routeLength(findRoute(node.id, home)));
    }
  });

  it('have been driven as far as the car’s got, and no further', () => {
    for (const from of placesIn(id)) {
      for (const to of placesIn(id)) {
        if (from === to) continue;
        const route = findRoute(from, to);
        expect(driven(route, 0)).toEqual([]);
        for (const share of [0.07, 0.31, 0.5, 0.78, 1]) {
          const [line, ...rest] = driven(route, share);
          const car = alongRoute(route, share);
          expect(rest).toEqual([]);
          expect(line?.[0]).toEqual(city.node(from));
          expect(Math.hypot((line?.at(-1)?.x ?? Infinity) - car.x, (line?.at(-1)?.y ?? Infinity) - car.y)).toBeLessThan(0.001);
        }
      }
    }
  });

  it('only have places that fit on one line, with the district after them', () => {
    for (const { place, at } of APPOINTMENTS.filter((item) => (item.city ?? 'normal') === id)) {
      expect(`${place}, ${DISTRICTS[city.node(city.near(...at)).district].name}`.length, place).toBeLessThanOrEqual(52);
    }
  });

  it('have all their junctions to themselves', () => {
    for (const other of cities) if (other !== city) for (const node of city.nodes) expect(other.has(node.id)).toBe(false);
  });

  it('go through eight districts, each named somewhere inside itself', () => {
    expect(plan.centres).toHaveLength(8);
    for (const centre of plan.centres) {
      expect(city.districtAt(centre)).toBe(centre.id);
      if (centre.label) expect(city.districtAt({ x: centre.label[0], y: centre.label[1] })).toBe(centre.id);
      expect(city.corners.some(({ district }) => district === centre.id)).toBe(true);
    }
  });

  it('are what anything that names a district means there', () => {
    const here = Object.values(DISTRICTS).filter((district) => plan.centres.some((centre) => centre.id === district.id));
    const elsewhere = Object.values(DISTRICTS).filter((district) => !here.includes(district));
    for (const { name, blurb, pace, places } of [...Object.values(TRAITS), ...Object.values(FORMS).map((form) => ({ ...form, blurb: form.does }))]) {
      const said = nearestTo(blurb, id);
      for (const district of elsewhere) expect(said, name).not.toContain(district.name);
      const list = pace ?? places;
      if (!list || blurb === said) continue;
      // Whatever's named is somewhere that it does something.
      for (const district of here) if (said.toLowerCase().includes(district.name.toLowerCase())) expect(forDistrict(list, district.id), `${name}: ${said}`).toBeDefined();
    }
  });

  it('go past ten landmarks, with a line about each', () => {
    expect(new Set(plan.landmarks.map((landmark) => landmark.id)).size).toBe(10);
    for (const { name, short, line, at } of plan.landmarks) {
      expect(short.length, name).toBeLessThanOrEqual(24);
      expect(line.length, name).toBeLessThanOrEqual(110);
      const near = city.node(city.near(...at));
      expect(Math.hypot(near.x - at[0], near.y - at[1]), `${name} is on a street`).toBeLessThan(100);
    }
  });

  it('have an appointment in every district, once there are any', () => {
    const used = new Set(placesIn(id).slice(1).map((node) => city.node(node).district));
    if (used.size > 0) expect([...used].sort()).toEqual(plan.centres.map((centre) => centre.id).sort());
  });

  it('are the right length for every appointment to come up on some day or other', () => {
    let from = [city.near(...plan.home)];
    for (const [tier, { distance: [shortest, longest] }] of TIERS.entries()) {
      const here = APPOINTMENTS.filter((item) => item.tier === tier && (item.city ?? 'normal') === id);
      const reached = here.filter(({ at }) =>
        from.some((start) => {
          const length = routeLength(findRoute(start, city.near(...at)));
          return length >= shortest && length <= longest;
        }),
      );
      expect(here.filter((item) => !reached.includes(item)).map((item) => item.id)).toEqual([]);
      from = reached.map(({ at }) => city.near(...at));
    }
  });
});

const sites = CONDITION_LIST.flatMap((condition) =>
  (condition.sites ?? []).map((site, i) => {
    const item = { id: condition.id, site: i, left: 1, since: 0 };
    return [`${keyOf(item)}, ${site.place}`, { condition, site, item, trouble: troubleOf(item) as Trouble }] as const;
  }),
);

/** Everywhere you can get to without going down any of these. */
function reachable(id: CityId, shut: ReadonlySet<RoadId>): Set<NodeId> {
  const city = cityOf(id);
  const next = new Map<NodeId, NodeId[]>(city.nodes.map((node) => [node.id, []]));
  for (const { a, b } of city.roads) {
    if (shut.has(roadId(a, b))) continue;
    next.get(a)?.push(b);
    next.get(b)?.push(a);
  }
  const start = city.near(...city.plan.home);
  const found = new Set([start]);
  for (const at of found) for (const to of next.get(at) ?? []) found.add(to);
  return found;
}

describe.each(sites)('%s', (_, { condition, site, item, trouble }) => {
  const id = condition.city;
  const city = cityOf(id);
  const { shut, slow, portals } = trouble;
  const places = placesIn(id);

  it('is on roads that are there, and says where', () => {
    if (site.shut) expect(shut.size).toBeGreaterThan(0);
    if (site.slow) expect(slow.size).toBeGreaterThan(0);
    expect(shut.size + slow.size + portals.size).toBeGreaterThan(0);
    const near = trouble.spots.slice(0, -1).map(({ x, y }) => Math.hypot(x - site.at[0], y - site.at[1]));
    expect(Math.min(...near), 'the sign is by the road').toBeLessThan(110);
    const text = condition.effects.map((effect) => told(item, effect.text));
    expect(text.join(' ')).toContain(site.place.slice(1));
    for (const line of text) {
      expect(line).not.toMatch(/[{}]/);
      expect(line.length, line).toBeLessThanOrEqual(110);
    }
  });

  it('cuts nobody off', () => {
    const inside = new Set([...shut].flatMap((road) => road.split(' ').map(Number)));
    const found = reachable(id, shut);
    expect(city.nodes.filter((node) => !found.has(node.id) && !inside.has(node.id))).toEqual([]);
    for (const place of places) expect(found, `${place} is behind the barriers`).toContain(place);
  });

  it('never sends you down a road that’s shut, or miles out of the way', () => {
    if (places.length < 2) return;
    let met = 0;
    for (const from of places) {
      for (const to of places) {
        const usual = findRoute(from, to);
        const long = routeLength(usual);
        const today = findRoute(from, to, streetsNow([item]));
        if (long < 300 || long > 1300 || ![...steps(usual), ...steps(today)].some((road) => shut.has(road) || slow.has(road) || portals.has(road))) continue;
        met += 1;
        const { ways } = waysBetween(from, to, [item]);
        for (const way of ways) for (const road of steps(way.route)) expect(shut).not.toContain(road);
        const best = Math.min(...ways.map((way) => way.minutes));
        // Anything longer than this and the day puts it somewhere else instead.
        if (minutesFor(today, []) - minutesFor(usual, []) <= LONGEST_DIVERSION) expect(best - minutesFor(usual, [])).toBeLessThan(LONGEST_DIVERSION + 5);
      }
    }
    expect(met, 'somebody runs into it').toBeGreaterThan(1);
  });
});

const portals = sites.filter(([, { trouble }]) => trouble.portals.size > 0);

describe.each(portals)('the portal at %s', (_, { condition, item, trouble }) => {
  const id = condition.city;
  const city = cityOf(id);
  const [open] = [...trouble.portals] as [RoadId];
  const trips = placesIn(id).flatMap((from) => placesIn(id).map((to) => [from, to] as const));

  it('is one of the city’s, with an end where each of its signs is', () => {
    const [a, b] = open.split(' ').map(Number) as [NodeId, NodeId];
    expect(city.road(a, b).road.portal).toBe(true);
    const signs = [condition.sites?.[item.site]?.at, condition.sites?.[item.site]?.out] as [readonly [number, number], readonly [number, number]];
    for (const [x, y] of signs) expect(Math.min(...[a, b].map((end) => Math.hypot(city.node(end).x - x, city.node(end).y - y)))).toBeLessThan(5);
  });

  it('gets you there sooner, and is only there when it’s there', () => {
    let taken = 0;
    for (const [from, to] of trips) {
      const [usual, today] = [findRoute(from, to), findRoute(from, to, streetsNow([item]))];
      for (const road of steps(usual)) expect(road).not.toBe(open);
      if (!steps(today).includes(open)) expect(today).toEqual(usual);
      else if (minutesFor(usual, []) - minutesFor(today, [item]) > 1) taken += 1;
    }
    expect(taken / trips.length).toBeGreaterThan(0.04);
  });

  it('is never somewhere that you get out of halfway', () => {
    const [from, to] = trips.find((trip) => steps(findRoute(...trip, streetsNow([item]))).includes(open)) as [NodeId, NodeId];
    const route = findRoute(from, to, streetsNow([item]));
    expect(wayInto(item, route)).toBeDefined();
    expect(city.joins(route)).toBe(true);
    expect(new Set(route).size).toBe(route.length);
    // Nobody drives the bit in between, so the line behind the car's in two pieces.
    const pieces = driven(route, 1);
    expect(pieces).toHaveLength(2);
    expect(pieces.flat().map(({ x, y }) => [Math.round(x), Math.round(y)])).toEqual(route.map((node) => [Math.round(city.node(node).x), Math.round(city.node(node).y)]));
  });
});
