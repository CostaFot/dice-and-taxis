/** Everything the game rules pass around. No React and no DOM in `src/game`. */

export type Stars = 1 | 2 | 3 | 4 | 5;

/** What one journey is worth, by how early you got there. Not to be confused with a driver’s stars. */
export type JourneyStars = 1 | 2 | 3;

/** How a roll went, worst first. */
export type Band = 'disaster' | 'rough' | 'fine' | 'brilliant';

/** What an encounter is about. Traits use these to make events likelier, or to change the roll. */
export type Tag =
  | 'police'
  | 'traffic'
  | 'route'
  | 'errand'
  | 'mechanical'
  | 'opportunity'
  | 'conversation'
  | 'crowd'
  | 'crime'
  | 'medical'
  | 'animal'
  | 'conflict';

/** The four places a day can happen in. */
export type CityId = 'normal' | 'future' | 'fantasy' | 'eldritch';

export type DistrictId =
  | 'muchHonking'
  | 'contraflow'
  | 'oldToll'
  | 'extraTime'
  | 'laybyOnSea'
  | 'upperIdling'
  | 'hardShoulder'
  | 'culDeSac'
  | 'dueProcess'
  | 'synergyHeights'
  | 'dryDock'
  | 'upsell'
  | 'standardLiving'
  | 'underneath'
  | 'output'
  | 'outOfScope'
  | 'quibbleHill'
  | 'misspell'
  | 'underbridge'
  | 'littleDues'
  | 'gravely'
  | 'edgewise'
  | 'theShuffle'
  | 'lastOrders'
  | 'folded'
  | 'unusualAffairs'
  | 'university'
  | 'ordinary'
  | 'oldMarket'
  | 'drownedHarbour'
  | 'lowTide'
  | 'sunkenCathedral';

export type LandmarkId =
  | 'clocktower'
  | 'pigeons'
  | 'cinema'
  | 'mall'
  | 'chapel'
  | 'docks'
  | 'airport'
  | 'laundrette'
  | 'postOffice'
  | 'buildingSite'
  | 'stack'
  | 'block9000'
  | 'tribunal'
  | 'omnicorp'
  | 'emporium'
  | 'eye'
  | 'plant'
  | 'reservoir'
  | 'graveyard'
  | 'platform'
  | 'college'
  | 'mayor'
  | 'guilds'
  | 'tankard'
  | 'bridge'
  | 'shrine'
  | 'taxOffice'
  | 'market'
  | 'cemetery'
  | 'forestGate'
  | 'foldedHouse'
  | 'department'
  | 'library'
  | 'quietTower'
  | 'lighthouse'
  | 'exchange'
  | 'duckPond'
  | 'baths'
  | 'cathedral'
  | 'pier';

export interface District {
  id: DistrictId;
  name: string;
  /** What kind of place it is, for anyone who doesn't speak Meterborough. */
  plain: string;
  /** The one in Normal City it's most like. */
  like?: DistrictId;
  /** Multiplies how likely encounters with these tags are here. */
  weights: Partial<Record<Tag, number>>;
}

export type ConditionId =
  | 'rain'
  | 'fog'
  | 'festival'
  | 'derby'
  | 'strike'
  | 'zombies'
  | 'aliens'
  | 'deepOne'
  | 'golden'
  | 'leaves'
  | 'snow'
  | 'pigeons'
  | 'schoolRun'
  | 'pothole'
  | 'roadworks'
  | 'market'
  | 'motorcade'
  | 'flood'
  | 'marathon'
  | 'aurora'
  | 'acidRain'
  | 'surgeStorm'
  | 'sandstorm'
  | 'paidRain'
  | 'parkingRevolt'
  | 'merger'
  | 'calibration'
  | 'liftFailure'
  | 'rationing'
  | 'drones'
  | 'buildingMoved'
  | 'climateWorks'
  | 'frogfall'
  | 'spellstorm'
  | 'tailwind'
  | 'wishes'
  | 'glitterhail'
  | 'wizardsWar'
  | 'dragon'
  | 'guildsProcession'
  | 'portal'
  | 'trollStrike'
  | 'broomJam'
  | 'deadQuestions'
  | 'broomInspection'
  | 'visitingFog'
  | 'secondMoon'
  | 'risingRain'
  | 'starsRight'
  | 'greenSun'
  | 'highTide'
  | 'refolded'
  | 'returnsDay'
  | 'longThing'
  | 'regatta'
  | 'bookCollection'
  | 'roofCount'
  | 'wrongDoors';

export type Rarity = 'common' | 'uncommon' | 'rare' | 'legendary';

/** A bit of the street plan. Give one of `street`, `along` or `around`, or a street and how much of it. */
export interface Patch {
  /** A street by its name, on whatever level it's on. */
  street?: string;
  /** The way you'd drive through these points. */
  along?: readonly (readonly [x: number, y: number])[];
  /** Everything on the ground within reach of a point. */
  around?: readonly [x: number, y: number, reach: number];
}

/** Somewhere a condition can turn up, and what it does to the roads there. */
export interface Site {
  /** As it goes in a sentence. It's `{place}` in the effects. */
  place: string;
  /** Where its marker goes. */
  at: readonly [x: number, y: number];
  /** Nobody gets through. Rides go round. */
  shut?: readonly Patch[];
  /** As many times slower as the condition's `traffic` says. */
  slow?: readonly Patch[];
  /** For a portal, which has two ends. In at either of them and out at the other, and it's one of the city's `portals`. */
  out?: readonly [x: number, y: number];
}

/**
 * Something going on in the city. Everything a condition does is a number or a list here, so
 * a new one is a new entry in `src/content/conditions.ts` and usually an encounter to go with it.
 */
export interface Condition {
  id: ConditionId;
  /** The only one it happens in. */
  city: CityId;
  name: string;
  rarity: Rarity;
  /** Two conditions from the same group never run together. The new one takes over. */
  group: 'weather' | 'event' | 'economy' | 'strange';
  /** Where it applies. Leave out for the whole city. */
  districts?: readonly DistrictId[];
  /** Or it's in one of these places, and does something to the roads there. */
  sites?: readonly Site[];
  /** It doesn't reach tunnels and lower levels. */
  outdoors?: boolean;
  /** It's over once the sun's gone down. */
  daylight?: boolean;
  headline: string;
  /** What the paper says about it at the end of the day. */
  news: string;
  /**
   * What the player is told. Say what helps as well as what hurts. One or two of them have a `short`, and those are
   * all it says until somebody taps it, so they have to fit on a line. `anywhere` is for one that counts even when the
   * rest of it is nowhere near.
   */
  effects: readonly { good: boolean; short?: string; text: string; anywhere?: true }[];
  /** Journeys it lasts, shortest and longest. */
  lasts: readonly [number, number];
  /** Multiplies driving time on the affected stretch of road. */
  traffic?: number;
  /** Multiplies asking prices where the player is standing. */
  prices?: number;
  /** Multiplies the wait between drivers, and how long each one stays. */
  gaps?: number;
  stay?: number;
  /** Added to the chance a driver says yes. */
  willing?: number;
  /** Multiplies what the appointment pays. */
  pay?: number;
  weights?: Partial<Record<Tag, number>>;
  mods?: Partial<Record<Tag, number>>;
  /** Added to every roll a driver with this trait makes in it. */
  traitMods?: Partial<Record<TraitId, number>>;
  /**
   * The two buttons, for a local one it can be worth going round. It needs an encounter of its own to be
   * waiting for whoever goes through. Without these the app takes the better way and doesn't ask.
   */
  ways?: { through: Road; round: Road };
}

