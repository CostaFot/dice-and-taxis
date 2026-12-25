import type { Condition, ConditionId } from '../game/types.ts';
import { ELDRITCH_CONDITIONS } from './eldritch/conditions.ts';
import { FANTASY_CONDITIONS } from './fantasy/conditions.ts';
import { FUTURE_CONDITIONS } from './future/conditions.ts';
import { goodAt } from './good-at.ts';
import { NORMAL_CONDITIONS } from './normal/conditions.ts';

/**
 * What can be going on in the city. To add one: add its id to `ConditionId`, an entry here or in
 * its city's `conditions.ts`, an icon, something to see and hear, and an encounter that `needs`
 * it. How often each rarity turns up is in `src/game/tuning.ts`.
 */
const list: readonly Condition[] = [
  {
    id: 'rain',
    city: 'normal',
    name: 'Summer Cloudburst',
    rarity: 'common',
    group: 'weather',
    outdoors: true,
    headline: 'Three weeks without rain, then the entire month’s allowance in twelve minutes.',
    news: 'Month’s rain lasts twelve minutes',
    effects: [
      { good: false, short: 'Slower rides', text: 'Rides are slower and finding the way is harder.' },
      { good: false, text: 'Speed demons lose 2 from every roll.' },
      { good: true, text: 'Careful drivers add 1 to every roll.' },
      { good: true, short: 'Keener drivers', text: 'Drivers want the company. They’re likelier to say yes.' },
    ],
    lasts: [1, 2],
    traffic: 1.12,
    willing: 0.08,
    weights: { mechanical: 1.8, route: 1.3 },
    mods: { route: -1 },
    traitMods: { speedDemon: -2, ...goodAt('beingCareful', 1) },
  },
  {
    id: 'fog',
    city: 'normal',
    name: 'Municipal Fog',
    rarity: 'common',
    group: 'weather',
    outdoors: true,
    headline: 'Visibility is one lamp post. The municipality calls this a privacy improvement.',
    news: 'One lamp post still visible',
    effects: [
      { good: false, short: 'Slower rides', text: 'Rides are slower and finding the way is harder.' },
      { good: true, short: 'Police can’t see you', text: 'The police can’t see you either.' },
      { good: true, text: 'Anyone who knows the city adds 2 to every roll.' },
    ],
    lasts: [1, 2],
    traffic: 1.15,
    weights: { route: 1.8, police: 0.2 },
    mods: { route: -2 },
    traitMods: goodAt('theCity', 2),
  },
  {
    id: 'festival',
    city: 'normal',
    name: 'Festival of Lids',
    rarity: 'uncommon',
    group: 'event',
    districts: ['oldToll'],
    headline: 'Old Toll is shut for the Festival of Lids. Nobody remembers why it’s lids.',
    news: 'Nobody remembers why it’s lids',
    effects: [
      { good: false, short: 'Slow roads', text: 'Those streets take twice as long.' },
      { good: true, short: 'Cheerful crowds', text: 'Crowds are in a good mood. Add 1 to rolls about them.' },
    ],
    lasts: [1, 2],
    traffic: 2,
    weights: { crowd: 3 },
    mods: { crowd: 1 },
    ways: {
      through: { label: 'Go through the parade', text: 'The crowd may stop you, or carry you.' },
      round: { label: 'Take the detour', text: 'No crowd, and less to go wrong.' },
    },
  },
  {
    id: 'derby',
    city: 'normal',
    name: 'Football derby',
    rarity: 'uncommon',
    group: 'event',
    districts: ['extraTime', 'muchHonking'],
    headline: 'Meterborough United are playing Meterborough, who left them in 1911.',
    news: 'Meterborough lose to Meterborough',
    effects: [
      { good: false, short: 'Slow roads', text: 'Traffic around the ground takes half as long again.' },
      { good: false, text: 'Everyone’s ready for an argument.' },
      { good: true, short: 'Fans may help', text: 'If the fans like you, they’ll carry you.' },
    ],
    lasts: [1, 2],
    traffic: 1.5,
    weights: { crowd: 2, conflict: 1.8 },
  },
  {
    id: 'strike',
    city: 'normal',
    name: 'Transport strike',
    rarity: 'uncommon',
    group: 'economy',
    headline: 'No buses or trains. The bus drivers want what the taxi drivers have.',
    news: 'Bus drivers want what cabbies have',
    effects: [
      { good: false, short: 'Fares up 20%', text: 'Fares are a fifth higher and cabs are harder to find.' },
      { good: true, short: 'Strangers pay to share', text: 'Strangers will pay to share yours.' },
    ],
    lasts: [2, 3],
    prices: 1.2,
    gaps: 1.35,
    weights: { opportunity: 1.6 },
    mods: { opportunity: 1 },
  },
  {
    id: 'zombies',
    city: 'normal',
    name: 'Zombie outbreak',
    rarity: 'rare',
    group: 'strange',
    headline: 'The dead have risen. Please allow extra time for your journey.',
    news: 'Dead rise, allow extra time',
    effects: [
      { good: false, short: 'Dearer, slower', text: 'Drivers want hazard pay, and the roads are full of slow people.' },
      { good: true, short: 'Pays a quarter more', text: 'Appointments pay a quarter more if you still turn up.' },
      { good: true, text: 'The police have other things on.' },
    ],
    lasts: [2, 3],
    traffic: 1.15,
    prices: 1.2,
    pay: 1.25,
    weights: { police: 0.3, medical: 3 },
    traitMods: { onCall: 2, knowsTheTruth: 4 },
  },
  {
    id: 'aliens',
    city: 'normal',
    name: 'Alien invasion',
    rarity: 'legendary',
    group: 'strange',
    headline: 'They’ve come a long way and they’re double-parked.',
    news: 'Aliens double-parked',
    effects: [
      { good: false, short: 'Slower rides', text: 'Ships are blocking the roads.' },
      { good: true, short: 'Pays double', text: 'Appointments pay double if you still turn up.' },
      { good: true, text: 'Anyone with theories adds 4 to every roll. They’ve been waiting for this.' },
    ],
    lasts: [1, 2],
    traffic: 1.25,
    pay: 2,
    weights: { conversation: 1.5 },
    traitMods: { conspiracy: 4, knowsTheTruth: 4 },
  },
  {
    id: 'deepOne',
    city: 'normal',
    name: 'The Deep One awakens',
    rarity: 'legendary',
    group: 'strange',
    districts: ['laybyOnSea'],
    headline: 'Something very old has got up in the harbour. Swimming is not advised.',
    news: 'Swimming not advised',
    effects: [
      { good: false, short: 'Slow roads', text: 'Harbour roads take twice as long. Some are tentacle.' },
      { good: true, anywhere: true, short: 'Pays double', text: 'Appointments pay double if you still turn up.' },
      { good: true, text: 'Sister Bernadette adds 3 to every roll near it. She’s furious.' },
    ],
    lasts: [1, 2],
    traffic: 2,
    pay: 2,
    weights: { animal: 2 },
    traitMods: { temper: 3, nightsOnly: 3, knowsTheTruth: 4 },
  },
];

export const CONDITION_LIST: readonly Condition[] = [...list, ...NORMAL_CONDITIONS, ...FUTURE_CONDITIONS, ...FANTASY_CONDITIONS, ...ELDRITCH_CONDITIONS];

export const CONDITIONS = Object.fromEntries(CONDITION_LIST.map((condition) => [condition.id, condition])) as Record<
  ConditionId,
  Condition
>;
