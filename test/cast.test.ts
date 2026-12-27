import { describe, expect, it } from 'vitest';
import { CAST_TRAITS } from '../src/content/cast/traits.ts';
import { CONDITION_LIST } from '../src/content/conditions.ts';
import { DRIVERS, driver } from '../src/content/drivers.ts';
import { FORMS, MOVES, OWING, POWERS } from '../src/content/powers.ts';
import { TRAITS } from '../src/content/traits.ts';
import type { Driver, DriverId, Effects, Trait, TraitId } from '../src/game/types.ts';

/**
 * The three things each of the newer drivers is known for saying, word for word as Costa wrote them. The first
 * is on their card, the second is for when something happens, and the third is for dropping you off. Everything
 * else they say can be rewritten. These can't. Zip, Barry Burst, Momentum Bird and Gearshift have had one of
 * theirs changed since, or all three, and Costa said yes to it.
 */
const SAYINGS: Partial<Record<DriverId, readonly [string, string, string]>> = {
  cardboard: [
    'The meter’s broken. Good news: so is the engine.',
    'Don’t worry about the smoke. That’s the air conditioning.',
    'You wanted luxury? You should’ve booked a bicycle.',
  ],
  vito: [
    'We can discuss the fare. We can discuss anything.',
    'That wasn’t a shortcut. That was a business arrangement.',
    'You have arrived safely. And you owe me.',
  ],
  stavros: [
    'Relax, my friend. I know a guy.',
    'Five minutes! Greek five minutes, not your five minutes.',
    'That traffic? My cousin caused it. Good man.',
  ],
  zip: [
    'You blinked. We’re already there.',
    'Traffic? I thought you said tragic.',
    'Here! Out! Bye! You’re still in! How are you still in?',
  ],
  xandria: [
    'I have conquered kingdoms. I can conquer this roundabout.',
    'By the gods, that was a pothole!',
    'Your destination is reached. Your enemies are not.',
  ],
  maximus: [
    'The road is long. The empire is patient.',
    'Hold formation! There is a scooter approaching!',
    'All roads lead to Rome. Unfortunately, this one leads to the airport.',
  ],
  missBehave: [
    'Darling, we’re not late. We’re making an entrance.',
    'That wasn’t a breakdown. That was a dramatic pause.',
    'Tip generously, sweetheart. The lashes aren’t cheap.',
  ],
  alex: [
    'I don’t follow roads. I follow vibes.',
    'That route is giving me bad energy.',
    'We arrived. Was it the destination? I forget.',
  ],
  teddy: [
    'Don’t worry, sweetheart. I’ve got you.',
    'We don’t need to shout. We have a horn.',
    'Everyone got home safe. That’s what matters.',
  ],
  roxie: [
    'Seatbelt on. This isn’t a bloody school trip.',
    'I said NO REQUESTS. This is my playlist.',
    'I’ve raised three kids. Traffic can’t scare me.',
  ],
  tanaka: [
    'Your estimated arrival time is a contractual obligation.',
    'I have calculated seventeen ways to avoid this traffic.',
    'Please rate your experience. I have already rated you.',
  ],
  priya: [
    'There’s always another way. Usually three.',
    'I have a plan. I also have a backup plan.',
    'Problem solved. Please don’t ask how.',
  ],
  kenji: [
    'In my day, we didn’t need traffic lights.',
    'That wasn’t a turn. That was a demonstration.',
    'Your stomach will recover. My cornering is perfect.',
  ],
  singh: [
    'The destination is not important. The journey is… also important. We are late.',
    'Every traffic jam is an opportunity to think.',
    'You cannot control traffic. You can control your rating.',
  ],
  jiyoon: [
    'That was a skill issue. The traffic, I mean.',
    'Combo! Combo! COMBO!',
    'I could have done that faster on a controller.',
  ],
  influencer: [
    'Guys, we’re literally stuck in traffic right now.',
    'Smash that five-star rating!',
    'This breakdown is going viral.',
  ],
  cassandra: [
    'I told you the pigeons were government drones.',
    'That’s not a cloud. That’s a surveillance device.',
    'I knew this day would come. I have a folder.',
  ],
  mortimer: [
    'At least you won’t be late to your own funeral.',
    'I know a shortcut. It’s a little grave.',
    'Another satisfied customer. Hopefully.',
  ],
  altitude: [
    'Cabin crew, prepare for departure.',
    'We’re experiencing some minor road turbulence.',
    'I miss the sky. There are fewer speed bumps.',
  ],
  snooze: [
    'Five more minutes…',
    'Did I pick you up? That’s good.',
    'Wake me when we’re there.',
  ],
  chronos: [
    'I’ve already taken you there. You’re welcome.',
    'This traffic jam was much worse yesterday.',
    'Please don’t ask about the receipt. It’s from tomorrow.',
  ],
  examiner: [
    'Mirror. Signal. Existential crisis.',
    'I would have passed you. Just.',
    'Please pull over. I need to explain what you did wrong.',
  ],
  pablo: [
    'The road is long, the meter is cruel.',
    'A red light… a pause in life’s great poem.',
    'I have arrived. But have we truly travelled?',
  ],
  grit: [
    'I’ve crossed the battlefield. I can cross this intersection.',
    'The road has taken everything from me. Except the fare.',
    'If the engine dies, we walk. If the road dies, we dig.',
  ],
  burst: [
    'I could carry you there! But then who’d bring the car?',
    'I need five minutes. I’m changing flavour… and eating.',
    'Shut the door gently! One of us should!',
  ],
  rex: [
    'Every road is a racetrack. Every passenger is a sponsor.',
    'I don’t drive recklessly. I drive competitively.',
    'And that’s another personal best! Shame about the passenger.',
  ],
  blur: [
    'Sorry, did you say something? I was already there.',
    'Red light? I thought you said red carpet.',
    'Your destination is three minutes away. In the past.',
  ],
  momentum: [
    'Honk? No. That was your warning.',
    'You wanted a scenic route? Too late.',
    'I arrived before the map updated.',
  ],
  voltage: [
    'I run on electricity. The car runs on regret.',
    'That wasn’t a shortcut. That was a circuit.',
    'Please don’t touch the dashboard. It’s charging.',
  ],
  flashstep: [
    'You did not see me arrive.',
    'My knees are slow. Everything else is not.',
    'The ancient art of… finding a parking space.',
  ],
  madoria: [
    'I can make that happen. Are you absolutely certain?',
    'The wish was granted. I never promised it would be kind.',
    'Please… don’t make me wish again.',
  ],
  hexa: [
    'Would you like to make a tiny, adorable arrangement?',
    'I am an ancient cosmic entity. Now please rub my ears.',
    'No refunds. The paw print is legally binding.',
  ],
  gearshift: [
    'I’m certified as a taxi, as a robot and, for one afternoon, as a bridge.',
    'Passenger safety is my primary directive. Complimentary snacks are secondary.',
    'Please remain seated. This transformation is fully certified. Mostly.',
  ],
  overdrive: [
    'I require a larger vehicle. And a larger operational budget.',
    'Deploying the emergency parking protocol!',
    'Command to passenger: please stop touching the tactical display.',
  ],
  pompom: [
    'Dollop wants snacks!',
    'Small car. Big destiny. Bigger tummy.',
    'Was that your lunch? It was delicious!',
  ],
  tattie: [
    'I’m live, I’m driving, and I’m a potato. Chat’s so proud of me.',
    'Look, it’s Chat! They’ve got legs!',
    'This is you! Chat wants to wave, so I’ll do it for them.',
  ],
  misty: [
    'Today’s outlook is bad, with a good chance of me telling you about it.',
    'It went well. Now we’ve got nothing to talk about.',
    'You’re here, and you’re fine. I don’t know what I’m going to tell Chat.',
  ],
  lyra: [
    'That horn’s a B flat. It could be a B, if somebody believed in it.',
    'And hold it… and breathe. That was perfect.',
    'That’s the last note. Off you go, while it’s still ringing.',
  ],
  viola: [
    'I’m never singing again. That was the old me. This is a new song.',
    'I’m leaving! I’m back. What did I miss?',
    'This is where you leave me. We’ll tell everybody that I left you.',
  ],
  mariner: ['I AM NOT AFRAID OF ANYTHING. I DO, HOWEVER, DISLIKE DETOURS.', 'A MINOR SETBACK. THE MISSION CONTINUES.', 'WE HAVE ARRIVED. VICTORY IS OURS.'],
  driverGuy: ['Gazes at you through the dark visor.', 'Silently approves.', 'Looks at the door. Looks at you. Nods once.'],
  flockhart: [
    'This is Commander Flockhart, reporting from the Sheepadel. It’s a taxi.',
    'A little turbulence. Nothing to concern the flock.',
    'A good commander never loses her flock. Mind the step.',
  ],
  shelley: ['I’m usually gone by the second scene, so let’s enjoy this one.', 'I lived! Nobody’s told me what happens now!', 'Off you go. Text me that you got in. I never get to hear.'],
  dash: ['I do all my own stunts. Parking’s one of them.', 'Nailed it! In one take!', 'Go! Run! I’ll watch and clap!'],
  colin: ['I’ve shot at thirty heroes, and they’re all doing really well.', 'Missed! Don’t worry, I always do.', 'Mind how you go. If you hear of a job with a pension, do say.'],
  ruby: ['I’m a normal person with a normal car. Please don’t look at either.', 'Cut! Sorry. Habit.', 'Goodbye, darling. You never saw me. Tell nobody called anything.'],
  hush: ['Somebody moved my mug. I’m making enquiries.', 'Nobody else needs to move anything.', 'You were never in my car. It was a pleasure.'],
  dennis: ['I’ve been in four hundred films. You may have seen my shoulder.', 'Did anybody see that? Anybody at all?', 'This is you. I’ll wave. You needn’t look.'],
  val: ['I’ve gone through most kinds of window. Yours winds down, which is nice.', 'First take! I never get it on the first take.', 'Out you get. Remember to roll when you land.'],
  una: ['I wonder how many journeys begin with someone waiting. So far, all of them.', 'We made it. That is something. I am not sure what.', 'I hope someone is waiting for you.'],
  wally: ['I once hit a hole the size of a dinner plate. Has anybody told you?', 'Did you see that? Now there are two stories!', 'Here you are. Did I tell you about the hole?'],
  anthropomorph: ['Screams warmly, and offers you a hand. It’s one of its hands.', 'Claps, a bit too many times.', 'Shakes your hand, and keeps practising.'],
  anita: ['I’ve been after one man for fourteen years. Turn sideways for me.', 'Got it. I wish it was always that easy to get things.', 'You’re free to go. I don’t say that often.'],
  queen: ['I once ruled a swarm that ate worlds. These days it does marmalade.', 'Nobody was eaten. I’m so proud of everybody.', 'Off you go. You may keep your planet.'],
};

