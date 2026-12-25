import { describe, expect, it } from 'vitest';
import { BITS } from '../src/art/bits.ts';
import { OPEN } from '../src/content/cities.ts';
import { BURSTS } from '../src/fx/bursts.ts';
import { answersAt, groundAt } from '../src/fx/nearby.ts';
import { cityOf } from '../src/game/city.ts';
import { ENOUGH, poked, type Reaction } from '../src/game/poke.ts';
import type { Expression } from '../src/game/types.ts';

const FACES: Expression[] = ['fine', 'glad', 'grin', 'sour', 'wary', 'plead', 'cross', 'gasp', 'wince', 'ouch', 'tense', 'panic', 'calm', 'out', 'golden', 'behind'];

describe('poking the player', () => {
  it.each(FACES)('always shows on a face that’s %s, and is never the same twice running', (face) => {
    let last: Reaction | undefined;
    for (let nth = 1; nth < 60; nth++) {
      const now = poked(face, nth, last, () => ((nth * 7919) % 101) / 101);
      expect(now[0]).not.toBe(face);
      expect(now[0]).not.toBe(last?.[0]);
      last = now;
    }
  });

  it('can go more than one way, however often it’s done', () => {
    for (const face of FACES) {
      for (const nth of [1, 2, ENOUGH]) {
        const all = new Set(Array.from({ length: 20 }, (_, i) => poked(face, nth, undefined, () => i / 20).join()));
        expect(all.size, `${face}, poke ${nth}`).toBeGreaterThan(1);
      }
    }
  });
});

describe.each(OPEN)('tapping the map of %s', (id) => {
  const city = cityOf(id);
  const spots = Array.from({ length: 40 * 40 }, (_, i) => ({ x: (i % 40) * 30, y: Math.floor(i / 40) * 30 }));

  it('gets an answer that suits what’s there', () => {
    const seen = new Set(spots.map((spot) => groundAt(city, spot)));
    for (const ground of ['built', 'road', 'water']) expect(seen).toContain(ground);
    // Not every city's got one.
    for (const { x, y, rx } of city.plan.parks) expect(Array.from({ length: 20 }, (_, i) => groundAt(city, { x: x - rx + (i * rx) / 10, y }))).toContain('park');
    for (const { a } of city.roads.filter(({ kind, tunnel }) => kind !== 'ferry' && !tunnel)) expect(groundAt(city, city.node(a))).toBe('road');
  });

  it('gets more than one, and only small ones', () => {
    for (const spot of spots) {
      const answers = answersAt(city, spot);
      expect(answers.length).toBeGreaterThan(1);
      for (const answer of answers) {
        for (const { bit, n, life } of BURSTS[answer]) {
          for (const look of [bit].flat()) if (look !== 'ring') expect(BITS).toHaveProperty(look);
          expect(n).toBeLessThan(8);
          expect(life[1]).toBeLessThan(1.2);
        }
      }
    }
  });
});
