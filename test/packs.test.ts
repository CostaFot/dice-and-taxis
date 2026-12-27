import { describe, expect, it } from 'vitest';
import { driver } from '../src/content/drivers.ts';
import { PACKED, PACKS } from '../src/content/packs.ts';

describe('packs', () => {
  it('never have the same driver twice', () => {
    expect(PACKED.size).toBe(PACKS.flatMap(({ drivers }) => drivers).length);
  });

  it('only have so many places', () => {
    for (const pack of PACKS) expect(pack.drivers.length, pack.name).toBeLessThanOrEqual(pack.places);
  });

  // The other packs wait their turn.
  it('has two of each of the lower ratings in a full pack of eight', () => {
    for (const pack of PACKS.filter(({ places, drivers }) => places === 8 && drivers.length === 8)) {
      expect(pack.drivers.map((id) => driver(id).stars).toSorted(), pack.name).toEqual([1, 1, 2, 2, 3, 3, 4, 5]);
    }
  });
});
