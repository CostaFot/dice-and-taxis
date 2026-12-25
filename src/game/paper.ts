import { appointment } from '../content/appointments.ts';
import { CONDITIONS } from '../content/conditions.ts';
import { driver } from '../content/drivers.ts';
import { encounter as encounterById } from '../content/encounters.ts';
import { ADS, DUE, ELSEWHERE, FILLERS, NO_TAXI, NUMBERS, PROFIT, SHAMBLES, TROUBLE } from '../content/paper.ts';
import { TRAITS } from '../content/traits.ts';
import { coverOf, type Press } from './edition.ts';
import { feelingOf } from './feeling.ts';
import { fill, tale } from './ride.ts';
import { pick, type Rng, shuffled } from './rng.ts';
import { wentWrong } from './run.ts';
import type { ConditionId, DriverId, Expression, Feeling, Highlight, JourneyResult, Run, SceneId } from './types.ts';

/**
 * Reads a finished day the way the local paper would: what leads, who's in the photo, and what else
 * there's room for. Like `feeling.ts` it's a readout and nothing more. No rule looks at it, and the
 * same day always makes the same page.
 */

export interface Story {
  section: string;
  news: string;
}

export interface Photo {
  /** Something that happened on the way, an appointment that went on without you, or an empty road. */
  of: { scene: SceneId } | { missed: string } | null;
  caption: string;
  /** What it was doing outside, and which journey it was, for the light. */
  conditions: readonly ConditionId[];
  journey: number;
  /** How the passenger looked at the time. */
  feeling: Feeling;
}

export interface Lead extends Story {
  photo: Photo;
  says: string;
  /** Whoever was driving, when it's them being quoted. */
  by: string | null;
  /** It isn't what they said. They don't. It's what they did. */
  did?: true;
}

/** What goes under the photo on a day worth remembering, in place of the driver and the rest of the news. */
export interface Comments {
  /** What the lead's about, in one sentence, before anybody has an opinion. */
  happened: string;
  /** What each of the city's two papers makes of it, in the order they come in. */
  says: readonly [string, string];
  /** One other thing that really happened, if anything did. */
  also: string | null;
}

export interface FrontPage {
  lead: Lead;
  /** Null on most days. */
  comments: Comments | null;
  /** Best first. The last few only go in if there's room. */
  stories: Story[];
  ad: string;
}

/** Enough to fill the page on the tallest phone. */
const ROOM = 8;

/** What sells papers. Whatever's in the first of these that has anything in it is on the front. */
const SELLS = [['strange'], ['trouble', 'shambles', 'profit'], ['disaster'], ['trait', 'missed', 'brilliant'], ['ordinary', 'kept']] as const;
export type Kind = (typeof SELLS)[number][number];

/** How much has to go wrong with one driver, or on the way to one appointment, to be a story of its own. */
const TOO_MUCH = { things: 3, disasters: 2 };

/**
 * Coming home with this many times what they left with is suspicious, if they also picked up this many
 * times that on the way. Somebody with a lot of perks gets paid more, and there's nothing odd about that.
 */
const RICH = { home: 2, onTheWay: 1.75 };

interface Item extends Story {
  kind: Kind;
  journey: number;
  result: JourneyResult;
  /** What it's about. An appointment hasn't got one. */
  highlight?: Highlight;
  /** What it says under the photo, when nobody's quoted. */
  says?: string;
}

const isDisaster = ({ encounter }: Highlight): boolean => encounter?.band === 'disaster';

/** Everything that went wrong, apart from on days that started before the paper did. */
const wrongs = (highlights: readonly Highlight[]): Highlight[] => highlights.filter((item) => item.news && wentWrong(item));

const tooMuch = (wrong: readonly Highlight[]): boolean => wrong.length >= TOO_MUCH.things || wrong.filter(isDisaster).length >= TOO_MUCH.disasters;

/** Fills in how many, as a word. */
export const counted = (text: string, n: number): string => {
  const word = NUMBERS[n] ?? String(n);
  return text.replace('{count}', word).replace('{Count}', word.charAt(0).toUpperCase() + word.slice(1));
};

export const isStrange = (id: ConditionId): boolean => ['rare', 'legendary'].includes(CONDITIONS[id].rarity);

