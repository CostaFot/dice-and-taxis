import { describe, expect, it } from 'vitest';
import { PACK_PLACES, PACKED, PACKS } from '../src/content/packs.ts';

describe('packs', () => {
  it('never have the same driver twice', () => {
    expect(PACKED.size).toBe(PACKS.flatMap(({ drivers }) => drivers).length);
  });

  it('only have so many places', () => {
    for (const pack of PACKS) expect(pack.drivers.length, pack.name).toBeLessThanOrEqual(PACK_PLACES);
  });

  // One of each number of stars, and a second with one or two. Neither pack fits that since everybody was rated
  // again, and it waits for the roster to be put right.
  it.todo('have one of each number of stars and a second one or two, once they’re full');
});
