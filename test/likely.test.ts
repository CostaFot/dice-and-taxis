import { describe, expect, it } from 'vitest';
import { ABILITIES } from '../src/content/abilities.ts';
import { CONDITION_LIST } from '../src/content/conditions.ts';
import { PERK_LIST } from '../src/content/perks.ts';
import { TRAITS } from '../src/content/traits.ts';
import { CHANCES } from '../src/content/words.ts';
import { likely } from '../src/game/likely.ts';
import { oddsFor } from '../src/game/ride.ts';
import { meet, riding } from './helpers.ts';

describe('how likely something is', () => {
  it('comes in three sizes, either side of evens', () => {
    expect([0.02, 0.28, 0.42, 0.5, 0.58, 0.72, 0.97].map(likely)).toEqual(['low', 'low', 'even', 'even', 'even', 'high', 'high']);
    expect(Object.values(CHANCES)).toEqual(['High chance', 'Even chance', 'Low chance']);
  });

  it('says what a star is worth', () => {
    // Nothing about any of these three makes a difference to a drop of soup.
    const chances = (['kev', 'norman', 'voss'] as const).map((id) => {
      const run = riding(id);
      meet(run, 'soup');
      return likely(oddsFor(run, 0).good);
    });
    expect(chances).toEqual(['low', 'even', 'high']);
  });

  it('is never given as a number', () => {
    const told = [
      ...PERK_LIST.flatMap(({ blurb = '', titles = [] }) => [blurb, ...titles.map((title) => title.blurb)]),
      ...Object.values(ABILITIES).map((ability) => ability.blurb),
      ...Object.values(TRAITS).map((trait) => trait.blurb),
      ...CONDITION_LIST.flatMap((condition) => condition.effects.map((effect) => effect.text)),
    ];
    for (const text of told) expect(text).not.toMatch(/(\d ?%|per ?cent).*(chance|likel|odds)|(chance|likel|odds).*(\d ?%|per ?cent)/i);
  });
});
