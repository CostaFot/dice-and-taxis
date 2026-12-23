import { describe, expect, it } from 'vitest';
import { APPOINTMENTS } from '../src/content/appointments.ts';
import { CONDITION_LIST, CONDITIONS } from '../src/content/conditions.ts';
import { DRIVERS } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { TRAITS } from '../src/content/traits.ts';
import { DISTRICT_CENTRES, districtAt, nodeAt, nodeNear } from '../src/game/city.ts';
import { fill } from '../src/game/ride.ts';
import type { Outcome, TraitId } from '../src/game/types.ts';

const held = new Set<TraitId>(DRIVERS.flatMap((driver) => [...driver.traits, driver.hidden]));

const outcomesOf = (item: (typeof ENCOUNTERS)[number]): Outcome[] => [
  ...Object.values(item.outcomes),
  ...(item.choices ?? []).flatMap((choice) => [
    ...(choice.certain ? [choice.certain] : []),
    ...Object.values(choice.outcomes ?? {}),
  ]),
  ...(item.variants ?? []).flatMap((variant) => Object.values(variant.outcomes ?? {})),
  ...(item.specials ?? []).map((special) => special.outcome),
];

describe('the cast', () => {
  it('gives everyone a secret they are not already showing', () => {
    for (const driver of DRIVERS) expect(driver.traits, driver.name).not.toContain(driver.hidden);
  });

  it('has no trait that nobody has', () => {
    expect(Object.keys(TRAITS).filter((id) => !held.has(id as TraitId))).toEqual([]);
  });

  it('covers every rating in daylight', () => {
    const day = DRIVERS.filter((driver) => !driver.traits.some((id) => TRAITS[id].nightsOnly));
    for (const stars of [1, 2, 3]) expect(day.filter((driver) => driver.stars === stars).length).toBeGreaterThan(2);
  });
});

describe('encounters', () => {
  it('have unique ids', () => {
    expect(new Set(ENCOUNTERS.map((item) => item.id)).size).toBe(ENCOUNTERS.length);
  });

  it('leave no blanks in the text for any driver', () => {
    for (const item of ENCOUNTERS) {
      const text = [item.setup, ...(item.variants ?? []).map((v) => v.setup ?? ''), ...outcomesOf(item).map((o) => o.text)];
      for (const line of text) {
        for (const driver of DRIVERS) expect(fill(line, driver), item.id).not.toMatch(/[{}]/);
      }
    }
  });

  it('are short enough to read on a phone', () => {
    for (const item of ENCOUNTERS) {
      for (const setup of [item.setup, ...(item.variants ?? []).map((variant) => variant.setup ?? '')]) {
        expect(setup.length, `${item.id}: ${setup}`).toBeLessThanOrEqual(150);
      }
      for (const outcome of outcomesOf(item)) {
        expect(outcome.text.length, `${item.id}: ${outcome.text}`).toBeLessThanOrEqual(150);
      }
    }
  });

  it('put a name on the receipt for any money that changes hands', () => {
    for (const item of ENCOUNTERS) {
      for (const outcome of outcomesOf(item)) if (outcome.money) expect(outcome.label, item.id).toBeTruthy();
      for (const choice of item.choices ?? []) if (choice.cost) expect(choice.costLabel, item.id).toBeTruthy();
    }
  });
});

describe('the city', () => {
  it('has an encounter for every condition', () => {
    for (const condition of CONDITION_LIST) {
      expect(ENCOUNTERS.some((item) => item.needs?.includes(condition.id)), condition.name).toBe(true);
    }
  });

  it('gives every condition an upside', () => {
    for (const condition of CONDITION_LIST) {
      expect(condition.effects.some((effect) => effect.good), condition.name).toBe(true);
    }
  });

  it('only asks for combinations that can happen', () => {
    for (const item of ENCOUNTERS) {
      const groups = (item.needs ?? []).map((id) => CONDITIONS[id].group);
      expect(new Set(groups).size, item.id).toBe(groups.length);
    }
  });

  it('puts an appointment within reach of every district it names', () => {
    const used = new Set(APPOINTMENTS.map((item) => nodeAt(nodeNear(...item.at)).district));
    expect([...used].sort()).toEqual(DISTRICT_CENTRES.map((centre) => centre.id).sort());
  });

  it('labels each district inside itself', () => {
    for (const centre of DISTRICT_CENTRES) expect(districtAt(centre)).toBe(centre.id);
  });
});
