import { DOSSIERS } from '../content/dossiers.ts';
import { driver } from '../content/drivers.ts';
import { FAMILIAR } from './tuning.ts';
import type { Driver, DriverId, Run, TraitId } from './types.ts';

/**
 * How well the player knows each driver, which is how many journeys they've finished together and
 * nothing else. It only ever brings things out: nobody drives any better, or charges any less, for
 * somebody they know.
 */

/** Late still counts. A cancellation doesn't, and neither does being left by the side of the road. */
export const tripsWith = (run: Run, id: DriverId): number =>
  (run.trips?.[id] ?? 0) + run.results.filter((result) => result.review?.driver === id).length;

export const knowsTalent = (run: Run, id: DriverId): boolean => driver(id).talent !== undefined && tripsWith(run, id) >= FAMILIAR.talent;

/** The traits the player's seen or been told about. The rules use `traitsOf`, which is all of them. */
export const knownTraits = (run: Run, d: Driver): TraitId[] => [
  ...d.traits,
  ...(run.known.includes(d.id) ? [d.hidden] : []),
  ...(d.talent && knowsTalent(run, d.id) ? [d.talent] : []),
];

export interface Out {
  /** How many of their facts have come out, from the first. */
  facts: number;
  talent: boolean;
  /** Everything that's out, counted, so that whatever's new is easy to tell. */
  all: number;
}

/** What's come out about somebody after this many journeys. */
export function outAfter(id: DriverId, trips: number): Out {
  const dossier = DOSSIERS[id];
  const facts = Math.min(dossier?.facts.length ?? 0, FAMILIAR.facts.filter((needed) => trips >= needed).length);
  const talent = dossier?.talent !== undefined && driver(id).talent !== undefined && trips >= FAMILIAR.talent;
  return { facts, talent, all: facts + (talent ? 1 : 0) };
}

/** Whether there's anything at all left to find out. Everybody's hiding a trait to begin with. */
export const isOpenBook = (id: DriverId, trips: number): boolean => {
  const dossier = DOSSIERS[id];
  const { facts, talent } = outAfter(id, trips);
  return trips > 0 && facts === (dossier?.facts.length ?? 0) && (talent || !dossier?.talent);
};
