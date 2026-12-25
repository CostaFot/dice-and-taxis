import { Emblem } from '../art/icons.tsx';
import { CITIES } from '../content/cities.ts';
import type { CityId } from '../game/types.ts';
import { Named } from './Named.tsx';

interface CityEmblemProps {
  id: CityId;
  size?: number;
  /** What it comes to, for anybody who can't see it. */
  says: string;
}

/** A city's emblem, for wherever its name isn't written next to it. */
export const CityEmblem = ({ id, size, says }: CityEmblemProps) => (
  <Named className="city-emblem" says={says} name={CITIES[id].name}>
    <Emblem id={id} size={size} />
  </Named>
);
