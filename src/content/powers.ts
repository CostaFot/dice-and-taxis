import type { DriverId, Form, FormId, Move, MoveId, Owing, Power } from '../game/types.ts';

/**
 * Drivers with more to them than their traits: the ones who change, the ones who make deals, and
 * the ones who need feeding. A `Power` is a meter that everybody can see, some moves for the
 * player to make, or both. What a form or a deal does is made of the same things as a trait (see
 * `Effects` in types.ts), so nothing here needs a rule of its own.
 *
 * Every cost has to be on the button before it's pressed, or under the meter before it's reached.
 */

const forms: Form[] = [
  // Grit. Every stop makes it worse.
  { id: 'calm', trait: 'berserker', name: 'Calm', does: 'For now.' },
  { id: 'irritated', trait: 'berserker', name: 'Irritated', does: 'Adds 1 to every roll.', when: { always: 1 } },
  {
    id: 'berserker',
    trait: 'berserker',
    name: 'Berserker',
    does: 'Adds 3 to every roll. Winning costs you ƒ3.',
    when: { always: 3 },
    tips: { good: -3, label: 'Collateral damage' },
  },
  {
    id: 'roadRage',
    trait: 'berserker',
    name: 'Absolute Road Rage',
    does: 'Adds 6 to every roll. Winning costs you ƒ8.',
    when: { always: 6 },
    tips: { good: -8, label: 'Collateral damage' },
  },

  // Barry Burst. Runs on success and pasties.
  { id: 'hungryBarry', trait: 'hungry', name: 'Barry, hungry', does: 'Takes 2 off every roll until he’s fed.', when: { always: -2 } },
  { id: 'barry', trait: 'powerSurge', name: 'Barry', does: 'Super Barry at 5.' },
  {
    id: 'superBarry',
    trait: 'powerSurge',
    name: 'Super Barry',
    does: 'Adds 1 to every roll, a tenth faster. Mega Barry at 8.',
    when: { always: 1 },
    drive: 0.9,
  },
  {
    id: 'megaBarry',
    trait: 'powerSurge',
    name: 'Mega Barry',
    does: 'Adds 2 to every roll, a fifth faster. Burns 1 Power a stop.',
    when: { always: 2 },
    drive: 0.8,
    meter: -1,
  },
  { id: 'beyondReason', trait: 'overcharge', name: 'Barry Beyond Reason', does: 'Adds 6 to this roll. Then he’s empty.', drive: 0.8 },

  // Jiyoon. One bad result and it's gone.
  { id: 'noCombo', trait: 'comboStreak', name: 'No combo', does: 'Every good result adds one.' },
  { id: 'combo', trait: 'comboStreak', name: 'Combo ×1', does: 'Adds 1 to every roll.', when: { always: 1 } },
  { id: 'bigCombo', trait: 'comboStreak', name: 'Combo ×2', does: 'Adds 2 to every roll.', when: { always: 2 } },
  { id: 'fullCombo', trait: 'comboStreak', name: 'Combo ×3', does: 'Adds 4 to every roll.', when: { always: 4 } },

  // Voltage. More is more, up to a point.
  { id: 'idle', trait: 'electricBoost', name: 'Idling', does: 'Charged at 2, overloaded at 4.' },
  { id: 'charged', trait: 'electricBoost', name: 'Charged', does: 'Adds 1 to every roll, and drives faster.', when: { always: 1 }, drive: 0.85 },
  {
    id: 'overloaded',
    trait: 'overload',
    name: 'Overloaded',
    does: 'Adds 3 to every roll. ƒ5 of fuses a stop.',
    when: { always: 3 },
    drive: 0.7,
    stops: { money: -5, label: 'Fuses' },
    meter: -1,
  },

  // Madoria. It goes by how much you owe her.
  { id: 'smiling', trait: 'contractualObligation', name: 'Nothing owed', does: 'She’s smiling.' },
  { id: 'strained', trait: 'dreadAccumulation', name: 'One wish owed', does: 'Takes 1 off her rolls. She’s still smiling.', when: { always: -1 } },
  { id: 'dread', trait: 'dreadAccumulation', name: 'Too many wishes', does: 'Takes 2 off her rolls. Something’s smiling.', when: { always: -2 } },

  // Hexa. Ancient, cosmic, and in a mood.
  { id: 'purring', trait: 'cuteDistraction', name: 'Purring', does: 'Sulks at 2, if nobody makes a fuss of it.' },
  { id: 'sulking', trait: 'cuteDistraction', name: 'Sulking', does: 'Takes 1 off every roll. Wants its ears rubbed.', when: { always: -1 } },

  // Gearshift. Certified in three configurations.
  { id: 'taxiMode', trait: 'alternateMode', name: 'Taxi Mode', does: 'A tenth faster.', drive: 0.9 },
  {
    id: 'robotMode',
    trait: 'alternateMode',
    name: 'Robot Mode',
    does: 'Adds 4 against people and animals. A tenth slower.',
    drive: 1.1,
    mods: { crime: 4, conflict: 4, medical: 4, crowd: 4, animal: 4, police: 2 },
  },
  {
    id: 'heavyMode',
    trait: 'alternateMode',
    name: 'Heavy Mode',
    does: 'Adds 4 to roads and engines, minus 3 in narrow streets. A quarter slower.',
    drive: 1.25,
    mods: { mechanical: 4, traffic: 4, route: 4 },
    places: { oldToll: -3, muchHonking: -3 },
  },
  { id: 'sound', trait: 'mechanicalWear', name: 'Roadworthy', does: 'ƒ2 on arrival for every change.' },
  { id: 'worn', trait: 'mechanicalWear', name: 'Worn', does: 'Takes 2 off every roll.', when: { always: -2 } },

  // Lady Overdrive. The budget is the enemy.
  { id: 'standby', trait: 'powerBudget', name: 'Power available', does: 'A second protocol costs 2.' },
  { id: 'drained', trait: 'powerBudget', name: 'Power gone', does: 'Takes 1 off every roll.', when: { always: -1 } },
  { id: 'mobility', trait: 'combatProtocols', name: 'Mobility', does: 'A quarter faster, and delays are halved.', drive: 0.75, minutes: { lost: 0.5 } },
  { id: 'defence', trait: 'combatProtocols', name: 'Defence', does: 'Disasters are only rough. Charges are halved.', softens: true, charges: 0.5, when: { always: 1 } },
  { id: 'analysis', trait: 'combatProtocols', name: 'Target Analysis', does: 'Tells you how the dice will land.', foresight: true },

  // Pompom. Do not let it get to 4.
  { id: 'fed', trait: 'snackPower', name: 'Full', does: 'Adds 1 to every roll.', when: { always: 1 } },
  { id: 'peckish', trait: 'bottomlessAppetite', name: 'Peckish', does: 'Starving at 4.' },
  {
    id: 'starving',
    trait: 'bottomlessAppetite',
    name: 'Starving',
    does: 'Takes 2 off every roll, and ƒ3 a stop for lunch.',
    when: { always: -2 },
    stops: { money: -3, label: 'Pompom’s lunch' },
  },
];

