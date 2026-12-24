import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { driver, DRIVERS } from '../src/content/drivers.ts';
import { TRAITS } from '../src/content/traits.ts';
import { isDialogue, nested } from '../src/ui/format.ts';

const cast = readFileSync(new URL('../docs/cast.md', import.meta.url), 'utf8');
/** What docs/cast.md says about each driver, by their name. */
const entries = cast
  .split(/^(?=### )/m)
  .slice(1)
  .map((entry) => [entry.slice(4, entry.indexOf('\n')), entry] as const);
const names = entries.map(([name]) => name);

it('puts what drivers say in quote marks, once', () => {
  expect(isDialogue('“Left.” “It’s right, Keith.”')).toBe(true);
  // Somebody else's words, on the way to their own.
  expect(isDialogue('“Is that on?” All through the advert.')).toBe(false);
  expect(nested('Kept saying “slow down”. Rude.')).toBe('Kept saying ‘slow down’. Rude.');
  // One of the two of them talking to nobody would lose the marks that say who it is.
  const { quote, accept, reject, idle, good, bad, says, saysAt, review, cancelReason } = driver('dunmores');
  const lines = [quote, ...accept, ...reject, ...idle, ...good, ...bad, ...Object.values(says).flat(), ...Object.values(saysAt ?? {}), review.good, review.bad, cancelReason];
  expect(lines.filter((line) => !isDialogue(line))).toEqual([]);
});

it('has every driver in docs/cast.md, once', () => {
  expect(DRIVERS.map(({ name }) => name).filter((name) => !names.includes(name))).toEqual([]);
  expect(new Set(names).size).toBe(names.length);
});

it('calls what they do and what they’re hiding the same thing in docs/cast.md as on their card', () => {
  const said = new Map(entries);
  const wrong = DRIVERS.flatMap(({ id, name, traits, hidden }) => {
    const line = [`\`${id}\``, ...traits.map((trait) => TRAITS[trait].name), `hiding ${TRAITS[hidden].name}.`].join(' · ').replaceAll('’', "'");
    return said.get(name)?.includes(`- **In the data:** ${line}\n`) ? [] : [`${name} should say: ${line}`];
  });
  expect(wrong).toEqual([]);
});
