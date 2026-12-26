import type { DriverId, Form, FormId, Move, MoveId, Owing, Power } from '../game/types.ts';
import { ONAIR_FORMS, ONAIR_POWERS } from './cast/onair.ts';

/**
 * Drivers with more to them than their traits: the ones who change, the ones who make deals, and
 * the ones who need feeding. A `Power` is a meter that everybody can see, some moves for the
 * player to make, or both. What a form or a deal does is made of the same things as a trait (see
 * `Effects` in types.ts), so nothing here needs a rule of its own.
 *
 * The buttons say what a move costs by themselves, from the numbers here. `does` is for what the
 * numbers can't say. The cards that explain it all are made in src/ui/explain.ts, from the same numbers.
 * `report` is for the forms you couldn't miss, and it's what the results say about them.
 */

const forms: Form[] = [
  // Dash Sterling. One big roll too many while he's late, and he trips.
  { id: 'upright', trait: 'ownStunts', name: 'Running', does: 'Nothing’s broken yet.' },
  {
    id: 'tripped',
    trait: 'ownStunts',
    name: 'Broken bones',
    does: 'Drives 25% slower.',
    drive: 1.25,
    says: 'That’s broken! Keep rolling!',
    report: { still: 'You’ve arrived. Dash is delighted, with several broken bones.', was: 'Dash tripped on the way, and was delighted about it.' },
  },
  // Val Headfirst. A big enough throw sets the car on fire.
  { id: 'unlit', trait: 'bigFinish', name: 'Not on fire', does: 'Nothing’s alight.' },
  {
    id: 'alight',
    trait: 'bigFinish',
    name: 'On fire',
    does: 'The next roll is one die.',
    oneDie: true,
    spends: true,
    says: 'I might have overdone it with this one.',
    during: 'Stay calm. I’ve been on fire in far nicer cars.',
    report: { still: 'You’ve arrived, and the car is still on fire.', was: 'The car was on fire for some of the way. Val called it a good take.' },
  },

  // Ruts. Every stop makes it worse.
  { id: 'calm', trait: 'berserker', name: 'Calm', does: 'For now.' },
  { id: 'irritated', trait: 'berserker', name: 'Irritated', does: 'Adds 1 to every roll.', when: { always: 1 } },
  {
    id: 'berserker',
    trait: 'berserker',
    name: 'Livid',
    does: 'Adds 3 to every roll. A good one breaks ƒ10 of something.',
    when: { always: 3 },
    tips: { good: -10, label: 'Collateral damage' },
    redLight: true,
    report: { still: 'Ruts lost his temper on the way, and he hasn’t got it back.', was: 'Ruts was still livid the last time you saw him.' },
  },
  {
    id: 'roadRage',
    trait: 'berserker',
    name: 'Absolute Road Rage',
    does: 'Adds 6 to every roll. A good one breaks ƒ20 of something.',
    when: { always: 6 },
    tips: { good: -20, label: 'Collateral damage' },
    shakes: true,
    report: { still: 'You’ve arrived, and Ruts is still furious.', was: 'Ruts was furious when you parted. You could hear him from the next street.' },
  },

  // Barry Burst. Runs on success and pasties.
  { id: 'hungryBarry', trait: 'hungry', name: 'Barry, hungry', does: 'Takes 2 off every roll until fed.', when: { always: -2 } },
  { id: 'barry', trait: 'powerSurge', name: 'Barry', does: 'Mint at 5 Power.' },
  {
    id: 'superBarry',
    trait: 'powerSurge',
    name: 'Mint Barry',
    does: 'Adds 2 to every roll, and drives 10% faster. Strawberry at 8.',
    when: { always: 2 },
    drive: 0.9,
    report: { still: 'Things are going well for Barry, so his hair’s gone mint.', was: 'Barry’s hair goes mint when things go well. They did, for a while.' },
  },
  {
    id: 'megaBarry',
    trait: 'powerSurge',
    name: 'Strawbarry',
    does: 'Adds 3 to every roll, and drives 20% faster. Burns 1 Power a stop.',
    when: { always: 3 },
    drive: 0.8,
    meter: -1,
    report: { still: 'Things are going so well for Barry that his hair’s gone pink.', was: 'Barry’s hair goes pink when things go very well. They did, for a while.' },
  },
  {
    id: 'beyondReason',
    trait: 'overcharge',
    name: 'Extremely Vanilla',
    does: 'Adds 6 to this roll. Then he’s empty.',
    drive: 0.7,
    shakes: true,
    report: { still: 'Barry’s hair is still white. Please stand back while he parks.', was: 'Barry’s hair went white for one roll. He did it all sitting down.' },
  },

  // Jiyoon. One bad result and it's gone.
  { id: 'noCombo', trait: 'comboStreak', name: 'No combo', does: 'Every good result adds one.' },
  { id: 'combo', trait: 'comboStreak', name: 'Combo ×1', does: 'Adds 1 to every roll.', when: { always: 1 } },
  { id: 'bigCombo', trait: 'comboStreak', name: 'Combo ×2', does: 'Adds 2 to every roll.', when: { always: 2 } },
  { id: 'fullCombo', trait: 'comboStreak', name: 'Combo ×3', does: 'Adds 4 to every roll.', when: { always: 4 } },

  // Voltage. More is more, up to a point.
  { id: 'idle', trait: 'electricBoost', name: 'Idling', does: 'Charged at 2, overloaded at 4.' },
  { id: 'charged', trait: 'electricBoost', name: 'Charged', does: 'Adds 1 to every roll, and drives 15% faster.', when: { always: 1 }, drive: 0.85 },
  {
    id: 'overloaded',
    trait: 'overload',
    name: 'Overloaded',
    does: 'Adds 3 to every roll, and drives 30% faster. Burns 1 Charge and ƒ10 of fuses a stop.',
    when: { always: 3 },
    drive: 0.7,
    stops: { money: -10, label: 'Fuses' },
    meter: -1,
    report: { still: 'Voltage is still full of electricity. Touch the door with your sleeve.', was: 'Voltage had too much electricity for a while. You can still smell it.' },
  },

  // Clementine. It goes by whether you owe her.
  { id: 'smiling', trait: 'contractualObligation', name: 'She’s smiling', does: 'You don’t owe her a thing.' },
  {
    id: 'dread',
    trait: 'dreadAccumulation',
    name: 'Something’s smiling',
    does: 'You owe her, and it shows.',
    report: { still: 'Clementine has stopped smiling. Something else in the car hasn’t.', was: 'Clementine stopped smiling for a while. Something else in the car didn’t.' },
  },

  // Hexa. Ancient, cosmic, and in a mood.
  { id: 'purring', trait: 'cuteDistraction', name: 'Purring', does: 'Sulks at 2, if nobody makes a fuss of it.' },
  { id: 'sulking', trait: 'cuteDistraction', name: 'Sulking', does: 'Takes 1 off every roll. Wants its ears rubbed.', when: { always: -1 } },

  // Gearshift. Certified in three configurations.
  { id: 'taxiMode', trait: 'alternateMode', name: 'Taxi Mode', does: 'Drives 10% faster.', drive: 0.9 },
  {
    id: 'robotMode',
    trait: 'alternateMode',
    name: 'Robot Mode',
    does: 'Adds 4 against people and animals. Drives 10% slower.',
    drive: 1.1,
    mods: { crime: 4, conflict: 4, medical: 4, crowd: 4, animal: 4, police: 4 },
    report: { still: 'Gearshift turned into a robot and walked here. You were inside.', was: 'Gearshift was a robot for part of the way. You were inside.' },
  },
  {
    id: 'heavyMode',
    trait: 'alternateMode',
    name: 'Heavy Mode',
    does: 'Adds 4 to roads and engines, but takes 3 off in narrow streets. Drives 25% slower.',
    drive: 1.25,
    mods: { mechanical: 4, traffic: 4, route: 4 },
    places: { oldToll: -3, muchHonking: -3 },
    report: { still: 'Gearshift is still too heavy for the road. He’s written to apologise.', was: 'Gearshift was very heavy for part of the way. He’s thanked every bridge.' },
  },
  { id: 'sound', trait: 'mechanicalWear', name: 'Roadworthy', does: 'Worn out at 4.' },
  {
    id: 'worn',
    trait: 'mechanicalWear',
    name: 'Worn out',
    does: 'Takes 2 off every roll, and drops ƒ10 of parts a stop.',
    when: { always: -2 },
    stops: { money: -10, label: 'Parts of Gearshift' },
  },

  // Lady Overdrive. The budget is the enemy.
  { id: 'standby', trait: 'powerBudget', name: 'Power available', does: 'Another protocol takes 2 of it.' },
  { id: 'drained', trait: 'powerBudget', name: 'Power gone', does: 'Takes 1 off every roll.', when: { always: -1 } },
  { id: 'mobility', trait: 'combatProtocols', name: 'Mobility', does: 'Drives 25% faster, and delays are halved.', drive: 0.75, minutes: { lost: 0.5 } },
  { id: 'defence', trait: 'combatProtocols', name: 'Defence', does: 'Adds 1 to every roll. No disasters, and half the charges.', softens: true, charges: 0.5, when: { always: 1 } },
  { id: 'analysis', trait: 'combatProtocols', name: 'Target Analysis', does: 'Tells you how the dice will land.', foresight: true },

  // Dollop. Do not let it get to 4.
  { id: 'fed', trait: 'snackPower', name: 'Full', does: 'Adds 1 to every roll.', when: { always: 1 } },
  { id: 'peckish', trait: 'bottomlessAppetite', name: 'Peckish', does: 'Starving at 4.' },
  {
    id: 'starving',
    trait: 'bottomlessAppetite',
    name: 'Starving',
    does: 'Takes 2 off every roll, and ƒ10 a stop for lunch.',
    when: { always: -2 },
    stops: { money: -10, label: 'Dollop’s lunch' },
    report: { still: 'Dollop is still starving. Please count the seats.', was: 'Dollop was starving for part of the way. All the seats are still there.' },
  },

  // Evelyn. Neither of them's any worse than the other. It depends what's in the road.
  { id: 'lowWater', trait: 'tidal', name: 'Low water', does: 'Adds 3 to police, conversations, crowds and errands.', mods: { police: 3, conversation: 3, crowd: 3, errand: 3 } },
  { id: 'halfTide', trait: 'tidal', name: 'On the turn', does: 'Adds 1 to every roll. Hold on to the towel.', when: { always: 1 } },
  {
    id: 'highWater',
    trait: 'tidal',
    name: 'High water',
    does: 'Adds 3 to animals, traffic, engines and finding the way. Takes 2 off conversations.',
    mods: { animal: 3, traffic: 3, mechanical: 3, route: 3, conversation: -2 },
    report: { still: 'The tide’s in, so Evelyn’s changed. Her badge has a photo of each of her.', was: 'The tide came in, so Evelyn changed. She’s back, and she’s signed for it.' },
  },

  ...ONAIR_FORMS,
];