/** One of two ways to go, as it says on the button. */
export interface Road {
  label: string;
  /** What's good or bad about it. The time's already there, so this is about everything else. */
  text: string;
}

export interface ActiveCondition {
  id: ConditionId;
  /** Journeys left, this one included. */
  left: number;
  /** The journey it started on. */
  since: number;
  /** Which of its sites it's at. */
  site?: number;
}

export type DriverId =
  | 'doris'
  | 'kev'
  | 'norman'
  | 'bernadette'
  | 'barry'
  | 'gloria'
  | 'handbrake'
  | 'steve'
  | 'tiny'
  | 'voss'
  | 'dunmores'
  | 'cabby'
  | 'vesper'
  | 'brenda'
  | 'gary'
  | 'unit404'
  | 'nyx'
  | 'hester'
  | 'pouncealot'
  | 'evelyn'
  | 'shoggoth'
  | 'gillworthy'
  | 'morrow'
  | 'vellum'
  | 'tuesday'
  | 'tattie'
  | 'misty'
  | 'lyra'
  | 'viola'
  | 'mariner'
  | 'wally'
  | 'anthropomorph'
  | 'anita'
  | 'queen'
  | 'val'
  | 'driverGuy'
  | 'shelley'
  | 'dash'
  | 'ruby'
  | 'hush'
  | 'dennis'
  | 'colin'
  | 'flockhart'
  | 'una'
  | 'cardboard'
  | 'vito'
  | 'stavros'
  | 'missBehave'
  | 'alex'
  | 'teddy'
  | 'roxie'
  | 'tanaka'
  | 'priya'
  | 'kenji'
  | 'singh'
  | 'jiyoon'
  | 'influencer'
  | 'cassandra'
  | 'mortimer'
  | 'altitude'
  | 'snooze'
  | 'examiner'
  | 'pablo'
  | 'zip'
  | 'xandria'
  | 'maximus'
  | 'chronos'
  | 'rex'
  | 'blur'
  | 'momentum'
  | 'voltage'
  | 'flashstep'
  | 'grit'
  | 'burst'
  | 'madoria'
  | 'hexa'
  | 'gearshift'
  | 'overdrive'
  | 'pompom';

export type TraitId =
  | 'firstToGo'
  | 'finalGirl'
  | 'ownStunts'
  | 'noDouble'
  | 'neverHits'
  | 'notWorthArresting'
  | 'autographs'
  | 'guestList'
  | 'goodMug'
  | 'professionalCourtesy'
  | 'waitsForAction'
  | 'backgroundArtist'
  | 'bigFinish'
  | 'stuntFee'
  | 'grandma'
  | 'getaway'
  | 'speedDemon'
  | 'nansBoy'
  | 'gpsHater'
  | 'conspiracy'
  | 'localExpert'
  | 'lucky'
  | 'temper'
  | 'lunch'
  | 'pushover'
  | 'millionaire'
  | 'celebrityHunter'
  | 'isThatSomeone'
  | 'parksAnywhere'
  | 'amateurDj'
  | 'bass'
  | 'normal'
  | 'undercover'
  | 'intimidating'
  | 'criesEasily'
  | 'onCall'
  | 'awake'
  | 'bickering'
  | 'margeIsRight'
  | 'selfDriving'
  | 'updates'
  | 'nightsOnly'
  | 'noReflection'
  | 'timetable'
  | 'contingency'
  | 'connected'
  | 'otherPhone'
  | 'rightOfWay'
  | 'oldRules'
  | 'backDoors'
  | 'overclocked'
  | 'hedgeMagic'
  | 'sideEffects'
  | 'knightErrant'
  | 'codeOfHonour'
  | 'readsLips'
  | 'perfectPitch'
  | 'everyTurning'
  | 'smallTalk'
  | 'almostFree'
  | 'questionableVehicle'
  | 'surpriseDetours'
  | 'protection'
  | 'familyBusiness'
  | 'noQuestionsAsked'
  | 'knowsEveryone'
  | 'greekTime'
  | 'unofficialShortcut'
  | 'ridiculouslyFast'
  | 'impatient'
  | 'objectCollector'
  | 'battleCry'
  | 'fearless'
  | 'noGps'
  | 'discipline'
  | 'formation'
  | 'allRoads'
  | 'showstopper'
  | 'drama'
  | 'crowdFavourite'
  | 'adaptable'
  | 'unpredictable'
  | 'playlistRoulette'
  | 'calmPresence'
  | 'protective'
  | 'softSpot'
  | 'roadRage'
  | 'heavyMetal'
  | 'efficiency'
  | 'overtime'
  | 'precision'
  | 'resourceful'
  | 'negotiator'
  | 'localNetwork'
  | 'precisionDriving'
  | 'drift'
  | 'oldSchool'
  | 'wisdom'
  | 'calm'
  | 'unexpectedAdvice'
  | 'comboStreak'
  | 'rageQuit'
  | 'reactionTime'
  | 'liveStream'
  | 'attentionSeeker'
  | 'sponsoredRide'
  | 'knowsTheTruth'
  | 'paranoia'
  | 'preparedFolder'
  | 'noFear'
  | 'funeralDiscount'
  | 'grimHumour'
  | 'runwayMentality'
  | 'turbulence'
  | 'autopilot'
  | 'halfAsleep'
  | 'sleepsLucky'
  | 'unconscious'
  | 'temporalShift'
  | 'futureKnowledge'
  | 'paradox'
  | 'strict'
  | 'constantCommentary'
  | 'safetyFirst'
  | 'charisma'
  | 'distraction'
  | 'poetry'
  | 'berserker'
  | 'collateralDamage'
  | 'ironWill'
  | 'powerSurge'
  | 'overcharge'
  | 'hungry'
  | 'precisionRacing'
  | 'turboBoost'
  | 'showmanship'
  | 'lightningReflexes'
  | 'overshoots'
  | 'timeDilation'
  | 'escapeArtist'
  | 'noBrakes'
  | 'tunnelVision'
  | 'electricBoost'
  | 'overload'
  | 'staticShock'
  | 'silentArrival'
  | 'ancientKnees'
  | 'reflexes'
  | 'wishGranted'
  | 'contractualObligation'
  | 'dreadAccumulation'
  | 'temptingOffer'
  | 'tinyPrint'
  | 'cuteDistraction'
  | 'alternateMode'
  | 'mechanicalWear'
  | 'passengerSafety'
  | 'combatProtocols'
  | 'powerBudget'
  | 'commandPresence'
  | 'snackPower'
  | 'bottomlessAppetite'
  | 'unexplainedPotential'
  | 'tidal'
  | 'theOtherOne'
  | 'literal'
  | 'bigHug'
  | 'fieldNotes'
  | 'peerReview'
  | 'onlyTheWind'
  | 'seenWorse'
  | 'successFee'
  | 'outsideTheTerms'
  | 'manyHands'
  | 'theRaffle'
  | 'feelGood'
  | 'thankYous'
  | 'goesWithAnything'
  | 'sympathyVote'
  | 'toldYouSo'
  | 'goodEar'
  | 'perfectionist'
  | 'straightThrough'
  | 'keyChange'
  | 'makesAScene'
  | 'understudy'
  | 'missionContinues'
  | 'oneShot'
  | 'farmRaised'
  | 'disguise'
  | 'theScream'
  | 'warrant'
  | 'claimsReward'
  | 'theSwarm'
  | 'oldHabits'
  | 'noDetours'
  | 'medals'
  | 'saysNothing'
  | 'hugeGloves'
  | 'theLook'
  | 'goodShepherd'
  | 'headCount'
  | 'neverLeftBehind'
  | 'goodListener'
  | 'scenicRoute'
  | 'sunglasses';

