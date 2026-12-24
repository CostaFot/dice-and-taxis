import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { DRIVERS } from '../src/content/drivers.ts';

const cast = readFileSync(new URL('../docs/cast.md', import.meta.url), 'utf8');
const voices = [...cast.matchAll(/^### (.+)$/gm)].map(([, name]) => name);

it('has a voice in docs/cast.md for every driver', () => {
  expect(DRIVERS.map(({ name }) => name).filter((name) => !voices.includes(name))).toEqual([]);
  expect(new Set(voices).size).toBe(voices.length);
});
