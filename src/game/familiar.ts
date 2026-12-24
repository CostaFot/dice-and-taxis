import { DOSSIERS } from '../content/dossiers.ts';
import { driver } from '../content/drivers.ts';
import { TRAITS } from '../content/traits.ts';
import type { Save } from './progress.ts';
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

/** The same, whether or not there's a day going on. */
export const tripsSoFar = (save: Save, run: Run | null, id: DriverId): number => (run ? tripsWith(run, id) : (save.history[id]?.trips ?? 0));

export const knowsTalent = (run: Run, id: DriverId): boolean => driver(id).talent !== undefined && tripsWith(run, id) >= FAMILIAR.talent;

/** Every trait a driver has, whether or not anybody's found out about it. The rules always know. */
export const traitIdsOf = (d: Driver): TraitId[] => [...d.traits, d.hidden, ...(d.talent ? [d.talent] : [])];

/** The ones the player's seen or been told about. */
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

export interface Slip {
  id: DriverId;
  title: string;
  text: string;
  says: string;
  /** Which trait it was, when what came out is what they're good at. */
  talent: TraitId | null;
}

/** What came out on the journey that's just finished, if anything did. It's never more than one thing. */
export function slipIn(run: Run): Slip | null {
  const id = run.results.at(-1)?.review?.driver;
  const dossier = id && DOSSIERS[id];
  if (!id || !dossier) return null;
  const trips = tripsWith(run, id);
  const before = outAfter(id, trips - 1);
  const now = outAfter(id, trips);
  if (now.all === before.all) return null;
  const { talent } = driver(id);
  if (now.talent && !before.talent && dossier.talent && talent) return { id, title: TRAITS[talent].name, ...dossier.talent, talent };
  const fact = dossier.facts[now.facts - 1];
  return fact ? { id, ...fact, talent: null } : null;
}

/** Whether something's come out that they haven't looked at yet. */
export const hasNews = (save: Save, run: Run | null, id: DriverId): boolean => outAfter(id, tripsSoFar(save, run, id)).all > (save.read[id] ?? 0);

/** Whether there's anything at all left to find out. Everybody's hiding a trait to begin with. */
export const isOpenBook = (id: DriverId, trips: number): boolean => {
  const dossier = DOSSIERS[id];
  const { facts, talent } = outAfter(id, trips);
  return trips > 0 && facts === (dossier?.facts.length ?? 0) && (talent || !dossier?.talent);
};