/** What can be true when the dice go, for anyone who drives differently because of it. */
/** `happening` is anything going on around the car, `event` is when that's what they've run into, and `chased` is when it's the inspector. */
export type Moment = 'always' | 'first' | 'finale' | 'afterGood' | 'afterBad' | 'hurried' | 'late' | 'sinceWrong' | 'happening' | 'event' | 'weather' | 'night' | 'chased';

/**
 * What a trait does. What a driver has turned into, a deal they've struck and a debt they've left
 * you with are made of the same things, so the rules only ever add these up. All of it is numbers
 * and lists, and a new trait is usually a new mixture.
 */
export interface Effects {
  /** Multiplies the time the ride takes. */
  drive?: number;
  /** The same, but only for the road in these districts. */
  pace?: Partial<Record<DistrictId, number>>;
  /** Nothing going on in the city slows them down, or takes anything off a roll. */
  unbothered?: boolean;

  /** Multiplies how likely encounters with these tags are. */
  weights?: Partial<Record<Tag, number>>;
  /** The chance that one with these tags, or any at all, never gets as far as the player. */
  avoids?: { chance: number; tags?: readonly Tag[]; text: string; missed: string };

  /** Added to rolls on encounters with these tags. */
  mods?: Partial<Record<Tag, number>>;
  /** Added to every roll while something's true. */
  when?: Partial<Record<Moment, number>>;
  /** Added to every roll in these districts. */
  places?: Partial<Record<DistrictId, number>>;
  /** Added to every roll after the first one of the ride. */
  laterRolls?: number;
  /** Added when the player takes the first or the second option. */
  optionMods?: readonly [number, number];
  /** One of these is added to every roll, and nobody knows which. */
  whim?: readonly number[];
  /** Rolls a third die and keeps the best two. */
  bestOfThree?: boolean;
  /** No roll is ever a disaster or brilliant. */
  middling?: boolean;
  /** With `middling`, two dice the same are rough whatever they add up to. */
  doubleMisses?: boolean;
  /** Said on the way after a double that missed, a brilliant roll, or the first thing to go wrong. */
  remarks?: Partial<Record<'double' | 'brilliant' | 'wrong', string>>;
  /** When they're late, a roll that comes to more than this trips them up. */
  trips?: number;
  /** Florins when they trip. */
  tripFee?: { money: number; label: string };
  /** Rolls a third die and keeps all three. */
  keepsAll?: boolean;
  /** Rolls one die. It beats however many they'd roll otherwise. */
  oneDie?: boolean;
  /** The car catches fire when the dice by themselves come to more than this. */
  overheats?: number;
  /** Florins every time the car catches fire. */
  fireFee?: { money: number; label: string };
  /** On these tags there is no middle: every roll is a disaster or brilliant. */
  extremes?: readonly Tag[];
  /** Disasters on these tags are only rough. `true` for every one. */
  softens?: readonly Tag[] | true;
  /** They've seen how the dice land, and say so before the player chooses. */
  foresight?: boolean;
  /** Won't hear of the second option on these tags. `true` for any. */
  refuses?: readonly Tag[] | true;
  /** The chance that a bad result comes to nothing. */
  shrugs?: { chance: number; text: string; news: string; missed: string };

  /** Minutes: `lost` multiplies the ones an encounter costs, then every stop, or every roll that goes well, adds these. */
  minutes?: { lost?: number; stop?: number; good?: number; brilliant?: number };
  /** Florins for a roll that goes well or badly. Negative costs the player. */
  tips?: { good?: number; bad?: number; tags?: readonly Tag[]; label: string };
  /** Florins at every stop, however it goes. */
  stops?: { money: number; label: string };
  /** Multiplies whatever an encounter charges the player. */
  charges?: number;
  /** Florins the player pays for every whole five minutes an encounter loses. */
  overtime?: number;
  /** Said under a result that one of the last few changed. */
  aside?: string;
}

export interface Trait extends Effects {
  id: TraitId;
  name: string;
  /** For the list of drivers, where two of these and “Hidden” go on one line. */
  short?: string;
  /** What it does to you, in the player's terms. All of a driver's have to fit on four lines. */
  blurb: string;
  /** For its card: what it does that isn't one of the numbers here, when the blurb's too short to say. The rest is worked out in explain.ts. */
  rules?: string;
  /** Turns the first disaster of a ride into something merely fine. If it `slows` them, whatever made them fast is gone for the rest of the ride. */
  saves?: { text: string; news: string; slows?: true };
  /** Share of the fare handed back whenever a roll goes badly. */
  guilt?: number;
  /** Share of the fare handed back on arrival if the ride had no disasters. */
  generous?: number;
  /** Florins on arrival. */
  bonus?: { money: number; label: string; text: string; news: string };
  /** Multiplies police fines. */
  fines?: number;
  /** Multiplies the asking price, or only the one after dark. */
  price?: number;
  nightPrice?: number;
  /** The ride takes somewhere between these many times as long, and nobody knows until they're in it. */
  wander?: readonly [number, number];
  /** Accepts exactly the asking price or more, and nothing less. */
  fixedPrice?: boolean;
  /** Only turns up after dark. */
  nightsOnly?: boolean;
}

