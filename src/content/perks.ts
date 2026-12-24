import type { Perk, PerkId } from '../game/types.ts';

/** Permanent. Offered three at a time when the player's loyalty level goes up. */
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
    blurb: 'New ability. Shout directions to roll an encounter’s dice again.',
    ranks: 1,
    fromLevel: 1,
    unlocks: 'backseat',
  },
  {
    id: 'voucher',
    name: 'Voucher',
    blurb: 'New ability. Takes a third off a driver’s price.',
    ranks: 1,
    fromLevel: 1,
    unlocks: 'voucher',
  },
  {
    id: 'early',
    name: 'Leave earlier',
    blurb: 'One more minute before every deadline.',
    ranks: 3,
    fromLevel: 1,
  },
  {
    id: 'airplane',
    name: 'Airplane mode',
    blurb: 'New ability. Stops the clock for 10 seconds while you choose.',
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
    id: 'priority',
    name: 'Priority member',
    blurb: 'See four drivers at once instead of three.',
    ranks: 1,
    fromLevel: 3,
  },
  {
    id: 'excuse',
    name: 'A really good excuse',
    blurb: 'Survive one more missed appointment each day.',
    ranks: 1,
    fromLevel: 7,
  },
];

export const PERKS = Object.fromEntries(list.map((perk) => [perk.id, perk])) as Record<PerkId, Perk>;
export const PERK_LIST: readonly Perk[] = list;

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
