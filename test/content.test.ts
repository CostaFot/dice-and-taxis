import { describe, expect, it } from 'vitest';
import { ABILITIES } from '../src/content/abilities.ts';
import { CONDITION_LIST, CONDITIONS } from '../src/content/conditions.ts';
import { DRIVERS } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { PERK_GROUPS, PERK_LIST } from '../src/content/perks.ts';
import { TRAITS } from '../src/content/traits.ts';
import { traitIdsOf } from '../src/game/familiar.ts';
import { remarks } from '../src/game/remark.ts';
import { fill } from '../src/game/ride.ts';
import type { Encounter, TraitId } from '../src/game/types.ts';
import { outcomesOf } from './helpers.ts';
import { STARS } from '../src/game/tuning.ts';

const held = new Set<TraitId>(DRIVERS.flatMap(traitIdsOf));

describe('the cast', () => {
  it('gives everyone a secret they are not already showing', () => {
    for (const driver of DRIVERS) expect(driver.traits, driver.name).not.toContain(driver.hidden);
  });

  it('has no trait that nobody has', () => {
    expect(Object.keys(TRAITS).filter((id) => !held.has(id as TraitId))).toEqual([]);
  });

  it('only has a line for one encounter if it could come up, and isn’t what they’d say anyway', () => {
    for (const driver of DRIVERS) {
      for (const [id, line] of Object.entries(driver.saysAt ?? {})) {
        const item = ENCOUNTERS.find((each) => each.id === id);
        expect(item && !item.not?.includes(driver.id) && (!item.onlyTrait || traitIdsOf(driver).includes(item.onlyTrait)), `${driver.name}, ${id}`).toBe(true);
        expect(Object.values(driver.says).flat(), line).not.toContain(line);
        expect(remarks(driver, item as Encounter)[0]).toEqual([line]);
      }
    }
  });

  it('only talks about some of what an encounter’s for if it’s for it', () => {
    for (const { id, tags, saysAs = [] } of ENCOUNTERS) for (const tag of saysAs) expect(tags, id).toContain(tag);
  });

  it('covers every rating in daylight', () => {
    const day = DRIVERS.filter((driver) => !driver.city && !driver.traits.some((id) => TRAITS[id].nightsOnly));
    for (const stars of STARS) expect(day.filter((driver) => driver.stars === stars).length).toBeGreaterThan(2);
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

  it('always have something to choose when there’s no money', () => {
    for (const { id, choices } of ENCOUNTERS) if (choices) expect(choices.some(({ cost }) => !cost), id).toBe(true);
  });
});

describe('the buttons under the drivers', () => {
  it('say what they do in three words, because that’s all there’s room for', () => {
    for (const { does, name } of Object.values(ABILITIES)) {
      expect(does.split(' ').length, name).toBe(3);
      expect(does.length, name).toBeLessThanOrEqual(15);
    }
  });
});

describe('the city', () => {
  it('has an encounter for every condition', () => {
    for (const condition of CONDITION_LIST) {
      expect(ENCOUNTERS.some((item) => item.needs?.includes(condition.id)), condition.name).toBe(true);
    }
  });

  it('puts what every condition does on one line, with the rest a tap away', () => {
    for (const { name, effects } of CONDITION_LIST) {
      const short = effects.flatMap((effect) => effect.short ?? []);
      expect(short.length, name).toBeGreaterThanOrEqual(1);
      expect(short.length, name).toBeLessThanOrEqual(2);
      expect(short.join('').length, name).toBeLessThanOrEqual(34);
      for (const says of short) expect(says, name).toMatch(/^[A-Z][^.!?]*$/);
    }
  });

  it('gives every condition an upside', () => {
    for (const condition of CONDITION_LIST) {
      expect(condition.effects.some((effect) => effect.good), condition.name).toBe(true);
    }
  });

  it('never helps a driver twice for the same thing', () => {
    for (const { name, traitMods = {} } of CONDITION_LIST) {
      for (const driver of DRIVERS) {
        const by = [...driver.traits, driver.hidden].flatMap((id) => traitMods[id] ?? []);
        expect(by.length, `${driver.name} in the ${name}`).toBeLessThanOrEqual(1);
      }
    }
  });

  it('only asks for combinations that can happen', () => {
    for (const item of ENCOUNTERS) {
      const groups = (item.needs ?? []).map((id) => CONDITIONS[id].group);
      expect(new Set(groups).size, item.id).toBe(groups.length);
    }
  });
});

describe('the perks on the home screen', () => {
  const [bonuses, abilities, special] = PERK_GROUPS.map(({ perks }) => perks.map(({ id }) => id));

  it('are all in one group', () => {
    expect(PERK_GROUPS.flatMap(({ perks }) => perks).sort((a, b) => PERK_LIST.indexOf(a) - PERK_LIST.indexOf(b))).toEqual(PERK_LIST);
  });

  it('are where somebody would look for them', () => {
    expect(abilities).toEqual(['backseat', 'voucher', 'airplane', 'shameless']);
    expect(bonuses).toContain('savings');
    expect(special).toEqual(expect.arrayContaining(['godfather', 'rubberStamp']));
  });
});