const moves: Move[] = [
  /* Barry Burst */
  { id: 'pasty', trait: 'hungry', label: 'A pasty', says: 'Oh, brilliant. Is that for me?', does: '2 Power', costs: 'ƒ3', at: ['road', 'setup'], price: 3, meter: 2 },
  { id: 'roast', trait: 'hungry', label: 'A roast dinner', says: 'With gravy? You’re a legend, you are.', does: '5 Power', costs: 'ƒ7', at: ['road', 'setup'], price: 7, meter: 5 },
  {
    id: 'beyond',
    trait: 'overcharge',
    label: 'Beyond Reason',
    says: 'Hold on to something. Not me. Something else.',
    does: '6 on the next roll',
    costs: 'All his Power, and ƒ6 of car',
    at: ['setup'],
    from: 10,
    meter: -10,
    bill: { money: 6, label: 'What’s left of the bumper' },
    boost: { rolls: 1, effects: { when: { always: 6 } }, form: 'beyondReason' },
  },

  /* Voltage */
  { id: 'earth', trait: 'overload', label: 'Earth it', says: 'Fine. Stand back. Further than that.', does: 'No fuses blown', costs: 'Back to 2 Charge', at: ['road', 'setup'], from: 4, meter: -2 },

  /* Madoria */
  {
    id: 'wish',
    trait: 'wishGranted',
    label: 'Make a wish',
    says: 'There. It’s done. Don’t look at the shadows for a minute.',
    does: 'It goes perfectly instead.',
    costs: '', // Goes by what's owed already. See `costsOf` in powers.ts.
    at: ['bad'],
    limit: 1,
    rescues: {},
    owes: true,
  },

  /* Don Vito */
  {
    id: 'quietWord',
    trait: 'protection',
    label: 'Let Don Vito have a word',
    says: 'Wait here. I am going to be very polite.',
    does: 'It never happened.',
    costs: '',
    at: ['bad'],
    limit: 1,
    rescues: {
      tags: ['police', 'crime'],
      outcome: {
        text: 'Don Vito has a quiet word. He straightens somebody’s collar. Nobody remembers anything, and there was never anything to remember.',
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
    says: 'Paw print here, please. And here.',
    does: '3 on the next roll',
    costs: 'ƒ5 on arrival',
    at: ['setup'],
    limit: 1,
    bill: { money: 5, label: 'Hexa’s small print' },
    boost: { rolls: 1, effects: { when: { always: 3 } } },
    meter: -3,
  },
  {
    id: 'nineLives',
    trait: 'temptingOffer',
    label: 'Nine lives',
    says: 'You may have one of mine. I’ve been careless with the others.',
    does: 'Can’t be a disaster',
    costs: '2 min of cuddles',
    at: ['setup'],
    limit: 1,
    minutes: 2,
    boost: { rolls: 1, effects: { softens: true } },
    meter: -3,
  },
  { id: 'earRub', trait: 'cuteDistraction', label: 'Rub its ears', says: 'Left a bit. I have watched stars die. Left a bit more.', does: 'Stops the sulking', costs: '1 min', at: ['road', 'setup'], from: 1, meter: -3, minutes: 1 },
  {
    id: 'tinyRewind',
    trait: 'temptingOffer',
    label: 'Tiny rewind',
    says: 'We shall simply have it again. Sign there.',
    does: 'Rolls it all again.',
    costs: 'ƒ7 on arrival.',
    at: ['bad'],
    limit: 1,
    bill: { money: 7, label: 'Hexa’s small print' },
    again: true,
    meter: -3,
  },

  /* Gearshift */
  { id: 'toTaxi', trait: 'alternateMode', label: 'Taxi', says: 'Resuming fare-paying configuration. Mind your fingers.', does: 'Faster', costs: 'ƒ2, 1 Wear', at: ['road', 'setup'], form: 'taxiMode', meter: 1, bill: { money: 2, label: 'Gearshift’s service' } },
  { id: 'toRobot', trait: 'alternateMode', label: 'Robot', says: 'Please keep your seat belt on while I stand up.', does: 'People, animals', costs: 'ƒ2, 1 Wear', at: ['road', 'setup'], form: 'robotMode', meter: 1, bill: { money: 2, label: 'Gearshift’s service' } },
  { id: 'toHeavy', trait: 'alternateMode', label: 'Heavy', says: 'Reinforced configuration. I’m told it’s slimming.', does: 'Roads, engines', costs: 'ƒ3, 2 Wear', at: ['road', 'setup'], form: 'heavyMode', meter: 2, bill: { money: 3, label: 'Gearshift’s service' } },

  /* Lady Overdrive */
  {
    id: 'mobility',
    trait: 'combatProtocols',
    label: 'Mobility',
    says: 'Mobility it is. Brace. That’s an order, and a suggestion.',
    does: 'A quarter faster. Delays cost half as much.',
    costs: '1 of 3 Energy',
    at: ['start', 'road', 'setup'],
    from: 1,
    meter: -1,
    late: { costs: '2 Energy', meter: -2, from: 2 },
    form: 'mobility',
    also: true,
  },
  {
    id: 'defence',
    trait: 'combatProtocols',
    label: 'Defence',
    says: 'Shields up. They’re metaphorical. I did ask for real ones.',
    does: 'Adds 1 to every roll. No disasters, half the fines.',
    costs: '1 of 3 Energy',
    at: ['start', 'road', 'setup'],
    from: 1,
    meter: -1,
    late: { costs: '2 Energy', meter: -2, from: 2 },
    form: 'defence',
    also: true,
  },
  {
    id: 'analysis',
    trait: 'combatProtocols',
    label: 'Target Analysis',
    says: 'Scanning. I already don’t like that roundabout.',
    does: 'You see how the dice will land before you choose.',
    costs: '1 of 3 Energy',
    at: ['start', 'road', 'setup'],
    from: 1,
    meter: -1,
    late: { costs: '2 Energy', meter: -2, from: 2 },
    form: 'analysis',
    also: true,
  },

  /* Pompom */
  {
    id: 'crisps',
    trait: 'snackPower',
    label: 'Crisps',
    says: 'Crunchy! Again!',
    does: '1 on the next roll',
    costs: 'ƒ2',
    at: ['road', 'setup'],
    price: 2,
    from: 1,
    meter: -1,
    boost: { rolls: 1, effects: { when: { always: 1 } } },
  },
  {
    id: 'bun',
    trait: 'snackPower',
    label: 'A bun',
    says: 'Bun! Round! Like Pompom!',
    does: '2, and a surprise',
    costs: 'ƒ4',
    at: ['road', 'setup'],
    price: 4,
    from: 1,
    meter: -2,
    boost: { rolls: 1, effects: { when: { always: 2 } } },
    surprises: [
      { says: 'Pompom does a small lap of the traffic. You’re 2 minutes further on.', minutes: -2 },
      { says: 'Pompom finds ƒ3 under the seat. It isn’t yours.', money: 3 },
      { says: 'Pompom glows, slightly. Another 1 on the next roll.', boost: { when: { always: 1 } } },
    ],
  },
  {
    id: 'cake',
    trait: 'snackPower',
    label: 'A whole cake',
    says: 'A WHOLE one?',
    does: '3, and a big surprise',
    costs: 'ƒ7',
    at: ['road', 'setup'],
    price: 7,
    from: 1,
    meter: -5,
    boost: { rolls: 1, effects: { when: { always: 3 } } },
    surprises: [
      { says: 'Pompom leaves the ground. So does the taxi. You’re 5 minutes further on.', minutes: -5 },
      { says: 'Pompom sneezes, and it’s money. ƒ7 of it.', money: 7 },
      { says: 'Pompom lights up like a lamp. Another 3 on the next roll.', boost: { when: { always: 3 } } },
    ],
  },
];

export const FORMS = Object.fromEntries(forms.map((form) => [form.id, form])) as Record<FormId, Form>;
export const MOVES = Object.fromEntries(moves.map((move) => [move.id, move])) as Record<MoveId, Move>;

/** Who's got one. */
export const POWERS: Partial<Record<DriverId, Power>> = {};

/** Who can be owed. Anything that's still owed at the end of the day comes out of whatever's left. */
export const OWING: Partial<Record<DriverId, Owing>> = {};