/** What a driver can turn into, or get into a state about. The portrait goes by it as well. */
export type FormId =
  | 'calm'
  | 'irritated'
  | 'berserker'
  | 'roadRage'
  | 'hungryBarry'
  | 'barry'
  | 'superBarry'
  | 'megaBarry'
  | 'beyondReason'
  | 'noCombo'
  | 'combo'
  | 'bigCombo'
  | 'fullCombo'
  | 'idle'
  | 'charged'
  | 'overloaded'
  | 'smiling'
  | 'dread'
  | 'purring'
  | 'sulking'
  | 'taxiMode'
  | 'robotMode'
  | 'heavyMode'
  | 'sound'
  | 'worn'
  | 'standby'
  | 'drained'
  | 'mobility'
  | 'defence'
  | 'analysis'
  | 'fed'
  | 'peckish'
  | 'starving'
  | 'lowWater'
  | 'halfTide'
  | 'highWater'
  | 'unlit'
  | 'alight'
  | 'onAir'
  | 'goalReached'
  | 'overcast'
  | 'sunnySpell'
  | 'upright'
  | 'tripped';

export interface Form extends Effects {
  id: FormId;
  name: string;
  /** Exactly what it does, short enough to go under the meter. Empty when it does nothing. */
  does: string;
  /** The trait it's part of, which gets the credit and the blame. */
  trait: TraitId;
  /** Added to the meter at every stop while they're in it. */
  meter?: number;
  /** It all goes on one roll: the next one they're in it for empties the meter, however it lands. */
  spends?: true;
  /** What they say when a stop turns them into it, in place of what they'd usually say. */
  says?: string;
  /** What they say when something starts while they're still in it, in place of what they'd usually say. */
  during?: string;
  /** The whole car can feel it. */
  shakes?: boolean;
  /**
   * Only for the ones you couldn't miss. There's a moment when they turn into it, and the results say something about
   * it: one line for when they still are by the time you get there, and one for when they were and aren't.
   */
  report?: { still: string; was: string };
  /** The whole city hears about it. The first time on a ride, the map goes dark and there's a red light over it. Only for looking at. */
  redLight?: true;
}

/** What a meter's remembered by, once somebody's been told how it works. */
export type MeterId = 'fire' | 'rage' | 'power' | 'combo' | 'charge' | 'wishes' | 'sulk' | 'wear' | 'energy' | 'hunger' | 'tide' | 'donations' | 'sympathy' | 'legs';

/** Something about a driver that goes up and down, in plain sight. */
export interface Meter {
  id: MeterId;
  name: string;
  /** What it is, when what moves it isn't in the numbers. */
  about?: string;
  most: number;
  start: number;
  /** Which way the player wants it to go. */
  better: 'up' | 'down';
  /** What an encounter adds to it: any at all, one where the dice go well or badly, and then more for the best and the worst. */
  adds?: { stop?: number; good?: number; brilliant?: number; bad?: number; disaster?: number };
  /** A stop can go well or badly without any dice, and that counts as well. */
  undiced?: true;
  /** They're the same as you left them if you get them again today. Otherwise it starts again with every ride. */
  keeps?: boolean;
  /** It says how many times over the player owes them, and nothing else moves it. */
  owed?: boolean;
  /** For a meter that's owed: what the dashboard says while nothing's owed, before and after it's been asked for on this ride. */
  offer?: { waiting: string; made: string };
  /** Lowest first. They're in the last one they've got enough for. */
  forms: readonly { from: number; form: FormId }[];
}

export type MoveId =
  | 'pasty'
  | 'roast'
  | 'beyond'
  | 'earth'
  | 'wish'
  | 'quietWord'
  | 'luckyPaw'
  | 'nineLives'
  | 'earRub'
  | 'tinyRewind'
  | 'toTaxi'
  | 'toRobot'
  | 'toHeavy'
  | 'service'
  | 'mobility'
  | 'defence'
  | 'analysis'
  | 'bun'
  | 'cake'
  | 'towel'
  | 'jugOfWater';

/** Before setting off, on the road, before the dice, once they've gone badly, or once they've gone only fine. */
export type MoveTime = 'start' | 'road' | 'setup' | 'bad' | 'fine';

/** Something the player can ask of a driver like that. Everything it costs is on the button: see `movesNow`. */
export interface Move {
  id: MoveId;
  label: string;
  /** What it's for. What it costs, and what it does to the meter, are worked out from the rest. */
  does: string;
  /** What they've got to say about it. */
  says: string;
  trait: TraitId;
  at: readonly MoveTime[];
  /** Florins, now. */
  price?: number;
  /** Florins, on arrival. */
  bill?: { money: number; label: string };
  /** Minutes on the road ahead. */
  minutes?: number;
  /** Added to the meter. */
  meter?: number;
  /** Only when the meter says at least this. */
  from?: number;
  /** The same two, for asking once they've set off. */
  late?: { meter: number; from: number };
  /** Times a ride. As often as you like when left out. */
  limit?: number;
  /** Turns them into this, instead of the last thing or as well as it. */
  form?: FormId;
  also?: boolean;
  /** Works on this many rolls, and it's what they look like until then. */
  boost?: { rolls: number; effects: Effects; form?: FormId };
  /** One of these as well, and nobody knows which. */
  surprises?: readonly { says: string; minutes?: number; boost?: Effects; money?: number }[];
  /** The result goes this way instead. Without an outcome it's the encounter's best one. */
  rescues?: { tags?: readonly Tag[]; outcome?: Outcome };
  /** Rolls again. */
  again?: boolean;
  /** Leaves the player owing them. */
  owes?: boolean;
}

/** What makes a driver more than their traits. */
export interface Power {
  meter?: Meter;
  /** What they set off as, for anyone who can be told. */
  form?: FormId;
  moves: readonly MoveId[];
  /** The question to answer before they'll set off. The clock waits. */
  asks?: { question: string; small: string };
  /** What asking them for something is called, in two words or so. */
  verb?: string;
}

/** What it's like to owe somebody. It follows the player into other people's cars. */
export interface Owing extends Effects {
  to: DriverId;
  name: string;
  /** Florins to settle the first, how much more the next one is each time, and how many there can be. */
  first: number;
  more: number;
  most: number;
  /** What it does until it's settled. `{n}` is how much that takes off a roll, and `{theirs}` is in their own cab. */
  does: string;
}

export interface Debt {
  to: DriverId;
  amount: number;
  /** How many times over. */
  count: number;
  /** The journey it started on. */
  since: number;
}

export interface Pronouns {
  they: string;
  them: string;
  their: string;
}

/** One line, or a few to choose from. */
export type Lines = string | readonly string[];

