import { describe, expect, it } from 'vitest';
import { problems, slots, WANTED } from '../scripts/rows.ts';
import { encounter, ENCOUNTERS } from '../src/content/encounters.ts';
import { SCENARIOS } from '../src/content/scenarios.ts';
import { playable } from '../src/game/bake.ts';
import { rationed } from '../src/game/ride.ts';
import { DAY, DAY_STRETCH, LEVELS } from '../src/game/tuning.ts';
import type { Encounter, Level, Scenario } from '../src/game/types.ts';
import { newRun } from './helpers.ts';

const row = SCENARIOS.find((item) => item.id === 'wide-load') as Scenario;

describe('the scenario table', () => {
  it('has nothing wrong with it that a machine can tell', () => {
    for (const item of SCENARIOS) if (item.status !== 'out') expect(problems(item), item.id).toEqual([]);
  });

  it('only puts what’s in, and drawn, into the game', () => {
    const played = new Set(ENCOUNTERS.map((item) => item.id));
    for (const item of SCENARIOS) expect(played.has(item.id), item.id).toBe(playable(item));
    expect(playable({ ...row, status: 'draft' })).toBe(false);
    const { scene: _, ...undrawn } = row;
    expect(playable(undrawn)).toBe(false);
  });

  it('charges more for the same thing at a higher level', () => {
    const costs = SCENARIOS.filter(playable).filter((item) => item.lose === 'time').map((item) => [item.level, encounter(item.id).outcomes.disaster.minutes ?? 0]);
    expect(costs.length).toBeGreaterThan(2);
    for (const [level, minutes] of costs) expect(minutes, `level ${level}`).toBe(Math.round(9 * LEVELS[level as Level].stakes));
  });

  it('puts the price on the button', () => {
    const toll = encounter('toll');
    const { money = 0 } = toll.choices?.[1].certain ?? {};
    expect(money).toBeLessThan(0);
    expect(toll.choices?.[1].label).toBe(`Pay the ƒ${-money}`);
  });

  it('turns down what a machine can tell is wrong', () => {
    const wrong = (change: Partial<Scenario>) => problems({ ...row, ...change }, []).join('; ');
    expect(wrong({})).toBe('');
    expect(wrong({ rough: 'Suddenly it’s a strange house.' })).toContain('noticed');
    expect(wrong({ rough: 'You lose ten minutes.' })).toContain('amount');
    expect(wrong({ setup: 'A house. '.repeat(20) })).toContain('letters');
    expect(wrong({ fine: 'Mind the {step}.' })).toContain('{step}');
    expect(wrong({ drivers: [] })).toContain('drivers');
    expect(wrong({ win: 'money' })).toContain('receipt');
    expect(wrong({ level: 1, lose: 'ride' })).toContain('worse than level 1');
    expect(wrong({ level: 5, lose: 'time', win: 'fare', pass: 'nothing' })).toContain('always the right one');
  });

  it('asks for what it’s short of', () => {
    expect(Object.values(WANTED).reduce((sum, share) => sum + share, 0)).toBeCloseTo(1);
    const asked = slots(30);
    const share = (level: Level) => asked.filter((slot) => slot.level === level).length / asked.length;
    expect(share(4)).toBeGreaterThan(WANTED[4] / 2);
    expect(new Set(asked.slice(0, 6).map((slot) => slot.tag)).size).toBe(6);
  });
});

describe('the day', () => {
  const ordinary = (item: Encounter) => !item.needs && !item.onlyTrait;
  const sharesOn = (index: number) => {
    const weigh = rationed(Object.assign(newRun(), { index }), () => 1);
    const all = ENCOUNTERS.filter(ordinary);
    const total = all.reduce((sum, item) => sum + weigh(item), 0);
    return [1, 2, 3, 4, 5].map((level) => all.filter((item) => item.level === level).reduce((sum, item) => sum + weigh(item), 0) / total);
  };

  it('keeps ordeals out of the morning and nuisances out of the last journey', () => {
    DAY.forEach((day, index) => {
      day.forEach((share, i) => {
        if (share === 0) expect(sharesOn(index)[i], `journey ${index + 1}, level ${i + 1}`).toBe(0);
      });
    });
  });

  it('gets harder', () => {
    const average = DAY.map((_, index) => sharesOn(index).reduce((sum, share, i) => sum + share * (i + 1), 0));
    for (let i = 1; i < average.length; i++) expect(average[i]).toBeGreaterThan(average[i - 1] as number);
  });

  it('never leans on one scenario to fill a level', () => {
    const weigh = rationed(Object.assign(newRun(), { index: 4 }), () => 1);
    for (const item of ENCOUNTERS) expect(weigh(item), item.id).toBeLessThanOrEqual(DAY_STRETCH);
  });

  it('leaves the city out of it', () => {
    const weigh = rationed(newRun(), () => 1);
    for (const item of ENCOUNTERS.filter((other) => other.needs)) expect(weigh(item), item.id).toBe(1);
  });
});
