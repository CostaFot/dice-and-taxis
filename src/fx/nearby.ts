import { inside, WIDTHS } from '../art/buildings.ts';
import { type City, offLine, type Point } from '../game/city.ts';
import type { CityId } from '../game/types.ts';
import type { BurstId } from './bursts.ts';

/** What a bit of the map does when somebody taps it. It's only the city noticing, and nothing comes of it. */

export type Ground = 'water' | 'park' | 'road' | 'built';

/** What's under this spot. */
export function groundAt(city: City, p: Point): Ground {
  const { plan, river, sea, roads } = city;
  if (roads.some(({ a, b, kind, tunnel }) => kind !== 'ferry' && !tunnel && offLine(p, city.node(a), city.node(b)) < WIDTHS[city.id][kind] / 2)) return 'road';
  if (river.some((from, i) => i > 0 && offLine(p, river[i - 1] as Point, from) < plan.riverWidth / 2) || (sea.length > 0 && inside(p, sea))) return 'water';
  return plan.parks.some((park) => ((p.x - park.x) / park.rx) ** 2 + ((p.y - park.y) / park.ry) ** 2 < 1) ? 'park' : 'built';
}

/** Anywhere, and then what only one city's got. */
const ANSWERS: Record<Ground, readonly BurstId[]> = {
  water: ['splash', 'duck'],
  park: ['leaves', 'bird'],
  road: ['dust', 'bird'],
  built: ['windows', 'bird', 'litter'],
};
const LOCAL: Partial<Record<CityId, Partial<Record<Ground, readonly BurstId[]>>>> = {
  normal: { road: ['shopper'], built: ['shopper'] },
  future: { road: ['suit'], built: ['suit'] },
  fantasy: { water: ['frog'], park: ['frog'], road: ['townie'], built: ['townie'] },
  eldritch: { water: ['lowTider'], park: ['robed'], road: ['robed'], built: ['robed', 'door'] },
};

export function answersAt(city: City, p: Point): readonly BurstId[] {
  const ground = groundAt(city, p);
  return [...ANSWERS[ground], ...(LOCAL[city.id]?.[ground] ?? [])];
}