/** The same for the ones who only work in one city, from his note about those. These can turn up anywhere. */
const LOCAL_SAYINGS: Partial<Record<DriverId, readonly string[]>> = {
  brenda: [
    'We are now eleven seconds behind schedule.',
    'I have accounted for traffic. I have not accounted for you.',
    'Please finish your sentence before the next junction.',
  ],
  gary: [
    'One second, I’m on the other phone.',
    'I know a shortcut. Dave sent it.',
    'You’re on speaker. Say hello to the group.',
  ],
  unit404: [
    'Your journey has been classified as mostly legal.',
    'I detected an unauthorised left turn. It was mine.',
    'Please do not tap the glass. I am technically the driver.',
  ],
  nyx: [
    'Shortcut found. Legality not included.',
    'My left knee is running an older operating system.',
    'I can get you there in record time. Please ignore the smoke.',
  ],
  hester: [
    'It’s not a curse. It’s just badly maintained magic.',
    'Hold still. This will either fix it or make it interesting.',
    'I told the wizard not to touch the shiny bit.',
  ],
  pouncealot: [
    'Fear not! I have faced worse than the ring road.',
    'A noble journey deserves a noble tip.',
    'I shall smite the parking meter. After the fare.',
  ],
  evelyn: [
    'I’ll be somebody else by the time we get there. I’ve filled in the form.',
    'There are two of us on this licence, and neither will do it for that.',
    'I share a desk with myself. One of us leaves it damp.',
  ],
  shoggoth: [
    'Somebody told me to step on it. I never found out what it was. It’s flat now.',
    'I’ve made a new friend today. It’s you. I was going to tell you later.',
    'I helped! Did you see which bit was me?',
  ],
  gillworthy: [
    'Most of this planet’s sea, and you’ve all gone to live on the other bit.',
    'You carry a small roof on a stick, and it turns inside out. You’ve had three hundred years to look at that.',
    'Excellent. I may have to move you up a chapter.',
  ],
  morrow: [
    'It’s nearly always the wind. I can’t tell you how much I like the wind.',
    'Is it a cat? Say that it’s a cat.',
    'And nobody vanished. That’s a good day, where I work.',
  ],
  vellum: [
    'It works until somebody says ‘spoon’. I’d stay out of kitchens.',
    'I used to do curses. Now I do consultancy. It’s the same work, but they thank me.',
    'Delivered on time, and nobody had to kiss anybody.',
  ],
  tuesday: [
    'We’re bringing the moon down, just for an afternoon. There’ll be sandwiches.',
    'We did think about the sun, but Joan’s got a conservatory.',
    'If it goes dark one afternoon, that’s us. Don’t worry, and do wave.',
  ],
};

