/** Everything the game rules pass around. No React and no DOM in `src/game`. */

export type Stars = 1 | 2 | 3;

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

/** The three places a day can happen in. */
export type CityId = 'normal' | 'future' | 'fantasy';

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
  | 'lastOrders';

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
  | 'forestGate';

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
  | 'marathon';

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
  /** In at one end and out at the other, which is `out`, and no time at all in between. */
  quick?: readonly Patch[];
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
  headline: string;
  /** What the paper says about it at the end of the day. */
  news: string;
  /** What the player is told. Say what helps as well as what hurts. */
  effects: readonly { good: boolean; text: string }[];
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
  | 'gary';

export type TraitId =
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
  | 'otherPhone';

export interface Trait {
  id: TraitId;
  name: string;
  /** What it does to you, in the player's terms. */
  blurb: string;
  /** Multiplies the time the ride takes. */
  drive?: number;
  /** Multiplies how likely encounters with these tags are. */
  weights?: Partial<Record<Tag, number>>;
  /** Added to rolls on encounters with these tags. */
  mods?: Partial<Record<Tag, number>>;
  /** Rolls a third die and keeps the best two. */
  bestOfThree?: boolean;
  /** On these tags there is no middle: every roll is a disaster or brilliant. */
  extremes?: readonly Tag[];
  /** Turns the first disaster of a ride into something merely fine. */
  saves?: { text: string; news: string };
  /** Added to every roll after the first one of the ride. */
  laterRolls?: number;
  /** Added when the player takes the first or the second option. */
  optionMods?: readonly [number, number];
  /** Share of the fare handed back whenever a roll goes badly. */
  guilt?: number;
  /** Share of the fare handed back on arrival if the ride had no disasters. */
  generous?: number;
  /** Multiplies fines and other charges. */
  fines?: number;
  /** Accepts exactly the asking price or more, and nothing less. */
  fixedPrice?: boolean;
  /** Only turns up after dark. */
  nightsOnly?: boolean;
}

export interface Pronouns {
  they: string;
  them: string;
  their: string;
}

export interface Driver {
  id: DriverId;
  /** The only one they work in. */
  city?: CityId;
  name: string;
  /** What the app calls them mid-sentence. */
  short: string;
  pronouns: Pronouns;
  stars: Stars;
  traits: readonly TraitId[];
  /** Learned by riding with them, or with a background check. */
  hidden: TraitId;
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
  quote: string;
  accept: readonly string[];
  reject: readonly string[];
  leave: string;
  idle: readonly string[];
  /** What they say when an encounter with this tag starts. */
  says: Partial<Record<Tag, string>> & { default: string };
  good: readonly string[];
  bad: readonly string[];
  cancelReason: string;
  /** The same, as the paper has it. */
  cancelNews: string;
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
  | 'motorcade'
  | 'duck'
  | 'runners'
  | 'stopwatch'
  | 'phones';

/** The same encounter, told differently because of what's going on in the city. */
export interface Variant {
  when: ConditionId;
  setup?: string;
  outcomes?: Partial<Record<Band, Outcome>>;
}

export interface Encounter {
  id: string;
  title: string;
  tags: readonly Tag[];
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
  /** Only happens in these districts. */
  districts?: readonly DistrictId[];
  variants?: readonly Variant[];
  /** Only happens with a driver who has this trait. */
  onlyTrait?: TraitId;
  /** Never happens with these drivers. */
  not?: readonly DriverId[];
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
  | 'backseat';

export interface Perk {
  id: PerkId;
  name: string;
  /** One line per rank would be noise: this says what each rank adds. */
  blurb: string;
  ranks: number;
  /** Not offered before this loyalty level. */
  fromLevel: number;
  unlocks?: AbilityId;
}

/** What the player walks into a run with. Built from permanent perks. */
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
  | 'golden';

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
  /** The ones it goes round, because they're all over the usual way. */
  round?: ConditionId[];
}

export interface Journey {
  appointment: string;
  from: NodeId;
  to: NodeId;
  fromName: string;
  /** The direct way, then a detour when there's something worth going round. */
  ways: Way[];
  way: number;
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
  refreshes: number;
  /** Drivers seen lately, so the same faces don't come straight back. */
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
  /** Set when this is the moment a hidden trait came out. */
  revealed: TraitId | null;
  /** Conditions in force where this happened. */
  conditions: ConditionId[];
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
  pickup: { route: NodeId[]; total: number; left: number; cancelAt: number | null };
  rolls: number;
  disasters: number;
  saved: boolean;
  mood: 'calm' | 'good' | 'bad';
  says: string;
}

export interface LedgerLine {
  label: string;
  amount: number;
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

export interface JourneyResult {
  appointment: string;
  onTime: boolean;
  missed: MissReason | null;
  deadline: number;
  /** Null when the player never got there. */
  arrivedAt: number | null;
  startedAt: number;
  stars: 0 | Stars;
  ledger: LedgerLine[];
  highlights: Highlight[];
  drivers: DriverId[];
  review: Review | null;
  learned: { driver: DriverId; trait: TraitId } | null;
  moneyAfter: number;
  /** What was going on in the city. Missing from days that started before there was a paper to put it in. */
  conditions?: ConditionId[];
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

export interface Run {
  version: 1;
  /** Missing from days that started when there was only one. */
  city?: CityId;
  seed: number;
  rng: number;
  loadout: Loadout;
  phase: Phase;
  index: number;
  money: number;
  misses: number;
  /** Minutes since midnight. */
  clock: number;
  journey: Journey;
  market: Market;
  ride: Ride | null;
  encounter: ActiveEncounter | null;
  cooldowns: Partial<Record<AbilityId, number>>;
  sobStory: boolean;
  /** Seconds the clock stays stopped. */
  paused: number;
  known: DriverId[];
  met: DriverId[];
  conditions: ActiveCondition[];
  /** Encounters that have already happened today. */
  seen: string[];
  /** The ones from earlier days, latest last. */
  heard: string[];
  /** This journey's paperwork, turned into a result on arrival. */
  ledger: LedgerLine[];
  highlights: Highlight[];
  rode: DriverId[];
  results: JourneyResult[];
  notice: Notice | null;
  ending: Ending | null;
}

export type Action =
  | { type: 'way'; way: number }
  | { type: 'start' }
  | { type: 'select'; key: number }
  | { type: 'bid'; amount: number }
  | { type: 'offer' }
  | { type: 'refresh' }
  | { type: 'ability'; ability: AbilityId }
  | { type: 'skip' }
  | { type: 'choose'; choice: number }
  | { type: 'continue' };
