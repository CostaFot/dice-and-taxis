import { useEffect, useRef, useState } from 'react';
import type { Light } from '../art/backdrops.tsx';
import { LANDMARKS } from '../art/landmarks.tsx';
import { cityOf, type Landmark, type Point } from '../game/city.ts';
import type { CityId, LandmarkId } from '../game/types.ts';

/** Map units from the car to something worth pointing out. */
const NOTICED = 80;
/** Seconds it's up for, and how many of those count as having read it. */
const UP = 6;
const READ = 3.5;

/** What's been pointed out already. It's the same joke the second time. */
const seen = new Set<LandmarkId>();

/** The landmark you're driving past, the first time you do, or whichever one's been asked about. */
export function useSight(city: CityId, car: Point | null): [sight: Landmark | null, show: (landmark: Landmark) => void] {
  const [sight, setSight] = useState<Landmark | null>(null);
  const up = useRef<{ id: LandmarkId; since: number; timer: ReturnType<typeof setTimeout> }>(undefined);

  const down = () => {
    if (!up.current) return;
    clearTimeout(up.current.timer);
    // Somebody got out in front of the car before you'd finished.
    if (performance.now() - up.current.since < READ * 1000) seen.delete(up.current.id);
    up.current = undefined;
  };
  const show = (landmark: Landmark) => {
    down();
    seen.add(landmark.id);
    const timer = setTimeout(() => {
      down();
      setSight(null);
    }, UP * 1000);
    up.current = { id: landmark.id, since: performance.now(), timer };
    setSight(landmark);
  };

  const past = car && !sight ? cityOf(city).plan.landmarks.find(({ id, at: [x, y] }) => !seen.has(id) && Math.hypot(x - car.x, y - car.y) < NOTICED) : undefined;
  useEffect(() => {
    if (past) show(past);
  }, [past]);
  useEffect(() => down, []);
  return [sight, show];
}

export const Sight = ({ of: { id, name, line }, city, light }: { of: Landmark; city: CityId; light: Light }) => (
  <p key={id} className="sight" role="status">
    <span className={`map-${city} map-${light}`} aria-hidden="true">
      <svg viewBox="-44 -88 88 92" width={44} height={46}>
        {LANDMARKS[id]()}
      </svg>
    </span>
    <span>
      <strong>{name}.</strong> {line}
    </span>
  </p>
);
