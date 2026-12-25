import type { TraitId } from '../game/types.ts';

/** Who comes into their own when the city's being difficult. No driver is on the same line twice. */
const GOOD_AT = {
  theCity: ['localExpert', 'getaway', 'nightsOnly', 'connected', 'knowsEveryone', 'localNetwork'],
  beingCareful: ['grandma', 'selfDriving', 'timetable', 'strict', 'calmPresence', 'precision'],
  engines: ['nansBoy', 'onCall', 'questionableVehicle', 'oldSchool', 'literal', 'goodEar'],
  animals: ['intimidating', 'cuteDistraction', 'charisma', 'hedgeMagic', 'tidal', 'bigHug', 'goodShepherd'],
  technology: ['selfDriving', 'rightOfWay', 'backDoors', 'comboStreak', 'alternateMode', 'combatProtocols', 'feelGood', 'sympathyVote', 'sunglasses'],
  electricity: ['selfDriving', 'rightOfWay', 'backDoors', 'electricBoost', 'alternateMode'],
  lowerLevels: ['getaway', 'nightsOnly', 'backDoors', 'familyBusiness', 'unofficialShortcut', 'silentArrival', 'theLook'],
  magic: ['hedgeMagic', 'nightsOnly', 'wishGranted', 'temptingOffer', 'temporalShift', 'successFee'],
  heavyVehicles: ['grandma', 'bickering', 'greekTime', 'alternateMode', 'noFear', 'knightErrant', 'missionContinues', 'hugeGloves'],
  stayingDry: ['selfDriving', 'rightOfWay', 'nightsOnly', 'noFear', 'efficiency', 'runwayMentality', 'tidal', 'straightThrough', 'neverLeftBehind', 'fieldNotes'],
} as const satisfies Record<string, readonly TraitId[]>;

/** For a condition's `traitMods`: everybody who's good at this adds so much to every roll. */
export const goodAt = (what: keyof typeof GOOD_AT, by: number): Partial<Record<TraitId, number>> =>
  Object.fromEntries(GOOD_AT[what].map((id) => [id, by]));
