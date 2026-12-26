import { describe, expect, it } from 'vitest';
import { DOSSIERS } from '../src/content/dossiers.ts';
import { DRIVERS, driver } from '../src/content/drivers.ts';
import { encounter, ENCOUNTERS } from '../src/content/encounters.ts';
import { FORMS, MOVES, POWERS } from '../src/content/powers.ts';
import { advance, perform } from '../src/game/engine.ts';
import { movesNow } from '../src/game/powers.ts';
import { bank, loadoutFor, newSave } from '../src/game/progress.ts';
import { startRun, wayOf } from '../src/game/run.ts';
import { FAMILIAR } from '../src/game/tuning.ts';
import type { Action, Run } from '../src/game/types.ts';
import { readLine } from '../src/sound/band.ts';
import { BAR, type Cue, cuesFor, levelCues, scoreFor, RED_LIGHT, startsRedLight } from '../src/sound/cues.ts';
import { SOUNDS } from '../src/sound/all.ts';
import { LEVELS } from '../src/sound/levels.ts';
import { GOT_THERE, WON } from '../src/sound/march.ts';
import { lengthOf } from '../src/sound/music.ts';
import { phones } from '../src/sound/speech.ts';
import { LATE, LOUNGE, RADIO } from '../src/sound/tunes.ts';
import type { State } from '../src/ui/store.ts';
import { booking, meet, riding, until } from './helpers.ts';

const home: State = { who: 0, save: newSave(), run: null, screen: 'home', finished: null, dossier: null, sound: { on: true, music: true }, feel: {}, next: null };

/** Plays the way the app does, a copy at a time, and keeps what it would have played. */
function play(seed: number) {
  let state = home;
  const heard: { phase: Run['phase'] | 'over'; cues: Cue[] }[] = [];
  const go = (next: State) => {
    heard.push({ phase: next.run?.phase ?? 'over', cues: cuesFor(state, next) });
    scoreFor(next);
    state = next;
  };
  const change = (how: (run: Run) => void) => {
    const run = structuredClone(state.run) as Run;
    how(run);
    if (run.phase === 'over') go({ ...state, run: null, screen: 'over', save: bank(state.save, run), finished: { run, before: state.save } });
    else go({ ...state, run });
  };
  const act = (action: Action) => change((run) => perform(run, action));
  go({ ...state, screen: 'day', run: startRun({ seed, loadout: loadoutFor(state.save) }) });
  for (let i = 0; i < 20000 && state.run; i++) {
    const { run } = state;
    const offer = run.market.slots.find((slot) => slot && slot.patience > 0 && slot.ask <= run.money);
    if (run.phase === 'brief') act({ type: 'start' });
    else if (run.phase === 'booking' && !run.market.bid && run.market.selected === null && offer) act({ type: 'select', key: offer.key });
    else if (run.phase === 'booking' && !run.market.bid && offer?.key === run.market.selected) act({ type: 'offer' });
    else if (run.phase === 'encounter' && run.encounter?.stage === 'setup') act({ type: 'choose', choice: (encounter(run.encounter.id).choices?.[0]?.cost ?? 0) > run.money ? 1 : 0 });
    else if ((run.phase === 'encounter' && run.encounter?.stage === 'result') || run.phase === 'results' || run.phase === 'cancelled') act({ type: 'continue' });
    // Somebody who won't set off until they've been told how.
    else if (run.phase === 'pickup' && run.ride?.asking) act({ type: 'move', move: movesNow(run)[0]!.move.id });
    else change((it) => advance(it, 0.1));
  }
  return { heard, state };
}

const names = (cues: readonly Cue[]) => cues.flatMap((cue) => ('play' in cue ? [cue.play] : []));

