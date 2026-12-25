import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type { CityId } from '../src/game/types.ts';
import { ORCHESTRA } from '../src/sound/themes/orchestra.ts';
import { onceThrough, perform, readSection, type Theme } from '../src/sound/themes/theme.ts';

/** The sound test in the dossiers plays somebody's music once, for anybody who's asked. */

const FILES = import.meta.glob<{ theme: Theme }>('../src/sound/themes/drivers/*.ts', { eager: true });
const bands = Object.values(FILES).flatMap(({ theme: { id, cities } }) => Object.entries(cities).map(([city, { how, band }]) => ({ name: `${id} in ${city}`, city: city as CityId, how, music: band() })));

describe('who’s in the band', () => {
  it.each(bands)('is said in a sentence or two: $name', ({ how }) => {
    expect(how).toMatch(/^[A-Z].*\.$/);
    expect(how).not.toMatch(/[!'"]| {2}/);
    // Three rows on the narrowest phone, with the city's name in front. `npm run screens` measures it.
    expect(how.length).toBeLessThanOrEqual(118);
  });

  it('is never the same twice', () => {
    expect(new Set(bands.map(({ how }) => how)).size).toBe(bands.length);
  });
});

describe('a band that’s been asked for', () => {
  let now = 0;
  let notes: number[] = [];
  const real = { ...ORCHESTRA };
  const players = ORCHESTRA as Record<string, unknown>;

  // Nobody's listening, so all anybody does is write down when they'd have played.
  beforeAll(() => {
    vi.stubGlobal('AudioParam', class {});
    vi.stubGlobal(
      'AudioBuffer',
      class {
        getChannelData = () => new Float32Array(1);
      },
    );
    for (const by of Object.keys(real)) players[by] = { ...real[by as keyof typeof real], rig: undefined, play: (_: unknown, at: number) => notes.push(at) };
  });
  afterAll(() => {
    Object.assign(players, real);
    vi.unstubAllGlobals();
  });

  const knob = { setTargetAtTime: () => {}, setValueAtTime: () => {}, cancelScheduledValues: () => {} };
  const node = new Proxy({}, { get: (_, which) => (which === 'connect' ? () => {} : knob), set: () => true });
  const made = () => node;
  const ctx = { sampleRate: 48000, createGain: made, createConvolver: made, createStereoPanner: made, get currentTime() { return now; } } as unknown as BaseAudioContext;

  it.each(bands)('plays all of it once, and finishes when it said: $name', ({ city, music }) => {
    now = 0;
    notes = [];
    const long = onceThrough(music);
    const ends = 0.1 + long;
    const playing = perform(ctx, node as AudioNode, city, music, 0.1);
    for (; now < ends + 0.5; now += 0.06) playing.tick(Math.max(0, ends - now));
    const written = [music.open, music.body, music.close].flatMap((parts) => readSection(parts).events).reduce((all, { hz, grace = [] }) => all + hz.length + grace.length, 0);
    expect(playing.over()).toBe(true);
    expect(notes.length).toBe(written);
    // A chord on a lute takes a moment to get across.
    expect(Math.abs(Math.max(...notes) - ends)).toBeLessThan(0.3);
    expect(long).toBeGreaterThan(38);
    expect(long).toBeLessThan(80);
  });
});
