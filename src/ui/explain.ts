import { CONDITIONS } from '../content/conditions.ts';
import { DISTRICTS, nearestTo } from '../content/districts.ts';
import { ENCOUNTERS } from '../content/encounters.ts';
import { FORMS, MOVES, OWING, POWERS } from '../content/powers.ts';
import { TRAITS } from '../content/traits.ts';
import { knownTraits } from '../game/familiar.ts';
import { movesNow, owedFor } from '../game/powers.ts';
import { fill } from '../game/ride.ts';
import { cityFor, wayOf } from '../game/run.ts';
import { SOON } from '../game/time.ts';
import type { CityId, DistrictId, Driver, Form, FormId, Meter, Moment, Move, Owing, Run, Tag, Trait, TraitId } from '../game/types.ts';
import { money, signed } from './format.ts';

/**
 * The small print, worked out from the numbers the rules use, so that it can't say anything else. A blurb has to
 * fit on a list and be worth reading, so it leaves things out: “Crime finds her, and she is very good at it” is
 * four times as much crime. A card says what the blurb has already said and then whatever it hasn't.
 */

export interface Line {
  text: string;
  /** Whether that's good news. Left out when it depends. */
  good?: boolean;
}

/** One thing that could be said, and what the blurb has in it if it's been said already. */
interface Fact extends Line {
  said: readonly RegExp[];
}

/** Works something out the first time it's asked. The screen's drawn sixty times a second while the car's moving, and none of this changes. */
function once<K, V>(make: (key: K) => V): (key: K) => V {
  const made = new Map<K, V>();
  return (key) => {
    if (!made.has(key)) made.set(key, make(key));
    return made.get(key) as V;
  };
}

/* Words */

interface Subject {
  /** What a roll's about. */
  about: string;
  /** What you run into, when that's something else. */
  meet?: string;
  said: RegExp;
}

const SUBJECTS: Record<Tag, Subject> = {
  police: { about: 'the police', said: /police/i },
  traffic: { about: 'traffic', said: /traffic/i },
  route: { about: 'finding the way', meet: 'wrong turnings', said: /(find|los)(ing|s|e) the way/i },
  errand: { about: 'errands', said: /errand/i },
  mechanical: { about: 'car trouble', said: /engine|car trouble|breakdown|wrong with the car/i },
  opportunity: { about: 'strokes of luck', said: /luck|making money/i },
  conversation: { about: 'conversations', said: /conversation|chats/i },
  crowd: { about: 'crowds', said: /crowd/i },
  crime: { about: 'crime', said: /crime/i },
  medical: { about: 'medical trouble', said: /medical|injur/i },
  animal: { about: 'animals', said: /animal/i },
  conflict: { about: 'arguments', said: /argument/i },
};

const PARTS = [
  [0.1, 'a tenth'],
  [0.15, 'a seventh'],
  [0.2, 'a fifth'],
  [0.25, 'a quarter'],
  [0.333, 'a third'],
  [0.4, 'two fifths'],
  [0.5, 'half'],
] as const;

const TIMES = [
  ...PARTS.map(([size, part]) => [size, `${part} as often`, new RegExp(part.split(' ').at(-1) ?? part, 'i')] as const),
  [1.5, 'half as often again', /half as (often|many) again/i],
  [2, 'twice as often', /twice/i],
  [2.5, 'two and a half times as often', /two and a half/i],
  [3, 'three times as often', /three times/i],
  [4, 'four times as often', /four times/i],
] as const;

const nearest = <T extends readonly [number, ...unknown[]]>(list: readonly T[], size: number): T =>
  list.reduce((best, item) => (Math.abs(item[0] - size) < Math.abs(best[0] - size) ? item : best));

/** A share of something, in words. */
const part = (share: number): string => nearest(PARTS, share)[1];

const often = (weight: number): { text: string; said: RegExp } => {
  const [size, text, said] = nearest(TIMES, weight);
  return { text: Math.abs(size - weight) > 0.02 ? `about ${text}` : text, said };
};