/** Every number in one of these that somebody would want to be told, without its sign. */
const numbersIn = ({ trips, tripFee, overheats, fireFee, mods, when, places, laterRolls, optionMods, whim, tips, stops, overtime, minutes }: Effects): number[] =>
  [
    trips,
    tripFee?.money,
    overheats,
    fireFee?.money,
    ...Object.values({ ...mods }),
    ...Object.values({ ...when }),
    ...Object.values({ ...places }),
    laterRolls,
    ...(optionMods ?? []),
    ...(whim ? [Math.min(...whim), Math.max(...whim)] : []),
    tips?.good,
    tips?.bad,
    stops?.money,
    overtime,
    minutes?.stop,
    minutes?.good,
    minutes?.brilliant,
  ].flatMap((amount) => (amount ? [Math.abs(amount)] : []));

/** How much faster or slower it makes them, the way a card says it. */
const speedsIn = ({ drive, pace, wander }: Effects & Partial<Pick<Trait, 'wander'>>): number[] => [drive ?? 1, ...Object.values({ ...pace }), ...(wander ?? [])].map((by) => Math.round(Math.abs(1 - by) * 100));

const WORDS = ['no', 'a', 'two', 'three', 'four', 'five'];
const tells = (text: string, amount: number): boolean =>
  new RegExp(`(?<!\\d)${amount}(?!\\d)${WORDS[amount] ? `|\\b${WORDS[amount]}\\b` : ''}`, 'i').test(text);