export interface Driver {
  id: DriverId;
  /** The only one they work in. */
  city?: CityId;
  name: string;
  /** A shorter way of writing it, for one that won’t fit on a card when you’re booking. */
  onCard?: string;
  /** What the app calls them mid-sentence. */
  short: string;
  pronouns: Pronouns;
  stars: Stars;
  traits: readonly TraitId[];
  /** Learned by riding with them, or with a background check. */
  hidden: TraitId;
  /** One more that a few of them have. It's always at work, and only comes out once you've ridden with them a lot. See `familiar.ts`. */
  talent?: TraitId;
  /** Multiplies the going rate. */
  price: number;
  /** Chance of saying yes to the asking price. */
  willing: number;
  /** How fast that chance falls when the offer is below asking. */
  stubborn: number;
  /** How many offers they'll listen to. */
  patience: number;
  /** Chance of cancelling on the way to you. */
  cancels: number;
  /** Car and dice colours. */
  car: string;
  dice: string;
  /** Writes things down instead of saying them, so their words are in their own handwriting. It has to be who they are. */
  byHand?: boolean;
  /** Never says a word. Everything that anybody else would say is something he does, so it's in italics, with no quote marks. */
  silent?: boolean;
  /** Says everything in capitals, so anybody he mentions is in capitals as well. */
  shouts?: boolean;
  quote: string;
  accept: readonly string[];
  reject: readonly string[];
  leave: string;
  idle: readonly string[];
  /**
   * What they say when an encounter with this tag starts. Nobody says the same thing twice on a ride unless they've run
   * out, and `default` is what they fall back on, so it wants four at least.
   */
  says: Partial<Record<Tag, Lines>> & { default: Lines };
  /** The same at one encounter in particular, by its id, when the line for its tag wouldn't make sense there. */
  saysAt?: Readonly<Record<string, string>>;
  good: readonly string[];
  bad: readonly string[];
  cancelReason: string;
  /** The same, as the paper has it. */
  cancelNews: string;
  /**
   * What they say when they drop you off. The newer drivers have three catchphrases: `quote` on their
   * card, one for when something happens, and this.
   */
  farewell?: string;
  review: { good: string; bad: string };
}

export interface Outcome {
  text: string;
  /** What the paper makes of it: a headline, and never anything about “you”. */
  news: string;
  /** Minutes added to the journey. Negative is time saved. */
  minutes?: number;
  /** Florins in, or out when negative. */
  money?: number;
  /** What the receipt calls that money. */
  label?: string;
  /** Share of the fare given back. */
  refund?: number;
  /** The ride ends here and the player has to book again. */
  stranded?: boolean;
  /** Added to the driver's meter, for one who has one. */
  meter?: number;
}

export interface Choice {
  label: string;
  /** Paid up front. */
  cost?: number;
  costLabel?: string;
  /** Minutes it costs whatever happens. */
  minutes?: number;
  /** Added to the roll. */
  mod?: number;
  /** A known result with no dice. */
  certain?: Outcome;
  /** Replaces the encounter's outcomes for this choice. */
  outcomes?: Record<Band, Outcome>;
}

/** What a trait does to one encounter. It beats whatever the dice said. */
export interface Special {
  trait: TraitId;
  /** Only for this choice. Leave out for any choice, including the certain ones. */
  choice?: number;
  /** Only when the dice landed in one of these bands. */
  bands?: readonly Band[];
  /** Whether this is good news, which decides the driver's face and how it's shown. */
  good: boolean;
  outcome: Outcome;
}

export type SceneId =
  | 'police'
  | 'camera'
  | 'roadworks'
  | 'geese'
  | 'parcel'
  | 'celebrity'
  | 'engine'
  | 'field'
  | 'parade'
  | 'stranger'
  | 'loot'
  | 'suits'
  | 'getaway'
  | 'horse'
  | 'border'
  | 'notes'
  | 'van'
  | 'toll'
  | 'briefcase'
  | 'phone'
  | 'roundabout'
  | 'hearse'
  | 'arrow'
  | 'update'
  | 'soup'
  | 'argument'
  | 'race'
  | 'flood'
  | 'fog'
  | 'fans'
  | 'busStop'
  | 'drum'
  | 'zombie'
  | 'ufo'
  | 'tentacle'
  | 'baggage'
  | 'oneWay'
  | 'gull'
  | 'cafe'
  | 'blowers'
  | 'snowman'
  | 'keynote'
  | 'lollipop'
  | 'basement'
  | 'diversion'
  | 'marrow'
  | 'shoe'
  | 'motorcade'
  | 'duck'
  | 'runners'
  | 'stopwatch'
  | 'phones'
  | 'skyAd'
  | 'survey'
  | 'purple'
  | 'dune'
  | 'freeTrial'
  | 'machine'
  | 'acquired'
  | 'gate'
  | 'lift'
  | 'fountain'
  | 'drones'
  | 'lobby'
  | 'smallCloud'
  | 'bollard'
  | 'reboot'
  | 'thursday'
  | 'blink'
  | 'billboard'
  | 'washer'
  | 'levelCrossing'
  | 'frogs'
  | 'pumpkin'
  | 'breeze'
  | 'wishForm'
  | 'glitter'
  | 'hex'
  | 'youngDragon'
  | 'twoProcessions'
  | 'portal'
  | 'trollBridge'
  | 'broomKnot'
  | 'deadMeeting'
  | 'broomCheck'
  | 'daisies'
  | 'giveWay'
  | 'shyStreet'
  | 'swordStone'
  | 'potions'
  | 'chosen'
  | 'king'
  | 'lantern'
  | 'guildMen'
  | 'gargoyle'
  | 'cabbage'
  | 'brokenCart'
  | 'permit'
  | 'personality'
  | 'loading'
  | 'wall'
  | 'crossing'
  | 'inspectorCabinet'
  | 'inspectorOffice'
  | 'inspectorDragon'
  | 'inspectorSuit'
  | 'fogGuest'
  | 'twoMoons'
  | 'rainUp'
  | 'starRobes'
  | 'greenBeach'
  | 'tideGuest'
  | 'streetFold'
  | 'armchair'
  | 'longThing'
  | 'wardrobeRace'
  | 'librarians'
  | 'streetDoor'
  | 'roofCount'
  | 'greenDuck'
  | 'nothingToSee'
  | 'lowTidePlumber'
  | 'noSuchForm'
  | 'swapTray'
  | 'inlandShip'
  | 'curtainPerson'
  | 'endlessStairs'
  | 'changeForm'
  | 'noStopping'
  | 'fieldWork'
  | 'bootKnock'
  | 'shortWay'
  | 'moonRope'
  | 'chipVan'
  | 'greenLights'
  | 'statue'
  | 'bigSwitch'
  | 'searchParty'
  | 'closedStop';

/** The same encounter, told differently because of what's going on in the city, or which city it is. */
export interface Variant {
  when: ConditionId | CityId;
  scene?: SceneId;
  setup?: string;
  outcomes?: Partial<Record<Band, Outcome>>;
}