export function kindOf({ encounter }: Highlight): Kind {
  if (!encounter) return 'ordinary';
  const { id, band, because } = encounter;
  const { chases, needs } = encounterById(id);
  // He's always news, and even more so if he doesn't catch anybody.
  if (chases) return 'strange';
  // Unless you kept out of it.
  if ((band || because) && needs?.some(isStrange)) return 'strange';
  const trait = because && TRAITS[because];
  // Feeling awful about it, or parking somewhere stupid, only changed the bill. Keeping it from getting worse isn't news either.
  if (trait && !trait.guilt && !trait.fines && !trait.softens) return 'trait';
  return band === 'disaster' || band === 'brilliant' ? band : 'ordinary';
}

/** How big a story it was, for anybody who keeps cuttings. Nothing beats a strange one. */
export const sizeOf = (highlight: Highlight): number =>
  SELLS.length - SELLS.findIndex((kinds) => (kinds as readonly Kind[]).includes(kindOf(highlight)));

const itemsOf = (result: JourneyResult, journey: number): Item[] => {
  const { press } = appointment(result.appointment);
  const rides = result.highlights.flatMap((highlight): Item[] => {
    const { news, encounter } = highlight;
    if (!news) return [];
    return [{ kind: kindOf(highlight), journey, result, highlight, news, section: encounter ? encounterById(encounter.id).press.section : 'Taxis' }];
  });
  if (result.onTime) return [...rides, { kind: 'kept', journey, result, section: press.section, news: press.onTime }];
  const wrong = wrongs(result.highlights);
  const story = { journey, result, section: press.section, news: press.late, says: dueAt(result) };
  // The day's humiliation. It's the same headline, and it says what it took.
  if (tooMuch(wrong)) return [...rides, { ...story, kind: 'shambles', says: `${story.says} ${counted(SHAMBLES, wrong.length)}` }];
  return [...rides, { ...story, kind: 'missed' }];
};

interface Trouble {
  wrong: Highlight;
  journey: number;
  result: JourneyResult;
}

/** The driver who kept causing trouble, if one did, and all of it. */
export function troubleOf(run: Run): { id: DriverId; all: Trouble[] } | undefined {
  const by = new Map<DriverId, Trouble[]>();
  run.results.forEach((result, journey) => {
    for (const wrong of wrongs(result.highlights)) by.set(wrong.driver, [...(by.get(wrong.driver) ?? []), { wrong, journey, result }]);
  });
  return [...by].map(([id, all]) => ({ id, all })).filter(({ all }) => tooMuch(all.map(({ wrong }) => wrong))).sort((a, b) => b.all.length - a.all.length)[0];
}

/** Whether they came home with suspiciously more than they left with. */
export function gotRich({ money, loadout, results }: Run): boolean {
  const picked = results.flatMap(({ ledger }) => ledger).reduce((sum, { kind, amount }) => sum + (kind === 'reward' ? amount : 0), 0);
  return money >= loadout.money * RICH.home && picked >= loadout.money * RICH.onTheWay;
}

/** What only shows once you look at the whole day. */
function overall(run: Run, dice: Rng): Item[] {
  const items: Item[] = [];
  const worst = troubleOf(run);
  if (worst) {
    // Whichever makes the best picture.
    const { wrong, ...when } = (worst.all.findLast((item) => isDisaster(item.wrong)) ?? worst.all.findLast((item) => item.wrong.encounter) ?? worst.all.at(-1)) as Trouble;
    // Two of anything isn't worth counting.
    const news = pick(dice, worst.all.length > 2 ? TROUBLE : TROUBLE.slice(0, 1));
    items.push({ ...when, kind: 'trouble', section: 'Taxis', highlight: wrong, news: fill(counted(news, worst.all.length), driver(worst.id)) });
  }
  const journey = run.results.findLastIndex((result) => result.onTime);
  const result = run.results[journey];
  if (result && gotRich(run)) {
    const says = PROFIT.says.replace('{start}', String(run.loadout.money)).replace('{end}', String(run.money));
    items.push({ kind: 'profit', journey, result, section: PROFIT.section, news: pick(dice, PROFIT.news), says });
  }
  return items;
}

/* The photo */

const FACES: Record<Kind, readonly [good: Expression, bad: Expression]> = {
  strange: ['gasp', 'panic'],
  trouble: ['ouch', 'ouch'],
  shambles: ['out', 'out'],
  profit: ['grin', 'grin'],
  disaster: ['panic', 'panic'],
  trait: ['grin', 'ouch'],
  missed: ['out', 'out'],
  brilliant: ['grin', 'grin'],
  ordinary: ['glad', 'sour'],
  kept: ['grin', 'grin'],
};

