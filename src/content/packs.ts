import type { DriverId } from '../game/types.ts';

/**
 * Drivers who go together, shown under everybody else on the home screen. It's only a way of showing them: it changes
 * nothing about when they turn up or how they drive.
 *
 * A full pack of eight goes 1, 1, 2, 2, 3, 3, 4 and 5 stars. A place with nobody in it yet is shown as to be released, and
 * isn't counted until there's somebody. To release one, add their id.
 */
export interface Pack {
  id: string;
  name: string;
  /** How many there'll be. */
  places: number;
  drivers: readonly DriverId[];
}

export const PACKS: readonly Pack[] = [
  { id: 'scifi', name: 'Sci-fi pack', places: 8, drivers: ['mariner', 'flockhart', 'driverGuy', 'una', 'wally', 'anthropomorph', 'anita', 'queen'] },
  { id: 'movie', name: 'Movie pack', places: 8, drivers: ['val', 'shelley', 'colin', 'ruby', 'dash', 'hush', 'gloria', 'dennis'] },
];

export const PACKED: ReadonlySet<DriverId> = new Set(PACKS.flatMap(({ drivers }) => drivers));
