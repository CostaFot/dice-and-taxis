import type { CityId, DistrictId, Perk, PerkId } from '../game/types.ts';
import { DISTRICTS_IN } from './districts.ts';

/** A bonus in every district of one city, and so nowhere else. */
const allOver = (city: CityId): Partial<Record<DistrictId, number>> => Object.fromEntries(DISTRICTS_IN[city].map(({ id }) => [id, 1]));

/**
 * Permanent. Offered three at a time when the player's loyalty level goes up. The ones with titles
 * change what's worth doing: which driver, which way, and whether it going wrong is so bad.
 */
const list: Perk[] = [
  {
    id: 'savings',
    name: 'Rainy day fund',
    blurb: 'Start every day with ƒ10 more.',
    ranks: 5,
    fromLevel: 1,
  },
  {
    id: 'backseat',
    name: 'Backseat driver',
    blurb: 'Shout directions to roll an encounter’s dice again.',
    ranks: 1,
    fromLevel: 1,
    unlocks: 'backseat',
  },
  {
    id: 'voucher',
    name: 'Voucher',
    blurb: 'Takes a third off a driver’s price.',
    ranks: 1,
    fromLevel: 1,
    unlocks: 'voucher',
  },
  {
    id: 'letter',
    name: 'A strongly worded letter',
    ranks: 3,
    fromLevel: 1,
    titles: [
      {
        name: 'Disappointed',
        blurb: 'ƒ5 every time it goes badly or a driver cancels. You write a letter.',
        tips: { bad: 5, label: 'Compensation' },
      },
      {
        name: 'Very disappointed',
        blurb: 'ƒ10 every time it goes badly or a driver cancels. You use capitals.',
        tips: { bad: 10, label: 'Compensation' },
      },
      {
        name: 'Copying in a solicitor',
        blurb: 'ƒ15 every time it goes badly or a driver cancels. The solicitor’s got your handwriting.',
        tips: { bad: 15, label: 'Compensation' },
      },
    ],
  },
  {
    id: 'early',
    name: 'Leave earlier',
    blurb: 'One more minute before every deadline.',
    ranks: 3,
    fromLevel: 1,
  },
  {
    id: 'godfather',
    name: 'The Godfather',
    ranks: 3,
    fromLevel: 2,
    titles: [
      { name: 'Associate', blurb: 'Adds 1 to rolls with criminals. You know somebody who knows somebody.', mods: { crime: 1 } },
      { name: 'Made Man', blurb: 'Adds 2 to rolls with criminals. You know somebody.', mods: { crime: 2 } },
      { name: 'The Boss', blurb: 'Adds 3 to rolls with criminals. You’re somebody.', mods: { crime: 3 } },
    ],
  },
  {
    id: 'earlyBird',
    name: 'Early bird',
    ranks: 3,
    fromLevel: 2,
    titles: [
      { name: 'Punctual', blurb: 'ƒ5 for every 5 minutes you’re early. Somebody notices.', early: { every: 5, pays: 5 } },
      { name: 'Keen', blurb: 'ƒ5 for every 3 minutes you’re early. They give you a key.', early: { every: 3, pays: 5 } },
      { name: 'Suspiciously keen', blurb: 'ƒ5 for every 2 minutes you’re early. They’d like the key back.', early: { every: 2, pays: 5 } },
    ],
  },
  {
    id: 'airplane',
    name: 'Airplane mode',
    blurb: 'Stops the clock for 10 seconds while you choose.',
    ranks: 1,
    fromLevel: 2,
    unlocks: 'airplane',
  },
  {
    id: 'refresher',
    name: 'Pull to refresh',
    blurb: 'The first refresh of each trip is free.',
    ranks: 1,
    fromLevel: 2,
  },
  {
    id: 'handshake',
    name: 'Firm handshake',
    blurb: 'Drivers are a little likelier to say yes.',
    ranks: 3,
    fromLevel: 2,
  },
  {
    id: 'insurance',
    name: 'Travel insurance',
    blurb: 'Get 30% of the fare back when you arrive late.',
    ranks: 2,
    fromLevel: 2,
  },
  {
    id: 'shameless',
    name: 'No shame',
    blurb: 'Abilities come back 15% sooner.',
    ranks: 3,
    fromLevel: 3,
  },
  {
    id: 'interest',
    name: 'Person of interest',
    ranks: 3,
    fromLevel: 3,
    titles: [
      { name: 'Bystander', blurb: 'Adds 1 to rolls about what’s going on in the city. You were only passing.', when: { event: 1 } },
      { name: 'Witness', blurb: 'Adds 2 to rolls about what’s going on in the city. You were only passing, twice.', when: { event: 2 } },
      { name: 'Suspect', blurb: 'Adds 3 to rolls about what’s going on in the city. You were there before it started.', when: { event: 3 } },
    ],
  },
  {
    id: 'weatherEye',
    name: 'Golf umbrella',
    ranks: 2,
    fromLevel: 2,
    titles: [
      { name: 'Prepared', blurb: 'Adds 1 to every roll when there’s weather. You’ve brought an umbrella.', when: { weather: 1 } },
      { name: 'Over-prepared', blurb: 'Adds 2 to every roll when there’s weather. Other people are under it with you.', when: { weather: 2 } },
    ],
  },
  // One for each city that isn't open from the start.
  {
    id: 'lanyard',
    name: 'Visitor’s lanyard',
    ranks: 1,
    fromLevel: 1,
    city: 'future',
    titles: [{ name: 'Visitor’s lanyard', blurb: 'Adds 1 to every roll in Future City. It doesn’t open anything.', places: allOver('future') }],
  },
  {
    id: 'guildCard',
    name: 'Guild membership',
    ranks: 1,
    fromLevel: 1,
    city: 'fantasy',
    titles: [{ name: 'Guild membership', blurb: 'Adds 1 to every roll in Fantasy City. Nobody’s said which guild.', places: allOver('fantasy') }],
  },
  {
    id: 'tideTable',
    name: 'Tide table',
    ranks: 1,
    fromLevel: 1,
    city: 'eldritch',
    titles: [{ name: 'Tide table', blurb: 'Adds 1 to every roll in Eldritch City. It’s for a different sea.', places: allOver('eldritch') }],
  },
  {
    id: 'priority',
    name: 'Priority member',
    blurb: 'See four drivers at once instead of three.',
    ranks: 1,
    fromLevel: 3,
  },
  {
    id: 'meter',
    name: 'Keep the meter running',
    blurb: 'When a ride’s over, pay ƒ10 to have that driver on your next list.',
    ranks: 1,
    fromLevel: 2,
  },
  // One from each city he's been met in, and that's all there is for him.
  {
    id: 'unofficialPen',
    name: 'Officially Unofficial Pen',
    ranks: 1,
    fromLevel: 1,
    after: 'normal',
    titles: [{ name: 'Officially Unofficial Pen', blurb: 'Adds 1 to rolls against Inspector Yesterday. It only writes in the margin.', when: { chased: 1 } }],
  },
  {
    id: 'filingDevice',
    name: 'Temporal Filing Device',
    ranks: 1,
    fromLevel: 1,
    after: 'future',
    titles: [{ name: 'Temporal Filing Device', blurb: 'Adds 1 to rolls against Inspector Yesterday. It finds things before you’ve lost them.', when: { chased: 1 } }],
  },
  {
    id: 'rubberStamp',
    name: 'Enchanted Rubber Stamp',
    ranks: 1,
    fromLevel: 1,
    after: 'fantasy',
    titles: [{ name: 'Enchanted Rubber Stamp', blurb: 'Adds 1 to rolls against Inspector Yesterday. It says “yes”, out loud.', when: { chased: 1 } }],
  },
  {
    id: 'excuse',
    name: 'A really good excuse',
    blurb: 'Missed appointments still pay half. They believe you.',
    ranks: 1,
    fromLevel: 7,
  },
];

