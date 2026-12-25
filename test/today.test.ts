import { describe, expect, it } from 'vitest';
import { DAY_DONE, EVERY_DAY, FIRST_DAY } from '../src/content/words.ts';
import { JOURNEYS } from '../src/game/tuning.ts';
import type { JourneyResult, Run } from '../src/game/types.ts';
import { lineFor, sayToday } from '../src/ui/today.ts';
import { newRun } from './helpers.ts';

/** A day where these have been made and missed so far. They're on their way to the next, unless it's still showing how the last one went. */
function after(went: string, phase: Run['phase'] = 'brief'): Run {
  const run = newRun();
  run.results = [...went].map((how) => ({ onTime: how === 'y' }) as JourneyResult);
  run.misses = [...went].filter((how) => how === 'n').length;
  run.index = phase === 'results' ? went.length - 1 : went.length;
  run.phase = phase;
  return run;
}

describe('what the home screen says about today', () => {
  it('says how many appointments there are, every day', () => {
    const words = ['none', 'one', 'two', 'three', 'four', 'five', 'six'];
    const number = new RegExp(`\\b(${JOURNEYS}|${words[JOURNEYS]})\\b`, 'i');
    expect([FIRST_DAY, ...EVERY_DAY].filter((line) => !number.test(line))).toEqual([]);
  });

  it('has a different line every day until it’s been through them all, and never the first one again', () => {
    const lines = Array.from({ length: 1 + EVERY_DAY.length }, (_, i) => lineFor(i + 1));
    expect(new Set(lines).size).toBe(lines.length);
    expect(lines[0]).toBe(FIRST_DAY);
    expect(lineFor(2 + EVERY_DAY.length)).toBe(EVERY_DAY[0]);
    expect(Array.from({ length: 100 }, (_, i) => lineFor(i + 2))).not.toContain(FIRST_DAY);
  });

  it('doesn’t change until something’s happened', () => {
    expect(sayToday(6, null)).toBe(lineFor(6));
    expect(sayToday(6, newRun())).toBe(lineFor(6));
  });

  it('says how many are down and how many are left, whether or not they’ve gone past the results', () => {
    expect(sayToday(6, after('yy'))).toBe('2 down, 3 to go. Good luck.');
    expect(sayToday(6, after('yy', 'results'))).toBe('2 down, 3 to go. Good luck.');
    for (let made = 1; made < JOURNEYS; made++) expect(sayToday(1, after('y'.repeat(made)))).toMatch(new RegExp(`^${made} down, ${JOURNEYS - made} to go\\. [A-Z].+\\.$`));
  });

  it('doesn’t count a missed one as done', () => {
    expect(sayToday(6, after('yn'))).toBe('1 made, 1 missed, 3 to go.');
    expect(sayToday(6, after('n'))).toBe('1 missed, 4 to go.');
  });

  it('doesn’t send anybody to an appointment on a day that’s over', () => {
    expect(sayToday(6, after('yyyyy', 'results'))).toBe(`5 down. ${DAY_DONE}`);
    const lost = after('ynn', 'results');
    lost.loadout = { ...lost.loadout, lives: 2 };
    expect(sayToday(6, lost)).toBe(`1 made, 2 missed. ${DAY_DONE}`);
  });
});
