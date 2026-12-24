import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { hunt, PLACES, relay, slips } from '../scripts/score.ts';
import { DRIVERS } from '../src/content/drivers.ts';
import { advance } from '../src/game/engine.ts';
import { loadoutFor, newSave } from '../src/game/progress.ts';
import { startRun } from '../src/game/run.ts';
import { CLOCK } from '../src/game/tuning.ts';
import type { CityId, Run } from '../src/game/types.ts';
import { readLine } from '../src/sound/band.ts';
import { scoreFor } from '../src/sound/cues.ts';
import { type Arrangement, readSection, type Theme } from '../src/sound/themes/theme.ts';
import { TRIMS } from '../src/sound/themes/trims.ts';
import { VOLUMES } from '../src/sound/themes/volumes.ts';
import type { State } from '../src/ui/store.ts';
import { riding } from './helpers.ts';

const CITIES: readonly CityId[] = ['normal', 'future', 'fantasy'];
const FILES = import.meta.glob<{ theme: Theme }>('../src/sound/themes/drivers/*.ts', { eager: true });
const themes = Object.values(FILES).map(({ theme }) => theme);
const played = themes.flatMap((theme) => Object.entries(theme.cities).map(([city, { band }]) => ({ name: `${theme.id} in ${city}`, theme, music: band() })));

describe('drivers’ themes', () => {
  it('are all there, in every city they work in', () => {
    for (const { id, city } of DRIVERS) {
      const theme = FILES[`../src/sound/themes/drivers/${id}.ts`]?.theme;
      expect(theme?.id, `a theme for ${id}`).toBe(id);
      expect(Object.keys(theme?.cities ?? {}).sort(), id).toEqual([...(city ? [city] : CITIES)].sort());
    }
  });

  it.each(played)('add up: $name', ({ theme, music }) => {
    expect(slips(music)).toEqual([]);
    // You're only in the car for a minute, so it has to say who it is straight away.
    expect([...hunt(theme.motif, music), ...relay(theme.motif, music)].filter(({ place }) => place === 'open').length).toBeGreaterThan(0);
    const [open, body, close] = PLACES.map((place) => readSection(music[place]).steps * music.step) as [number, number, number];
    expect(open).toBeGreaterThan(2.5);
    expect(open).toBeLessThan(12);
    // Long enough that you're there before you've heard it twice.
    expect(body).toBeGreaterThan(33);
    // The last thing in it lands as you get there, so that's as much notice as it needs.
    const lands = Math.max(...readSection(music.close).events.map(({ at }) => at)) * music.step;
    expect(close).toBeGreaterThan(2.5);
    expect(lands).toBeLessThan(6.5);
  });

  it('have all been turned up or down. If one hasn’t, run `npm run themes`', () => {
    expect(played.map(({ theme, music }) => [theme, music] as const).flatMap(([{ id, cities }]) => Object.keys(cities).map((city) => `${id}/${city}`)).filter((id) => !(id in VOLUMES))).toEqual([]);
    const players = new Set(played.flatMap(({ music }) => PLACES.flatMap((place) => music[place].map(({ by }) => by))));
    expect([...players].filter((by) => !(by in TRIMS))).toEqual([]);
  });

  it('have a band of their own in every city', () => {
    const bandOf = (music: Arrangement) => new Set(music.body.map(({ by }) => by));
    for (const { id, cities } of themes) {
      const bands = Object.values(cities).map(({ band }) => bandOf(band()));
      bands.forEach((one, i) => {
        for (const other of bands.slice(i + 1)) expect([...one].filter((by) => other.has(by)).length, id).toBeLessThan(Math.min(one.size, other.size));
      });
    }
  });

  it('are written down, the way they are now. If one isn’t, run `npm run themes -- --list`', () => {
    const list = readFileSync('docs/themes.md', 'utf8');
    for (const { id, motif } of themes) expect(list, id).toContain(motif.replace(/\s+/g, ' '));
    expect(readdirSync('src/sound/themes/drivers').length).toBe(themes.length);
    for (const { motif } of themes) expect(readLine(motif).notes.length).toBeGreaterThan(1);
  });
});

describe('the ride', () => {
  const at = (run: Run) => scoreFor({ who: 0, save: newSave(), run, screen: 'day', finished: null, dossier: null, sound: { on: true, music: true } } satisfies State);

  it('has the radio on until you’re in, and then it’s their own band', () => {
    const run = riding('doris');
    expect(at(run)?.theme).toMatchObject({ who: run.ride?.driver, city: 'normal', waits: false, loud: 1 });
    expect(at({ ...run, phase: 'pickup' })?.theme).toMatchObject({ who: run.ride?.driver, waits: true });
    // Nowhere else.
    const day = startRun({ seed: 1, loadout: loadoutFor(newSave()) });
    for (const phase of ['brief', 'booking', 'results', 'cancelled'] as const) expect(at({ ...day, phase })?.theme).toBeUndefined();
  });

  it('says how long there is to go, once there’s nothing left to stop for', () => {
    const run = riding('doris');
    const ride = run.ride as NonNullable<Run['ride']>;
    ride.stops = [0.9];
    expect(at(run)?.theme?.left).toBeUndefined();
    ride.stops = [];
    const left = at(run)?.theme?.left as number;
    expect(left).toBeCloseTo(ride.left / CLOCK.driving);
    let seconds = 0;
    for (; run.phase === 'ride'; seconds += 0.1) advance(run, 0.1);
    expect(seconds).toBeCloseTo(left, 0);
  });

  it('keeps its head down for an encounter', () => {
    const run = riding('doris');
    const [driving, stopped] = [at(run), at({ ...run, phase: 'encounter' })];
    expect(stopped?.loud).toBe(0);
    expect(stopped?.theme?.loud).toBeLessThan(driving?.theme?.loud ?? 0);
    expect(stopped?.theme?.left).toBeUndefined();
  });
});