const list = (items: readonly string[], and = 'and'): string => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${and} ${items.at(-1)}`);

const capital = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

const number = (amount: number): RegExp => new RegExp(`(?<!\\d)${Math.abs(amount)}(?!\\d)`);

/** The tags or districts in a list that share a number, so they can share a sentence. */
function grouped<K extends string>(all: Partial<Record<K, number>>): [number, K[]][] {
  const groups = new Map<number, K[]>();
  for (const [key, amount] of Object.entries(all) as [K, number][]) groups.set(amount, [...(groups.get(amount) ?? []), key]);
  return [...groups];
}

const about = (tags: readonly Tag[]): string => list(tags.map((tag) => SUBJECTS[tag].about));
const saidOf = (tags: readonly Tag[]): RegExp[] => tags.map((tag) => SUBJECTS[tag].said);
const placed = (ids: readonly DistrictId[]): string => list(ids.map((id) => DISTRICTS[id].name));

/** “Adds 3 to”, or “Takes 2 off”. */
const roll = (by: number, what: string): string => (by > 0 ? `Adds ${by} to ${what}.` : `Takes ${-by} off ${what}.`);

const longer = (drive: number): string => `${part(Math.abs(1 - drive))} ${drive < 1 ? 'less time' : 'longer'}`;

const WHEN: Record<Moment, [string, RegExp]> = {
  always: ['every roll', /every roll/i],
  first: ['the first roll of a ride', /first roll/i],
  afterGood: ['the roll after a good one', /the next/i],
  afterBad: ['the roll after a bad one', /after a bad/i],
  hurried: [`every roll when you’ve got fewer than ${SOON} minutes to spare`, /to spare/i],
  happening: ['every roll where something’s going on in the city', /going on/i],
  event: ['every roll that’s down to what’s going on in the city', /going on/i],
  night: ['every roll after dark', /after dark/i],
  chased: ['the roll when an inspector’s caught you', /inspector/i],
};

/** What “always” comes to, for something that's used up by one roll. */
const NEXT: [string, RegExp] = ['the next roll', /the next roll/i];

/* Facts */

type Numbers = Omit<Trait, 'id' | 'name' | 'short' | 'blurb' | 'rules'>;
/** The same, for something that might all go on one roll. */
type Working = Numbers & Pick<Form, 'spends'>;

/** How to say each of them. Anything new that a trait can do has to be here before it'll compile. */
const SAYS: { [K in keyof Required<Numbers>]: (value: NonNullable<Numbers[K]>, all: Working) => Fact[] } = {
  drive: (drive) => [{ text: `Rides take ${longer(drive)}.`, good: drive < 1, said: [new RegExp(`${part(Math.abs(1 - drive))} (of the time|less|longer|faster|slower)`, 'i')] }],
  pace: (pace) =>
    grouped(pace).map(([drive, ids]) => ({
      text: `Takes ${longer(drive)} to get through ${placed(ids)}.`,
      good: drive < 1,
      said: ids.map((id) => new RegExp(DISTRICTS[id].name, 'i')),
    })),
  unbothered: () => [
    { text: 'Nothing going on in the city slows {them} down.', good: true, said: [/slow/i] },
    { text: 'Nothing going on in the city takes anything off a roll.', good: true, said: [/off a roll/i] },
  ],
  weights: (weights) =>
    grouped(weights).map(([weight, tags]) => {
      const { text, said } = often(weight);
      return { text: `You run into ${list(tags.map((tag) => SUBJECTS[tag].meet ?? SUBJECTS[tag].about))} ${text}.`, said: [said, ...saidOf(tags)] };
    }),
  avoids: ({ chance, tags = [] }) => [
    { text: `${capital(part(chance))} of the time, ${tags.length > 0 ? about(tags) : 'whatever was going to happen'} never gets as far as you.`, good: true, said: [/never/i, ...saidOf(tags)] },
  ],
  mods: (mods) => grouped(mods).map(([by, tags]) => ({ text: roll(by, `rolls about ${about(tags)}`), good: by > 0, said: [number(by), ...saidOf(tags)] })),
  when: (when, { spends }) =>
    (Object.entries(when) as [Moment, number][]).map(([moment, by]) => {
      const [which, said] = spends && moment === 'always' ? NEXT : WHEN[moment];
      return { text: roll(by, which), good: by > 0, said: [number(by), said] };
    }),
  places: (places) =>
    grouped(places).map(([by, ids]) => ({ text: roll(by, `every roll in ${placed(ids)}`), good: by > 0, said: [number(by), ...ids.map((id) => new RegExp(DISTRICTS[id].name, 'i'))] })),
  laterRolls: (by) => [{ text: roll(by, 'every roll after the first one of a ride'), good: by > 0, said: [number(by), /after the first/i] }],
  optionMods: ([first, second]) => [
    { text: `${roll(first, 'the roll if you take the first option')} ${roll(second, 'it if you take the second')}`, said: [number(first), number(second), /option/i] },
  ],
  whim: (whim) => {
    const [least, most] = [Math.min(...whim), Math.max(...whim)];
    return [{ text: `Adds anything from ${least < 0 ? signed(least) : least} to ${most} to every roll.`, said: [number(most)] }];
  },
  bestOfThree: () => [{ text: 'Rolls three dice and keeps the best two.', good: true, said: [/three dice/i] }],
  extremes: (tags) => [{ text: `${capital(about(tags))} go brilliantly or terribly, with nothing in between.`, said: [/brilliantly/i, ...saidOf(tags)] }],
  softens: (tags) => [
    tags === true
      ? { text: 'Nothing’s ever a disaster.', good: true, said: [/disaster/i] }
      : { text: `${capital(about(tags))}: never a disaster.`, good: true, said: [/disaster/i, ...saidOf(tags)] },
  ],
  foresight: () => [{ text: 'You’re told how the dice will land before you choose.', good: true, said: [/how the dice will land/i] }],
  refuses: (tags) => [{ text: `{They} won’t take the second option${tags === true ? '' : ` about ${about(tags)}`}.`, good: false, said: [/second option/i] }],
  shrugs: ({ chance }) => [{ text: `${capital(part(chance))} of bad results come to nothing.`, good: true, said: [/bad (result|roll)/i] }],
  minutes: ({ lost, stop, good }) => [
    ...(lost ? [{ text: `Delays last ${lost < 1 ? `${part(lost)} as long` : `${part(lost - 1)} as long again`}.`, good: lost < 1, said: [/delays/i] }] : []),
    ...(stop ? [{ text: `Every stop takes another ${stop} min.`, good: false, said: [/minute/i, /stop|whenever/i] }] : []),
    ...(good ? [{ text: `Every good roll saves ${-good} min.`, good: true, said: [number(good), /good roll/i] }] : []),
  ],
  tips: ({ good, bad, tags = [] }) =>
    [
      { by: good, went: 'well' },
      { by: bad, went: 'badly' },
    ].flatMap(({ by, went }) =>
      by
        ? [{ text: `${by > 0 ? 'You get' : 'You pay'} ${money(Math.abs(by))} when a roll ${tags.length > 0 ? `about ${about(tags)} ` : ''}goes ${went}.`, good: by > 0, said: [number(by)] }]
        : [],
    ),
  stops: ({ money: by }) => [{ text: `${by > 0 ? 'You get' : 'You pay'} ${money(Math.abs(by))} at every stop.`, good: by > 0, said: [number(by)] }],
  charges: (times) => [{ text: `You pay ${part(times)} of whatever something on the way charges you.`, good: times < 1, said: [/halve|charge/i] }],
  overtime: (by) => [{ text: `You pay ${money(by)} for every five minutes something on the way costs you.`, good: false, said: [number(by)] }],
  aside: () => [],
  saves: () => [{ text: 'The first disaster of a ride turns out fine.', good: true, said: [/first disaster/i] }],
  guilt: (share) => [{ text: `You get ${part(share)} of the fare back whenever a roll goes badly.`, good: true, said: [/fare/i] }],
  generous: (share) => [{ text: `You get ${part(share)} of the fare back if there are no disasters.`, good: true, said: [/fare/i] }],
  bonus: ({ money: by }) => [{ text: `You get ${money(by)} when you arrive.`, good: true, said: [number(by)] }],
  fines: (times) => [{ text: times === 0 ? 'Never pays a fine.' : `Fines are ${times === 2 ? 'doubled' : `${times} times what they were`}.`, good: times < 1, said: [/\bfines?\b/i] }],
  price: (times) => [{ text: `Asks for about ${part(times)} of what a ride usually costs.`, good: true, said: [/of what/i] }],
  nightPrice: (times) => [{ text: `Asks for ${part(1 - times)} less after dark.`, good: true, said: [/after dark/i] }],
  wander: ([least, most]) => [{ text: `Rides take anything from ${longer(least)} to ${longer(most)}.`, said: [/less|half/i, /more/i] }],
  fixedPrice: () => [{ text: 'Takes the asking price and nothing less.', said: [/asking price/i] }],
  nightsOnly: () => [{ text: 'Only turns up after dark.', said: [/dusk|dark/i] }],
};

const factsOf = (all: Working): Fact[] =>
  (Object.keys(SAYS) as (keyof Numbers)[]).flatMap((key) => {
    const value = all[key];
    // Each of them only ever gets its own kind of value, which is more than TypeScript can follow here.
    return value === undefined || value === false ? [] : (SAYS[key] as (value: unknown, all: Working) => Fact[])(value, all);
  });

/** Whatever these do that the words about them don't say, or don't say exactly. */
export const unsaid = (all: Working, words: string): Line[] =>
  factsOf(all).flatMap(({ said, ...line }) => (said.length > 0 && said.every((what) => what.test(words)) ? [] : [line]));

/* Moves */

/** What a move does and what it costs, for anybody who isn't being offered it right now. */
export function moveSays(move: Move, d: Driver): string {
  const { does, form, meter = 0, late, price, bill, minutes, limit, from, at, rescues, owes } = move;
  const name = POWERS[d.id]?.meter?.name ?? '';
  const owing = OWING[d.id];
  const costs = [
    price && money(price),
    bill && `${money(bill.money)} on arrival`,
    minutes && `${minutes} min`,
    meter && (late ? `${signed(meter)} ${name} before you set off, ${signed(late.meter)} after` : `${signed(meter)} ${name}`),
  ].filter(Boolean);
  const when = [
    at.includes('bad') && `after a bad roll${rescues?.tags ? ` about ${list(rescues.tags.map((tag) => SUBJECTS[tag].about), 'or')}` : ''}`,
    limit === 1 && 'once a ride',
    from && !late && `needs ${from} ${name}`,
  ].filter(Boolean);
  const says = [
    form ? exactly(form) : does,
    costs.join(', '),
    capital(when.join(', ')),
    owes && owing && (owing.most === 1 ? 'You owe {them} for it, and it’s one at a time' : `You owe {them} for it, and {they} won’t go past ${owing.most}`),
  ].filter(Boolean);
  return fill(says.map((text) => `${text}`.replace(/\.$/, '')).join('. '), d).concat('.');
}

/* Forms and meters */

/** What they are while they're like this, down to the last number. */
export const formSays = once((id: FormId): string => {
  const { id: _, trait, name, does, meter, shakes, ...effects } = FORMS[id];
  return [does, ...unsaid(effects, does).map(({ text }) => text)].join(' ');
});

/** Only the numbers, for a list that's got its name on already. */
function exactly(id: FormId): string {
  const { id: _, trait, name, does, meter, shakes, ...effects } = FORMS[id];
  return factsOf(effects).map(({ text }) => text).join(' ');
}

/** What moves the meter by itself. */
function movesByItself({ adds = {}, undiced }: Meter): string {
  const { good = 0, brilliant = 0, bad = 0, disaster = 0, stop = 0 } = adds;
  const more = stop ? ' more' : '';
  const what = undiced ? 'a stop' : 'a roll';
  const says = [
    stop && `${signed(stop)} at every stop`,
    good && `${signed(good)} when ${what} goes well`,
    brilliant && `${signed(good + brilliant)} when it goes brilliantly`,
    bad && `${signed(bad)}${more} when ${good ? 'it' : what} goes badly`,
    disaster && `${signed(bad + disaster)}${more} for a disaster`,
  ].filter(Boolean);
  return says.length > 0 ? `${says.join(', ')}.` : '';
}

/** What the player can do about it. Nothing about whatever they haven't found out, unless there's a button for it on the screen. */
function movesByAsking(run: Run, d: Driver): string {
  const known = knownTraits(run, d);
  const buttons = run.ride?.driver === d.id ? movesNow(run).map(({ move }) => move.id) : [];
  const says = (POWERS[d.id]?.moves ?? []).flatMap((id) => {
    const { label, trait, meter, late } = MOVES[id];
    return meter && (known.includes(trait) || buttons.includes(id)) ? [{ label, by: late ? `${signed(meter)}, or ${signed(late.meter)} once you’ve set off` : signed(meter) }] : [];
  });
  // Three protocols that all cost the same are one thing to know.
  if (says.length > 2 && says.every(({ by }) => by === says[0]?.by)) return `${says[0]?.by}, for any of these: ${list(says.map(({ label }) => label))}.`;
  return says.length > 0 ? `${says.map(({ label, by }) => `${label}: ${by}`).join('. ')}.` : '';
}

/** Everything that moves a meter, and where it'll be next time. `offered` is when what you can ask for is on the same card already. */
export function meterSays(run: Run, d: Driver, meter: Meter, offered = false): string[] {
  if (meter.owed) return [];
  const stays = meter.keeps ? `If you get {them} again today, it’s where you left it.` : `It starts at ${meter.start} every ride.`;
  return [movesByItself(meter), offered ? '' : movesByAsking(run, d), fill(stays, d)].filter(Boolean);
}

/** Every number of times over that somebody can be owed, and what it comes to. */
export const owedTable = (owing: Owing) => Array.from({ length: owing.most }, (_, i) => owedFor(owing, i + 1));

const NTH = ['first', 'second', 'third', 'fourth'];

/** What the table can't say. */
export function owedSays(owing: Owing, d: Driver): string[] {
  const each = Array.from({ length: owing.most }, (_, i) => `the ${NTH[i]} ${i === 0 ? 'is ' : ''}${money(owing.first + owing.more * i)}`);
  return [
    `Those are totals: ${list(each)}. At ${owing.most} ${d.pronouns.they} grants no more.`,
    'Paying clears the lot, and you can do it before any journey. Whatever’s still owed at the end of the day comes out of what you’ve got left.',
  ];
}

/* Badges */

/** Things that go one way whatever the dice say, because of who's driving. */
function settled(id: TraitId): Line[] {
  const all = ENCOUNTERS.flatMap(({ specials = [] }) => specials.filter(({ trait, bands }) => trait === id && !bands));
  if (all.length === 0) return [];
  const good = all.filter((special) => special.good).length;
  if (good === all.length) return [{ text: 'Some things go well without a roll. The button says so.', good: true }];
  if (good === 0) return [{ text: 'Some things go badly without a roll. The button says so.', good: false }];
  return [{ text: 'Some things go well or badly without a roll. The button says which.' }];
}

/** What a trait does on any day, that its blurb doesn't say. */
const always = once((id: TraitId): Line[] => {
  const { id: _, name, short, blurb, rules, ...numbers } = TRAITS[id];
  return [...(rules ? [{ text: rules }] : []), ...unsaid(numbers, blurb), ...settled(id)];
});

/** What today's adding, which is on the badge as well. */
const today = (run: Run, id: TraitId): Line[] =>
  wayOf(run.journey).meets.flatMap((condition) => {
    const { name, traitMods } = CONDITIONS[condition];
    const by = traitMods?.[id] ?? 0;
    return by === 0 ? [] : [{ text: `${name}: ${by > 0 ? 'adds' : 'takes'} ${Math.abs(by)} ${by > 0 ? 'to' : 'off'} every roll while you’re in it.`, good: by > 0 }];
  });

/** The meter that goes with a trait, if it's one the player can be shown yet. In their cab it's there for anybody to see. */
export function meterFor(run: Run, d: Driver, id: TraitId): Meter | undefined {
  const meter = POWERS[d.id]?.meter;
  if (!meter) return undefined;
  const whose = meter.forms.map(({ form }) => FORMS[form].trait);
  const known = run.ride?.driver === d.id || knownTraits(run, d).includes(d.hidden) || !whose.includes(d.hidden);
  return known && whose.includes(id) ? meter : undefined;
}

export interface Explained {
  name: string;
  blurb: string;
  lines: Line[];
  /** What you can ask of them because of it. */
  moves: { label: string; says: string }[];
}

/** Everything there is to know about a badge. */
export function explain(run: Run, d: Driver, id: TraitId): Explained {
  const { name, blurb } = TRAITS[id];
  const city: CityId = cityFor(run).id;
  const says = (text: string) => fill(nearestTo(text, city), d).replace(/(?<=[a-z,] )The /g, 'the ');
  return {
    name,
    blurb: says(blurb),
    lines: [...always(id), ...today(run, id)].map((line) => ({ ...line, text: says(line.text) })),
    moves: (POWERS[d.id]?.moves ?? []).filter((move) => MOVES[move].trait === id).map((move) => ({ label: MOVES[move].label, says: moveSays(MOVES[move], d) })),
  };
}
