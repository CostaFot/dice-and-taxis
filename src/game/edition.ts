import { appointment } from '../content/appointments.ts';
import { CONDITIONS } from '../content/conditions.ts';
import { driver } from '../content/drivers.ts';
import { NUMBERS } from '../content/paper.ts';
import { gotRich, isStrange, type Kind, kindOf, troubleOf } from './paper.ts';
import { type Save, scoreRun } from './progress.ts';
import { fill } from './ride.ts';
import { chance, random, type Rng } from './rng.ts';
import { JOURNEYS } from './tuning.ts';
import type { CityId, DriverId, Highlight, JourneyResult, Run } from './types.ts';

/**
 * The two papers that can’t stand each other. On a day worth remembering they come out instead of
 * the Daily Detour, side by side, and make different things of what really happened. Like the
 * Detour it’s a readout: no rule looks at it, and the same day always makes the same edition.
 */

export type TitleId = 'redLight' | 'gildedGazette' | 'optimisedTimes' | 'nullSignal' | 'bentQuill' | 'royalChronicle';

/** What a paper has to say about something. The first sentence has to do on its own, for the small story. */
export type Take = readonly [headline: string, story: string, question?: string];

/** What sort of a story it is, and so whose it is. The first eleven are what the generic lines go by. */
export type Voice = 'bad' | 'good' | 'cancelled' | 'kept' | 'missed' | 'city' | 'trouble' | 'profit' | 'perfect' | 'none' | 'quiet';
export type Interest = Exclude<Voice, 'quiet'> | 'strange' | 'disaster' | 'brilliant' | 'trait';

/** One newspaper, and the one person who writes it. */
export interface Title extends Record<Voice, readonly Take[]> {
  id: TitleId;
  name: string;
  slogan: string;
  by: { name: string; role: string };
  /** How much they want each sort of story, from 0 to 6. */
  likes: Record<Interest, number>;
  /** What gets stamped across a story now and then. */
  stamp?: string;
  /** What they add now and then: a note, a question, a correction. */
  marks: readonly string[];
}

/** What both of a city’s papers say about one thing, by its headline in the Detour, word for word. The first paper’s first. */
export type Covers = Record<string, readonly [Take, Take]>;

/** The same for one encounter, however it went, for anything that hasn’t got a piece of its own. */
export type About = Record<string, { good: readonly [Take, Take]; bad: readonly [Take, Take] }>;

/** A city’s newspapers. */
export interface Press {
  city: string;
  titles: readonly [Title, Title];
  covers: Covers;
  about: About;
}

/** What makes a day worth remembering. */
export type Milestone = 'perfect' | 'first' | 'best' | 'none';

export interface Piece {
  headline: string;
  /** With *what happened* picked out where it’s given in so many words, and [whatever’s] been blacked out. */
  story: string;
  /** Stamped, scribbled on, or added underneath. Most of the time there’s nothing. */
  mark: string | null;
  /** The Daily Detour’s word for it, which is what really happened. */
  news: string;
}

export interface Edition {
  milestone: Milestone;
  /** One each, in the order of the city’s papers. */
  leads: readonly [Piece, Piece];
  /** The small one, and whose it is. */
  extra: Piece & { by: 0 | 1 };
}

/** Which city the day was in. */
export const cityOf = (run: Run): CityId => run.city ?? 'normal';

/**
 * Whether today gets both papers, and why. It’s about one day in three: the first in each city, five
 * out of five, the best one yet, and the ones where nobody got anywhere.
 */
export function milestoneOf(run: Run, before: Save): Milestone | null {
  const kept = run.results.filter(({ onTime }) => onTime).length;
  if (kept === JOURNEYS) return 'perfect';
  if (!before.editions[cityOf(run)]) return 'first';
  if (kept === 0) return 'none';
  return scoreRun(run).total > before.best ? 'best' : null;
}