export interface Encounter {
  id: string;
  title: string;
  tags: readonly Tag[];
  /** The ones a driver would have something to say about, when the rest are only there for the dice. None of them, if it's empty. */
  saysAs?: readonly Tag[];
  scene: SceneId;
  /** Which part of the paper it belongs in, and what's on the left of the photo. */
  press: { section: string; shows: string };
  setup: string;
  /** Leave out when there's nothing to decide. The player still throws the dice, with one button. */
  choices?: readonly [Choice, Choice];
  outcomes: Record<Band, Outcome>;
  specials?: readonly Special[];
  /** Only happens while all of these are going on where the car is. */
  needs?: readonly ConditionId[];
  /** Only happens in these cities. One that `needs` a condition is already where that is. */
  cities?: readonly CityId[];
  /** Only happens in these districts. */
  districts?: readonly DistrictId[];
  variants?: readonly Variant[];
  /** Only happens with a driver who has this trait. */
  onlyTrait?: TraitId;
  /** Never happens with these drivers. */
  not?: readonly DriverId[];
  /** The harder return of this one. Only for `comebacks`, and only once the player has had it. See `returns.ts`. */
  recalls?: string;
  /** Happens before anything else when the player owes this driver from an earlier journey, and settles it. */
  settles?: DriverId;
  /** Never happens by chance: it's whoever's been following the car, once he's caught up. See `chase.ts`. */
  chases?: true;
  /** How common it is. 1 when left out. */
  weight?: number;
}

export interface Appointment {
  id: string;
  /** Normal City when left out. */
  city?: CityId;
  tier: 0 | 1 | 2 | 3 | 4;
  title: string;
  place: string;
  /** Where it is on the city map. The district follows from that. */
  at: readonly [number, number];
  blurb: string;
  onTime: string;
  late: string;
  /** How the paper covers it, with you there and without, and who's in the photo if you weren't. */
  press: { section: string; onTime: string; late: string; shows: string };
}

export type AbilityId = 'sobStory' | 'check' | 'voucher' | 'airplane' | 'backseat';

export interface Ability {
  id: AbilityId;
  name: string;
  /** For the button, where the name doesn't fit. */
  short?: string;
  blurb: string;
  /** The same in three words, which are on the button for good. */
  does: string;
  /** Game minutes. */
  cooldown: number;
  usedIn: 'booking' | 'encounter';
  needsDriver?: boolean;
}

export type PerkId =
  | 'savings'
  | 'early'
  | 'handshake'
  | 'insurance'
  | 'shameless'
  | 'priority'
  | 'refresher'
  | 'excuse'
  | 'voucher'
  | 'airplane'
  | 'backseat'
  | 'godfather'
  | 'earlyBird'
  | 'letter'
  | 'interest'
  | 'meter'
  | 'unofficialPen'
  | 'filingDevice'
  | 'rubberStamp'
  | 'weatherEye'
  | 'lanyard'
  | 'guildCard'
  | 'tideTable';

export interface Perk {
  id: PerkId;
  name: string;
  /** What each rank adds. One with titles says it there instead. */
  blurb?: string;
  ranks: number;
  /** Not offered before this loyalty level. */
  fromLevel: number;
  /** Nor before the player's seen the inspector in this city, because it's no use to anybody else. */
  after?: CityId;
  /** Nor while this city isn't open to them, because it only works there. */
  city?: CityId;
  unlocks?: AbilityId;
  /** For one that's at work on every ride, what each rank makes the player. */
  titles?: readonly Title[];
}

/** A rank with a name. It's made of the same things as a trait, and each one takes the place of the last. */
export interface Title extends Effects {
  /** It goes on the dice, so it's what the player sees when it's done something. */
  name: string;
  blurb: string;
  /** Florins for every so many whole minutes early. */
  early?: { every: number; pays: number };
}

export type CompanyId = 'crown' | 'velocity' | 'guild';

/** Points with each company, from nothing to `LOYALTY.most`. */
export type Loyalty = Record<CompanyId, number>;

/** What a company's own drivers do for somebody it knows. It's made of the same things as a trait. */
export interface Benefit extends Effects {
  /** Florins off what they'd have asked for. */
  off?: number;
  /** What that comes to, in three or four words. */
  short: string;
  /** The same as the end of a sentence. */
  says: string;
}

export interface Company {
  id: CompanyId;
  name: string;
  /** For the dice, and wherever else there isn't much room. */
  short: string;
  /** Whoever's the face of it. */
  mascot: string;
  /** What it says about itself, on the side of everything it owns. */
  motto: string;
  /** Who likes the player less whenever this one likes them more. */
  rival: CompanyId;
  /** What it does for anybody it knows, and then for its favourite, which takes the place of the first. */
  does: readonly [Benefit, Benefit];
}

/** What the player walks into a run with. Built from permanent perks, and from who knows them. */
export interface Loadout {
  money: number;
  slots: number;
  abilities: AbilityId[];
  cooldownScale: number;
  freeRefresh: boolean;
  /** The miss that ends the run. */
  lives: number;
  extraMinutes: number;
  acceptBonus: number;
  /** Share of the fare you get back when you arrive late. */
  lateRefund: number;
  /** Share of an appointment's pay you still get when you miss it. A day that started when this was an extra life hasn't got it. */
  excuse?: number;
  /** Whether whoever brought you can be paid to wait. A day that started before anybody could hasn't got it. */
  waits?: boolean;
  /** How far they've got with each perk, for the ones with titles. */
  perks?: Partial<Record<PerkId, number>>;
  /** The same for each company that does something for them: 1, or 2 if they're its favourite. A day that started before there were any hasn't got it. */
  companies?: Partial<Record<CompanyId, number>>;
  /** The chance at each stop that an old encounter comes back. Only there once their level's high enough. */
  comebacks?: number;
  /** What the city's ramp is multiplied by. Only there once their level's high enough. */
  cityRamp?: number;
}

export type SkinId = 'one' | 'two' | 'three' | 'four' | 'five' | 'six';

export type HairId =
  | 'crop'
  | 'quiff'
  | 'curls'
  | 'afro'
  | 'locs'
  | 'bob'
  | 'long'
  | 'bun'
  | 'bunches'
  | 'mohawk'
  | 'combover'
  | 'bald'
  | 'scarf'
  | 'turban'
  | 'bobble';

export type ColourId = 'black' | 'brown' | 'chestnut' | 'ginger' | 'blonde' | 'grey' | 'pink' | 'blue';

export type BeardId = 'none' | 'stubble' | 'moustache' | 'goatee' | 'beard' | 'wizard';

export type ExtraId = 'none' | 'round' | 'square' | 'monocle' | 'hoops' | 'freckles';

export type ClothesId = 'suit' | 'hoodie' | 'jumper' | 'gown' | 'hivis' | 'dinner' | 'stripes' | 'holiday' | 'football' | 'pearls';

/** The player, as they'd like drivers to see them. */
export interface You {
  skin: SkinId;
  hair: HairId;
  /** Hair, eyebrows and beard. A headscarf, a turban or a hat goes with the clothes. */
  colour: ColourId;
  beard: BeardId;
  extra: ExtraId;
  clothes: ClothesId;
}

/** What the player's face is doing. */
export type Expression =
  | 'fine'
  | 'glad'
  | 'grin'
  | 'sour'
  | 'wary'
  | 'plead'
  | 'cross'
  | 'gasp'
  | 'wince'
  | 'ouch'
  | 'tense'
  | 'panic'
  | 'calm'
  | 'out'
  | 'golden'
  | 'behind'
  // Only when they've been poked.
  | 'look'
  | 'blink'
  | 'wink'
  | 'huh'
  | 'rolls';