/** What somebody with this much of a perk is called, if it goes to their head, and what it does for them. */
export function perkAt({ name, blurb = '', titles }: Perk, rank: number): { title: string | null; blurb: string } {
  const title = titles?.[rank - 1];
  // Some of them are only a thing you've got, and it's called what it's called.
  return title ? { title: title.name === name ? null : title.name, blurb: title.blurb } : { title: null, blurb };
}

export const PERKS = Object.fromEntries(list.map((perk) => [perk.id, perk])) as Record<PerkId, Perk>;
export const PERK_LIST: readonly Perk[] = list;

/** How they're sorted on the home screen. It's only for looking at: nothing in the rules asks. */
export const PERK_GROUPS: readonly { name: string; perks: readonly Perk[] }[] = (() => {
  // It isn't an ability, but it's no use without one.
  const about = ({ id, unlocks }: Perk) => unlocks || id === 'shameless';
  return [
    { name: 'Permanent bonuses', perks: list.filter((perk) => !about(perk) && !perk.titles) },
    { name: 'Abilities', perks: list.filter(about) },
    { name: 'Special perks', perks: list.filter((perk) => perk.titles) },
  ];
})();

/** Loyalty levels. The last one repeats. */
export const LEVEL_NAMES = [
  'Nobody',
  'Tin',
  'Tin, with a lid',
  'Bronze-ish',
  'Bronze',
  'Known to staff',
  'Silver-plated',
  'Silver',
  'Somebody’s cousin',
  'Gold leaf',
  'Gold',
  'Feared',
] as const;
