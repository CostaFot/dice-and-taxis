import type { Driver, DriverId } from '../game/types.ts';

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

/**
 * The ones everybody starts with, shown above the rest on the home screen. Nobody else in Normal City turns up until
 * `OPENS_AT.everyone` (“Regulars” in docs/decisions.md).
 */
export const REGULARS: readonly DriverId[] = ['barry', 'cabby', 'voss', 'doris', 'handbrake', 'steve', 'vesper', 'norman', 'tiny', 'kev', 'dunmores', 'bernadette'];

const regulars: ReadonlySet<DriverId> = new Set(REGULARS);

/** Whether a beginner has to wait for them. Somebody who only works in another city comes with it. */
export const heldBack = ({ id, city }: Pick<Driver, 'id' | 'city'>): boolean => !regulars.has(id) && (!city || city === 'normal');
