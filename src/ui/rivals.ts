import { useEffect, useState } from 'react';
import { PRESSES } from '../content/papers/index.ts';
import type { Press } from '../game/edition.ts';
import type { CityId } from '../game/types.ts';
import type { Comments } from './Comments.tsx';

/** What both of a city's papers have to say, and how it looks on the page. */
export interface Rivals {
  Comments: typeof Comments;
  press: Press;
}

const here = new Map<CityId, Rivals>();
const coming = new Map<CityId, Promise<Rivals>>();

/** Asks a city's papers. What they say comes in a piece of its own, so it's best done before anybody wants to read it. */
export function sendFor(city: CityId): Promise<Rivals> {
  const already = coming.get(city);
  if (already) return already;
  const sent = Promise.all([import('./Comments.tsx'), PRESSES[city]()]).then(([{ Comments, typeFor }, press]) => {
    typeFor(city).catch(() => {});
    const rivals = { Comments, press };
    here.set(city, rivals);
    return rivals;
  });
  coming.set(city, sent);
  // So that somebody who was in a tunnel can ask again.
  sent.catch(() => coming.delete(city));
  return sent;
}

/** Nobody waits longer than this for them, in milliseconds. The Detour can do without. */
const PATIENCE = 2500;

/** What a city's papers say once it's here, and null if it isn't coming. */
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
