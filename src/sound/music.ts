import { readLine } from './band.ts';
import { type Kit, type Sound, up } from './kit.ts';
import type { Part, Tune } from './tunes.ts';

/** Plays tunes, a fifth of a second ahead of itself, so it can be hurried or stopped at any time. */

interface Hit {
  part: Part;
  steps: number;
  loud: number;
  hz: readonly number[];
}

/** What happens on each step of each part. Parts loop by themselves, so they needn't be the same length. */
interface Sheet {
  steps: Hit[][];
}

const sheets = new WeakMap<Tune, Sheet[]>();

function read(tune: Tune): Sheet[] {
  const done = sheets.get(tune);
  if (done) return done;
  const made = tune.parts.map((part) => {
    const { notes, steps } = readLine(part.line);
    const sheet: Sheet = { steps: Array.from({ length: steps }, () => []) };
    for (const { at, ...note } of notes) sheet.steps[at]?.push({ part, ...note });
    return sheet;
  });
  sheets.set(tune, made);
  return made;
}

/** How many steps before it comes round again. */
export const lengthOf = (tune: Tune): number => Math.max(...read(tune).map(({ steps }) => steps.length));

const stepAt = (tune: Tune, step: number, rate: number): number => tune.step / (rate * Math.max(0.25, tune.pace?.(step) ?? 1));

/** Everybody plays their bit of one step. */
function playStep(k: Kit, tune: Tune, t: number, step: number, rate: number): void {
  const long = stepAt(tune, step, rate);
  const late = step % 2 ? (tune.swing ?? 0) * long : 0;
  const off = tune.bend?.(step) ?? 0;
  for (const { steps } of read(tune)) {
    for (const { part, hz, steps: held, loud } of steps[step % steps.length] ?? []) {
      for (const note of hz) part.player(k, t + late, up(note, off), held * long * 0.94, part.loud * loud);
    }
  }
}

/** The start of a tune as if it were a sound, for the soundboard and for checking. */
export const taster =
  (tune: Tune, seconds: number, rate = 1): Sound =>
  (k, t) => {
    let at = 0;
    for (let step = 0; at < seconds; step++) {
      playStep(k, tune, t + at, step, rate);
      at += stepAt(tune, step, rate);
    }
    return at;
  };

export interface Playing {
  /** Call it often. It writes the next bit of the future, or as many seconds of it as it's asked for. */
  tick(rate: number, ahead?: number): void;
  /** When the next bar starts, if it's got as far as the end of this one. Only for tunes that go in eights. */
  bar(): number | null;
  /** Which step it's got to, to pick up from later. */
  at(): number;
}

const AHEAD = 0.22;
/** Steps to a bar, in both of the app's own tunes. */
const BAR = 8;

export function play(k: Kit, tune: Tune, from = 0, start = k.ctx.currentTime + 0.06): Playing {
  let step = from;
  let next = start;
  return {
    tick(rate, ahead = AHEAD) {
      const now = k.ctx.currentTime;
      // Woken up after a sleep: carry on from here, and don't play what was missed all at once.
      if (next < now - 0.1) next = now + 0.05;
      while (next < now + ahead) {
        playStep(k, tune, next, step, rate);
        next += stepAt(tune, step, rate);
        step += 1;
      }
    },
    bar: () => (step % BAR === 0 ? next : null),
    at: () => step % lengthOf(tune),
  };
}