const ANY_TIME = ['road', 'setup'] as const;

const moves: Move[] = [
  /* Barry Burst */
  { id: 'pasty', trait: 'hungry', label: 'A sandwich', does: '', says: 'Oh, brilliant. Is that for me?', at: ANY_TIME, price: 10, meter: 3 },
  { id: 'roast', trait: 'hungry', label: 'A roast dinner', does: '', says: 'With gravy? You’re a legend, you are.', at: ANY_TIME, price: 20, meter: 6 },
  {
    id: 'beyond',
    trait: 'overcharge',
    label: 'Extremely Vanilla',
    does: 'Adds 6 to this roll',
    says: 'I’ve never done this sitting down. Open a window.',
    at: ['setup'],
    from: 9,
    meter: -10,
    bill: { money: 20, label: 'What’s left of the bumper' },
    boost: { rolls: 1, effects: { when: { always: 6 } }, form: 'beyondReason' },
  },

  /* Voltage */
  { id: 'earth', trait: 'overload', label: 'Earth it', does: 'No blown fuses', says: 'Fine. Stand back. Further than that.', at: ANY_TIME, from: 4, meter: -2 },

  /* Clementine */
  {
    id: 'wish',
    trait: 'wishGranted',
    label: 'Make a wish',
    does: 'This roll becomes Brilliant',
    says: 'The wish was granted. I never promised it would be kind.',
    at: ['bad', 'fine'],
    limit: 1,
    rescues: {},
    owes: true,
  },

  /* Don Meteretti */
  {
    id: 'quietWord',
    trait: 'protection',
    label: 'Let him have a word',
    does: 'It never happened',
    says: 'Wait here. I am going to be very polite.',
    at: ['bad'],
    limit: 1,
    rescues: {
      tags: ['police', 'crime'],
      outcome: {
        text: 'Don Meteretti has a quiet word. He straightens somebody’s collar. Nobody remembers anything, and there was never anything to remember.',
        news: 'Nothing happened, say witnesses',
      },
    },
    owes: true,
  },

  /* Hexa */
  {
    id: 'luckyPaw',
    trait: 'temptingOffer',
    label: 'Lucky paw',
    does: 'Adds 3 to this roll',
    says: 'Paw print here, please. And here.',
    at: ['setup'],
    limit: 1,
    bill: { money: 10, label: 'Hexa’s small print' },
    boost: { rolls: 1, effects: { when: { always: 3 } } },
    meter: -2,
  },
  {
    id: 'nineLives',
    trait: 'temptingOffer',
    label: 'Nine lives',
    does: 'This one can’t be a disaster',
    says: 'You may have one of mine. I’ve been careless with the others.',
    at: ['setup'],
    limit: 1,
    minutes: 2,
    boost: { rolls: 1, effects: { softens: true } },
    meter: -2,
  },
  { id: 'earRub', trait: 'cuteDistraction', label: 'Rub its ears', does: '', says: 'Left a bit. I have watched stars die. Left a bit more.', at: ANY_TIME, from: 2, meter: -2, minutes: 1 },
  {
    id: 'tinyRewind',
    trait: 'temptingOffer',
    label: 'Tiny rewind',
    does: 'Rolls it all again',
    says: 'We shall simply have it again. Sign there.',
    at: ['bad'],
    limit: 1,
    bill: { money: 20, label: 'Hexa’s small print' },
    again: true,
    meter: -2,
  },

  /* Gearshift */
  { id: 'toTaxi', trait: 'alternateMode', label: 'Taxi Mode', does: 'Faster', says: 'Resuming fare-paying configuration. Mind your fingers.', at: ANY_TIME, form: 'taxiMode', meter: 1 },
  { id: 'toRobot', trait: 'alternateMode', label: 'Robot Mode', does: 'People, animals', says: 'Please keep your seat belt on while I stand up.', at: ANY_TIME, form: 'robotMode', meter: 1 },
  { id: 'toHeavy', trait: 'alternateMode', label: 'Heavy Mode', does: 'Roads, engines', says: 'Reinforced configuration. I’ve written to the bridges.', at: ANY_TIME, form: 'heavyMode', meter: 2 },
  { id: 'service', trait: 'mechanicalWear', label: 'A service', does: '', says: 'Ah. That’s the spot. That’s actually the exact spot.', at: ANY_TIME, from: 2, price: 10, meter: -3 },

  /* Lady Overdrive */
  {
    id: 'mobility',
    trait: 'combatProtocols',
    label: 'Mobility',
    does: 'Drives 25% faster, and delays are halved',
    says: 'Mobility it is. Brace. That’s an order, and a suggestion.',
    at: ['start', ...ANY_TIME],
    from: 1,
    meter: -1,
    late: { meter: -2, from: 2 },
    form: 'mobility',
    also: true,
  },
  {
    id: 'defence',
    trait: 'combatProtocols',
    label: 'Defence',
    does: 'Adds 1. No disasters, and half the charges',
    says: 'Shields up. They’re metaphorical. I did ask for real ones.',
    at: ['start', ...ANY_TIME],
    from: 1,
    meter: -1,
    late: { meter: -2, from: 2 },
    form: 'defence',
    also: true,
  },
  {
    id: 'analysis',
    trait: 'combatProtocols',
    label: 'Target Analysis',
    does: 'See how the dice will land before you choose',
    says: 'Scanning. I already don’t like that roundabout.',
    at: ['start', ...ANY_TIME],
    from: 1,
    meter: -1,
    late: { meter: -2, from: 2 },
    form: 'analysis',
    also: true,
  },

  /* Dollop */
  {
    id: 'bun',
    trait: 'snackPower',
    label: 'A bun',
    does: 'Adds 1 to the next roll, and a small surprise',
    says: 'Bun! Round! Like Dollop!',
    at: ANY_TIME,
    price: 10,
    meter: -2,
    boost: { rolls: 1, effects: { when: { always: 1 } } },
    surprises: [
      { says: 'Dollop does a small lap of the traffic. You’re 2 minutes further on.', minutes: -2 },
      { says: 'Dollop finds ƒ10 under the seat. It isn’t yours. It is now.', money: 10 },
      { says: 'Dollop glows, slightly. Another 2 on the next roll.', boost: { when: { always: 2 } } },
    ],
  },
  {
    id: 'cake',
    trait: 'snackPower',
    label: 'A whole cake',
    does: 'Adds 2 to the next roll, and a big surprise',
    says: 'A WHOLE one?',
    at: ANY_TIME,
    price: 20,
    meter: -5,
    boost: { rolls: 1, effects: { when: { always: 2 } } },
    surprises: [
      { says: 'Dollop leaves the ground. So does the taxi. You’re 5 minutes further on.', minutes: -5 },
      { says: 'Dollop sneezes, and it’s money. ƒ30 of it.', money: 30 },
      { says: 'Dollop lights up like a lamp. Another 4 on the next roll.', boost: { when: { always: 4 } } },
    ],
  },

  /* Evelyn */
  { id: 'towel', trait: 'tidal', label: 'Pass her the towel', does: '', says: 'Thank you. Could you look at the wall for a moment?', at: ANY_TIME, from: 2, meter: -2, minutes: 1 },
  { id: 'jugOfWater', trait: 'tidal', label: 'Pass her the water', does: '', says: 'Oh, sea water. That’s so kind of you. Mind your bag.', at: ANY_TIME, price: 5, meter: 2 },
];