/** Something that happened, before anybody’s had a go at it. */
interface Item {
  kind: Interest;
  voice: Voice;
  news: string;
  /** Unfilled, which is how the pieces about it are filed. */
  journey?: number;
  highlight?: Highlight;
  driver?: DriverId;
  place?: string;
  count?: number;
  /** On top of how much a paper likes that sort of thing. */
  big?: number;
}

const KINDS: Partial<Record<Kind, Interest>> = { strange: 'strange', disaster: 'disaster', brilliant: 'brilliant', trait: 'trait' };

function rideItem(highlight: Highlight, result: JourneyResult, journey: number): Item[] {
  const { news, good, encounter, driver: id } = highlight;
  if (!news) return [];
  const voice = !encounter && !good ? 'cancelled' : good ? 'good' : 'bad';
  const kind = KINDS[kindOf(highlight)] ?? voice;
  return [{ kind, voice, news, journey, highlight, driver: id, place: appointment(result.appointment).place }];
}

/** Everything there is to write about. */
function itemsOf(run: Run, milestone: Milestone): Item[] {
  const items = run.results.flatMap((result, journey): Item[] => {
    const { press, place } = appointment(result.appointment);
    const voice = result.onTime ? 'kept' : 'missed';
    return [
      ...result.highlights.flatMap((highlight) => rideItem(highlight, result, journey)),
      { kind: voice, voice, news: result.onTime ? press.onTime : press.late, journey, place },
    ];
  });
  for (const id of new Set(run.results.flatMap(({ conditions }) => conditions ?? []))) {
    items.push({ kind: 'city', voice: 'city', news: CONDITIONS[id].news, big: isStrange(id) ? 2 : 0 });
  }
  // What only shows once you look at the whole day.
  const worst = troubleOf(run);
  if (worst) items.push({ kind: 'trouble', voice: 'trouble', news: `${driver(worst.id).short}, again`, driver: worst.id, count: worst.all.length });
  if (gotRich(run)) items.push({ kind: 'profit', voice: 'profit', news: 'Passenger comes home richer' });
  if (milestone === 'perfect') items.push({ kind: 'perfect', voice: 'perfect', news: 'Every appointment kept', big: 4 });
  const { length: count } = run.results;
  if (milestone === 'none' && count > 1) items.push({ kind: 'none', voice: 'none', news: 'No appointment kept', count, big: 4 });
  return [...new Map(items.map((item) => [item.news, item])).values()];
}

/** What there always is, when there’s nothing else. */
const QUIET: Item = { kind: 'kept', voice: 'quiet', news: 'Passenger went home' };

/** How often both papers go for the same thing, when there’s something worth it. */
const SAME = 0.28;
/** What’s worth it. */
const BIG: ReadonlySet<Interest> = new Set(['strange', 'disaster', 'brilliant', 'trait', 'trouble', 'profit', 'missed', 'perfect', 'none']);

/** How much luck there is in what gets picked, next to how much a paper likes it. */
const LUCK = 3;
/** What a piece written for the occasion is worth over a line that would do for anything. */
const WRITTEN = 1.5;
/** For the small story, if it’s from a journey nobody’s mentioned. */
const ELSEWHERE = 1.5;

/** How often each paper adds something of its own. */
const MARKED = 0.45;

/** The first sentence, with whatever closes it. */
export const opening = (story: string): string => /^.*?[.!?…]+[’”\]*]*(?= |$)/.exec(story)?.[0] ?? story;

/** Quotes inside quotes are single, and nothing’s quoted twice. */
const quoted = (news: string): string => (/^“[^“”]*”$/.test(news) ? news.slice(1, -1) : news.replace(/“/g, '‘').replace(/”/g, '’'));

