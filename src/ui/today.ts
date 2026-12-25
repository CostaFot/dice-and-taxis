import { DAY_DONE, EVERY_DAY, FIRST_DAY, GOING_WELL } from '../content/words.ts';
import { endingOf } from '../game/run.ts';
import { JOURNEYS } from '../game/tuning.ts';
import type { Run } from '../game/types.ts';

/** The line for a day, counting from 1. It only goes by which day it is, so it's the same however often they come back to it. */
export const lineFor = (day: number): string => (day <= 1 ? FIRST_DAY : (EVERY_DAY[(day - 2) % EVERY_DAY.length] ?? FIRST_DAY));

/** What the home screen says about today: what's in it, and then how it's going once anything's gone one way or the other. */
export function sayToday(day: number, run: Run | null): string {
  if (!run || run.results.length === 0) return lineFor(day);
  const made = run.results.filter(({ onTime }) => onTime).length;
  const missed = run.results.length - made;
  const done = missed === 0 ? [`${made} down`] : [made > 0 && `${made} made`, `${missed} missed`].filter(Boolean);
  if (run.phase === 'results' && endingOf(run)) return `${done.join(', ')}. ${DAY_DONE}`;
  const all = `${[...done, `${JOURNEYS - run.results.length} to go`].join(', ')}.`;
  return missed === 0 ? `${all} ${GOING_WELL[made]}` : all;
}
