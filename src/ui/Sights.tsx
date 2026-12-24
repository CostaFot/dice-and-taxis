import { useEffect, useRef, useState } from 'react';
import { cityOf, type Landmark, type Point } from '../game/city.ts';
import type { CityId, LandmarkId, Notice } from '../game/types.ts';

/** Map units from the car to something worth pointing out. */
const NOTICED = 80;
/** Seconds it's up for, and how many of those count as having read it. */
const UP = 6;
const READ = 3.5;
/** And how many a notice gets to itself, because they go in the same place. `.toast` in app.css. */
const NEWS = 3.6;

/** What's been pointed out already. It's the same joke the second time. */
const seen = new Set<LandmarkId>();

/** The landmark you're driving past, the first time you do, or whichever one's been asked about. */
export function useSight(city: CityId, car: Point | null, notice: Notice | null): [sight: Landmark | null, show: (landmark: Landmark) => void] {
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

  // Something's happened, which matters more than a building does. It'll still be there afterwards.
  const news = notice?.id;
  const quiet = useRef(0);
  useEffect(() => {
    if (news === undefined) return;
    quiet.current = performance.now() + NEWS * 1000;
    down();
    setSight(null);
  }, [news]);

  const past = car && !sight && performance.now() > quiet.current ? cityOf(city).plan.landmarks.find(({ id, at: [x, y] }) => !seen.has(id) && Math.hypot(x - car.x, y - car.y) < NOTICED) : undefined;
  useEffect(() => {
    if (past) show(past);
  }, [past]);
  useEffect(() => down, []);
  return [sight, show];
}

/** It's standing right there on the map, so this only has to say what it is. */
export const Sight = ({ of: { id, name, line } }: { of: Landmark }) => (
  <p key={id} className="sight" role="status">
    <strong>{name}.</strong> {line}
  </p>
);