/** How the day shows on the player. Worked out from the run each time, and never kept in it. */
export interface Feeling {
  /** What the day has taken out of them so far, from fresh to finished. It only goes up. */
  wear: 0 | 1 | 2 | 3 | 4;
  /** How tight the time is, from dry to dripping. It goes both ways. */
  sweat: 0 | 1 | 2 | 3;
  face: Expression;
}

export type NodeId = number;

/** One way of getting there. */
export interface Way {
  route: NodeId[];
  /** Minutes for a driver with no traits and no trouble, city conditions included. */
  minutes: number;
  /** Conditions this way runs into. */
  meets: ConditionId[];
}

export interface Journey {
  appointment: string;
  from: NodeId;
  to: NodeId;
  fromName: string;
  /** Usually there's one. When there's a choice, it's through `event` first and round it second. */
  ways: Way[];
  way: number;
  /** What's in the way, when there's a real choice about it. */
  event?: ConditionId;
  /** What the app's gone round without asking, because it's quicker and nobody would say no. */
  avoided?: ConditionId;
  /** Minutes since midnight. */
  startsAt: number;
  deadline: number;
  pay: number;
  surge: number;
  surgeReason: string;
  encounters: number;
  /** After dark. */
  night: boolean;
}

export interface Offer {
  key: number;
  driver: DriverId;
  ask: number;
  /** Seconds left before they go, out of `stay`. */
  left: number;
  stay: number;
  node: NodeId;
  /** Minutes to reach the player. */
  away: number;
  patience: number;
  /** The last thing they said, while it's still on screen. */
  says: string | null;
  saysFor: number;
  voucher: boolean;
}

export interface Bid {
  key: number;
  amount: number;
  /** Seconds until they answer. */
  left: number;
  chance: number;
}

export interface Market {
  slots: (Offer | null)[];
  /** Seconds until each empty slot fills. */
  fill: number[];
  /** Seconds until everybody changes. */
  wave: number;
  nextKey: number;
  selected: number | null;
  amount: number;
  bid: Bid | null;
  /** It's the day's first booking and nobody's been tapped yet, so nothing moves. Missing from days that started before it ever waited. */
  held?: boolean;
  refreshes: number;
  /** Drivers seen lately, latest last, so the same faces don't come straight back. It starts with whoever was about the day before. */
  recent: DriverId[];
}

export interface RollStep {
  label: string;
  value: number;
}

export interface Roll {
  dice: number[];
  /** Which dice count. */
  kept: number[];
  steps: RollStep[];
  total: number;
  band: Band;
  /** It's tripped somebody up. */
  tripped?: true;
  /** Why it isn't what the total says, for somebody who never does anything by halves or otherwise. */
  held?: 'double' | 'middle';
}

export interface ActiveEncounter {
  id: string;
  stage: 'setup' | 'rolling' | 'result';
  /** Seconds left in a stage that moves on by itself. */
  timer: number;
  says: string;
  choice: number | null;
  roll: Roll | null;
  outcome: Outcome | null;
  /** The trait that decided it, when one did. */
  because: TraitId | null;
  good: boolean;
  rerolled: boolean;
  /** Something a trait did on top of the outcome. */
  aside: string | null;
  /** Money that comes or goes on top of the outcome's. */
  extras?: Due[];
  /** How it went in the end, once a trait's had its say. */
  went?: Band | null;
  /** Thrown before the player chose, by somebody who's seen it already. */
  dice?: number[];
  /** Set when this is the moment a hidden trait came out. */
  revealed: TraitId | null;
  /** Conditions in force where this happened. */
  conditions: ConditionId[];
}

export type GossipCategory = 'opinion' | 'rivalry' | 'respect' | 'reputation' | 'shared_history' | 'rumour' | 'personal_revelation';

/** A piece of a line: some words, or somebody else's name, which gets drawn in the colour of their car. */
export type Segment = { type: 'text'; text: string } | { type: 'driver_ref'; driver: DriverId; full?: true };

/** Something one driver says about another. */
export interface Gossip {
  id: string;
  speaker: DriverId;
  category: GossipCategory;
  segments: readonly Segment[];
  /** Only said while all of these are going on. */
  needs?: readonly ConditionId[];
  /** How likely it is. 1 when left out. */
  weight?: number;
}

/** To the player, about something they've decided, about what's going on, or about nothing much. */
export type ChatKind = 'to_you' | 'choice' | 'journey' | 'just_them';

/** What the player's just gone for: the option that rolls, the one that's certain, the one that costs money, or shouting. */
export type Chose = 'risked' | 'safe' | 'paid' | 'shouted';

/**
 * Something that's true as they set off. `again` is a passenger they've finished a journey with, and `letDown`
 * is one that somebody else left behind on this one. `haggled` and `tipped` are what the player offered, and
 * `round` is choosing not to go through whatever's in the way. `early` and `late` are how it looks from here.
 */
export type Fact = 'again' | 'letDown' | 'haggled' | 'tipped' | 'round' | 'first' | 'last' | 'night' | 'early' | 'late';

/** Something a driver says to the player. Nobody else gets a mention: that's gossip. */
export interface Chat {
  id: string;
  speaker: DriverId;
  kind: ChatKind;
  says: string;
  /** Only said while one of these is going on. */
  needs?: readonly ConditionId[];
  /** Only said when all of these are true. */
  when?: readonly Fact[];
  /** Only said to somebody whose last journey was with one of these. */
  after?: readonly DriverId[];
  /** Only said just after a choice like this, and only if it went this way when it says which. */
  chose?: Chose;
  went?: 'good' | 'bad';
}

export interface Ride {
  driver: DriverId;
  fare: number;
  /** What they wanted for it, and whether they were shouted at on the way. Both are for the review. */
  asked?: number;
  shouted?: boolean;
  refunded: number;
  route: NodeId[];
  /** Minutes left, and how far along the route that is, 0 to 1. */
  left: number;
  done: number;
  /** Where along the route things happen. */
  stops: number[];
  /** Seconds before anything else can happen, the end included. See `LULL`. */
  lull?: number;
  pickup: { route: NodeId[]; total: number; left: number; cancelAt: number | null };
  rolls: number;
  disasters: number;
  /** A roll has come out rough or worse on this ride. */
  wronged?: true;
  saved: boolean;
  mood: 'calm' | 'good' | 'bad';
  says: string;
  /** What they've said at the stops on this ride, latest last. */
  said?: string[];
  /** Which line of gossip that is, if it's one. */
  gossip?: string;
  /** What they've said to the player on this ride, if it's one of those. Nobody does both. */
  chat?: string;
  /** Only for drivers with a `Power`. What the meter says. */
  gauge?: number;
  /** What they've been told to turn into. */
  forms?: FormId[];
  /** How the dice went last time. */
  last?: 'good' | 'bad';
  /** Moves made so far, and the ones still working. */
  moves?: MoveId[];
  boosts?: { move: MoveId; rolls: number; effects: Effects; form?: FormId }[];
  /** Due on arrival. */
  bills?: Due[];
  /** They won't set off until they've had an answer. */
  asking?: boolean;
  /** Everything they've been on this ride that you couldn't miss. */
  been?: FormId[];
  /** Which of the stops is where the inspector gets to them, while he's behind this car. */
  catches?: number;
  /** Where on this road he was when they lost him, from 0 to 1. He's still there. */
  lost?: number;
  /** Only for drivers who sing. Stops that have gone well since the last time, and what they're singing now. */
  cheers?: number;
  sings?: SongId;
}

