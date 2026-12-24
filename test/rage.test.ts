import { describe, expect, it } from 'vitest';
import { FORMS, POWERS } from '../src/content/powers.ts';
import type { CityId, DriverId } from '../src/game/types.ts';
import { readLine } from '../src/sound/band.ts';
import { ORCHESTRA } from '../src/sound/themes/orchestra.ts';
import type { Rage } from '../src/sound/themes/rage.ts';
import { type Theme, timeOf } from '../src/sound/themes/theme.ts';
import { TRIMS } from '../src/sound/themes/trims.ts';

const FILES = import.meta.glob<{ theme: Theme }>('../src/sound/themes/drivers/*.ts', { eager: true });
const themes = Object.values(FILES).map(({ theme }) => theme);
const raging = themes.flatMap(({ id, cities }) => (Object.entries(cities) as [CityId, { band: () => { bar: number }; rage?: Rage }][]).flatMap(([city, { band, rage }]) => (rage ? [{ name: `${id} in ${city}`, id, city, bar: band().bar, rage }] : [])));

describe('the drums for a red light', () => {
  it('are there for everybody who turns one on, in every city, and for nobody else', () => {
    const red = (Object.keys(POWERS) as DriverId[]).filter((id) => JSON.stringify(POWERS[id]).split('"').some((word) => word in FORMS && FORMS[word as keyof typeof FORMS].redLight));
    expect(red).toContain('grit');
    for (const { id, cities } of themes) expect(Object.values(cities).every(({ rage }) => (rage !== undefined) === red.includes(id as DriverId)), id).toBe(true);
  });

  it.each(raging)('are only drums, and a bar long: $name', ({ bar, rage: { dark, amber } }) => {
    for (const { by, line } of [...dark, ...amber]) {
      expect('drum' in ORCHESTRA[by], by).toBe(true);
      expect(by in TRIMS, by).toBe(true);
      // Two to a step.
      expect(readLine(line).steps, by).toBe(bar * 2);
    }
    // There's more of it once the amber's on, and something's always going.
    expect(amber.length).toBeGreaterThan(0);
    const hits = new Set(dark.flatMap(({ line }) => readLine(line).notes.map(({ at }) => at)));
    expect(hits.size).toBe(bar * 2);
  });

  it('are different in every city', () => {
    expect(new Set(raging.flatMap(({ rage: { dark, amber } }) => [...dark, ...amber].map(({ by }) => by))).size).toBe(raging.reduce((sum, { rage: { dark, amber } }) => sum + dark.length + amber.length, 0));
  });

  it('go in between the tune’s own steps, and swing if it does', () => {
    const clock = { began: 10, step: 0.5 };
    expect([0, 0.5, 1, 1.5, 2].map((at) => timeOf(clock, 0, at))).toEqual([10, 10.25, 10.5, 10.75, 11]);
    expect(timeOf(clock, 0.2, 1)).toBeCloseTo(10.6);
    expect(timeOf(clock, 0.2, 2)).toBeCloseTo(11);
    for (let at = -3; at < 6; at += 0.25) expect(timeOf(clock, 0.3, at + 0.25)).toBeGreaterThan(timeOf(clock, 0.3, at));
  });
});
