import type { Ending, MissReason } from '../game/types.ts';

/**
 * The local paper. Headlines live next to what they're about: `news` on every outcome, condition
 * and driver, and `press` on every encounter and appointment. This is everything else on the page.
 */

export const PAPER = 'The Daily Detour';

export const MOTTO = 'We get there in the end';

/** What the photo has on the left when there wasn't anything there. */
export const NO_TAXI = 'No taxi';

/** For the caption. You weren't at the thing you missed, so what were you doing? */
export const ELSEWHERE: Record<MissReason, string> = {
  late: 'was in traffic',
  noRide: 'was on the pavement',
  skipped: 'had given up',
  broke: 'was short of change',
};

/** The same, for people who read past the photo. {place} and {time} are where you were due, and when. */
export const DUE: Record<MissReason | 'onTime', string> = {
  late: 'Due at {place} at {time}. Arrived {arrived}.',
  noRide: 'Due at {place} at {time}. No taxi would have them.',
  skipped: 'Due at {place} at {time}. Thought better of it.',
  broke: 'Due at {place} at {time}. Couldn’t afford to go.',
  onTime: 'Due at {place} at {time}. Was there. Nobody can explain it.',
};

/** After that, when everything went wrong on the way to one of them. {Count} is a word, up to nine. */
export const SHAMBLES = '{Count} things went wrong on the way.';

/** For a driver who kept causing trouble. {count} is how much of it, and the first will do for any amount. */
export const TROUBLE: readonly string[] = ['Trouble follows {driver}', '{Count} incidents, all {driver}', 'Same driver, {count} incidents'];

/** For going home with a lot more than they left with, which looks bad whatever they did. */
export const PROFIT = {
  section: 'Business',
  news: ['Money found on passenger', 'Passenger comes home richer', 'Passenger’s wallet closes with effort'],
  says: 'Left home with ƒ{start}. Came back with ƒ{end}. The sums have been checked twice.',
} as const;

export const NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'] as const;

/** How the day finished, in the way of a football result. */
export const FINAL_SCORE: Record<Ending, string> = {
  complete: 'Full time',
  late: 'Called off',
  broke: 'Abandoned',
};

/** There's always something going on in Meterborough. These fill the page on a quiet day. */
export const FILLERS: readonly { section: string; news: string }[] = [
  { section: 'Council', news: 'Pothole to become listed building' },
  { section: 'Property', news: 'Bench to let' },
  { section: 'Wildlife', news: 'Pigeon spoken to' },
  { section: 'Travel', news: 'Road reopens, closes' },
  { section: 'People', news: 'Man, 43, now 44' },
  { section: 'Business', news: 'Shop opens, looks round, shuts' },
  { section: 'Lost property', news: 'Glove found, other glove lost' },
  { section: 'Courts', news: 'Judge finds glasses' },
  { section: 'Sport', news: 'Town third in two-horse race' },
  { section: 'Weather', news: 'Weather again tomorrow' },
  { section: 'Motoring', news: 'Car park full of cars' },
  { section: 'Letters', news: 'Reader writes in, wants to stop' },
  { section: 'Science', news: 'Scientists fairly sure' },
  { section: 'Schools', news: 'Dog cleared over homework' },
  { section: 'Health', news: 'Nap declared a success' },
  { section: 'Corrections', news: 'Yesterday’s paper was Monday’s' },
];

/** The app takes out an advert. The name on it comes from the logo, so it's whatever the game's called. */
export const ADS: readonly string[] = [
  'Five stars, across several drivers.',
  'Nearly everyone gets there.',
  'Somewhere to be? Roughly when?',
  'Get in. It’s probably fine.',
  'All of our taxis have doors.',
];
