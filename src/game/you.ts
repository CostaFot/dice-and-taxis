import { LOOKS } from '../content/looks.ts';
import { chance, pick, type Rng } from './rng.ts';
import type { You } from './types.ts';

/** Who you are until you've said otherwise. */
export const SOMEBODY: You = { skin: 'three', hair: 'crop', colour: 'brown', beard: 'none', extra: 'none', clothes: 'suit' };

/** Somebody different. Beards and extras are about as common as they are on a bus. */
export function anybody(r: Rng): You {
  const any = <Part extends keyof You>(part: Part) => pick(r, Object.keys(LOOKS[part]) as You[Part][]);
  const you: You = {
    skin: any('skin'),
    hair: any('hair'),
    colour: any('colour'),
    beard: chance(r, 0.35) ? any('beard') : 'none',
    extra: chance(r, 0.6) ? any('extra') : 'none',
    clothes: any('clothes'),
  };
  // Anyone can choose these together. We just don't suggest it.
  return you.hair === 'scarf' ? { ...you, beard: 'none', clothes: you.clothes === 'pearls' ? 'jumper' : you.clothes } : you;
}

/** A face that's been in storage. Anything we no longer stock is swapped for something plain. */
export function recognise(kept: Partial<Record<keyof You, string>> | null): You | null {
  if (!kept) return null;
  const parts = (Object.keys(LOOKS) as (keyof You)[]).map((part) => {
    const id = kept[part];
    return [part, id !== undefined && Object.hasOwn(LOOKS[part], id) ? id : SOMEBODY[part]];
  });
  return Object.fromEntries(parts) as You;
}
