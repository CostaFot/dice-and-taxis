import type { Trait } from '../../game/types.ts';

/**
 * What the newer drivers do. Everything here is made of the effects in `types.ts`, so tuning one
 * is a matter of changing its number, and then its blurb to match. Anything that costs the player
 * goes on a trait they can see. Traits with nothing but a blurb do their work in `powers.ts`.
 */
export const CAST_TRAITS: readonly Trait[] = [
  /* Uncle Cardboard */
  { id: 'almostFree', name: 'Almost free', blurb: 'The cheapest ride in Meterborough, by a long way.', price: 0.3 },
  {
    id: 'surpriseDetours',
    name: 'Surprise detours',
    blurb: 'Rides take anything from a quarter less to a third more. He’s as surprised as you are.',
    wander: [0.75, 1.35],
  },
  {
    id: 'questionableVehicle',
    name: 'Questionable vehicle',
    blurb: 'Bits come off three times as often. He’s got tape, which adds 3.',
    weights: { mechanical: 3 },
    mods: { mechanical: 3 },
  },

  /* Don Vito */
  { id: 'protection', name: 'Protection', blurb: 'Once a ride, he can make trouble with the police or with crime go away.' },
  { id: 'familyBusiness', name: 'Family business', blurb: 'Help isn’t free. He’ll call it in on a later journey: ƒ20, or a favour that could take a while.' },
  {
    id: 'noQuestionsAsked',
    name: 'No questions asked',
    blurb: 'Crime turns up more than twice as often, and he adds 3 to it.',
    weights: { crime: 2.5 },
    mods: { crime: 3 },
  },

  /* Stavros */
  {
    id: 'knowsEveryone',
    name: 'Knows everyone',
    blurb: 'Adds 3 to strokes of luck, and 2 to errands and the police. He was at their wedding.',
    mods: { opportunity: 3, errand: 2, police: 2 },
  },
  { id: 'greekTime', name: 'Greek time', blurb: 'Rides take a tenth longer. He has to say hello to everybody.', drive: 1.1 },
  {
    id: 'unofficialShortcut',
    name: 'Unofficial shortcut',
    blurb: 'Adds 4 to finding the way. Some of it’s through a kitchen.',
    mods: { route: 4 },
  },

  /* Zip */
  { id: 'ridiculouslyFast', name: 'Ridiculously fast', blurb: 'Rides take two fifths less time.', drive: 0.6 },
  {
    id: 'impatient',
    name: 'Impatient',
    blurb: 'Takes 2 off every roll when you’re cutting it fine. He can’t bear it.',
    when: { hurried: -2 },
  },
  {
    id: 'objectCollector',
    name: 'Object collector',
    blurb: 'Stops for anything shiny. There’s ƒ10 in it when that goes well.',
    weights: { opportunity: 3 },
    tips: { good: 10, tags: ['opportunity'], label: 'Something shiny' },
  },

  /* Xandria */
  {
    id: 'battleCry',
    name: 'Battle cry',
    blurb: 'Gets into more than twice as many arguments, and adds 4 to them.',
    weights: { conflict: 2.5 },
    mods: { conflict: 4 },
  },
  { id: 'noGps', name: 'No GPS', blurb: 'Picks her own way. Rides take up to a fifth less, or a fifth more.', wander: [0.8, 1.2] },
  {
    id: 'fearless',
    name: 'Fearless',
    blurb: 'Nothing going on in the city slows her down, or takes anything off her rolls.',
    unbothered: true,
  },

  /* Maximus Fareus */
  { id: 'discipline', name: 'Discipline', blurb: 'Nothing’s ever a disaster. At worst it’s a setback.', softens: true },
  {
    id: 'formation',
    name: 'Formation',
    blurb: 'Adds 3 to traffic and 2 to crowds. He gets them into rows.',
    mods: { traffic: 3, crowd: 2 },
  },
  {
    id: 'allRoads',
    name: 'All roads lead to Rome',
    blurb: 'Keeps finding bits of Roman road. Losing the way is likelier, and he adds 3 to it.',
    weights: { route: 2 },
    mods: { route: 3 },
  },

  /* Miss Behave */
  {
    id: 'showstopper',
    name: 'Showstopper',
    blurb: 'Whenever it goes well, somebody throws ƒ10 at the car.',
    tips: { good: 10, label: 'Thrown at Miss Behave' },
  },
  { id: 'drama', name: 'Drama', blurb: 'Delays last half as long again. She’s milking them.', minutes: { lost: 1.5 } },
  {
    id: 'crowdFavourite',
    name: 'Crowd favourite',
    blurb: 'Crowds find her twice as often, and adore her. Adds 3.',
    weights: { crowd: 2 },
    mods: { crowd: 3 },
  },

  /* Alex */
  {
    id: 'adaptable',
    name: 'Adaptable',
    blurb: 'Whatever the city’s up to, it doesn’t get in their way. Adds 2 while it’s up to it.',
    unbothered: true,
    when: { happening: 2 },
  },
  {
    id: 'unpredictable',
    name: 'Unpredictable',
    blurb: 'Rides take up to a fifth less, or a quarter more. It depends on the song.',
    wander: [0.8, 1.25],
  },
  {
    id: 'playlistRoulette',
    name: 'Playlist roulette',
    blurb: 'Adds anything from −2 to 3 to every roll, depending on what comes on.',
    whim: [-2, -1, 0, 1, 2, 3],
  },

  /* Big Teddy */
  {
    id: 'calmPresence',
    name: 'Calm presence',
    blurb: 'Half as many arguments, and adds 3 to those. Adds 2 to conversations.',
    weights: { conflict: 0.5 },
    mods: { conflict: 3, conversation: 2 },
  },
  {
    id: 'protective',
    name: 'Protective',
    blurb: 'Crowds, crime and arguments are never a disaster.',
    softens: ['conflict', 'crime', 'crowd'],
  },
  {
    id: 'softSpot',
    name: 'Soft spot',
    blurb: 'Always stops for anybody who’s hurt, and adds 3 to it.',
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
    blurb: 'After a good roll she turns it up, and adds 2 to the next one.',
    when: { afterGood: 2 },
  },

  /* Ms Tanaka */
  {
    id: 'efficiency',
    name: 'Efficiency',
    blurb: 'Rides take a tenth less time, whatever the city’s doing.',
    drive: 0.9,
    unbothered: true,
  },
  { id: 'overtime', name: 'Overtime', blurb: 'Bills you ƒ10 for every five minutes an encounter loses.', overtime: 10 },
  {
    id: 'precision',
    name: 'Precision',
    blurb: 'Adds 3 to finding the way and 2 to traffic. She’s got it in a spreadsheet.',
    mods: { route: 3, traffic: 2 },
  },

  /* Priya */
  {
    id: 'resourceful',
    name: 'Resourceful',
    blurb: 'A third of the time, a bad result is sorted out before you’ve noticed it.',
    shrugs: {
      chance: 0.33,
      text: 'Priya has already sorted it out. It took a hairgrip, two phone calls and somebody’s ladder.',
      news: 'Taxi trouble solved with hairgrip',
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
    blurb: 'Rides take a seventh less time, and he adds 2 to traffic.',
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
    blurb: 'Adds 3 to the roll after a bad one. He’ll have learned something.',
    when: { afterBad: 3 },
  },
  {
    id: 'unexpectedAdvice',
    name: 'Unexpected advice',
    blurb: 'Adds 1 to every roll. It takes him a minute a stop to explain why.',
    when: { always: 1 },
    minutes: { stop: 1 },
  },
  {
    id: 'calm',
    name: 'Calm',
    blurb: 'Hardly any arguments. Adds 2 to every roll when you’re cutting it fine.',
    weights: { conflict: 0.3 },
    when: { hurried: 2 },
  },

  /* Jiyoon */
  {
    id: 'comboStreak',
    name: 'Combo streak',
    blurb: 'Every good roll in a row adds more to the next one. A bad one ends it.',
  },
  { id: 'rageQuit', name: 'Rage quit', blurb: 'Takes 2 off the roll after a bad one.', when: { afterBad: -2 } },
  {
    id: 'reactionTime',
    name: 'Reaction time',
    blurb: 'Adds 2 to traffic and animals. She’d seen them already.',
    mods: { traffic: 2, animal: 2 },
  },

  /* The Influencer */
  {
    id: 'liveStream',
    name: 'Live stream',
    blurb: 'Disaster gets views. You get ƒ10 of it whenever things go badly.',
    tips: { bad: 10, label: 'Your share of the views' },
  },
  {
    id: 'attentionSeeker',
    name: 'Attention seeker',
    blurb: 'Rides take a tenth longer, and crowds turn up twice as often.',
    drive: 1.1,
    weights: { crowd: 2 },
  },
  {
    id: 'sponsoredRide',
    name: 'Sponsored ride',
    blurb: 'Somebody’s paying for this. ƒ10 of it is yours on arrival.',
    bonus: {
      money: 10,
      label: 'Sponsored ride',
      text: 'The ride was sponsored by a mattress. You held it up twice, so some of that’s yours.',
      news: 'Taxi ride sponsored by mattress',
    },
  },

  /* Auntie Cassandra */
  {
    id: 'knowsTheTruth',
    name: 'Knows the truth',
    blurb: 'Adds 3 to conversations, and 4 to everything when the city turns strange.',
    mods: { conversation: 3 },
  },
  {
    id: 'paranoia',
    name: 'Paranoia',
    blurb: 'Takes 2 off anything with police or a crowd in it. She knows who they work for.',
    mods: { police: -2, crowd: -2 },
  },
  {
    id: 'preparedFolder',
    name: 'Prepared folder',
    blurb: 'The first disaster of a ride turns out to be in the folder.',
    saves: {
      text: 'Auntie Cassandra opens the folder. It’s all in there, with a diagram and a spare. It’s dealt with in a minute.',
      news: 'Woman had folder ready',
    },
  },

  /* Mr Mortimer */
  {
    id: 'noFear',
    name: 'No fear',
    blurb: 'Adds 3 to medical trouble, and 2 to crime and arguments. The city doesn’t slow him down.',
    unbothered: true,
    mods: { medical: 3, crime: 2, conflict: 2 },
  },
  { id: 'funeralDiscount', name: 'Funeral discount', blurb: 'A third off after dark. He says it’s quieter.', nightPrice: 0.67 },
  {
    id: 'grimHumour',
    name: 'Grim humour',
    blurb: 'Conversations and arguments go brilliantly or terribly. It’s the jokes.',
    extremes: ['conversation', 'conflict'],
  },

  /* Captain Altitude */
  {
    id: 'runwayMentality',
    name: 'Runway mentality',
    blurb: 'A third faster in Upper Idling, Hard Shoulder and Layby-on-Sea, where it’s flat.',
    pace: { upperIdling: 0.67, hardShoulder: 0.67, laybyOnSea: 0.67 },
  },
  {
    id: 'turbulence',
    name: 'Turbulence',
    blurb: 'Takes 2 off engine trouble and animals, and 1 off traffic. Please stay in your seat.',
    mods: { mechanical: -2, animal: -2, traffic: -1 },
  },
  { id: 'autopilot', name: 'Autopilot', blurb: 'Adds 4 to finding the way. He isn’t doing it.', mods: { route: 4 } },

  /* Mr Snooze */
  {
    id: 'halfAsleep',
    name: 'Half asleep',
    blurb: 'Adds anything from −3 to 4 to every roll. He doesn’t know either.',
    whim: [-3, -1, 0, 2, 4],
  },
  {
    id: 'sleepsLucky',
    name: 'Lucky, somehow',
    blurb: 'Two bad results in five turn out to have been a dream.',
    shrugs: {
      chance: 0.4,
      text: 'Mr Snooze turns over. It was only a dream. You’re still in the car, and he’s still asleep.',
      news: 'It was all a dream',
    },
  },
  {
    id: 'unconscious',
    name: 'Unconscious',
    blurb: 'Three things in ten never happen. He’s drifted past them.',
    avoids: { chance: 0.3, text: 'Something was about to happen. {driver} has drifted past it.' },
  },

  /* Professor Chronos */
  {
    id: 'temporalShift',
    name: 'Temporal shift',
    blurb: 'Rides take anything from half as long to a fifth more. You may have arrived already.',
    wander: [0.5, 1.2],
  },
  { id: 'futureKnowledge', name: 'Future knowledge', blurb: 'Tells you how the dice will land before you choose.', foresight: true },
  {
    id: 'paradox',
    name: 'Paradox',
    blurb: 'Three bad results in ten are undone before they’ve happened.',
    shrugs: {
      chance: 0.3,
      text: 'Professor Chronos pulls the lever. That never happened to you. It happened to somebody in 1642.',
      news: 'Accident fails to have happened',
    },
  },

  /* The Examiner */
  {
    id: 'strict',
    name: 'Strict',
    blurb: 'The police, breakdowns and most crime leave her alone. They’ve been told.',
    weights: { police: 0.3, mechanical: 0.3, crime: 0.5 },
  },
  {
    id: 'constantCommentary',
    name: 'Constant commentary',
    blurb: 'Every stop takes a minute longer, so she can tell you what you did.',
    minutes: { stop: 1 },
  },
  {
    id: 'safetyFirst',
    name: 'Safety first',
    blurb: 'Nothing on the road is ever a disaster: not traffic, the engine, animals or the way.',
    softens: ['traffic', 'route', 'mechanical', 'animal'],
  },

  /* Pablo the Poet */
  {
    id: 'charisma',
    name: 'Charisma',
    blurb: 'Adds 3 to conversations, crowds and strokes of luck.',
    mods: { conversation: 3, crowd: 3, opportunity: 3 },
  },
  { id: 'distraction', name: 'Distraction', blurb: 'Rides take a seventh longer. There was a puddle.', drive: 1.15 },
  {
    id: 'poetry',
    name: 'Poetry',
    blurb: 'When a conversation or a crowd goes well, somebody pays you ƒ10 to make him stop.',
    tips: { good: 10, tags: ['conversation', 'crowd'], label: 'To stop the poem' },
  },

  /* Rex Rocket */
  {
    id: 'precisionRacing',
    name: 'Precision racing',
    blurb: 'A quarter faster on open roads, and a fifth slower in Old Toll and Much Honking.',
    pace: { contraflow: 0.75, extraTime: 0.75, laybyOnSea: 0.75, upperIdling: 0.75, hardShoulder: 0.75, culDeSac: 0.75, oldToll: 1.2, muchHonking: 1.2 },
  },
  { id: 'turboBoost', name: 'Turbo boost', blurb: 'Every good roll saves another 3 minutes. There’s a button.', minutes: { good: -3 } },
  {
    id: 'showmanship',
    name: 'Showmanship',
    blurb: 'Takes 1 off every roll for showing off, and earns ƒ10 when it works.',
    when: { always: -1 },
    tips: { good: 10, label: 'Prize money' },
  },

  /* The Blur */
  {
    id: 'lightningReflexes',
    name: 'Lightning reflexes',
    blurb: 'Rides take a quarter less time. Adds 3 to traffic and animals.',
    drive: 0.75,
    mods: { traffic: 3, animal: 3 },
  },
  {
    id: 'overshoots',
    name: 'Ahead of herself',
    blurb: 'Goes past every stop and has to come back. That’s 2 minutes each.',
    minutes: { stop: 2 },
  },
  { id: 'timeDilation', name: 'Time dilation', blurb: 'Delays only last half as long.', minutes: { lost: 0.5 } },

  /* Momentum Bird */
  {
    id: 'escapeArtist',
    name: 'Escape artist',
    blurb: 'Half of the police, crowds, crime and arguments never catch her.',
    avoids: { chance: 0.5, tags: ['police', 'crowd', 'crime', 'conflict'], text: '{driver} went past something. It’s still spinning.' },
  },
  {
    id: 'noBrakes',
    name: 'No brakes',
    blurb: 'Rides take a quarter less time, but you never get to choose the second option.',
    drive: 0.75,
    refuses: true,
  },
  {
    id: 'tunnelVision',
    name: 'Tunnel vision',
    blurb: 'Never gets lost. Never notices anything either: takes 2 off errands and strokes of luck.',
    weights: { route: 0.2 },
    mods: { errand: -2, opportunity: -2 },
  },

  /* Voltage */
  { id: 'electricBoost', name: 'Electric boost', blurb: 'Good rolls charge her up. Charged, she’s faster and rolls better.' },
  { id: 'overload', name: 'Overload', blurb: 'At 4 Charge she’s better still, and blows ƒ10 of fuses a stop.' },
  {
    id: 'staticShock',
    name: 'Static shock',
    blurb: 'Trouble with the car goes brilliantly or terribly. It’s all electrical.',
    extremes: ['mechanical'],
  },

  /* Old Man Flashstep */
  {
    id: 'silentArrival',
    name: 'Silent arrival',
    blurb: 'Half of the police, crowds and conversations never notice you.',
    avoids: { chance: 0.5, tags: ['police', 'crowd', 'conversation'], text: 'Nobody saw you go by. {driver} was behind them.' },
  },
  {
    id: 'ancientKnees',
    name: 'Ancient knees',
    blurb: 'Takes 2 off the first roll of the ride, until he’s warmed up.',
    when: { first: -2 },
  },
  { id: 'reflexes', name: 'Reflexes', blurb: 'Adds 3 to traffic and animals.', mods: { traffic: 3, animal: 3 } },

  /* Grit */
  { id: 'berserker', name: 'Berserker', blurb: 'Every stop makes him angrier, and bad ones twice as much. Angrier is better.' },
  { id: 'collateralDamage', name: 'Collateral damage', blurb: 'Once he’s Berserker, even a good roll breaks something. You pay for it.' },
  {
    id: 'ironWill',
    name: 'Iron will',
    blurb: 'Nothing in the city slows him down. Adds 2 to every roll when you’re cutting it fine.',
    unbothered: true,
    when: { hurried: 2 },
  },

  /* Barry Burst */
  { id: 'powerSurge', name: 'Power surge', blurb: 'Good rolls fill his Power. He turns into Super Barry at 5, and Mega Barry at 8.' },
  { id: 'hungry', name: 'Hungry', blurb: 'Bad rolls drain his Power. Under 2 he takes 2 off everything until he’s fed.' },
  { id: 'overcharge', name: 'Overcharge', blurb: 'At 9 Power he can go Beyond Reason for one roll. It empties him, and the bumper’s on you.' },

  /* Madoria */
  { id: 'wishGranted', name: 'Wish granted', blurb: 'Once a ride, she can turn a bad result into the best one there was.' },
  {
    id: 'contractualObligation',
    name: 'Contractual obligation',
    blurb: 'A wish is ƒ20, and more if you already owe her. Until it’s paid, 1 off every roll in any cab.',
  },
  { id: 'dreadAccumulation', name: 'Dread accumulation', blurb: 'The more you owe her, the worse she drives.' },

  /* Hexa */
  { id: 'temptingOffer', name: 'Tempting offer', blurb: 'Sells you better dice, safer dice or another go.' },
  { id: 'tinyPrint', name: 'Tiny print', blurb: 'Every deal says what it costs. Some of it’s due on arrival.' },
  {
    id: 'cuteDistraction',
    name: 'Cute distraction',
    blurb: 'Adds 2 to crowds, animals and arguments. Sulks if nobody makes a fuss of it.',
    mods: { crowd: 2, animal: 2, conflict: 2 },
  },

  /* Gearshift */
  { id: 'alternateMode', name: 'Alternate mode', blurb: 'Switches between Taxi, Robot and Heavy. Each one’s good at something else.' },
  { id: 'mechanicalWear', name: 'Mechanical wear', blurb: 'Every switch wears him out. At 4 he rolls worse, and drops ƒ10 of parts a stop.' },
  {
    id: 'passengerSafety',
    name: 'Passenger safety directive',
    blurb: 'Crime, arguments and medical trouble are never a disaster. Charges are halved.',
    softens: ['crime', 'conflict', 'medical'],
    charges: 0.5,
  },

  /* Lady Overdrive */
  { id: 'combatProtocols', name: 'Combat protocols', blurb: 'Pick one before you set off: faster, safer, or knowing how the dice will land.' },
  { id: 'powerBudget', name: 'Power budget', blurb: 'Three Energy a ride. The first protocol takes 1, and any more on the way take 2.' },
  {
    id: 'commandPresence',
    name: 'Command presence',
    blurb: 'Adds 2 to crowds, arguments and medical trouble. People stand up straight.',
    mods: { crowd: 2, conflict: 2, medical: 2 },
  },

  /* Pompom */
  { id: 'snackPower', name: 'Snack power', blurb: 'Feed it, and something good happens. Nobody can tell you what.' },
  { id: 'bottomlessAppetite', name: 'Bottomless appetite', blurb: 'Hungrier at every stop. At 4 it rolls worse, and buys its own lunch with your money.' },
  {
    id: 'unexplainedPotential',
    name: 'Unexplained potential',
    blurb: 'One roll in five gets 5 added to it. Nobody’s ever explained why.',
    whim: [0, 0, 0, 0, 5],
  },
];
