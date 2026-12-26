import { describe, expect, it } from 'vitest';
import { play, STYLES, type Style } from '../scripts/bot.ts';
import { LOOKS } from '../src/content/looks.ts';
import { perform } from '../src/game/engine.ts';
import { feelingOf } from '../src/game/feeling.ts';
import { timeLeft } from '../src/game/time.ts';
import type { CityId, Feeling, Outcome, Run, You } from '../src/game/types.ts';
import { anybody, recognise, SOMEBODY } from '../src/game/you.ts';
import { booking, meet, newRun, riding, until } from './helpers.ts';

const face = (run: Run) => feelingOf(run).face;

describe('a face', () => {
  const parts = Object.keys(LOOKS) as (keyof You)[];

  it('has a name for everything, and nothing to say that would not fit', () => {
    for (const part of parts) {
      const looks = Object.values(LOOKS[part]);
      expect(new Set(looks.map((look) => look.name)).size, part).toBe(looks.length);
      for (const { name, remark = '' } of looks) {
        expect(name.length, name).toBeLessThanOrEqual(16);
        expect(remark.length, remark).toBeLessThanOrEqual(50);
      }
    }
  });

  it('can be anybody, and comes out of storage the same', () => {
    const dice = { rng: 1 };
    for (let i = 0; i < 300; i++) {
      const you = anybody(dice);
      for (const part of parts) expect(Object.keys(LOOKS[part])).toContain(you[part]);
      expect(recognise(JSON.parse(JSON.stringify(you)))).toEqual(you);
    }
  });

  it('is nobody until there is one, and survives a hat going out of stock', () => {
    expect(recognise(null)).toBeNull();
    expect(recognise({ ...SOMEBODY, skin: 'five', hair: 'fez', clothes: 'toString' })).toEqual({ ...SOMEBODY, skin: 'five' });
    expect(recognise({ skin: 'six' })).toEqual({ ...SOMEBODY, skin: 'six' });
  });
});

describe('the day shows on the player', () => {
  it('who starts it fresh', () => {
    expect(feelingOf(newRun())).toEqual({ wear: 0, sweat: 0, face: 'fine' });
  });

  it('and never looks less tired than they did', () => {
    const human = STYLES.find((style) => style.name === 'human') as Style;
    const seen = new Set<number>();
    for (let seed = 1; seed < 40; seed++) {
      const run = newRun({ seed });
      let was = 0;
      // The bots look at the market on every step, which makes it a good place to look at them.
      const watched = new Proxy(run, {
        get(target, key, receiver) {
          if (key === 'market') {
            const { wear } = feelingOf(target);
            expect(wear).toBeGreaterThanOrEqual(was);
            was = wear;
            seen.add(wear);
          }
          return Reflect.get(target, key, receiver) as unknown;
        },
      });
      play(watched, human);
    }
    expect([...seen].sort()).toEqual([0, 1, 2, 3, 4]);
  });

  it('without counting the same trouble twice', () => {
    const run = riding('kev');
    run.highlights = Array.from({ length: 3 }, () => ({ driver: 'kev' as const, title: '', text: '', good: false, minutes: 0, money: 0 }));
    const { wear } = feelingOf(run);
    until(run, () => run.phase === 'results' || run.phase === 'encounter');
    if (run.phase === 'encounter') return;
    expect(feelingOf(run).wear - wear).toBeLessThanOrEqual(1);
  });

  it('who sweats when the clock gets nervous', () => {
    const sweatAt = (spare: number): Feeling => {
      const run = booking();
      run.clock += timeLeft(run).spare - spare;
      return feelingOf(run);
    };
    expect([14, 4, 2, -5].map((spare) => sweatAt(spare).sweat)).toEqual([0, 1, 2, 3]);
    expect([14, 4, 2, -5].map((spare) => sweatAt(spare).face)).toEqual(['fine', 'fine', 'tense', 'panic']);
  });

  it('who reacts to what happens in the car', () => {
    const run = riding('gloria');
    meet(run, 'geese');
    expect(face(run)).toBe('wary');
    perform(run, { type: 'choose', choice: 0 });
    expect(face(run)).toBe('wince');
    until(run, () => run.encounter?.stage === 'result', 60);
    const { encounter } = run;
    if (!encounter) throw new Error('Nothing happened');
    encounter.revealed = null;
    encounter.because = null;
    encounter.good = false;
    expect(face(run)).toBe('ouch');
    encounter.good = true;
    expect(['glad', 'grin']).toContain(face(run));
    encounter.revealed = 'undercover';
    expect(face(run)).toBe('gasp');
  });

  it('who looks behind them in Eldritch City, now and again, and nowhere else', () => {
    const looks = (city: CityId): number => {
      const run = riding('doris', { city });
      // Plenty of time, because nobody who's sweating about it looks behind them.
      run.journey.deadline += 10;
      const clock = run.clock;
      return Array.from({ length: 90 }, (_, i) => face({ ...run, clock: clock + i / 5 })).filter((it) => it === 'behind').length;
    };
    expect(looks('normal')).toBe(0);
    expect(looks('eldritch')).toBeGreaterThan(4);
    expect(looks('eldritch')).toBeLessThan(30);
  });

  it('who starts sweating as soon as they hear the bad news', () => {
    const run = riding('gloria');
    meet(run, 'geese');
    expect(feelingOf(run).sweat).toBe(0);
    if (run.encounter) run.encounter.outcome = { text: '', minutes: 500 } as Outcome;
    expect(feelingOf(run).sweat).toBe(3);
  });

  it('who goes to pieces, or gold, at the end', () => {
    const run = newRun();
    run.phase = 'over';
    run.ending = 'broke';
    expect(face(run)).toBe('out');
    run.ending = 'complete';
    expect(face(run)).toBe('golden');
    run.misses = 1;
    expect(face(run)).toBe('glad');
  });
});
