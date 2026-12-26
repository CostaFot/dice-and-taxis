import type { DriverId } from '../game/types.ts';

/**
 * Drivers who go together, shown under everybody else on the home screen. It's only a way of showing them: it changes
 * nothing about when they turn up or how they drive.
 *
 * A pack has `PACK_PLACES` places: one for each number of stars, and a second for one star or two. A place with nobody in it yet is shown as to be
 * released, and isn't counted until there's somebody. To release one, add their id.
 */
export interface Pack {
  id: string;
  name: string;
  drivers: readonly DriverId[];
}

export const PACK_PLACES = 6;

export const PACKS: readonly Pack[] = [
  { id: 'scifi', name: 'Sci-fi pack', drivers: ['mariner', 'flockhart', 'driverGuy', 'una'] },
  { id: 'movie', name: 'Movie pack', drivers: ['val', 'shelley', 'colin', 'ruby', 'dash', 'hush'] },
];

export const PACKED: ReadonlySet<DriverId> = new Set(PACKS.flatMap(({ drivers }) => drivers));
