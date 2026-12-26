import { describe, expect, it } from 'vitest';
import { driver } from '../src/content/drivers.ts';
import { PACK_PLACES, PACKED, PACKS } from '../src/content/packs.ts';

describe('packs', () => {
  it('never have the same driver twice', () => {
    expect(PACKED.size).toBe(PACKS.flatMap(({ drivers }) => drivers).length);
  });

  it('only have so many places', () => {
    for (const pack of PACKS) expect(pack.drivers.length, pack.name).toBeLessThanOrEqual(PACK_PLACES);
  });

  it('have two of each number of stars once they’re full', () => {
    for (const pack of PACKS.filter(({ drivers }) => drivers.length === PACK_PLACES)) {
      for (const stars of [1, 2, 3]) expect(pack.drivers.filter((id) => driver(id).stars === stars).length, `${pack.name}, ${stars} stars`).toBe(PACK_PLACES / 3);
    }
  });
});
