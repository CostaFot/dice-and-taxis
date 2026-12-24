import type { CityId } from '../game/types.ts';
import { type BackdropId, BACKDROPS, type Backdrops } from './backdrops.tsx';
import { ELDRITCH_BACKDROPS } from './eldritch/backdrops.tsx';
import { FANTASY_BACKDROPS } from './fantasy/backdrops.tsx';
import { FUTURE_BACKDROPS } from './future/backdrops.tsx';

const VIEWS: Record<CityId, Backdrops> = { normal: BACKDROPS, future: FUTURE_BACKDROPS, fantasy: FANTASY_BACKDROPS, eldritch: ELDRITCH_BACKDROPS };

/** What's outside the windscreen here. */
export const backdropOf = (city: CityId, back: BackdropId) => VIEWS[city][back];