/** The state they were in by the end of that journey, with a face to suit the story. */
function feelingIn(run: Run, { kind, journey, highlight }: Item): Feeling {
  const results = run.results.slice(0, journey + 1);
  const { wear } = feelingOf({ ...run, index: journey, results, misses: results.filter((result) => !result.onTime).length });
  const face = FACES[kind][highlight && !highlight.good ? 1 : 0];
  return { wear, sweat: face === 'panic' ? 3 : 0, face };
}

function photoOf(run: Run, item: Item): Photo {
  const { journey, result } = item;
  const shared = { journey, feeling: feelingIn(run, item) };
  if (!item.highlight && result.missed) {
    const { id, press } = appointment(result.appointment);
    const caption = `${press.shows}, left. The passenger, inset, ${ELSEWHERE[result.missed ?? 'late']}.`;
    return { ...shared, of: { missed: id }, caption, conditions: result.conditions ?? [] };
  }
  // Some stories haven't got a picture, so they run one from the same ride.
  const encounter = item.highlight?.encounter ?? result.highlights.findLast((highlight) => highlight.encounter)?.encounter;
  const { scene, press } = encounter ? tale(run, encounter) : { scene: null, press: { shows: NO_TAXI } };
  return { ...shared, of: scene && { scene }, caption: `${press.shows}, left. The passenger, right.`, conditions: encounter?.conditions ?? result.conditions ?? [] };
}

/* The page */

const clock = (minutes: number): string => [Math.floor(minutes / 60) % 24, Math.floor(minutes) % 60].map((part) => String(part).padStart(2, '0')).join(':');

/** For people who read past the photo. */
const dueAt = (result: JourneyResult): string =>
  DUE[result.missed ?? 'onTime']
    .replace('{place}', appointment(result.appointment).place)
    .replace('{time}', clock(result.deadline))
    .replace('{arrived}', clock(result.arrivedAt ?? 0));

function quoteFor(dice: Rng, { highlight, result, says }: Item): Pick<Lead, 'says' | 'by' | 'did'> {
  if (highlight) {
    const d = driver(highlight.driver);
    const came = highlight.encounter || highlight.good;
    return { says: came ? pick(dice, highlight.good ? d.good : d.bad) : d.cancelReason, by: `${d.name}, ${came ? '' : 'not '}driving`, ...(d.silent && { did: true }) };
  }
  return { says: says ?? dueAt(result), by: null };
}

/** The day's paper. If the city's two others are asked as well, it leads with the biggest thing they've both got something to say about. */
export function frontPage(run: Run, press: Press | null = null): FrontPage {
  const dice: Rng = { rng: run.seed };
  const items = shuffled(dice, [...run.results.flatMap(itemsOf), ...overall(run, dice)]);
  const ranked = SELLS.flatMap((kinds) => items.filter(({ kind }) => (kinds as readonly Kind[]).includes(kind)));
  const covered = press && ranked.map((item) => ({ item, cover: coverOf(press, item.news, item.highlight) })).find(({ cover }) => cover);
  const lead = covered?.item ?? (ranked[0] as Item);

  const rest = ranked.filter((item) => item.news !== lead.news);
  const isMissed = ({ kind }: Item) => kind === 'missed' || kind === 'shambles';
  const missed = rest.filter(isMissed);
  const others = rest.filter((item) => !isMissed(item));
  const city = [...new Set(run.results.flatMap((result) => result.conditions ?? []))].map((id) => ({ section: 'City', news: CONDITIONS[id].news }));
  const quiet = shuffled(dice, FILLERS);
  // A bit of everything, so that whatever there's room for has some of each in it.
  const [city1 = quiet[0], ...moreCity] = city;
  const [missed1, ...moreMissed] = missed;
  const [other1, other2, other3, ...moreOthers] = others;
  const mixed = [missed1, other1, city1, other2, ...moreMissed, other3, ...moreCity, ...moreOthers, ...quiet];
  const stories = [...new Map(mixed.flatMap((story) => (story ? [[story.news, { section: story.section, news: story.news }] as const] : []))).values()].slice(0, ROOM);

  let comments: Comments | null = null;
  if (covered?.cover) {
    const [happened, ...says] = covered.cover;
    // Something that really happened, so none of the fillers. From another journey if there was one, and not about a
    // driver's whole day, or it's likely to be the same thing again.
    const real = rest.filter(({ kind }) => kind !== 'trouble');
    const also = real.find(({ journey }) => journey !== lead.journey) ?? real[0] ?? city[0];
    comments = { happened, says, also: also?.news ?? null };
  }

  return {
    lead: { section: lead.section, news: lead.news, photo: photoOf(run, lead), ...quoteFor(dice, lead) },
    comments,
    stories,
    ad: pick(dice, ADS),
  };
}
