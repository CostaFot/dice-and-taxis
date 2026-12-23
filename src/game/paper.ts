import { appointment } from '../content/appointments.ts';
import { CONDITIONS } from '../content/conditions.ts';
import { driver } from '../content/drivers.ts';
import { encounter as encounterById } from '../content/encounters.ts';
import { ADS, DUE, ELSEWHERE, FILLERS, NO_TAXI } from '../content/paper.ts';
import { TRAITS } from '../content/traits.ts';
import { feelingOf } from './feeling.ts';
import { pick, type Rng, shuffled } from './rng.ts';
import type { ConditionId, Expression, Feeling, Highlight, JourneyResult, Run, SceneId } from './types.ts';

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
}

export interface FrontPage {
  lead: Lead;
  /** Best first. The last few only go in if there's room. */
  stories: Story[];
  ad: string;
}

/** Enough to fill the page on the tallest phone. */
const ROOM = 8;

/** What sells papers. Whatever's in the first of these that has anything in it is on the front. */
const SELLS = [['strange'], ['disaster'], ['trait', 'missed', 'brilliant'], ['ordinary', 'kept']] as const;
type Kind = (typeof SELLS)[number][number];

interface Item extends Story {
  kind: Kind;
  journey: number;
  result: JourneyResult;
  /** What it's about. An appointment hasn't got one. */
  highlight?: Highlight;
}

const isStrange = (id: ConditionId): boolean => ['rare', 'legendary'].includes(CONDITIONS[id].rarity);

function kindOf({ encounter }: Highlight): Kind {
  if (!encounter) return 'ordinary';
  const { band, because } = encounter;
  // Unless you kept out of it.
  if ((band || because) && encounterById(encounter.id).needs?.some(isStrange)) return 'strange';
  const trait = because && TRAITS[because];
  // Feeling awful about it, or parking somewhere stupid, only changed the bill. Keeping it from getting worse isn't news either.
  if (trait && !trait.guilt && !trait.fines && !trait.softens) return 'trait';
  return band === 'disaster' || band === 'brilliant' ? band : 'ordinary';
}

const itemsOf = (result: JourneyResult, journey: number): Item[] => {
  const { press } = appointment(result.appointment);
  const rides = result.highlights.flatMap((highlight): Item[] => {
    const { news, encounter } = highlight;
    if (!news) return [];
    return [{ kind: kindOf(highlight), journey, result, highlight, news, section: encounter ? encounterById(encounter.id).press.section : 'Taxis' }];
  });
  return [...rides, { kind: result.onTime ? 'kept' : 'missed', journey, result, section: press.section, news: result.onTime ? press.onTime : press.late }];
};

/* The photo */

const FACES: Record<Kind, readonly [good: Expression, bad: Expression]> = {
  strange: ['gasp', 'panic'],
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
  if (item.kind === 'missed') {
    const { id, press } = appointment(result.appointment);
    const caption = `${press.shows}, left. The passenger, inset, ${ELSEWHERE[result.missed ?? 'late']}.`;
    return { ...shared, of: { missed: id }, caption, conditions: result.conditions ?? [] };
  }
  // Some stories haven't got a picture, so they run one from the same ride.
  const encounter = item.highlight?.encounter ?? result.highlights.findLast((highlight) => highlight.encounter)?.encounter;
  const { scene, press } = encounter ? encounterById(encounter.id) : { scene: null, press: { shows: NO_TAXI } };
  return { ...shared, of: scene && { scene }, caption: `${press.shows}, left. The passenger, right.`, conditions: encounter?.conditions ?? result.conditions ?? [] };
}

/* The page */

const clock = (minutes: number): string => [Math.floor(minutes / 60) % 24, Math.floor(minutes) % 60].map((part) => String(part).padStart(2, '0')).join(':');

function quoteFor(dice: Rng, { highlight, result }: Item): Pick<Lead, 'says' | 'by'> {
  if (highlight) {
    const d = driver(highlight.driver);
    const came = highlight.encounter || highlight.good;
    return { says: came ? pick(dice, highlight.good ? d.good : d.bad) : d.cancelReason, by: `${d.name}, ${came ? '' : 'not '}driving` };
  }
  const says = DUE[result.missed ?? 'onTime']
    .replace('{place}', appointment(result.appointment).place)
    .replace('{time}', clock(result.deadline))
    .replace('{arrived}', clock(result.arrivedAt ?? 0));
  return { says, by: null };
}

export function frontPage(run: Run): FrontPage {
  const dice: Rng = { rng: run.seed };
  const items = shuffled(dice, run.results.flatMap(itemsOf));
  const ranked = SELLS.flatMap((kinds) => items.filter(({ kind }) => (kinds as readonly Kind[]).includes(kind)));
  const lead = ranked[0] as Item;

  const rest = ranked.filter((item) => item.news !== lead.news);
  const missed = rest.filter(({ kind }) => kind === 'missed');
  const others = rest.filter(({ kind }) => kind !== 'missed');
  const city = [...new Set(run.results.flatMap((result) => result.conditions ?? []))].map((id) => ({ section: 'City', news: CONDITIONS[id].news }));
  const quiet = shuffled(dice, FILLERS);
  // A bit of everything, so that whatever there's room for has some of each in it.
  const [city1 = quiet[0], ...moreCity] = city;
  const [missed1, ...moreMissed] = missed;
  const [other1, other2, other3, ...moreOthers] = others;
  const mixed = [missed1, other1, city1, other2, ...moreMissed, other3, ...moreCity, ...moreOthers, ...quiet];
  const stories = [...new Map(mixed.flatMap((story) => (story ? [[story.news, { section: story.section, news: story.news }] as const] : []))).values()].slice(0, ROOM);

  return {
    lead: { section: lead.section, news: lead.news, photo: photoOf(run, lead), ...quoteFor(dice, lead) },
    stories,
    ad: pick(dice, ADS),
  };
}
