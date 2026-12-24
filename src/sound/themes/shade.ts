import type { CityId } from '../../game/types.ts';
import { INSPECTOR_THEME } from './inspector.ts';
import { type Instrument, ORCHESTRA } from './orchestra.ts';
import { type Arrangement, type Event, type Part, players, type Playing, readSection } from './theme.ts';
import { VOLUMES } from './volumes.ts';
import { shift } from './write.ts';

/**
 * Plays the inspector's music along with a driver's. There are more than fifty of theirs, in every key and at every
 * speed, so his is fitted to whichever it's under: in their time, in their bars, and in a key it won't fight with.
 */

/** How he's getting on. */
export interface Near {
  /** 0 when he's as far behind as he gets, and 1 when he's caught up. */
  close: number;
  /** He's got them, and he's talking. */
  stopped: boolean;
  loud: number;
}

/** What a step of his would take if it was up to him, in seconds. */
const STEP = 0.135;
/** Steps in one go at the tune. */
const TUNE = 24;
/** The key it's written in. */
const D = 2;

/* Fitting in */

/** How his steps go into theirs: how many of theirs one of his takes, and how many of his there are to a bar and to one go at the tune. */
export function fitTo({ step, bar, beat }: Arrangement): { per: number; bar: number; round: number } {
  // Threes go into three, and everything else goes into two.
  const shares = beat % 3 === 0 ? [1 / 6, 1 / 3, 2 / 3, 1] : [1 / 16, 1 / 8, 1 / 4, 1 / 2, 1];
  const off = (share: number) => Math.abs(Math.log((share * beat * step) / STEP));
  const per = beat * shares.reduce((best, share) => (off(share) < off(best) ? share : best));
  const mine = bar / per;
  // It waits for their bar to come round, unless that's a long way off.
  const round = Number.isInteger(mine) ? Math.ceil(TUNE / mine) * mine : 0;
  return round > 0 && round <= 40 ? { per, bar: mine, round } : { per, bar: 8, round: 32 };
}

interface Layer {
  /** What starts on each step. */
  steps: Event[][];
}

/** Writes it all out, in this key and with this long for each go at the tune. */
export function layOut(parts: readonly Part[], key: number, round: number): Layer {
  const up = ((key - D + 5 + 12) % 12) - 5;
  const goes = parts.map((part) => {
    const line = 'drum' in ORCHESTRA[part.by] ? part.line : shift(part.line, up);
    return { part, lines: line.includes('|') ? line.split('|').filter((go) => go.trim()) : [line], whole: line.includes('|') };
  });
  const rounds = Math.max(...goes.map(({ lines }) => lines.length));
  const steps: Event[][] = Array.from({ length: rounds * round }, () => []);
  for (const { part, lines, whole } of goes) {
    for (let go = 0; go < rounds; go++) {
      const { events, steps: long } = readSection([{ ...part, line: lines[go % lines.length] as string }]);
      for (let first = 0; first < (whole ? 1 : round); first += long) {
        for (const event of events) if (first + event.at < round) steps[go * round + first + event.at]?.push({ ...event, part });
      }
    }
  }
  return { steps };
}

/** Their first quarter of a minute, which is all anybody gets of it before he turns up. */
const LISTENS = 15;

interface Held {
  from: number;
  to: number;
  /** 0 is C, and 11 is B. */
  note: number;
}

const heldBy = ({ part, hz, steps }: Event, from: number, long = steps): Held[] =>
  'drum' in ORCHESTRA[part.by] ? [] : hz.map((value) => ({ from, to: from + long, note: ((Math.round(69 + 12 * Math.log2(value / 440)) % 12) + 12) % 12 }));

/**
 * How much of his tune would grate on theirs in this key, 0 to 1: how long he spends a semitone away from something
 * they're holding. Playing the same note as them counts for him a bit.
 */
export function grates(music: Arrangement, behind: readonly Part[], keys: readonly number[]): number[] {
  const { per, round } = fitTo(music);
  const [open, body] = [readSection(music.open), readSection(music.body)];
  const last = LISTENS / music.step;
  /** When each of the twelve is sounding. */
  const theirs = Array.from({ length: 12 }, (): Held[] => []);
  for (const it of [...open.events.flatMap((event) => heldBy(event, event.at)), ...body.events.flatMap((event) => heldBy(event, open.steps + event.at))]) if (it.from < last) theirs[it.note]?.push(it);
  const both = (note: number, from: number, to: number): number => {
    let most = 0;
    for (const it of theirs[(note + 12) % 12] ?? []) most = Math.max(most, Math.min(to, it.to) - Math.max(from, it.from));
    return most;
  };
  return keys.map((key) => {
    const { steps } = layOut(behind, key, round);
    let all = 0;
    let bad = 0;
    for (let n = 0, at = open.steps % music.bar; at < last; n++, at += per) {
      for (const event of steps[n % steps.length] ?? []) {
        for (const { from, to, note } of heldBy(event, at, event.steps * per)) {
          all += to - from;
          bad += Math.max(both(note + 1, from, to), both(note - 1, from, to)) - 0.2 * both(note, from, to);
        }
      }
    }
    return all ? bad / all : 0;
  });
}

const KEYS = Array.from({ length: 12 }, (_, key) => key);
const keys = new WeakMap<Arrangement, number>();

/** Which minor key to play in, counting up from C. For somebody cheerful it's usually the one next door to theirs. */
export function keyFor(music: Arrangement, behind: readonly Part[]): number {
  const found = keys.get(music);
  if (found !== undefined) return found;
  const costs = grates(music, behind, KEYS);
  const key = costs.indexOf(Math.min(...costs));
  keys.set(music, key);
  return key;
}

