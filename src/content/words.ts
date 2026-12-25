import type { Likely } from '../game/likely.ts';
import type { Band } from '../game/types.ts';

/** The app's own voice: polite, corporate, and no help at all. */

/** The only words for a chance. */
export const CHANCES: Record<Likely, string> = { high: 'High chance', even: 'Even chance', low: 'Low chance' };

/** The only words for how a roll went. What they look like is a `Result`, in parts.tsx. */
export const RESULTS: Record<Band, string> = { disaster: 'Disaster', rough: 'Rough', fine: 'Fine', brilliant: 'Brilliant' };
/** And for when there wasn't one: something certain, or somebody cancelling. */
export const NO_ROLL = 'No roll';

export const SURGE_REASONS = [
  'because of light drizzle in another city',
  'because you checked twice',
  'because somebody said “quiet today” out loud',
  'because of a big match. We don’t know which',
  'because we can see how late you are',
  'because a driver’s boiler has gone',
  'because it’s a day',
] as const;

export const SHIFT_CHANGE = [
  'Shift change. Everyone’s been swapped for someone else.',
  'Shift change. These are the new ones.',
  'Shift change. We’re sorry about some of these.',
] as const;

export const REFRESHED = [
  'Refreshed. Different people, same city.',
  'Refreshed. We asked them to look keen.',
  'Refreshed. This is everyone.',
] as const;
