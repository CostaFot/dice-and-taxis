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

/* What the day's got in it, on the home screen. */

/** One for each of the short days somebody new starts with. The first is the first thing anybody ever reads here, so it has to get them into a taxi. */
export const SHORT_DAYS = [
  'You’ve got 2 appointments today, no car and not much time. Get a taxi.',
  '2 appointments again. We’re starting you off gently.',
  'Only 2 appointments today. Tomorrow there are 5, so enjoy this.',
] as const;

/** One for each full day after that, in this order and then round again. They start out dry and lose their nerve. Every one of them says how many appointments there are. */
export const EVERY_DAY = [
  '5 appointments today. You did this to yourself.',
  'You booked 5 things again. Maybe learn to say no?',
  'Five places to be. One day to get there.',
  'There’s a whole week to choose from, and you put all 5 appointments on today.',
  'Only 5 things to do before the day is over. No pressure.',
  'You can rest tomorrow. Today you’ve got 5 appointments.',
  'Another day, 5 appointments to get to, and you’re sitting here reading this sentence.',
  'A sensible person books one appointment a day. You booked 5.',
  'You’ve got 5 appointments today, and you aren’t late for any of them yet. Enjoy it while it lasts.',
  'You’ve prepared for none of today’s 5 appointments. Turning up on time would be a start.',
  'We counted today’s appointments again, in case there were only 4. There are 5.',
  '5 appointments today, and the first one’s soon. Oh no. It’s really soon.',
  '5 appointments and only one of you. Get a taxi. Any taxi.',
] as const;

/** Before they've said how long the day is, once there's a choice. So none of these has a number in it. */
export const UNDECIDED = [
  'You said yes to things today. No car, as usual.',
  'People are expecting you. We won’t say how many yet.',
  'You’ve got places to be. How many is your business.',
  'Your diary has things in it. It’s being vague about how many.',
  'Another day, and somebody’s waiting for you somewhere.',
] as const;

/** A short day that's under way, before anything's happened on it. */
export const QUICK_DAYS = [
  '2 appointments today: a morning one and a night one. The rest is yours.',
  'Just 2 appointments today. You must be in a hurry.',
] as const;

/** What comes after “2 down, 3 to go.”, going by how many are down. Nobody hears it once they've missed one. */
export const GOING_WELL = ['', 'Don’t get comfortable.', 'Good luck.', 'Don’t tell anybody it’s going well.', 'We didn’t think we’d get to say that.'] as const;

/** After the last one, for somebody who left before they'd seen the end. */
export const DAY_DONE = 'Come and see how you did.';