/** The name of everything it's going to want worked out, in the order it'll want it. */
export function wantsFor(city: CityId, music: Arrangement): string[] {
  const { behind, closing, stopped } = INSPECTOR_THEME.cities[city];
  const names = new Set<string>();
  const key = keyFor(music, behind);
  for (const parts of [behind, closing, stopped]) {
    for (const { part, hz } of layOut(parts, key, fitTo(music).round).steps.flat()) {
      for (const note of hz) for (const which of (ORCHESTRA[part.by] as Instrument).needs(note)) names.add(`${part.by} ${which}`);
    }
  }
  return [...names];
}

/* Playing it */

const AHEAD = 0.32;
/** How loud he is next to somebody's own band: on the way, and once he's there. */
export const LOUD = { behind: 0.62, stopped: 0.7 };
/** The bassoon, or whoever it is, waits until he's this close. */
const CLOSING = 0.25;

/** Seconds, or most of them, that it takes to creep in, to take over and to go away again. */
const CREEPS = 1.1;
const LANDS = 0.3;
const GOES = 0.75;

export interface Shading {
  /** Call it often, after theirs. Nothing means that he's gone. */
  tick(near: Near | undefined): void;
}

/** `theirs` is what it's going along with. */
export function shade(ctx: BaseAudioContext, to: AudioNode, city: CityId, music: Arrangement, theirs: Pick<Playing, 'clock' | 'walls'>): Shading {
  const out = ctx.createGain();
  out.gain.value = 0;
  out.connect(to);
  // He's behind a door, and then he isn't.
  const door = ctx.createBiquadFilter();
  door.type = 'lowpass';
  // It's always on the move, and working it out for every single sample is what a phone would notice.
  door.frequency.automationRate = 'k-rate';
  door.connect(out);
  // They're in the same room, until he's stopped them. Then theirs is turned right down, and so's the echo, and he's
  // very close.
  const send = ctx.createGain();
  send.gain.value = 0;
  send.connect(theirs.walls);
  const play = players(ctx, door, send);

  const { per, bar, round } = fitTo(music);
  const { behind, closing, stopped } = INSPECTOR_THEME.cities[city];
  const key = keyFor(music, behind);
  const layers = { behind: layOut(behind, key, round), closing: layOut(closing, key, round), stopped: layOut(stopped, key, round) };
  const volume = { behind: VOLUMES[`inspector-behind/${city}`] ?? 1, stopped: VOLUMES[`inspector/${city}`] ?? 1 };
  const { swing = 0 } = music;

  /** When their step's played, for one that can be partway between two of them. The odd ones are late. */
  const timeOf = (at: number): number => {
    const { began, step } = theirs.clock();
    const into = ((at % 2) + 2) % 2;
    return began + (at - into + (into < 1 ? into * (1 + swing) : 1 + swing + (into - 1) * (1 - swing))) * step;
  };

  // Their first bar might be a short one, on the way in to the next.
  const pickup = readSection(music.open).steps % music.bar;
  let has: 'behind' | 'stopped' = 'behind';
  let step = 0;
  /** Which of their steps the next of his is on, from wherever they're counting now. */
  let at = pickup;
  let counting = theirs.clock();
  let going = false;
  let close = 0;
  let set = { loud: 0, top: 0 };
  let left = 0;

  return {
    tick(near) {
      const t = ctx.currentTime;
      const { began, step: long } = theirs.clock();
      // They've gone round again, or changed speed for the end.
      if (began !== counting.began) {
        at = Math.round((counting.began + at * counting.step - began) / long / per) * per;
        counting = { began, step: long };
      }
      if (near) close = near.close;
      if (near && !going) {
        going = true;
        // Behind already, because they've only just started or because somebody's come back to the game.
        while (timeOf(at) < t) at += bar * per;
        step = 0;
        has = near.stopped ? 'stopped' : 'behind';
      }
      if (!going) return;
      const loud = near ? near.loud * LOUD[near.stopped ? 'stopped' : 'behind'] * volume[near.stopped ? 'stopped' : 'behind'] * (near.stopped ? 1 : 0.4 + 0.6 * near.close) : 0;
      const top = near ? (near.stopped ? 12000 : 700 * 12 ** near.close) : set.top;
      if (Math.abs(loud - set.loud) > 0.03 * Math.max(0.2, set.loud) || (loud === 0 && set.loud > 0)) {
        for (const { gain } of [out, send]) gain.setTargetAtTime(loud, t, near ? (near.stopped ? LANDS : CREEPS) : GOES);
        if (loud === 0) left = t;
        set.loud = loud;
      }
      if (Math.abs(top / (set.top || 1) - 1) > 0.05) {
        if (set.top) door.frequency.setTargetAtTime(top, t, 0.4);
        else door.frequency.value = top;
        set.top = top;
      }
      // Nobody can hear him any more.
      if (!near && t > left + GOES * 5) {
        going = false;
        set = { loud: 0, top: 0 };
        return;
      }
      while (timeOf(at) < t + AHEAD) {
        // He waits for the bar, even to arrest somebody.
        if (near?.stopped && has === 'behind' && step % bar === 0) {
          has = 'stopped';
          step = 0;
        }
        const due = timeOf(at);
        const now = has === 'stopped' ? [layers.stopped] : [layers.behind, layers.closing];
        now.forEach(({ steps }, i) => {
          const much = i === 0 ? 1 : Math.max(0, (close - CLOSING) / (1 - CLOSING));
          if (much > 0.05 && due > t - 0.05) for (const event of steps[step % steps.length] ?? []) play({ ...event, loud: event.loud * much }, due, per * long);
        });
        step += 1;
        at += per;
      }
    },
  };
}