describe('cues', () => {
  const days = [1, 2, 3, 4, 5, 6].map(play);
  const all = days.flatMap((day) => day.heard);

  it('gets through whole days', () => {
    for (const { state } of days) expect(state.screen).toBe('over');
  });

  it('starts every encounter with the brakes, the scene and the driver', () => {
    const starts = all.filter(({ cues }) => names(cues).includes('scratch'));
    expect(starts.length).toBeGreaterThan(20);
    for (const { cues } of starts) {
      expect(cues.some((cue) => 'scene' in cue)).toBe(true);
      expect(cues.some((cue) => 'says' in cue)).toBe(true);
    }
  });

  it('has something to say as soon as the dice have landed, and only once', () => {
    const jokes = ['airhorn', 'tada', 'heavens', 'rimshot', 'polite', 'deskBell', 'slide', 'boing', 'whoopee', 'trombone', 'pipe', 'boom'];
    const rolls = all.flatMap(({ cues }, i) => (names(cues).includes('rattle') ? [i] : []));
    expect(rolls.length).toBeGreaterThan(15);
    let turned = 0;
    for (const i of rolls) {
      const cues = all[i]?.cues ?? [];
      const said = cues.filter((cue) => 'play' in cue && jokes.includes(cue.play));
      expect(said).toHaveLength(1);
      expect(said[0]?.at).toBeGreaterThan(Math.max(...cues.flatMap((cue) => ('play' in cue && cue !== said[0] ? [cue.at ?? 0] : []))));
      const result = all.slice(i + 1).find(({ cues: later }) => later.length > 0)?.cues ?? [];
      if (names(result).some((id) => jokes.includes(id))) turned++;
    }
    // Now and then a trait says otherwise.
    expect(turned / rolls.length).toBeLessThan(0.4);
  });

  it('has a verdict for every journey and a tune for the end of the day', () => {
    for (const { heard } of days) {
      expect(heard.filter(({ cues }) => names(cues).includes('stamp')).length).toBeGreaterThan(0);
      expect(names(heard.at(-1)?.cues ?? []).some((id) => ['fanfare', 'flatFanfare', 'funeral', 'violin'].includes(id))).toBe(true);
    }
  });

  it('keeps quiet most of the time', () => {
    const noisy = all.filter(({ cues }) => cues.length > 0).length;
    expect(noisy / all.length).toBeLessThan(0.15);
  });

  it('says nothing when nothing changed, or when a day is picked up again', () => {
    const run = startRun({ seed: 3, loadout: loadoutFor(newSave()) });
    const day: State = { ...home, screen: 'day', run };
    expect(cuesFor(day, day)).toEqual([]);
    expect(cuesFor({ ...home, run }, day)).toEqual([]);
  });

  it('squeals once before anything happens, if the brakes are on', () => {
    for (const brakes of [true, false]) {
      const run = riding('doris');
      const heard: Cue[] = [];
      for (let was = run; was.phase === 'ride'; ) {
        const next = structuredClone(was);
        advance(next, 1 / 60);
        const on = { ...home, screen: 'day' as const, feel: { brakes }, next: null };
        heard.push(...cuesFor({ ...on, run: was }, { ...on, run: next }));
        was = next;
      }
      expect(names(heard).filter((id) => id === 'squeal')).toHaveLength(brakes ? 1 : 0);
    }
  });

  it('counts the minutes an encounter cost, going down, and the ones it saved, going up', () => {
    const after = (minutes: number) => {
      const run = riding('doris');
      run.journey.deadline = run.clock + (run.ride?.left ?? 0) + 8.5;
      meet(run, 'geese');
      if (run.encounter) Object.assign(run.encounter, { stage: 'result', outcome: { text: '', minutes } });
      const next = structuredClone(run);
      perform(next, { type: 'continue' });
      return names(cuesFor({ ...home, screen: 'day', run }, { ...home, screen: 'day', run: next }));
    };
    expect(after(3)).toEqual(['bad', 'bad', 'bad', 'bad']);
    expect(after(-2)).toEqual(['good', 'good', 'good']);
    expect(after(0)).toEqual([]);
    expect(after(20)).toEqual(['cuckoo']);
  });

  it('waits for the moment when a driver turns into something, and doesn’t for anything small', () => {
    const cueFor = (gauge: number) => {
      const run = riding('grit');
      Object.assign(run.ride ?? {}, { gauge });
      meet(run, 'geese');
      // It goes well, so he's only one stop angrier.
      Object.assign(run.encounter ?? {}, { dice: [6, 6] });
      perform(run, { type: 'choose', choice: 0 });
      until(run, () => run.encounter?.stage === 'result');
      const before = { ...home, screen: 'day', run } satisfies State;
      const next = structuredClone(run);
      perform(next, { type: 'continue' });
      return cuesFor(before, { ...before, run: next }).find((cue) => 'form' in cue);
    };
    // By the time his eyes are on the map.
    expect(cueFor(1)).toEqual({ at: RED_LIGHT.starts + RED_LIGHT.eyes[0], form: 'berserker' });
    expect(cueFor(3)).toEqual({ at: 1, form: 'roadRage' });
    expect(cueFor(0)).toEqual({ then: -0.1, form: 'irritated' });
  });

  it('puts the red light on once a ride, when Ruts’s first livid', () => {
    const run = riding('grit');
    Object.assign(run.ride ?? {}, { gauge: 0 });
    const lit: number[] = [];
    for (let stop = 1; stop <= 5; stop++) {
      meet(run, 'geese');
      Object.assign(run.encounter ?? {}, { dice: [6, 6] });
      perform(run, { type: 'choose', choice: 0 });
      until(run, () => run.encounter?.stage === 'result');
      expect(startsRedLight(run, run)).toBe(false);
      const next = structuredClone(run);
      perform(next, { type: 'continue' });
      if (startsRedLight(run, next)) lit.push(stop);
      Object.assign(run, next);
    }
    expect(lit).toEqual([2]);
  });

  it('has a clock ticking for the last few minutes, unless the music’s doing that, and one cuckoo', () => {
    for (const music of [true, false]) {
      let run = booking();
      run.journey.deadline = run.clock + wayOf(run.journey).minutes + 6 + 3.2;
      run.market.slots.fill(null);
      const heard: string[] = [];
      for (let i = 0; i < 300; i++) {
        const next = structuredClone(run);
        advance(next, 0.1);
        next.market.slots.fill(null);
        const state = { ...home, screen: 'day', sound: { on: true, music }, feel: {}, next: null } as const;
        heard.push(...names(cuesFor({ ...state, run }, { ...state, run: next })));
        run = next;
      }
      expect(heard.filter((id) => id === 'cuckoo')).toHaveLength(1);
      if (music) expect(heard).not.toContain('tick');
      else expect(heard.filter((id) => id === 'tick').length).toBeGreaterThan(12);
    }
  });

  it('has a horn and a hello for a dossier, over whatever else is going on, and nothing for shutting it', () => {
    for (const state of [home, { ...home, screen: 'day', run: booking() } as const]) {
      const open = { ...state, dossier: { id: 'doris', read: 0 } } as const;
      expect(cuesFor(state, open)).toEqual([{ horn: 'doris' }, { then: 0.05, who: 'doris', says: driver('doris').quote }]);
      expect(cuesFor(open, state)).toEqual([]);
    }
  });

  it('lets a driver say it themselves when something comes out, late or not', () => {
    const after = (trips: number, spare: number) => {
      const run = riding('gloria', { known: ['gloria'], trips: { gloria: trips - 1 } });
      if (run.ride) run.ride.stops = [];
      run.clock = run.journey.deadline - (run.ride?.left ?? 0) - spare;
      let was = run;
      until(run, () => {
        if (run.phase === 'ride') was = structuredClone(run);
        return run.phase === 'results';
      });
      const cues = cuesFor({ ...home, screen: 'day', run: was }, { ...home, screen: 'day', run });
      return { names: names(cues), says: cues.flatMap((cue) => ('says' in cue ? [cue.says] : [])) };
    };
    const { facts, talent } = DOSSIERS.gloria ?? {};
    const [first] = FAMILIAR.facts;
    expect(after(first, 6)).toMatchObject({ names: expect.arrayContaining(['rip']), says: [facts?.[0]?.says] });
    expect(after(first, -6)).toMatchObject({ names: expect.arrayContaining(['trombone']), says: [facts?.[0]?.says] });
    expect(after(FAMILIAR.talent, 6)).toMatchObject({ names: expect.arrayContaining(['heavens']), says: [talent?.says] });
    expect(after(FAMILIAR.talent + 1, 6).says).toEqual([]);
  });

  it('says goodbye on the way out, late or not, but not when somebody’s walking', () => {
    const { farewell } = driver('priya');
    const after = (spare: number) => {
      const run = riding('priya');
      if (run.ride) run.ride.stops = [];
      run.clock = run.journey.deadline - (run.ride?.left ?? 0) - spare;
      let was = run;
      until(run, () => {
        if (run.phase === 'ride') was = structuredClone(run);
        return run.phase === 'results';
      });
      return [was, run] as const;
    };
    const says = ([was, run]: readonly [Run, Run]) => cuesFor({ ...home, screen: 'day', run: was }, { ...home, screen: 'day', run }).flatMap((cue) => ('says' in cue ? [cue.says] : []));
    expect(farewell).toBeDefined();
    expect(says(after(6))).toEqual([farewell]);
    expect(says(after(-6))).toEqual([farewell]);
    const [was, run] = after(6);
    const last = run.results.at(-1);
    if (last) Object.assign(last, { arrivedAt: null, onTime: false, missed: 'broke' });
    expect(says([was, run])).toEqual([]);
  });

  it('dings for every level, once the bar gets there', () => {
    const one = levelCues(0, 5000);
    const dings = one.filter((cue) => 'play' in cue && cue.play === 'levelUp');
    expect(dings.length).toBeGreaterThan(1);
    for (const cue of one) {
      expect(cue.at).toBeGreaterThanOrEqual(BAR.waits);
      expect(cue.at).toBeLessThanOrEqual(BAR.waits + BAR.fills + 0.1);
    }
    expect(names(levelCues(40, 40))).toEqual([]);
  });
});

