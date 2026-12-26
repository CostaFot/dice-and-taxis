import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { FEEL } from '../src/feel.ts';
import { advance, perform } from '../src/game/engine.ts';
import { newSave } from '../src/game/progress.ts';
import { BID } from '../src/game/tuning.ts';
import type { Offer, Run } from '../src/game/types.ts';
import { booking } from './helpers.ts';

const { remembers, stays } = FEEL.taps;
const about = (run: Run): Offer[] => run.market.slots.filter((offer) => offer !== null);

describe('a driver you’ve picked', () => {
  /** Seconds until they've gone. */
  const goneIn = (grace: number | undefined, picked: boolean, patience = 3) => {
    const run = booking({ seed: 4 });
    const [offer] = about(run) as [Offer];
    Object.assign(offer, { left: 0.5, patience });
    run.market.wave = 100;
    if (grace !== undefined) run.grace = grace;
    if (picked) perform(run, { type: 'select', key: offer.key });
    let seconds = 0;
    for (; about(run).includes(offer) && seconds < 5; seconds += 0.1) advance(run, 0.1);
    return seconds;
  };

  it('stays a second longer than their time, if that’s being tried out', () => {
    expect(goneIn(stays, true)).toBeCloseTo(0.5 + stays, 0);
    expect(goneIn(undefined, true)).toBeCloseTo(0.5, 0);
    expect(goneIn(stays, false)).toBeCloseTo(0.5, 0);
  });

  it('doesn’t if you’ve insulted them', () => {
    expect(goneIn(stays, true, 0)).toBeCloseTo(0.5, 0);
  });

  it('can still be made an offer', () => {
    const run = booking({ seed: 4 });
    const [offer] = about(run) as [Offer];
    offer.left = 0.2;
    run.grace = stays;
    perform(run, { type: 'select', key: offer.key });
    advance(run, 0.6);
    perform(run, { type: 'offer' });
    expect(run.market.bid?.key).toBe(offer.key);
  });
});

describe('a tap on somebody else while a driver’s thinking', () => {
  let clock = 0;
  let next: ((now: number) => void) | undefined;
  const phone = new Map<string, string>();
  const nothing = () => {};

  beforeEach(() => {
    clock = 1e6;
    phone.clear();
    vi.stubGlobal('location', { search: '' });
    vi.stubGlobal('performance', { now: () => clock });
    vi.stubGlobal('localStorage', { getItem: (key: string) => phone.get(key) ?? null, setItem: (key: string, value: string) => phone.set(key, value), removeItem: (key: string) => phone.delete(key) });
    vi.stubGlobal('window', { addEventListener: nothing, matchMedia: () => ({ matches: false }) });
    vi.stubGlobal('document', { addEventListener: nothing, hidden: false, documentElement: { dataset: {} } });
    vi.stubGlobal('history', { state: null, pushState: nothing, go: nothing });
    vi.stubGlobal('requestAnimationFrame', (then: (now: number) => void) => (next = then));
  });
  afterAll(() => vi.unstubAllGlobals());

  const wait = (seconds: number) => {
    for (const until = clock + seconds * 1000; clock < until; ) next?.((clock += 16.7));
  };

  /** Two drivers about, and the first of them thinking about an offer that they won't take. */
  async function asking(taps: boolean) {
    const run = booking({ seed: 4 });
    for (const offer of about(run)) offer.left = 60;
    run.market.wave = 100;
    const [one, two] = about(run) as [Offer, Offer];
    perform(run, { type: 'select', key: one.key });
    perform(run, { type: 'offer' });
    Object.assign(run.market.bid ?? {}, { chance: 0, left: BID.answer[1] });
    phone.set('dice-and-taxis:passenger-1', JSON.stringify({ save: { ...newSave(), days: 3 }, run, at: 1 }));
    phone.set('dice-and-taxis:felt', JSON.stringify({ taps }));
    vi.resetModules();
    const store = await import('../src/ui/store.ts');
    store.game.resume();
    store.run();
    wait(0.5);
    expect(store.now().run?.market.bid?.key).toBe(one.key);
    return { ...store, one, two };
  }

  it('picks them if it’s a no', async () => {
    const { game, now, two } = await asking(true);
    game.after(two.key);
    expect(now().next?.key).toBe(two.key);
    wait(BID.answer[1]);
    expect(now().run?.market.bid).toBeNull();
    expect(now().run?.market.selected).toBe(two.key);
    expect(now().next).toBeNull();
  });

  it('leaves whoever it was picked if nobody else was tapped', async () => {
    const { now, one } = await asking(true);
    wait(BID.answer[1]);
    expect(now().run?.market.selected).toBe(one.key);
  });

  it('is remembered for longer than anybody takes to answer, and then it isn’t', async () => {
    expect(remembers).toBeGreaterThan(BID.answer[1]);
    const { game, now, two } = await asking(true);
    // Something's open, so the clock's stopped and nobody's answering.
    game.after(two.key);
    game.open('doris');
    wait(remembers + 0.1);
    game.shut();
    wait(0.2);
    expect(now().next).toBeNull();
    expect(now().run?.market.bid).not.toBeNull();
  });

  it('only gets anybody any longer if it’s switched on', async () => {
    expect((await asking(false)).now().run?.grace).toBeUndefined();
    expect((await asking(true)).now().run?.grace).toBe(stays);
  });
});