function tell(text: string, run: Run, item: Item): string {
  const number = NUMBERS[item.count ?? 0] ?? String(item.count);
  const told = text
    // What happened comes first, in bold, the way papers run into a story.
    .replace(/^\S*\{news\}\S*(?= [A-Z])/, '*$&*')
    .replaceAll('“{news}', `“${quoted(item.news)}`)
    .replaceAll('{news}', item.news)
    .replaceAll('{place}', item.place ?? '')
    .replaceAll('{count}', number)
    .replaceAll('{Count}', number.charAt(0).toUpperCase() + number.slice(1))
    .replaceAll('{start}', `ƒ${run.loadout.money}`)
    .replaceAll('{end}', `ƒ${run.money}`)
    // A headline can finish with a mark of its own, and doesn’t need another.
    .replace(/([?!…])([’”]?)[.!]/g, '$1$2');
  return item.driver ? fill(told, driver(item.driver)) : told;
}

/** The piece written for exactly this, if anybody wrote one. */
function written({ covers, about }: Press, { news, highlight }: Item, by: 0 | 1): Take | undefined {
  const d = highlight && driver(highlight.driver);
  const exact = covers[news] ?? (d && Object.entries(covers).find(([key]) => key.includes('{') && fill(key, d) === news)?.[1]);
  return (exact ?? about[highlight?.encounter?.id ?? '']?.[highlight?.good ? 'good' : 'bad'])?.[by];
}

export function edition(run: Run, before: Save, press: Press): Edition {
  const milestone = milestoneOf(run, before) ?? 'first';
  /** How many there have been in this city. Whose turn it is goes by it, and so does which line comes out next. */
  const number = before.editions[cityOf(run)] ?? 0;
  const dice: Rng = { rng: run.seed };
  const items = itemsOf(run, milestone);

  const wants = press.titles.map(({ likes }, by) => {
    const luck = new Map(items.map((item) => [item, random(dice) * LUCK]));
    return (item: Item) => likes[item.kind] + (item.big ?? 0) + (luck.get(item) ?? 0) + (written(press, item, by as 0 | 1) ? WRITTEN : 0);
  }) as [(item: Item) => number, (item: Item) => number];
  const best = (from: readonly Item[], want: (item: Item) => number): Item | undefined =>
    from.reduce<Item | undefined>((top, item) => (top && want(top) >= want(item) ? top : item), undefined);

  const big = items.filter(({ kind }) => BIG.has(kind));
  const together = chance(dice, SAME);
  const starts = chance(dice, 0.5) ? 1 : 0;
  const both = best(together ? big : [], (item) => wants[0](item) + wants[1](item));
  const first = both ?? best(items, wants[starts]) ?? QUIET;
  const second = both ?? best(items.filter((item) => item !== first), wants[starts ? 0 : 1]) ?? first;
  const chosen: [Item, Item] = starts ? [second, first] : [first, second];

  const by = (number % 2) as 0 | 1;
  const told = new Set(chosen.map(({ journey }) => journey));
  const left = items.filter((item) => !chosen.includes(item));
  const small = best(left, (item) => wants[by](item) + (told.has(item.journey) ? 0 : ELSEWHERE)) ?? QUIET;

  /** Lines that would do for anything take turns, so that two editions running never use the same one. */
  const used = new Set<Take>();
  const pieceBy = (paper: 0 | 1, item: Item): Omit<Piece, 'mark'> & { question?: string } => {
    const lines = press.titles[paper][item.voice];
    const turn = [...lines.slice(number % lines.length), ...lines.slice(0, number % lines.length)];
    const take = written(press, item, paper) ?? turn.find((line) => !used.has(line)) ?? (turn[0] as Take);
    used.add(take);
    const [headline, story, question] = take;
    return { headline: tell(headline, run, item), story: tell(story, run, item), news: item.news, ...(question ? { question } : {}) };
  };
  const leadBy = (paper: 0 | 1): Piece => {
    const { question, ...piece } = pieceBy(paper, chosen[paper]);
    const { stamp, marks } = press.titles[paper];
    const add = question ?? stamp ?? marks[number % marks.length] ?? null;
    return { ...piece, mark: chance(dice, MARKED) ? add : null };
  };
  const leads = [leadBy(0), leadBy(1)] as const;
  const { question: _, ...extra } = pieceBy(by, small);
  return { milestone, leads, extra: { ...extra, story: opening(extra.story), mark: null, by } };
}