describe('music', () => {
  const tunes = { lounge: LOUNGE, late: LATE, won: WON, gotThere: GOT_THERE, ...RADIO };

  it('is played by people who finish together', () => {
    for (const [id, tune] of Object.entries(tunes)) {
      const longest = lengthOf(tune);
      for (const [i, part] of tune.parts.entries()) {
        const { steps } = readLine(part.line);
        expect(steps, `${id}, part ${i + 1}`).toBeGreaterThan(0);
        expect(longest % steps, `${id}, part ${i + 1} is ${steps} steps long, and the tune is ${longest}`).toBe(0);
      }
    }
  });

  it('hurries, panics, and then stops caring', () => {
    const run = booking();
    const at = (spare: number) => {
      run.journey.deadline = run.clock + wayOf(run.journey).minutes + 6 + spare;
      return scoreFor({ ...home, screen: 'day', run });
    };
    expect(at(14)?.tune).toBe(LOUNGE);
    expect(at(6)?.rate).toBeGreaterThan(at(14)?.rate ?? 9);
    expect(at(2.9)?.tune).toBe(LATE);
    expect(at(0.1)?.rate).toBeGreaterThan(at(2.9)?.rate ?? 9);
    expect(at(-1)?.tune).toBe(LOUNGE);
    expect(at(-1)?.rate).toBeLessThan(1);
  });

  it('doesn’t change the tune for looking at somebody, or stop it when they cancel', () => {
    const run = booking();
    const [near, far] = run.market.slots;
    if (!near || !far) throw new Error('Nobody about');
    Object.assign(near, { away: 1 });
    Object.assign(far, { away: 14 });
    const at = (spare: number, selected: number | null) => {
      run.journey.deadline = run.clock + wayOf(run.journey).minutes + 6 + spare;
      run.market.selected = selected;
      return scoreFor({ ...home, screen: 'day', run });
    };
    for (const [spare, tune] of [[6, LOUNGE], [2, LATE], [-1, LOUNGE]] as const) {
      for (const who of [null, near.key, far.key]) expect(at(spare, who)?.tune).toBe(tune);
      // It calms down a bit for somebody who's round the corner, though.
      if (spare > 0) expect(at(spare, near.key)?.rate).toBeLessThan(at(spare, null)?.rate ?? 0);
    }
    run.phase = 'cancelled';
    expect(at(6, null)?.tune).toBe(LOUNGE);
    expect(at(2, null)?.tune).toBe(LATE);
  });

  it('is in eights when you’re on hold, so one tune can take over from the other on the beat', () => {
    for (const tune of [LOUNGE, LATE, WON, GOT_THERE]) expect(lengthOf(tune) % 8).toBe(0);
  });

  it('is a march at the end of a day that got finished, and nobody else gets one', () => {
    const over = (ending: Run['ending'], misses: number) => scoreFor({ ...home, screen: 'over', finished: { run: { ...booking(), phase: 'over', ending, misses }, before: newSave() } })?.tune;
    expect(over('complete', 0)).toBe(WON);
    for (const misses of [1, 2]) expect(over('complete', misses)).toBe(GOT_THERE);
    for (const ending of ['late', 'broke'] as const) expect(over(ending, 2)).toBe(LOUNGE);
    // And it's back on hold as soon as they've put the paper down.
    expect(scoreFor({ ...home, screen: 'home', finished: null })?.tune).toBe(LOUNGE);
  });

  it('is the hold music they’ve won with', () => {
    // Which notes, and not how long for.
    const tune = (line: string) => readLine(line).notes.slice(0, 4).map(({ hz }) => Math.round(Math.max(...hz)));
    for (const { parts } of [WON, GOT_THERE]) expect(tune(parts[0]?.line ?? '')).toEqual(tune(LOUNGE.parts[0]?.line ?? ''));
  });

  it('has a radio in every car, and it stays on for an encounter', () => {
    for (const { id } of DRIVERS) expect(RADIO[id]).toBeDefined();
    const run = riding('doris');
    for (const phase of ['ride', 'encounter'] as const) expect(scoreFor({ ...home, screen: 'day', run: { ...run, phase } })).toMatchObject({ tune: RADIO.doris, loud: 1 });
    expect(scoreFor(home)?.tune).toBe(LOUNGE);
  });
});

