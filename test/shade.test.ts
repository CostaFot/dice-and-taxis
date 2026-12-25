import { describe, expect, it } from 'vitest';
import { CITIES } from '../src/content/cities.ts';
import type { CityId, Run } from '../src/game/types.ts';
import { readLine } from '../src/sound/band.ts';
import { scoreFor } from '../src/sound/cues.ts';
import { INSPECTOR_THEME, MOTIF, type Shade } from '../src/sound/themes/inspector.ts';
import { ORCHESTRA } from '../src/sound/themes/orchestra.ts';
import { fitTo, grates, keyFor, layOut } from '../src/sound/themes/shade.ts';
import { type Part, readSection, type Theme } from '../src/sound/themes/theme.ts';
import { TRIMS } from '../src/sound/themes/trims.ts';
import { VOLUMES } from '../src/sound/themes/volumes.ts';
import { newSave } from '../src/game/progress.ts';
import type { State } from '../src/ui/store.ts';
import { meet, riding } from './helpers.ts';

const FILES = import.meta.glob<{ theme: Theme }>('../src/sound/themes/drivers/*.ts', { eager: true });
const played = Object.values(FILES).flatMap(({ theme: { id, cities } }) => (Object.entries(cities) as [CityId, { band: () => ReturnType<NonNullable<Theme['cities'][CityId]>['band']> }][]).map(([city, { band }]) => ({ name: `${id} in ${city}`, city, music: band() })));
const his = Object.entries(INSPECTOR_THEME.cities) as [CityId, Shade][];

const note = (hz: number) => Math.round(69 + 12 * Math.log2(hz / 440));
const tuneOf = (line: string) => readLine(line).notes.map(({ at, steps, hz }) => ({ at, steps, note: note(Math.max(...hz)) }));
/** How the notes go up and down, and how long each one is next to the first. */
const shapeOf = (line: string) => {
  const tune = tuneOf(line);
  return tune.map((it) => `${it.note - (tune[0]?.note ?? 0)}:${it.steps / (tune[0]?.steps ?? 1)}`).join(' ');
};
const goes = (parts: readonly Part[]) => parts.filter(({ line }) => line.includes('|')).flatMap(({ by, line }) => line.split('|').filter((go) => go.trim()).map((go) => ({ by, go })));

describe('the inspector’s music', () => {
  it('is the same backwards as forwards', () => {
    const tune = tuneOf(MOTIF);
    const long = readLine(MOTIF).steps;
    expect([...tune].reverse().map(({ at, steps, note: which }) => ({ at: long - at - steps, steps, note: which }))).toEqual(tune);
  });

  it.each(his)('has a band in %s that plays it', (city, { behind, closing, stopped }) => {
    expect(CITIES[city]).toBeDefined();
    // The tune's there from the start, so that you know it when he's got you.
    expect(goes(behind).filter(({ go }) => shapeOf(go) === shapeOf(MOTIF)).length).toBeGreaterThan(0);
    // Crooked or not, it's as long as it ever was.
    for (const { by, go } of goes([...behind, ...closing, ...stopped])) expect(readLine(go).steps, `${by}: ${go}`).toBeLessThanOrEqual(24);
    expect(stopped.some(({ line }) => shapeOf(line.split('|')[0] ?? '') === shapeOf(MOTIF.replace('G2', 'G#2')))).toBe(true);
    for (const { by } of [...behind, ...closing, ...stopped]) expect(by in TRIMS, by).toBe(true);
    // If one isn't, run `npm run themes -- inspector`.
    expect(VOLUMES).toHaveProperty([`inspector/${city}`]);
    expect(VOLUMES).toHaveProperty([`inspector-behind/${city}`]);
  });

  it.each(his)('only plays notes from the key until he’s stopped them, in %s', (_, { behind, closing }) => {
    const scale = [2, 4, 5, 7, 9, 10, 0];
    for (const { by, line } of [...behind, ...closing]) if (!('drum' in ORCHESTRA[by])) for (const { hz } of readLine(line).notes) for (const it of hz) expect(scale, by).toContain(note(it) % 12);
  });

  it.each(played)('goes with $name', ({ city, music }) => {
    const { per, bar, round } = fitTo(music);
    expect(per * music.step).toBeGreaterThan(0.09);
    expect(per * music.step).toBeLessThan(0.2);
    expect(round).toBeGreaterThanOrEqual(24);
    expect(round % bar).toBe(0);
    // His steps have to be on theirs when they go round again.
    expect((readSection(music.body).steps / per) % 1).toBeCloseTo(0);
    const { behind } = INSPECTOR_THEME.cities[city];
    const key = keyFor(music, behind);
    expect(grates(music, behind, [key])[0]).toBeLessThan(0.4);
    // Low, but not so low that there's nothing there.
    const lowest = Math.min(...layOut(behind, key, round).steps.flat().filter(({ part }) => !('drum' in ORCHESTRA[part.by])).flatMap(({ hz }) => hz));
    expect(lowest).toBeGreaterThan(54);
    expect(lowest).toBeLessThan(105);
  });
});

describe('being followed', () => {
  const theme = (run: Run) => scoreFor({ who: 0, save: newSave(), run, screen: 'day', finished: null, dossier: null, sound: { on: true, music: true }, feel: {}, next: null } satisfies State)?.theme;
  const chase = { on: 0, again: false };

  it('has nothing under it when nobody’s there', () => {
    expect(theme(riding('doris'))).not.toHaveProperty('near');
    expect(theme(riding('doris'))).not.toHaveProperty('followed');
  });

  it('gets his band ready with theirs, and he gets closer', () => {
    const run = riding('doris', { chase });
    expect(theme({ ...run, phase: 'pickup' })).toMatchObject({ followed: true, waits: true });
    expect(theme({ ...run, phase: 'pickup' })?.near).toBeUndefined();
    const ride = run.ride as NonNullable<Run['ride']>;
    const catches = ride.catches as number;
    const close = [0, 0.5, 1].map((share) => theme({ ...run, ride: { ...ride, done: catches * share } })?.near?.close ?? -1);
    expect(close[0]).toBeCloseTo(0);
    expect(close[1]).toBeCloseTo(0.5);
    expect(close[2]).toBeCloseTo(1);
    // Theirs carries on over the top.
    expect(theme(run)?.loud).toBeGreaterThan(0.8);
  });

  it('is all his once he’s stopped them, and theirs again when it’s settled', () => {
    const run = riding('doris', { chase });
    run.chase = { ...chase, ended: 'caught' };
    meet(run, 'inspector');
    expect(theme(run)).toMatchObject({ followed: true, near: { stopped: true } });
    const quiet = theme(run)?.loud ?? 1;
    const encounter = run.encounter as NonNullable<Run['encounter']>;
    const settled = theme({ ...run, encounter: { ...encounter, stage: 'result' } });
    expect(settled?.near).toBeUndefined();
    expect(settled?.loud).toBeGreaterThan(quiet);
    expect(theme({ ...run, phase: 'ride', encounter: null })?.near).toBeUndefined();
  });

  it('goes away when they’ve lost him', () => {
    const run = riding('doris', { chase });
    expect(theme({ ...run, chase: { ...chase, ended: 'away' } })?.near).toBeUndefined();
  });
});
