import type { RED_LIGHT } from '../cues.ts';
import { type Arrangement, type Part, players, type Playing, readSection, timeOf } from './theme.ts';

/**
 * Drums over a driver's own tune, for as long as the lights are red. They keep the tune's time and don't touch
 * anything else about it. Two steps of theirs to one of the tune's, and a bar of theirs is one of the tune's.
 */
export interface Rage {
  /** From when it goes dark. The first of them is whoever comes in with a bang. */
  dark: readonly [Part, ...Part[]];
  /** And from when it's about to change. */
  amber: readonly Part[];
}

export interface Drumming {
  /** Call it often, after theirs. */
  tick(): void;
  /** There's something in the road. */
  stop(): void;
}

const PER = 0.5;
const AHEAD = 0.32;
/** How loud it is before the amber comes on, next to how loud it gets. */
const HOLDS = 0.62;

export function drum(ctx: BaseAudioContext, to: AudioNode, { dark, amber }: Rage, { swing = 0 }: Pick<Arrangement, 'swing'>, theirs: Pick<Playing, 'clock' | 'walls'>, light: Pick<typeof RED_LIGHT, 'starts' | 'amber' | 'fades' | 'lasts'>, loud: number): Drumming {
  const starts = ctx.currentTime + light.starts;
  const ends = starts + light.lasts;
  const out = ctx.createGain();
  const { gain } = out;
  gain.setValueAtTime(loud * HOLDS, ctx.currentTime);
  gain.setValueAtTime(loud * HOLDS, starts);
  gain.linearRampToValueAtTime(loud, starts + light.amber);
  gain.setValueAtTime(loud, starts + light.fades);
  gain.linearRampToValueAtTime(0, ends);
  out.connect(to);
  const play = players(ctx, out, theirs.walls);
  const layers = [
    { from: starts, ...readSection(dark) },
    { from: starts + light.amber, ...readSection(amber) },
  ];

  let counting = theirs.clock();
  /** Which of their steps the next of these is on. */
  let at = Math.ceil((starts - counting.began) / counting.step / PER) * PER;
  while (timeOf(counting, swing, at) < starts) at += PER;
  let first = true;
  let over = false;

  return {
    tick() {
      if (over) return;
      const { began, step } = theirs.clock();
      // They've gone round again, or changed speed for the end.
      if (began !== counting.began) at = Math.round((counting.began + at * counting.step - began) / step / PER) * PER;
      counting = { began, step };
      for (let due = timeOf(counting, swing, at); due < ctx.currentTime + AHEAD; due = timeOf(counting, swing, (at += PER))) {
        if (due > ends) {
          over = true;
          return;
        }
        for (const { from, events, steps } of layers) {
          const now = (((at / PER) % steps) + steps) % steps;
          if (due >= from - 0.01) for (const event of events) if (event.at === now && !(first && event.part === dark[0])) play(event, due, PER * step);
        }
        // Wherever they've got to in the bar.
        if (first) play({ at: 0, steps: 1, loud: 1.2, hz: [220], part: dark[0] }, due, PER * step);
        first = false;
      }
    },
    stop() {
      over = true;
      gain.cancelScheduledValues(ctx.currentTime);
      gain.setTargetAtTime(0, ctx.currentTime, 0.06);
    },
  };
}