const toldIn = (text: string): number[] => (text.match(/\d+/g) ?? []).map(Number);

/** What the city adds to a trait, on the days it does. */
const inTheCity = (id: TraitId): number[] => CONDITION_LIST.flatMap(({ traitMods }) => traitMods?.[id] ?? []);

const has = (d: Driver): TraitId[] => [...d.traits, d.hidden, ...(d.talent ? [d.talent] : [])];

/** Everything about a driver's meter, moves and debts that has a number in it. */
function numbersOf({ id }: Driver): number[] {
  const { meter, moves = [] } = POWERS[id] ?? {};
  const owing = OWING[id];
  return [
    ...(meter ? [meter.most, meter.start, ...meter.forms.flatMap(({ from, form }) => [from, ...numbersIn(FORMS[form]), ...speedsIn(FORMS[form]), FORMS[form].meter ?? 0])] : []),
    ...moves.flatMap((move) => {
      const { price = 0, bill, minutes = 0, from = 0, limit = 0, meter: moved = 0, late, boost, form } = MOVES[move];
      return [price, bill?.money ?? 0, minutes, from, limit, moved, late?.meter ?? 0, late?.from ?? 0, ...(boost ? numbersIn(boost.effects) : []), ...(form ? [...numbersIn(FORMS[form]), ...speedsIn(FORMS[form])] : [])];
    }),
    ...(owing ? [...Array.from({ length: owing.most }, (_, i) => owing.first + owing.more * i), owing.more, owing.most, ...numbersIn(owing)] : []),
  ].map(Math.abs);
}

describe('what they’re known for saying', () => {
  it.each(Object.entries(SAYINGS))('is still what %s says', (id, [first, second, third]) => {
    const d = driver(id as DriverId);
    expect(d.quote).toBe(first);
    expect(d.farewell).toBe(third);
    const asked = (POWERS[d.id]?.moves ?? []).map((move) => MOVES[move].says);
    expect([...Object.values(d.says).flat(), ...d.good, ...d.bad, ...asked]).toContain(second);
  });

  it('is still what the locals say', () => {
    for (const d of DRIVERS.filter(({ city }) => city)) {
      const said = [d.quote, ...d.accept, ...d.reject, ...d.idle, ...Object.values(d.says).flat(), ...d.good, ...d.bad, d.farewell];
      expect(LOCAL_SAYINGS[d.id], d.name).toHaveLength(3);
      for (const line of LOCAL_SAYINGS[d.id] ?? []) expect(said, d.name).toContain(line);
    }
  });

  it('is there for everybody who says goodbye', () => {
    expect(DRIVERS.filter((d) => d.farewell && !d.city && !SAYINGS[d.id]).map((d) => d.id)).toEqual([]);
    expect(Object.keys(SAYINGS)).toHaveLength(54);
  });
});

