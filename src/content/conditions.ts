import type { Condition, ConditionId } from '../game/types.ts';

/**
 * What can be going on in Meterborough. To add one: add its id to `ConditionId`, an entry
 * here, an icon in `src/art/icons.tsx`, and an encounter that `needs` it. How often each
 * rarity turns up is in `src/game/tuning.ts`.
 */
const list: Condition[] = [
  {
    id: 'rain',
    name: 'Heavy rain',
    rarity: 'common',
    group: 'weather',
    headline: 'It’s raining on the whole city, and a bit more on you.',
    effects: [
      { good: false, text: 'Rides are slower and engines don’t like it.' },
      { good: false, text: 'Speed demons lose 2 from every roll.' },
      { good: true, text: 'Drivers want the company. They’re likelier to say yes.' },
    ],
    lasts: [1, 2],
    traffic: 1.12,
    willing: 0.08,
    weights: { mechanical: 1.8 },
    mods: { mechanical: -1 },
    traitMods: { speedDemon: -2, grandma: 1 },
  },
  {
    id: 'fog',
    name: 'Dense fog',
    rarity: 'common',
    group: 'weather',
    headline: 'Visibility is one lamp post.',
    effects: [
      { good: false, text: 'Rides are slower and finding the way is harder.' },
      { good: true, text: 'The police can’t see you either.' },
      { good: true, text: 'Anyone who really knows the city adds 2 to every roll.' },
    ],
    lasts: [1, 2],
    traffic: 1.15,
    weights: { route: 1.8, police: 0.2 },
    mods: { route: -2 },
    traitMods: { localExpert: 2, nightsOnly: 2 },
  },
  {
    id: 'festival',
    name: 'Festival of Lids',
    rarity: 'uncommon',
    group: 'event',
    districts: ['oldToll', 'muchHonking'],
    headline: 'Old Toll and Much Honking are shut for the Festival of Lids. Nobody remembers why it’s lids.',
    effects: [
      { good: false, text: 'Those streets take half as long again.' },
      { good: true, text: 'Crowds are in a good mood. Add 1 to rolls about them.' },
    ],
    lasts: [1, 2],
    traffic: 1.5,
    weights: { crowd: 3 },
    mods: { crowd: 1 },
  },
  {
    id: 'derby',
    name: 'Football derby',
    rarity: 'uncommon',
    group: 'event',
    districts: ['extraTime', 'muchHonking'],
    headline: 'Meterborough United are playing Meterborough, who left them in 1911.',
    effects: [
      { good: false, text: 'Traffic around the ground takes half as long again.' },
      { good: false, text: 'Everyone’s ready for an argument.' },
      { good: true, text: 'If the fans like you, they’ll carry you.' },
    ],
    lasts: [1, 2],
    traffic: 1.5,
    weights: { crowd: 2, conflict: 1.8 },
  },
  {
    id: 'strike',
    name: 'Transport strike',
    rarity: 'uncommon',
    group: 'economy',
    headline: 'No buses or trains. The drivers want what the drivers have.',
    effects: [
      { good: false, text: 'Fares are a fifth higher and cabs are harder to find.' },
      { good: true, text: 'Strangers will pay to share yours.' },
    ],
    lasts: [2, 3],
    prices: 1.2,
    gaps: 1.35,
    weights: { opportunity: 1.6 },
    mods: { opportunity: 1 },
  },
  {
    id: 'zombies',
    name: 'Zombie outbreak',
    rarity: 'rare',
    group: 'strange',
    headline: 'The dead have risen. Please allow extra time for your journey.',
    effects: [
      { good: false, text: 'Drivers want hazard pay, and the roads are full of slow people.' },
      { good: true, text: 'Appointments pay a quarter more if you still turn up.' },
      { good: true, text: 'The police have other things on.' },
    ],
    lasts: [2, 3],
    traffic: 1.15,
    prices: 1.2,
    pay: 1.25,
    weights: { police: 0.3, medical: 3 },
    traitMods: { onCall: 2 },
  },
  {
    id: 'aliens',
    name: 'Alien invasion',
    rarity: 'legendary',
    group: 'strange',
    headline: 'They’ve come a long way and they’re double-parked.',
    effects: [
      { good: false, text: 'Ships are blocking the roads.' },
      { good: true, text: 'Appointments pay double if you still turn up.' },
      { good: true, text: 'Anyone with theories adds 4 to every roll. They’ve been waiting for this.' },
    ],
    lasts: [1, 2],
    traffic: 1.25,
    pay: 2,
    weights: { conversation: 1.5 },
    traitMods: { conspiracy: 4 },
  },
  {
    id: 'deepOne',
    name: 'The Deep One awakens',
    rarity: 'legendary',
    group: 'strange',
    districts: ['laybyOnSea'],
    headline: 'Something very old has got up in the harbour. Swimming is not advised.',
    effects: [
      { good: false, text: 'Harbour roads take twice as long. Some are tentacle.' },
      { good: true, text: 'Appointments pay double if you still turn up.' },
      { good: true, text: 'Sister Bernadette adds 3 to every roll near it. She’s furious.' },
    ],
    lasts: [1, 2],
    traffic: 2,
    pay: 2,
    weights: { animal: 2 },
    traitMods: { temper: 3, nightsOnly: 3 },
  },
];

export const CONDITIONS = Object.fromEntries(list.map((condition) => [condition.id, condition])) as Record<
  ConditionId,
  Condition
>;
export const CONDITION_LIST: readonly Condition[] = list;
