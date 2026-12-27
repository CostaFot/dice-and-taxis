import { describe, expect, it } from 'vitest';
import { play, STYLES } from '../scripts/bot.ts';
import { perform } from '../src/game/engine.ts';
import { loadoutFor, newSave } from '../src/game/progress.ts';
import { startRun } from '../src/game/run.ts';
import type { Run } from '../src/game/types.ts';
import { eventsBetween, started, type Tracked } from '../src/ui/events.ts';

/** Plays a day, and says what a tester's phone would have said about it. */
function said(seed: number): { run: Run; events: Tracked[] } {
  const run = startRun({ seed, loadout: loadoutFor(newSave()), known: [] });
  const events = [started(run)];
  let before = structuredClone(run);
  // The bot changes the run it's given, so each look is compared with the one before. What they pressed is worked out from that.
  play(run, STYLES[0]!, (now) => {
    const { encounter } = before;
    if (before.phase === 'encounter' && encounter?.stage === 'setup' && now.encounter?.stage !== 'setup') {
      const after = structuredClone(before);
      perform(after, { type: 'choose', choice: now.encounter?.choice ?? 0 });
      events.push(...eventsBetween(before, after, { type: 'choose', choice: now.encounter?.choice ?? 0 }, 3));
    }
    events.push(...eventsBetween(before, now, undefined, 3));
    before = structuredClone(now);
  });
  events.push(...eventsBetween(before, run, undefined, 3));
  return { run, events };
}

describe('what testers send', () => {
  const days = [1, 2, 3, 4, 5].map((seed) => said(seed * 7907));

  it('has a line for the end of every journey and every day', () => {
    for (const { run, events } of days) {
      expect(events.filter(({ name }) => name === 'journey_end')).toHaveLength(run.results.length);
      expect(events.filter(({ name }) => name === 'day_end')).toHaveLength(1);
    }
  });

  it('says what both buttons offered', () => {
    const choices = days.flatMap(({ events }) => events.filter(({ name, values }) => name === 'encounter_choice' && values.choice !== -1));
    expect(choices.length).toBeGreaterThan(0);
    for (const { values } of choices) expect(values).toHaveProperty('b_odds');
  });

  it('fits what Firebase will take', () => {
    for (const { name, values } of days.flatMap(({ events }) => events)) {
      // The level is added as it's sent.
      expect(Object.keys(values).length + 1, name).toBeLessThanOrEqual(25);
      for (const [key, value] of Object.entries(values)) {
        expect(key.length, key).toBeLessThanOrEqual(40);
        if (typeof value === 'string') expect(value.length, key).toBeLessThanOrEqual(100);
        else expect(Number.isFinite(value), `${name} ${key}`).toBe(true);
      }
    }
  });
});