/** What the singers sing: by themselves, or with the other one on the radio. */
export type SongId = 'lyraAlone' | 'lyraDuet' | 'violaAlone' | 'violaDuet';

/** What a line on the receipt is for, which is also the order they're printed in. */
export type LedgerKind = 'fare' | 'cost' | 'refund' | 'reward' | 'pay' | 'excused' | 'early';

/** Money on its way in or out, before it's happened. */
export interface Due {
  label: string;
  amount: number;
}

export interface LedgerLine extends Due {
  kind: LedgerKind;
}

export interface Highlight {
  driver: DriverId;
  title: string;
  text: string;
  minutes: number;
  money: number;
  good: boolean;
  /** For the paper. A day that started before there was one hasn't got either of these. */
  news?: string;
  encounter?: { id: string; band: Band | null; because: TraitId | null; conditions: ConditionId[] };
}

export type MissReason = 'late' | 'noRide' | 'skipped' | 'broke';

/** What the driver thought of you. */
export interface Review {
  driver: DriverId;
  stars: number;
  text: string;
  /** What each star went on, or came back for. A day that started before anybody said hasn't got any. */
  why?: { label: string; stars: number }[];
}

/** How somebody was when you got out, for the ones who turn into things. */
export interface Parting {
  driver: DriverId;
  /** What they were by then, for drawing them. */
  forms: FormId[];
  /** The most of anything they'd been on the way. If it isn't one of `forms`, they've changed back. */
  turned?: FormId;
}

export interface JourneyResult {
  appointment: string;
  onTime: boolean;
  missed: MissReason | null;
  deadline: number;
  /** Null when the player never got there. */
  arrivedAt: number | null;
  startedAt: number;
  stars: 0 | JourneyStars;
  ledger: LedgerLine[];
  highlights: Highlight[];
  drivers: DriverId[];
  review: Review | null;
  learned: { driver: DriverId; trait: TraitId } | null;
  moneyAfter: number;
  /** What was going on in the city. Missing from days that started before there was a paper to put it in. */
  conditions?: ConditionId[];
  /** Missing when nobody on this one turns into anything, and from days that started before anybody wrote it down. */
  partings?: Parting[];
}

/**
 * Something a driver did that you'd miss if nothing said so: they got round an encounter, or a bad result stopped.
 * It cuts in over the screen and goes away by itself. Anything left to chance is one die, and every chance is in
 * sixths so that the die is the real thing.
 */
export interface CutIn {
  /** One more than the last one, so that each is only shown once. */
  n: number;
  kind: 'dodged' | 'missed' | 'stopped' | 'saved';
  driver: DriverId;
  text: string;
  /** What it came up, and the least that would have done. Missing when it was certain. */
  die?: number;
  need?: number;
}

export interface Notice {
  id: number;
  text: string;
  tone: 'info' | 'good' | 'bad';
}

export type Ending = 'complete' | 'late' | 'broke';

export type Phase =
  | 'brief'
  | 'booking'
  | 'pickup'
  | 'cancelled'
  | 'ride'
  | 'encounter'
  | 'results'
  | 'over';

/** Inspector Yesterday, on a day that's got him in it. */
export interface Chase {
  /** The journey he turns up on. */
  on: number;
  /** Whether he's caught the player before today, wherever it was. */
  again: boolean;
  /** They lost him yesterday, so they've been told that he's coming. */
  back?: true;
  /** How it ended, once it has. If the journey's over first, he never caught sight of them. */
  ended?: 'away' | 'caught';
}

export interface Run {
  /** 1 was from before everything went in fives, when a florin bought twice as much. */
  version: 2;
  /** Missing from days that started when there was only one. */
  city?: CityId;
  seed: number;
  rng: number;
  loadout: Loadout;
  phase: Phase;
  index: number;
  /** How many journeys there are today, if it isn't the usual number. `journeysIn` knows. */
  journeys?: number;
  /** It's a short day they chose, and not one of somebody's first ones. It has a morning and a night. */
  quick?: true;
  money: number;
  misses: number;
  /** Minutes since midnight. */
  clock: number;
  journey: Journey;
  market: Market;
  ride: Ride | null;
  /** The latest one. */
  cutIn?: CutIn;
  encounter: ActiveEncounter | null;
  cooldowns: Partial<Record<AbilityId, number>>;
  sobStory: boolean;
  /** Seconds the clock stays stopped. */
  paused: number;
  /** Seconds that somebody who's been picked stays after their time's up. The app says how long (`feel.ts`), and nobody does without it. */
  grace?: number;
  known: DriverId[];
  met: DriverId[];
  /** Journeys each driver had finished with the player before today. A day that started before anybody counted hasn't got any. */
  trips?: Partial<Record<DriverId, number>>;
  conditions: ActiveCondition[];
  /** Encounters that have already happened today. */
  seen: string[];
  /** The ones from earlier days, latest last. */
  heard: string[];
  /** Gossip the player's been told, and what's been said to them, today and before, latest last. */
  overheard?: string[];
  /** This journey's paperwork, turned into a result on arrival. */
  ledger: LedgerLine[];
  highlights: Highlight[];
  rode: DriverId[];
  /** The ones on this journey who turn into things, as they were when you got out. */
  partings?: Parting[];
  results: JourneyResult[];
  notice: Notice | null;
  ending: Ending | null;
  /** Who the player owes. */
  debts?: Debt[];
  /** Somebody who's been paid to be on the next list. */
  waiting?: DriverId;
  /** Where today's meters were left. */
  gauges?: Partial<Record<DriverId, number>>;
  /** It's one of somebody's first days, so only drivers who just drive turn up. */
  basics?: true;
  /** It's the city that's marked today, whether or not there's anybody in it. See `markedIn`. */
  unusual?: true;
  /** Only on the rare day that somebody's after them. */
  chase?: Chase;
  /** What was always going to be on today. See `promisedIn`. */
  promised?: ConditionId;
}

export type Action =
  /** Which way, when there are two. */
  | { type: 'start'; way?: number }
  | { type: 'select'; key: number }
  | { type: 'bid'; amount: number }
  | { type: 'offer' }
  | { type: 'refresh' }
  | { type: 'ability'; ability: AbilityId }
  | { type: 'skip' }
  | { type: 'repay'; to: DriverId }
  /** Has whoever brought you wait for the next one. */
  | { type: 'wait' }
  | { type: 'move'; move: MoveId }
  | { type: 'choose'; choice: number }
  | { type: 'continue' };
