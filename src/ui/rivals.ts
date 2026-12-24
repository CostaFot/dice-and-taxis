import { useEffect, useState } from 'react';
import { PRESSES } from '../content/papers/index.ts';
import type { Press } from '../game/edition.ts';
import type { CityId } from '../game/types.ts';
import type { Edition } from './Edition.tsx';

/** Both of a city's papers, and what they're printed on. */
export interface Rivals {
  Edition: typeof Edition;
  press: Press;
}

const here = new Map<CityId, Rivals>();
const coming = new Map<CityId, Promise<Rivals>>();

/** Sends for a city's papers. They come in pieces of their own, so it's best done before anybody wants to read them. */
export function sendFor(city: CityId): Promise<Rivals> {
  const already = coming.get(city);
  if (already) return already;
  const sent = Promise.all([import('./Edition.tsx'), PRESSES[city]()]).then(([{ Edition, typeFor }, press]) => {
    typeFor(city).catch(() => {});
    const rivals = { Edition, press };
    here.set(city, rivals);
    return rivals;
  });
  coming.set(city, sent);
  // So that somebody who was in a tunnel can ask again.
  sent.catch(() => coming.delete(city));
  return sent;
}

/** Nobody waits longer than this for a paper, in milliseconds. There's always the Detour. */
const PATIENCE = 2500;

/** A city's papers once they're here, and null if they aren't coming. */
export function useRivals(city: CityId | null): Rivals | 'coming' | null {
  const [rivals, setRivals] = useState<Rivals | 'coming' | null>(() => city && (here.get(city) ?? 'coming'));
  useEffect(() => {
    if (!city) return;
    const settle = (found: Rivals | null) => setRivals((was) => (was === 'coming' ? found : was));
    const late = setTimeout(settle, PATIENCE, null);
    sendFor(city).then(settle, () => settle(null));
    return () => clearTimeout(late);
  }, [city]);
  return rivals;
}