describe('what they do', () => {
  /** What a trait says for itself, which on its own does nothing. */
  const WORDS_ONLY = new Set(['id', 'name', 'short', 'blurb']);
  const nothing = CAST_TRAITS.filter((trait) => Object.keys(trait).every((key) => WORDS_ONLY.has(key)));

  it('is something, every time', () => {
    for (const { id } of nothing) {
      const whose = DRIVERS.filter((d) => has(d).includes(id));
      for (const d of whose) expect(POWERS[d.id], `${d.name} has ${id}, and no power to go with it`).toBeDefined();
    }
  });

  it('is what it says, to the number', () => {
    const described = [
      ...CAST_TRAITS.map((trait) => ({ name: trait.name, text: trait.blurb, numbers: [...numbersIn(trait), ...(trait.bonus ? [trait.bonus.money] : [])] })),
      ...Object.values(FORMS).map((form) => ({ name: form.name, text: form.does, numbers: numbersIn(form) })),
      ...Object.values(MOVES).map((move) => ({ name: move.label, text: move.does, numbers: numbersIn(move.boost?.effects ?? {}) })),
    ];
    for (const { name, text, numbers } of described) for (const amount of numbers) expect(tells(text, amount), `${name} does ${amount}, and says “${text}”`).toBe(true);
  });

  it('is never a number that isn’t there', () => {
    for (const d of DRIVERS) {
      const power = numbersOf(d);
      const { meter, moves = [] } = POWERS[d.id] ?? {};
      const mine = has(d).filter((id) => CAST_TRAITS.some((trait) => trait.id === id));
      const texts = [
        ...mine.map((id) => ({ text: `${TRAITS[id].blurb} ${TRAITS[id].rules ?? ''}`, real: [...numbersIn(TRAITS[id]), ...speedsIn(TRAITS[id]), TRAITS[id].bonus?.money ?? 0, ...inTheCity(id)] })),
        ...(meter?.forms ?? []).map(({ form }) => ({ text: FORMS[form].does, real: [...numbersIn(FORMS[form]), ...speedsIn(FORMS[form])] })),
        ...moves.map((move) => ({ text: MOVES[move].does, real: [] as number[] })),
      ];
      for (const { text, real } of texts) for (const amount of toldIn(text)) expect([...real, ...power], `${d.name}: “${text}”`).toContain(amount);
    }
  });

  it('has a different name for everything that could be on the same roll', () => {
    expect(new Set(Object.values(TRAITS).map(({ name }) => name)).size).toBe(Object.keys(TRAITS).length);
    const rolls = ({ mods, when, places, laterRolls, optionMods, whim }: Effects) => Boolean(mods ?? when ?? places ?? laterRolls ?? optionMods ?? whim);
    for (const d of DRIVERS) {
      const { meter, moves = [], form } = POWERS[d.id] ?? {};
      const forms = new Set([...(meter?.forms ?? []).map((each) => each.form), ...(form ? [form] : []), ...moves.flatMap((move) => MOVES[move].form ?? [])]);
      const names = [
        ...has(d).flatMap((id) => (rolls(TRAITS[id]) ? [TRAITS[id].name] : [])),
        ...[...forms].flatMap((id) => (rolls(FORMS[id]) ? [FORMS[id].name] : [])),
        ...moves.flatMap((move) => (rolls(MOVES[move].boost?.effects ?? {}) ? [MOVES[move].label] : [])),
        ...Object.values(OWING).map(({ name }) => name),
      ];
      expect(new Set(names).size, `${d.name}: ${names.join(', ')}`).toBe(names.length);
    }
  });

  it('has a short enough name to go on a card next to the other one', () => {
    for (const d of DRIVERS) {
      const chips = d.traits.map((id) => TRAITS[id].short ?? TRAITS[id].name);
      expect(chips.join('').length, `${d.name}: ${chips.join(', ')}`).toBeLessThanOrEqual(26);
    }
  });
});

describe('anybody in a headline', () => {
  it('has a name short enough for one', () => {
    for (const d of DRIVERS) expect(d.short.length, d.short).toBeLessThanOrEqual(17);
  });
});
