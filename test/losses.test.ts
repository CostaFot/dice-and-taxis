import { describe, expect, it } from 'vitest';
import { FEEL } from '../src/feel.ts';
import { advance, perform } from '../src/game/engine.ts';
import { newSave } from '../src/game/progress.ts';
import type { Outcome, Run } from '../src/game/types.ts';
import { cuesFor } from '../src/sound/cues.ts';
import { buzzFor, freezeFor, lossIn, weightOf } from '../src/ui/losses.ts';
import type { State } from '../src/ui/store.ts';
import { meet, riding, until } from './helpers.ts';

const { least, most, freeze } = FEEL.losses;

/** Steve and some geese, and the dice he's going to throw. */
function geese(dice: number[], seed = 1): Run {
  const run = riding('steve', { seed });
  meet(run, 'geese');
  Object.assign(run.encounter ?? {}, { dice });
  perform(run, { type: 'choose', choice: 0 });
  return run;
}

/** Something that's gone this way. */
function went(outcome: Partial<Outcome>, good = false): Run {
  const run = riding('steve');
  meet(run, 'geese');
  Object.assign(run.encounter ?? {}, { stage: 'result', good, outcome: { text: '', ...outcome } });
  return run;
}

describe('what a bad result cost', () => {
  it('is known as soon as the dice have been thrown, and it’s right', () => {
    let bad = 0;
    for (let seed = 1; seed <= 30; seed++) {
      const run = geese([1, 1 + (seed % 3)], seed);
      expect(run.encounter?.stage).toBe('rolling');
      const before = structuredClone(run);
      const said = lossIn(run);
      // Asking doesn't change anything.
      expect(run).toEqual(before);
      until(run, () => run.encounter?.stage === 'result');
      expect(lossIn(run)).toEqual(said);
      if (said) bad++;
    }
    expect(bad).toBeGreaterThan(10);
  });

  it('is nothing if it went well, or hasn’t happened yet', () => {
    expect(lossIn(went({ minutes: 4 }, true))).toBeNull();
    expect(lossIn(geese([6, 6]))).toBeNull();
    const run = riding('steve');
    meet(run, 'geese');
    expect(lossIn(run)).toBeNull();
  });

  it('is never more money than they’ve got', () => {
    const run = went({ money: -40 });
    run.money = 15;
    expect(lossIn(run)).toEqual({ minutes: 0, money: 15, stranded: false });
  });
});

describe('how hard it lands', () => {
  const weight = (outcome: Partial<Outcome>) => weightOf(lossIn(went(outcome)) ?? { minutes: 0, money: 0, stranded: false });

  it('goes up with what it cost, and stays inside what it’s allowed', () => {
    const five = weight({ minutes: 5 });
    expect(five).toBeCloseTo(1);
    expect(weight({ money: -20 })).toBeCloseTo(1);
    expect(weight({ minutes: 1 })).toBe(least);
    expect(weight({})).toBe(least);
    expect(weight({ minutes: 3 })).toBeLessThan(five);
    expect(weight({ minutes: 5, money: -10 })).toBeGreaterThan(five);
    expect(weight({ minutes: 40 })).toBe(most);
    expect(weight({ stranded: true })).toBe(most);
  });

  it('stops everything for longer the worse it is', () => {
    expect(freezeFor(least)).toBeCloseTo(freeze[0]);
    expect(freezeFor(most)).toBeCloseTo(freeze[1]);
    expect(freezeFor(1)).toBeGreaterThan(freezeFor(0.5));
  });

  it('buzzes once for a little one, and like it always has for the usual', () => {
    expect(buzzFor(least)).toHaveLength(1);
    expect(buzzFor(1)).toEqual([90, 60, 160]);
  });
});

describe('the buzz', () => {
  const buzzes = (dice: number[], losses: boolean) => {
    const run = riding('steve');
    meet(run, 'geese');
    Object.assign(run.encounter ?? {}, { dice });
    const state = (at: Run): State => ({ who: 0, save: newSave(), run: at, screen: 'day', finished: null, dossier: null, sound: { on: true, music: true }, feel: { losses }, next: null });
    const heard: (number | number[])[] = [];
    let was = structuredClone(run);
    const listen = () => {
      heard.push(...cuesFor(state(was), state(run)).flatMap((cue) => ('buzz' in cue ? [cue.buzz] : [])));
      was = structuredClone(run);
    };
    perform(run, { type: 'choose', choice: 0 });
    listen();
    while (run.encounter?.stage === 'rolling') {
      advance(run, 0.1);
      listen();
    }
    return { heard, loss: lossIn(run) };
  };

  it('goes by what it cost, once, and only if that’s been switched on', () => {
    const { heard, loss } = buzzes([1, 1], true);
    expect(loss).not.toBeNull();
    // The dice landing is the first one.
    expect(heard).toEqual([25, buzzFor(weightOf(loss as NonNullable<typeof loss>))]);
    expect(buzzes([1, 1], false).heard).toEqual([25, [90, 60, 160]]);
    expect(buzzes([6, 6], true).heard).toEqual([25]);
  });
});
