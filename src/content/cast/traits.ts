import type { Trait } from '../../game/types.ts';
import { ONAIR_TRAITS } from './onair.ts';
import { MOVIE_TRAITS } from './movie.ts';
import { SCIFI_TRAITS } from './scifi.ts';

/**
 * What the newer drivers do. Everything here is made of the effects in `types.ts`, so tuning one
 * is a matter of changing its number, and then its blurb to match. Anything that costs the player
 * goes on a trait they can see. Traits with nothing but a blurb do their work in `powers.ts`.
 */
export const CAST_TRAITS: readonly Trait[] = [
  /* Uncle Cardboard */
  { id: 'almostFree', name: 'Almost free', blurb: 'The cheapest ride in the city.', price: 0.3 },
  {
    id: 'surpriseDetours',
    name: 'Surprise detours',
    short: 'Detours',
    blurb: 'Drives anything from 25% faster to 35% slower. He’s as surprised as you are.',
    wander: [0.75, 1.35],
  },
  {
    id: 'questionableVehicle',
    name: 'Questionable vehicle',
    blurb: 'Bits fall off. Adds 3 to taping them.',
    weights: { mechanical: 3 },
    mods: { mechanical: 3 },
  },

  /* Don Meteretti */
  { id: 'protection', name: 'Protection', blurb: 'Once a ride, he makes police or crime go away.' },
  { id: 'familyBusiness', name: 'Family business', short: 'Family', blurb: 'Help isn’t free. He’ll want ƒ20 or a favour, on a later journey.' },
  {
    id: 'noQuestionsAsked',
    name: 'No questions asked',
    blurb: 'Crime turns up a lot. He adds 3 to it.',
    weights: { crime: 2.5 },
    mods: { crime: 3 },
  },

  /* Stavros */
  {
    id: 'knowsEveryone',
    name: 'Knows everyone',
    short: 'Connected',
    blurb: 'Adds 3 to strokes of luck, errands and the police. He was at their wedding.',
    mods: { opportunity: 3, errand: 3, police: 3 },
  },
  { id: 'greekTime', name: 'Greek time', blurb: 'Drives 10% slower, for saying hello.', drive: 1.1 },
  {
    id: 'unofficialShortcut',
    name: 'Unofficial shortcut',
    blurb: 'Adds 4 to finding the way, by kitchen.',
    mods: { route: 4 },
  },

  /* Zip */
  { id: 'ridiculouslyFast', name: 'Ridiculously fast', short: 'Ridiculous', blurb: 'Drives 40% faster.', drive: 0.6 },
  {
    id: 'impatient',
    name: 'Impatient',
    blurb: 'Takes 2 off rolls when you’re short of time.',
    when: { hurried: -2 },
  },
  {
    id: 'objectCollector',
    name: 'Object collector',
    blurb: 'Stops for anything shiny, and for any shoe. You get ƒ10 when that goes well.',
    weights: { opportunity: 3 },
    tips: { good: 10, tags: ['opportunity'], label: 'Something shiny' },
  },

  /* Xandria */
  {
    id: 'battleCry',
    name: 'Battle cry',
    blurb: 'Twice the arguments. She adds 4 to them.',
    weights: { conflict: 2.5 },
    mods: { conflict: 4 },
  },
  { id: 'noGps', name: 'No GPS', blurb: 'Picks her own way. Anything from 20% faster to 20% slower.', wander: [0.8, 1.2] },
  {
    id: 'fearless',
    name: 'Fearless',
    blurb: 'The city can’t slow her down.',
    unbothered: true,
  },

  /* Maximus Fareus */
  { id: 'discipline', name: 'Discipline', blurb: 'Nothing’s a disaster. At worst it’s a setback.', softens: true },
  {
    id: 'formation',
    name: 'Formation',
    blurb: 'Adds 3 to traffic, and 2 to crowds, in rows.',
    mods: { traffic: 3, crowd: 2 },
  },
  {
    id: 'allRoads',
    name: 'All roads lead to Rome',
    blurb: 'Keeps finding Roman road. You get lost more, and he adds 3 to finding the way.',
    weights: { route: 2 },
    mods: { route: 3 },
  },

  /* Carrie Mehome */
  {
    id: 'showstopper',
    name: 'Showstopper',
    blurb: 'Whenever it goes well, somebody throws ƒ10 at the car.',
    tips: { good: 10, label: 'Thrown at Carrie Mehome' },
  },
  { id: 'drama', name: 'Drama', blurb: 'Delays last half as long again. She’s milking them.', minutes: { lost: 1.5 } },
  {
    id: 'crowdFavourite',
    name: 'Crowd favourite',
    blurb: 'Twice as many crowds. Adds 3 to them.',
    weights: { crowd: 2 },
    mods: { crowd: 3 },
  },

  /* Alex */
  {
    id: 'adaptable',
    name: 'Adaptable',
    blurb: 'Nothing in the city slows them down. It adds 2.',
    unbothered: true,
    when: { happening: 2 },
  },
  {
    id: 'unpredictable',
    name: 'Unpredictable',
    blurb: 'Drives anything from 20% faster to 25% slower. It depends on the beat.',
    wander: [0.8, 1.25],
  },
  {
    id: 'playlistRoulette',
    name: 'Playlist roulette',
    blurb: 'Adds −2 to 3, depending on the song.',
    whim: [-2, -1, 0, 1, 2, 3],
  },

  /* Big Teddy */
  {
    id: 'calmPresence',
    name: 'Calm presence',
    short: 'Calm',
    blurb: 'Half as many arguments, and adds 3 to those. Adds 2 to conversations.',
    weights: { conflict: 0.5 },
    mods: { conflict: 3, conversation: 2 },
  },
  {
    id: 'protective',
    name: 'Protective',
    blurb: 'No disasters with crowds, crime or arguments.',
    softens: ['conflict', 'crime', 'crowd'],
  },
  {
    id: 'softSpot',
    name: 'Soft spot',
    blurb: 'Always stops for the injured, and adds 3.',
    weights: { medical: 2 },
    mods: { medical: 3 },
  },

  /* Roxie, who's protective as well */
  {
    id: 'roadRage',
    name: 'Road rage',
    blurb: 'Traffic and arguments go brilliantly or terribly. There’s nothing in between.',
    extremes: ['traffic', 'conflict'],
  },
  {
    id: 'heavyMetal',
    name: 'Heavy metal',
    blurb: 'A good roll adds 2 to the next. It’s louder.',
    when: { afterGood: 2 },
  },

  /* Ms Tanaka */
  {
    id: 'efficiency',
    name: 'Efficiency',
    blurb: 'Drives 10% faster, whatever the city’s doing.',
    drive: 0.9,
    unbothered: true,
  },
  { id: 'overtime', name: 'Overtime', blurb: 'Bills you ƒ10 for every five minutes an encounter loses.', overtime: 10 },
  {
    id: 'precision',
    name: 'Precision',
    blurb: 'Adds 3 to finding the way, and 2 to traffic.',
    mods: { route: 3, traffic: 2 },
  },

  /* Priya */
  {
    id: 'resourceful',
    name: 'Resourceful',
    blurb: 'A third of bad results are already sorted.',
    shrugs: {
      chance: 2 / 6,
      text: 'Priya has already sorted it out. It took a hairgrip, two phone calls and somebody’s ladder.',
      news: 'Taxi trouble solved with hairgrip',
      missed: '{driver} hadn’t got one of those sorted.',
    },
  },
  { id: 'negotiator', name: 'Negotiator', blurb: 'Halves whatever an encounter charges you.', charges: 0.5 },
  {
    id: 'localNetwork',
    name: 'Local network',
    blurb: 'Adds 2 in Much Honking, Old Toll and Layby-on-Sea. Somebody there owes her a favour.',
    places: { muchHonking: 2, oldToll: 2, laybyOnSea: 2 },
  },

  /* Kenji */
  {
    id: 'precisionDriving',
    name: 'Precision driving',
    blurb: 'Drives 15% faster, and adds 2 to traffic.',
    drive: 0.85,
    mods: { traffic: 2 },
  },
  { id: 'drift', name: 'Drift', blurb: 'Every good roll saves another 2 minutes, sideways.', minutes: { good: -2 } },
  {
    id: 'oldSchool',
    name: 'Old school',
    blurb: 'Adds 4 to anything wrong with the car. He built most of it.',
    mods: { mechanical: 4 },
  },

  /* Singh */
  {
    id: 'wisdom',
    name: 'Wisdom',
    blurb: 'Adds 3 to the roll after a bad one. It’s a lesson.',
    when: { afterBad: 3 },
  },
  {
    id: 'unexpectedAdvice',
    name: 'Unexpected advice',
    short: 'Advice',
    blurb: 'Adds 1 to every roll. It takes him a minute a stop to explain why.',
    when: { always: 1 },
    minutes: { stop: 1 },
  },
  {
    id: 'calm',
    name: 'Calm',
    blurb: 'Few arguments. Adds 2 when you’re short of time.',
    weights: { conflict: 0.3 },
    when: { hurried: 2 },
  },

  /* Jiyoon */
  {
    id: 'comboStreak',
    name: 'Combo streak',
    short: 'Combo',
    blurb: 'Every good roll in a row adds more to the next one. A bad one ends it.',
  },
  { id: 'rageQuit', name: 'Rage quit', blurb: 'Takes 2 off the roll after a bad one.', when: { afterBad: -2 } },
  {
    id: 'reactionTime',
    name: 'Reaction time',
    blurb: 'Adds 2 to traffic and animals.',
    mods: { traffic: 2, animal: 2 },
  },

  /* The Influencer */
  {
    id: 'liveStream',
    name: 'Live stream',
    blurb: 'Disaster gets views. A bad roll pays you ƒ10.',
    tips: { bad: 10, label: 'Your share of the views' },
  },
  {
    id: 'attentionSeeker',
    name: 'Attention seeker',
    short: 'Attention',
    blurb: 'Drives 10% slower. Crowds turn up twice as often, and add 3.',
    drive: 1.1,
    weights: { crowd: 2 },
    mods: { crowd: 3 },
  },
  {
    id: 'sponsoredRide',
    name: 'Sponsored ride',
    blurb: 'The ride’s got a sponsor. You get ƒ20.',
    bonus: {
      money: 20,
      label: 'Sponsored ride',
      text: 'The ride was sponsored by a mattress. You held it up twice, so some of that’s yours.',
      news: 'Taxi ride sponsored by mattress',
    },
  },

  /* Auntie Cassandra */
  {
    id: 'knowsTheTruth',
    name: 'Knows the truth',
    short: 'The truth',
    blurb: 'Adds 3 to conversations, and 4 to everything when the city turns strange.',
    mods: { conversation: 3 },
  },
  {
    id: 'paranoia',
    name: 'Paranoia',
    blurb: 'Takes 2 off police and crowds. They’re in on it.',
    mods: { police: -2, crowd: -2 },
  },
  {
    id: 'preparedFolder',
    name: 'Prepared folder',
    blurb: 'The first disaster’s already in her folder.',
    saves: {
      text: 'Auntie Cassandra opens the folder. It’s all in there, with a diagram and a spare. It’s dealt with in a minute.',
      news: 'Woman had folder ready',
    },
  },

  /* Mr Mortimer */
  {
    id: 'noFear',
    name: 'No fear',
    blurb: 'The city can’t slow him down. Adds 3 to medical trouble, and 2 to crime and arguments.',
    unbothered: true,
    mods: { medical: 3, crime: 2, conflict: 2 },
  },
  { id: 'funeralDiscount', name: 'Funeral discount', short: 'Funerals', blurb: 'A third off after dark. He says it’s quieter.', nightPrice: 0.67 },
  {
    id: 'grimHumour',
    name: 'Grim humour',
    blurb: 'Talking goes brilliantly, or terribly.',
    extremes: ['conversation', 'conflict'],
  },

  /* Captain Altitude */
  {
    id: 'runwayMentality',
    name: 'Runway mentality',
    short: 'Runway',
    blurb: 'Drives 33% faster in Upper Idling, Hard Shoulder and Layby-on-Sea, where it’s flat.',
    pace: { upperIdling: 0.67, hardShoulder: 0.67, laybyOnSea: 0.67 },
  },
  {
    id: 'turbulence',
    name: 'Turbulence',
    blurb: 'Takes 2 off engines and animals, 1 off traffic.',
    mods: { mechanical: -2, animal: -2, traffic: -1 },
  },
  { id: 'autopilot', name: 'Autopilot', blurb: 'Adds 4 to finding the way. He isn’t doing it.', mods: { route: 4 } },

  /* Mr Snooze */
  {
    id: 'halfAsleep',
    name: 'Half asleep',
    blurb: 'Adds −3 to 4. He doesn’t know which either.',
    whim: [-3, -1, 0, 2, 4],
  },
  {
    id: 'sleepsLucky',
    name: 'Oddly lucky',
    blurb: 'A third of bad rolls were only a dream.',
    shrugs: {
      chance: 2 / 6,
      text: 'Mr Snooze turns over. It was only a dream. You’re still in the car, and he’s still asleep.',
      news: 'It was all a dream',
      missed: '{driver} checks. This one isn’t a dream.',
    },
  },
  {
    id: 'unconscious',
    name: 'Unconscious',
    blurb: 'A third of things never happen. He’s drifted past them.',
    avoids: { chance: 2 / 6, text: 'Something was about to happen. {driver} has drifted past it.', missed: '{driver} didn’t drift far enough.' },
  },

  /* Professor Chronos */
  {
    id: 'temporalShift',
    name: 'Temporal shift',
    short: 'Temporal',
    blurb: 'Drives anything from 50% faster to 20% slower. You may have arrived already.',
    wander: [0.5, 1.2],
  },
  { id: 'futureKnowledge', name: 'Future knowledge', short: 'Foresight', blurb: 'Tells you how the dice will land.', foresight: true },
  {
    id: 'paradox',
    name: 'Paradox',
    blurb: 'A third of bad results never happened.',
    shrugs: {
      chance: 2 / 6,
      text: 'Professor Chronos pulls the lever. That never happened to you. It happened to somebody in 1642.',
      news: 'Accident fails to have happened',
      missed: 'It happened. {driver} has checked twice.',
    },
  },

  /* The Examiner */
  {
    id: 'strict',
    name: 'Strict',
    blurb: 'Half of the police, breakdowns and crime never happen. They’ve been told.',
    avoids: { chance: 3 / 6, tags: ['police', 'mechanical', 'crime'], text: 'Something was about to happen. {driver} has told it not to.', missed: '{driver} told it not to. It didn’t listen.' },
  },
  {
    id: 'constantCommentary',
    name: 'Constant commentary',
    short: 'Commentary',
    blurb: 'A minute a stop, on your mistakes.',
    minutes: { stop: 1 },
  },
  {
    id: 'safetyFirst',
    name: 'Safety first',
    blurb: 'Adds 2 to rolls on the road. No disasters.',
    softens: ['traffic', 'route', 'mechanical', 'animal'],
    mods: { traffic: 2, route: 2, mechanical: 2, animal: 2 },
  },

  /* Pablo the Poet */
  {
    id: 'charisma',
    name: 'Charisma',
    blurb: 'Adds 3 to conversations, crowds and luck.',
    mods: { conversation: 3, crowd: 3, opportunity: 3 },
  },
  { id: 'distraction', name: 'Distraction', blurb: 'Drives 10% slower. He saw a puddle.', drive: 1.1 },
  {
    id: 'poetry',
    name: 'Poetry',
    blurb: 'When a conversation or a crowd goes well, somebody pays you ƒ10 to make him stop.',
    tips: { good: 10, tags: ['conversation', 'crowd'], label: 'To stop the poem' },
  },

  /* Roland Rocket */
  {
    id: 'precisionRacing',
    name: 'Precision racing',
    blurb: 'Drives 25% faster on open roads, and 20% slower in Old Toll and Much Honking.',
    pace: { contraflow: 0.75, extraTime: 0.75, laybyOnSea: 0.75, upperIdling: 0.75, hardShoulder: 0.75, culDeSac: 0.75, oldToll: 1.2, muchHonking: 1.2 },
  },
  { id: 'turboBoost', name: 'Turbo boost', short: 'Turbo', blurb: 'A good roll saves 3 minutes. There’s a button.', minutes: { good: -3 } },
  {
    id: 'showmanship',
    name: 'Showmanship',
    blurb: 'Takes 1 off every roll. Pays ƒ10 if it works.',
    when: { always: -1 },
    tips: { good: 10, label: 'Prize money' },
  },

  /* The Smudge */
  {
    id: 'lightningReflexes',
    name: 'Lightning reflexes',
    short: 'Lightning',
    blurb: 'Drives 25% faster. Adds 3 to traffic and animals.',
    drive: 0.75,
    mods: { traffic: 3, animal: 3 },
  },
  {
    id: 'overshoots',
    name: 'Overshoots',
    blurb: 'Goes past every stop, then 2 minutes back.',
    minutes: { stop: 2 },
  },
  { id: 'timeDilation', name: 'Time dilation', blurb: 'Delays only last half as long.', minutes: { lost: 0.5 } },

  /* Momentum Bird */
  {
    id: 'escapeArtist',
    name: 'Escape artist',
    blurb: 'Half of the police, crowds, crime and arguments never catch her.',
    avoids: { chance: 3 / 6, tags: ['police', 'crowd', 'crime', 'conflict'], text: '{driver} went past something. It’s still spinning.', missed: 'This one caught up with {driver}.' },
  },
  {
    id: 'noBrakes',
    name: 'No brakes',
    blurb: 'Drives 25% faster. You only get one option.',
    drive: 0.75,
    refuses: true,
  },
  {
    id: 'tunnelVision',
    name: 'Tunnel vision',
    blurb: 'Never lost. Takes 2 off errands and luck.',
    weights: { route: 0.2 },
    mods: { errand: -2, opportunity: -2 },
  },

  /* Voltage */
  { id: 'electricBoost', name: 'Electric boost', blurb: 'Good rolls charge her up. Charged, she’s faster and rolls better.' },
  { id: 'overload', name: 'Overload', blurb: 'At 4 Charge, she blows ƒ10 of fuses a stop.' },
  {
    id: 'staticShock',
    name: 'Static cling',
    blurb: 'Car trouble goes brilliantly, or terribly.',
    extremes: ['mechanical'],
  },

  /* Old Man Flashstep */
  {
    id: 'silentArrival',
    name: 'Silent arrival',
    blurb: 'Drives 10% faster. Half of the police, crowds and conversations never notice you.',
    drive: 0.9,
    avoids: { chance: 3 / 6, tags: ['police', 'crowd', 'conversation'], text: 'Nobody saw you go by. {driver} was behind them.', missed: 'Somebody noticed {driver}.' },
  },
  {
    id: 'ancientKnees',
    name: 'Ancient knees',
    short: 'Knees',
    blurb: 'Takes 2 off the first roll of the ride.',
    when: { first: -2 },
  },
  { id: 'reflexes', name: 'Reflexes', blurb: 'Adds 3 to traffic and animals.', mods: { traffic: 3, animal: 3 } },

  /* Ruts */
  { id: 'berserker', name: 'Livid', blurb: 'Every stop makes him angrier, and bad ones twice as much. Angrier is better.' },
  { id: 'collateralDamage', name: 'Collateral damage', short: 'Collateral', blurb: 'When livid, he breaks things. You pay.', rules: 'It’s ƒ10 for every good roll from 2 Rage, and ƒ20 from 4.' },
  {
    id: 'ironWill',
    name: 'Iron will',
    blurb: 'The city can’t slow him. Adds 2 if time’s short.',
    unbothered: true,
    when: { hurried: 2 },
  },

  /* Barry Burst */
  { id: 'powerSurge', name: 'Power surge', blurb: 'Good rolls fill his Power. His hair goes mint at 5, and strawberry at 8.' },
  { id: 'hungry', name: 'Hungry', blurb: 'Bad rolls drain it. Under 2 Power, takes 2 off.' },
  { id: 'overcharge', name: 'Overcharge', blurb: 'Extremely Vanilla at 9 Power, for ƒ20.' },

  /* Clementine */
  { id: 'wishGranted', name: 'Wish granted', short: 'Wishes', blurb: 'Once a ride, Fine or worse becomes Brilliant.' },
  {
    id: 'contractualObligation',
    name: 'Contractual obligation',
    short: 'Obligation',
    blurb: 'A wish is ƒ20, one at a time. Takes 1 off every roll, in any cab, until it’s paid.',
  },
  { id: 'dreadAccumulation', name: 'Dread accumulation', blurb: 'While you owe her, it shows.' },

  /* Hexa */
  { id: 'temptingOffer', name: 'Tempting offer', short: 'Offer', blurb: 'Sells better dice, safer dice or another go.' },
  { id: 'tinyPrint', name: 'Tiny print', blurb: 'It’s all in there. Some of it’s due on arrival.', rules: 'The button says how much before you press it.' },
  {
    id: 'cuteDistraction',
    name: 'Cute distraction',
    blurb: 'Adds 2 to crowds, animals and arguments. Sulks if nobody makes a fuss of it.',
    mods: { crowd: 2, animal: 2, conflict: 2 },
  },

  /* Gearshift */
  { id: 'alternateMode', name: 'Alternate mode', blurb: 'Taxi, Robot or Heavy. Pick one for the job.' },
  { id: 'mechanicalWear', name: 'Mechanical wear', short: 'Wear', blurb: 'At 4 he rolls worse and costs ƒ10 a stop.' },
  {
    id: 'passengerSafety',
    name: 'Passenger safety directive',
    blurb: 'Crime, arguments and injuries are never a disaster. Charges are halved.',
    softens: ['crime', 'conflict', 'medical'],
    charges: 0.5,
  },

  /* Lady Overdrive */
  { id: 'combatProtocols', name: 'Combat protocols', short: 'Protocols', blurb: 'Pick one before you set off: faster, safer, or knowing how the dice will land.' },
  { id: 'powerBudget', name: 'Power budget', short: 'Budget', blurb: '3 Energy. The first takes 1, the others 2.' },
  {
    id: 'commandPresence',
    name: 'Command presence',
    blurb: 'Crowds, arguments, injuries: adds 2.',
    mods: { crowd: 2, conflict: 2, medical: 2 },
  },

  /* Dollop */
  { id: 'snackPower', name: 'Snack power', blurb: 'Feed it, and something nice happens.' },
  { id: 'bottomlessAppetite', name: 'Bottomless appetite', short: 'Bottomless', blurb: 'Hungrier at every stop. At 4 it rolls worse, and buys its own lunch with your money.' },
  {
    id: 'unexplainedPotential',
    name: 'Unexplained potential',
    blurb: 'One roll in five gets 5 added to it.',
    whim: [0, 0, 0, 0, 5],
  },
  ...ONAIR_TRAITS,
  ...SCIFI_TRAITS,
  ...MOVIE_TRAITS,
];
