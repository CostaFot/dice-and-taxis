import { DAY_DONE, EVERY_DAY, GOING_WELL, QUICK_DAYS, SHORT_DAYS, UNDECIDED } from '../content/words.ts';
import { canBeQuick, journeysOn } from '../game/progress.ts';
import { endingOf, journeysIn } from '../game/run.ts';
import { JOURNEYS, SHORT } from '../game/tuning.ts';
import type { Run } from '../game/types.ts';

/** The line for a day, counting from 1. It only goes by which day it is, so it's the same however often they come back to it. */
export function lineFor(day: number, journeys = journeysOn({ days: day - 1 })): string {
  const short = journeys === JOURNEYS ? undefined : SHORT_DAYS[day - 1];
  // A full day can only come this early if it started before there were short ones.
  return short ?? (EVERY_DAY[Math.max(0, day - 1 - SHORT.days) % EVERY_DAY.length] as string);
}

/** What the home screen says about today: what's in it, and then how it's going once anything's gone one way or the other. */
export function sayToday(day: number, run: Run | null): string {
  // Until it's started, nobody knows whether it's a short one.
  if (!run && canBeQuick({ days: day - 1 })) return UNDECIDED[(day - 1 - SHORT.days) % UNDECIDED.length] as string;
  if (run?.quick && run.results.length === 0) return QUICK_DAYS[day % QUICK_DAYS.length] as string;
  if (!run || run.results.length === 0) return lineFor(day, run ? journeysIn(run) : undefined);
  const made = run.results.filter(({ onTime }) => onTime).length;
  const missed = run.results.length - made;
  const done = missed === 0 ? [`${made} down`] : [made > 0 && `${made} made`, `${missed} missed`].filter(Boolean);
  if (run.phase === 'results' && endingOf(run)) return `${done.join(', ')}. ${DAY_DONE}`;
  const all = `${[...done, `${journeysIn(run) - run.results.length} to go`].join(', ')}.`;
  return missed === 0 ? `${all} ${GOING_WELL[made]}` : all;
}
