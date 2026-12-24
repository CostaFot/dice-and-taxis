import type { Trait, TraitId } from '../game/types.ts';
import { CAST_TRAITS } from './cast/traits.ts';

/**
 * Traits do the interesting work: some change the dice, some change which encounters turn up,
 * and some take over an encounter completely (see `specials` in encounters.ts).
 */
const list: Trait[] = [
  {
    id: 'grandma',
    name: 'Grandma mode',
    blurb: 'Rides take a quarter longer. Police and engines leave her alone.',
    drive: 1.25,
    weights: { police: 0.35, mechanical: 0.2 },
  },
  {
    id: 'getaway',
    name: 'Former getaway driver',
    blurb: 'Crime finds her, and she is very good at it.',
    weights: { crime: 4, police: 2 },
  },
  {
    id: 'speedDemon',
    name: 'Speed demon',
    blurb: 'Rides take a quarter less time. The police notice.',
    drive: 0.75,
    weights: { police: 2 },
    mods: { police: -2 },
  },
  {
    id: 'nansBoy',
    name: 'Rings his nan',
    blurb: 'The first disaster of a ride gets sorted out by Doris, who is his nan.',
    saves: { text: 'Kev rings his nan. Doris turns up with a spanner and a flask, and sorts it.', news: 'Nan turns up with spanner' },
  },
  {
    id: 'gpsHater',
    name: 'GPS hater',
    blurb: 'Finds the way brilliantly or terribly.',
    weights: { route: 2.2 },
    extremes: ['route'],
  },
  {
    id: 'conspiracy',
    name: 'Has theories',
    blurb: 'Wants to talk about it. Agree with him.',
    weights: { conversation: 2 },
  },
  {
    id: 'localExpert',
    name: 'Local expert',
    blurb: 'Adds 3 to any roll about traffic or finding the way.',
    mods: { traffic: 3, route: 3 },
  },
  {
    id: 'lucky',
    name: 'Lucky',
    blurb: 'Rolls three dice and keeps the best two.',
    bestOfThree: true,
  },
  {
    id: 'temper',
    name: 'Unholy temper',
    blurb: 'Anyone who shouts at her regrets it.',
    weights: { conflict: 3 },
    mods: { conflict: 4 },
  },
  {
    id: 'lunch',
    name: 'Lunch break',
    blurb: 'Stops for food. Often already eating.',
    weights: { errand: 3 },
  },
  {
    id: 'pushover',
    name: 'Pushover',
    blurb: 'Takes almost any offer.',
  },
  {
    id: 'millionaire',
    name: 'Secret millionaire',
    blurb: 'Hands back half the fare if the ride has no disasters. He just likes the company.',
    generous: 0.5,
  },
  {
    id: 'celebrityHunter',
    name: 'Celebrity hunter',
    blurb: 'Will chase anyone off the telly, and sells the photos.',
    weights: { opportunity: 2.2 },
  },
  {
    id: 'parksAnywhere',
    name: 'Parks anywhere',
    blurb: 'Fines are doubled, and they are yours.',
    weights: { police: 1.6 },
    fines: 2,
  },
  {
    id: 'amateurDj',
    name: 'Amateur DJ',
    blurb: 'Crowds love him. Nobody else has said so.',
    weights: { crowd: 2.5 },
    mods: { crowd: 2 },
  },
  {
    id: 'bass',
    name: 'Too much bass',
    blurb: 'Bits fall off the car.',
    weights: { mechanical: 2.5 },
    mods: { mechanical: -1 },
  },
  {
    id: 'normal',
    name: 'Completely normal',
    blurb: 'No further information. He was very clear about that.',
  },
  {
    id: 'undercover',
    name: 'Undercover police',
    blurb: 'Never gets pulled over for long. Arrests people for you.',
    weights: { crime: 2.5, police: 1.5 },
  },
  {
    id: 'intimidating',
    name: 'Intimidating',
    blurb: 'Things get out of her way. Vans, queues, geese.',
    weights: { conflict: 1.8, animal: 1.8 },
    mods: { conflict: 4, animal: 4, traffic: 1 },
  },
  {
    id: 'criesEasily',
    name: 'Cries easily',
    blurb: 'Gives back a third of the fare every time it goes badly.',
    guilt: 0.34,
  },
  {
    id: 'onCall',
    name: 'On call',
    blurb: 'Medical emergencies go well, and they pay.',
    weights: { medical: 4 },
    mods: { medical: 4 },
  },
  {
    id: 'awake',
    name: 'Awake since Tuesday',
    blurb: 'Takes 2 off every roll after the first one of the ride.',
    laterRolls: -2,
  },
  {
    id: 'bickering',
    name: 'Bickering',
    blurb: 'Rides take a tenth longer. Nobody wants to interrupt.',
    drive: 1.1,
    mods: { conflict: 3 },
  },
  {
    id: 'margeIsRight',
    name: 'Marge is always right',
    blurb: 'The first option gets 3 added to the roll. The second loses 2.',
    optionMods: [3, -2],
  },
  {
    id: 'selfDriving',
    name: 'Self-driving (beta)',
    blurb: 'Takes the asking price, always, and nothing less. Has never broken a law.',
    fixedPrice: true,
    mods: { police: 5 },
  },
  {
    id: 'updates',
    name: 'Updates pending',
    blurb: 'Needs to install something. It always needs to install something.',
  },
  {
    id: 'nightsOnly',
    name: 'Nights only',
    blurb: 'Never seen before dusk.',
    nightsOnly: true,
  },
  {
    id: 'noReflection',
    name: 'Won’t show up on camera',
    blurb: 'The police look in and see an empty seat.',
    mods: { police: 4 },
  },
  {
    id: 'timetable',
    name: 'Runs to a timetable',
    blurb: 'Adds 2 to rolls about traffic or finding the way. Takes 2 off errands, chats and making money.',
    mods: { traffic: 2, route: 2, errand: -2, conversation: -2, opportunity: -2 },
  },
  {
    id: 'contingency',
    name: 'Has allowed for this',
    blurb: 'The first disaster of a ride turns out to be in the plan.',
    saves: { text: 'Brenda had allowed for this. She’s got a card for it. It’s laminated.', news: 'Driver has laminated card for this' },
  },
  {
    id: 'connected',
    name: 'Knows a bloke',
    blurb: 'Adds 2 to rolls about traffic or making money. The bloke always says they’ve never met.',
    weights: { opportunity: 2 },
    mods: { traffic: 2, opportunity: 2 },
  },
  {
    id: 'otherPhone',
    name: 'On the other phone',
    blurb: 'Takes 3 off rolls about errands and chats. He’s already in the middle of both.',
    weights: { errand: 2, conversation: 1.6 },
    mods: { errand: -3, conversation: -3 },
  },

  // Talents, which take a lot of journeys to come out. No better than anybody else's traits, and no worse.
  {
    id: 'readsLips',
    name: 'Reads lips',
    blurb: 'Adds 2 to any roll about a conversation or the police.',
    mods: { conversation: 2, police: 2 },
  },
  {
    id: 'perfectPitch',
    name: 'Perfect pitch',
    blurb: 'Adds 2 to any roll about traffic or the engine.',
    mods: { traffic: 2, mechanical: 2 },
  },
  {
    id: 'everyTurning',
    name: 'Every wrong turning',
    blurb: 'Adds 3 to any roll about finding the way.',
    mods: { route: 3 },
  },
  {
    id: 'smallTalk',
    name: 'Small talk',
    blurb: 'Adds 3 to any roll about a conversation.',
    mods: { conversation: 3 },
  },
  ...CAST_TRAITS,
];

export const TRAITS = Object.fromEntries(list.map((trait) => [trait.id, trait])) as Record<TraitId, Trait>;