describe('sounds', () => {
  it('all have a level. If one doesn’t, run `npm run sounds`', () => {
    expect(Object.keys(SOUNDS).filter((id) => !(id in LEVELS))).toEqual([]);
    expect(Object.keys(LEVELS).filter((id) => !(id in SOUNDS))).toEqual([]);
  });

  it('can say everything a driver says', () => {
    for (const d of DRIVERS) {
      const { facts = [], talent } = DOSSIERS[d.id] ?? {};
      const slips = [...facts, ...(talent ? [talent] : [])].map(({ says }) => says);
      const asked = (POWERS[d.id]?.moves ?? []).flatMap((id) => [MOVES[id].says, ...(MOVES[id].surprises ?? []).map(({ says }) => says)]);
      const farewell = d.farewell ? [d.farewell] : [];
      for (const line of [d.quote, d.cancelReason, ...farewell, ...d.accept, ...d.reject, ...d.idle, ...d.good, ...d.bad, ...Object.values(d.says).flat(), ...Object.values(d.saysAt ?? {}), ...slips, ...asked]) {
        expect(phones(line).length, line).toBeGreaterThan(1);
      }
    }
  });

  it('has something for every form, and for every move that isn’t for changing into one', () => {
    for (const id of Object.keys(FORMS)) expect(SOUNDS, id).toHaveProperty([`form/${id}`]);
    const silent = Object.values(MOVES).filter(({ id, form, boost }) => !form && !boost?.form && !(`move/${id}` in SOUNDS));
    expect(silent.map(({ id }) => id)).toEqual([]);
  });

  it('has something for every scene there’s an encounter for', () => {
    const all = ENCOUNTERS.flatMap(({ scene, variants = [] }) => [scene, ...variants.flatMap((variant) => variant.scene ?? [])]);
    const missing = [...new Set(all)].filter((id) => !(`scene/${id}` in SOUNDS));
    expect(missing).toEqual([]);
  });
});