export const FORMS = Object.fromEntries(forms.map((form) => [form.id, form])) as Record<FormId, Form>;
export const MOVES = Object.fromEntries(moves.map((move) => [move.id, move])) as Record<MoveId, Move>;

/** Who's got one. */
export const POWERS: Partial<Record<DriverId, Power>> = {
  grit: {
    meter: {
      id: 'rage',
      name: 'Rage',
      most: 5,
      start: 0,
      better: 'up',
      adds: { stop: 1, bad: 1, disaster: 1 },
      forms: [
        { from: 0, form: 'calm' },
        { from: 1, form: 'irritated' },
        { from: 2, form: 'berserker' },
        { from: 4, form: 'roadRage' },
      ],
    },
    moves: [],
  },
  burst: {
    meter: {
      id: 'power',
      name: 'Power',
      most: 10,
      start: 3,
      better: 'up',
      adds: { good: 2, brilliant: 1, bad: -1, disaster: -1 },
      keeps: true,
      forms: [
        { from: 0, form: 'hungryBarry' },
        { from: 2, form: 'barry' },
        { from: 5, form: 'superBarry' },
        { from: 8, form: 'megaBarry' },
      ],
    },
    moves: ['pasty', 'roast', 'beyond'],
    verb: 'Feed him',
  },
  jiyoon: {
    meter: {
      id: 'combo',
      name: 'Combo',
      most: 3,
      start: 0,
      better: 'up',
      adds: { good: 1, bad: -3 },
      keeps: true,
      forms: [
        { from: 0, form: 'noCombo' },
        { from: 1, form: 'combo' },
        { from: 2, form: 'bigCombo' },
        { from: 3, form: 'fullCombo' },
      ],
    },
    moves: [],
  },
  voltage: {
    meter: {
      id: 'charge',
      name: 'Charge',
      most: 5,
      start: 2,
      better: 'up',
      adds: { good: 1, brilliant: 1, bad: -1, disaster: -1 },
      forms: [
        { from: 0, form: 'idle' },
        { from: 2, form: 'charged' },
        { from: 4, form: 'overloaded' },
      ],
    },
    moves: ['earth'],
    verb: 'Calm her down',
  },
  vito: { moves: ['quietWord'] },
  madoria: {
    meter: {
      id: 'wishes',
      name: 'Clementine’s wish',
      about: 'Once a ride, turn a Fine or worse roll into Brilliant.',
      most: 1,
      start: 0,
      better: 'down',
      owed: true,
      offer: { waiting: 'Wish ready', made: 'Wish used' },
      forms: [
        { from: 0, form: 'smiling' },
        { from: 1, form: 'dread' },
      ],
    },
    moves: ['wish'],
  },
  evelyn: {
    meter: {
      id: 'tide',
      name: 'Tide',
      most: 4,
      start: 1,
      better: 'up',
      adds: { stop: 1 },
      forms: [
        { from: 0, form: 'lowWater' },
        { from: 2, form: 'halfTide' },
        { from: 3, form: 'highWater' },
      ],
    },
    moves: ['towel', 'jugOfWater'],
    verb: 'Change the tide',
  },
  hexa: {
    meter: {
      id: 'sulk',
      name: 'Sulk',
      most: 2,
      start: 1,
      better: 'down',
      adds: { stop: 1 },
      forms: [
        { from: 0, form: 'purring' },
        { from: 2, form: 'sulking' },
      ],
    },
    moves: ['luckyPaw', 'nineLives', 'earRub', 'tinyRewind'],
    verb: 'Make a deal',
  },
  gearshift: {
    meter: {
      id: 'wear',
      name: 'Wear',
      most: 6,
      start: 0,
      better: 'down',
      keeps: true,
      forms: [
        { from: 0, form: 'sound' },
        { from: 4, form: 'worn' },
      ],
    },
    form: 'taxiMode',
    moves: ['toTaxi', 'toRobot', 'toHeavy', 'service'],
    verb: 'Change shape',
  },
  overdrive: {
    meter: {
      id: 'energy',
      name: 'Energy',
      most: 3,
      start: 3,
      better: 'up',
      forms: [
        { from: 0, form: 'drained' },
        { from: 1, form: 'standby' },
      ],
    },
    moves: ['mobility', 'defence', 'analysis'],
    verb: 'Protocols',
    asks: { question: 'Which protocol?', small: 'It’s 1 Energy now, or 2 on the way.' },
  },
  pompom: {
    meter: {
      id: 'hunger',
      name: 'Hunger',
      most: 5,
      start: 2,
      better: 'down',
      adds: { stop: 1 },
      keeps: true,
      forms: [
        { from: 0, form: 'fed' },
        { from: 2, form: 'peckish' },
        { from: 4, form: 'starving' },
      ],
    },
    moves: ['bun', 'cake'],
    verb: 'Feed it',
  },
  dash: {
    meter: {
      id: 'legs',
      name: 'Trips',
      about: 'He does his own stunts.',
      most: 1,
      start: 0,
      better: 'down',
      forms: [
        { from: 0, form: 'upright' },
        { from: 1, form: 'tripped' },
      ],
    },
    moves: [],
  },
  val: {
    meter: {
      id: 'fire',
      name: 'Fire',
      about: 'Somebody’s always filming.',
      most: 1,
      start: 0,
      better: 'down',
      forms: [
        { from: 0, form: 'unlit' },
        { from: 1, form: 'alight' },
      ],
    },
    moves: [],
  },
  ...ONAIR_POWERS,
};

/** Who can be owed. Anything that's still owed at the end of the day comes out of whatever's left. */
export const OWING: Partial<Record<DriverId, Owing>> = {
  madoria: {
    to: 'madoria',
    name: 'Clementine’s wish',
    first: 20,
    more: 0,
    most: 1,
    does: 'Takes {n} off every roll until it’s paid.',
    when: { always: -1 },
  },
  vito: {
    to: 'vito',
    name: 'Don Meteretti’s favour',
    first: 20,
    more: 0,
    most: 1,
    does: 'He’ll want it back on a later journey: ƒ20, or a favour.',
  },
};
