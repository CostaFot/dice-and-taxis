import type { Plan } from '../game/city.ts';
import type { CityId } from '../game/types.ts';
import { FANTASY } from './fantasy/map.ts';
import { FUTURE } from './future/map.ts';
import { NORMAL } from './normal/map.ts';

/** The streets of every city. */
export const PLANS: Record<CityId, Plan> = { normal: NORMAL, future: FUTURE, fantasy: FANTASY };
