import { DRIVERS } from '../content/drivers.ts';
import { BOOT } from './boot.ts';
import { HORNS, says } from './cast.ts';
import { FORM_SOUNDS, MOVE_SOUNDS } from './changes.ts';
import { EFFECTS } from './effects.ts';
import type { Sound } from './kit.ts';
import { GOT_THERE, WON } from './march.ts';
import { taster } from './music.ts';
import { NEWS_SOUNDS } from './news.ts';
import { SCENE_SOUNDS, surprise } from './scenes.ts';
import { SONG_SOUNDS, WHOLE_SONGS } from './singing.ts';
import { LATE, LOUNGE, RADIO, type Tune } from './tunes.ts';

const under = (folder: string, sounds: Record<string, Sound>): Record<string, Sound> =>
  Object.fromEntries(Object.entries(sounds).map(([id, sound]) => [`${folder}/${id}`, sound]));

const each = <T>(things: Record<string, T>, make: (thing: T) => Sound): Record<string, Sound> => Object.fromEntries(Object.entries(things).map(([id, thing]) => [id, make(thing)]));

/** Every sound there is, by name. For the soundboard and the checks. */
export const SOUNDS: Record<string, Sound> = {
  ...under('app', EFFECTS),
  ...under('boot', BOOT),
  ...under('scene', { ...SCENE_SOUNDS, surprise }),
  ...under('news', NEWS_SOUNDS),
  ...under('horn', HORNS),
  ...under('form', FORM_SOUNDS),
  ...under('move', MOVE_SOUNDS),
  ...under('song', SONG_SOUNDS),
  ...under('whole', WHOLE_SONGS),
  ...under('voice', Object.fromEntries(DRIVERS.map((driver) => [driver.id, (k, t) => says(k, t, driver.id, driver.quote)]))),
  ...under('music', { lounge: taster(LOUNGE, 20), late: taster(LATE, 12, 1.4), won: taster(WON, 20), gotThere: taster(GOT_THERE, 20), ...each(RADIO, (tune: Tune) => taster(tune, 16)) }),
};
