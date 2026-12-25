import { driver } from '../content/drivers.ts';
import { fill } from './ride.ts';
import type { Highlight } from './types.ts';

/**
 * The two papers that can’t stand each other. They don’t come out themselves. On a day worth
 * remembering the Daily Detour asks both of them what they make of its story, and prints it.
 */

export type TitleId = 'redLight' | 'gildedGazette' | 'optimisedTimes' | 'nullSignal' | 'bentQuill' | 'royalChronicle' | 'drownedHerald' | 'rationalObserver';

/** One newspaper, and the one person who writes it. */
export interface Title {
  id: TitleId;
  name: string;
  by: string;
}

/** What happened, in one sentence, and then what each paper makes of it. It’s read in that order, right after the headline. */
export type Cover = readonly [happened: string, first: string, second: string];

/** A city’s two newspapers, and everything they’ve got something to say about, by its headline in the Detour, word for word. */
export interface Press {
  titles: readonly [Title, Title];
  covers: Record<string, Cover>;
}

/** What’s been written about exactly this. Most things haven’t got anything, and nothing else will do. */
export function coverOf({ covers }: Press, news: string, highlight?: Highlight): Cover | null {
  const d = highlight && driver(highlight.driver);
  // Some headlines have the driver in them, and they’re filed without.
  const cover = covers[news] ?? (d && Object.entries(covers).find(([key]) => key.includes('{') && fill(key, d) === news)?.[1]);
  if (!cover) return null;
  return d ? (cover.map((words) => fill(words, d)) as unknown as Cover) : cover;
}
