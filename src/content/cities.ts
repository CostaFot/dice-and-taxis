import type { Plan } from '../game/city.ts';
import type { CityId, LandmarkId } from '../game/types.ts';
import { APPOINTMENTS } from './appointments.ts';
import { ELDRITCH } from './eldritch/map.ts';
import { FANTASY } from './fantasy/map.ts';
import { FUTURE } from './future/map.ts';
import { NORMAL } from './normal/map.ts';

/** The streets of every city. */
export const PLANS: Record<CityId, Plan> = { normal: NORMAL, future: FUTURE, fantasy: FANTASY, eldritch: ELDRITCH };

/** What it says on a city's card, when you're choosing one. */
interface Card {
  name: string;
  line: string;
  /** The part of the map to show, by the middle of it. */
  middle: readonly [x: number, y: number];
  /** What stands along the bottom of it, how far across, and how big. */
  skyline: readonly (readonly [landmark: LandmarkId, at: number, size?: number])[];
}

export const CITIES: Record<CityId, Card> = {
  normal: {
    name: 'Normal City',
    line: 'Same old city. New ways to get stuck.',
    middle: [560, 520],
    skyline: [['cinema', 44], ['clocktower', 112], ['pigeons', 176], ['docks', 246]],
  },
  future: {
    name: 'Future City',
    line: 'The future is here. It has blocked the road.',
    middle: [600, 560],
    skyline: [['stack', 42], ['eye', 112], ['omnicorp', 176], ['tribunal', 244]],
  },
  fantasy: {
    name: 'Fantasy City',
    line: 'Here be dragons. Also roadworks.',
    middle: [560, 520],
    skyline: [['college', 44], ['taxOffice', 116], ['mayor', 184], ['tankard', 252]],
  },
  eldritch: {
    name: 'Eldritch City',
    line: 'It shouldn’t be here. It has planning permission.',
    middle: [600, 560],
    skyline: [['library', 44], ['lighthouse', 112], ['cathedral', 180], ['foldedHouse', 252]],
  },
};

/** The ones there's anything to do in. */
export const OPEN = (Object.keys(CITIES) as CityId[]).filter((id) => APPOINTMENTS.some(({ city = 'normal' }) => city === id));

/** How hard each one is, out of as many stars as there are cities. It goes with `CITY_TIGHTER` in `tuning.ts`. */
export const DIFFICULTY: Record<CityId, number> = { normal: 1, future: 2, fantasy: 3, eldritch: 4 };
