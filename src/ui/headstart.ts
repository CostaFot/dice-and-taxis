import { useEffect } from 'react';
import { buildSome } from '../art/buildings.ts';
import { drawn } from '../art/CityMap.tsx';
import { OPEN } from '../content/cities.ts';
import { cityOf } from '../game/city.ts';
import { open } from './store.ts';

/** Not every browser says when it's got nothing to do. The ones that don't get asked for a little at a time. */
const later = (work: (left: () => number) => void): (() => void) => {
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback((idle) => work(() => idle.timeRemaining()), { timeout: 1000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(work, 40, () => 0);
  return () => clearTimeout(id);
};
/** Milliseconds that have to be left before it's worth starting on something else. */
const ENOUGH = 4;

/**
 * Works out where all the roads and houses go while nobody's waiting for them. The first time a city's drawn it needs
 * all of that at once, and “Which city?” draws every city there is.
 */
export function useHeadStart(): void {
  useEffect(() => {
    // Wherever they could go today, and then whatever they haven't got to yet.
    const cities = new Set([...open(), ...OPEN]);
    const jobs = [...cities].flatMap((id) => [() => Boolean(cityOf(id)), () => Boolean(drawn(id)), () => buildSome(cityOf(id))]);
    let stop: () => void;
    const work = (left: () => number) => {
      do if (jobs[0]?.()) jobs.shift();
      while (jobs.length > 0 && left() > ENOUGH);
      if (jobs.length > 0) stop = later(work);
    };
    stop = later(work);
    return () => stop();
  }, []);
}
