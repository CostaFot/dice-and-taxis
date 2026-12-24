import type { CityId } from '../game/types.ts';
import { type BackdropId, BACKDROPS, type Backdrops } from './backdrops.tsx';
import { FUTURE_BACKDROPS } from './future/backdrops.tsx';

const VIEWS: Record<CityId, Backdrops> = { normal: BACKDROPS, future: FUTURE_BACKDROPS, fantasy: BACKDROPS };

/** What's outside the windscreen here. */
export const backdropOf = (city: CityId, back: BackdropId) => VIEWS[city][back];
