import { brass, pitch, tuba } from './band.ts';
import { foghorn } from './eldritch.ts';
import { stamp } from './future.ts';
import { about, hiss, type Kit, knocks, type Sound, struck, tone } from './kit.ts';
import { bubbles, clang, ding, door, engine, thud, whoosh } from './props.ts';

/**
 * Inspector Yesterday. You always hear the same thing first, which is his clockwork: tick, tock, tock, tick. The
 * second half's the first half backwards. Then there's whatever he's come in, and he stamps something.
 */
function clockwork(k: Kit, t: number, loud = 1): number {
  const gap = 0.15;
  for (const [i, high] of [1, 0, 0, 1].entries()) {
    struck(k, t + i * gap, high ? 1960 : 1320, [[1, 0.5, 0.05], [1.8, 0.35, 0.03], [3.1, 0.2, 0.02]], loud);
    struck(k, t + i * gap, 380, [[1, 0.35, 0.05]], loud);
  }
  return 4 * gap;
}

/** Two notes on a horn that's asked for permission. */
const parp = (k: Kit, t: number, loud: number) => {
  brass(k, t, pitch('Bb3'), 0.16, loud);
  brass(k, t + 0.2, pitch('E3'), 0.34, loud);
};

/** He's behind you. For the front door, and for the mirror. */
export const pursued: Sound = (k, t) => {
  const at = clockwork(k, t, 0.7);
  parp(k, t + at + 0.05, 0.6);
  return at + 0.7;
};

/** A drawer that's been open since the depot, and shuts when he brakes. */
const inspectorCabinet: Sound = (k, t) => {
  clockwork(k, t);
  engine(k, t + 0.35, { revs: [[0, 96], [0.5, 70], [0.8, 34]], vol: [[0.05, 0.4], [0.6, 0.35], [0.8, 0]] });
  parp(k, t + 0.62, 0.55);
  hiss(k, t + 1.2, { vol: knocks(Array.from({ length: 12 }, (_, i) => [i * 0.022, 0.4 + i * 0.05] as const), 0.016), pass: [['bandpass', 2100, 1.2]] });
  clang(k, t + 1.48, 330, 0.5, 0.55);
  door(k, t + 1.48, 0.8);
  stamp(k, t + 1.86, 1);
  return 2.15;
};

/** Two very large sensible shoes, and somebody's number coming up. It isn't yours. */
const inspectorOffice: Sound = (k, t) => {
  clockwork(k, t);
  for (const [at, loud] of [[0.5, 0.75], [0.98, 1]] as const) {
    thud(k, t + at, loud, 74);
    clang(k, t + at + 0.02, 190, 0.35, loud * 0.35);
    tone(k, t + at - 0.2, { wave: [1, 0.35, 0.5, 0.2], hz: [[0, 210], [0.18, 330]], vol: [[0.02, 0.22], [0.16, 0.18], [0.19, 0]] });
  }
  hiss(k, t + 1.14, { vol: [[0.02, 0.5], [0.34, 0]], pass: [['highpass', 1500]] });
  ding(k, t + 1.42, pitch('E6'), 0.5, 0.45);
  ding(k, t + 1.6, pitch('C6'), 0.7, 0.45);
  stamp(k, t + 1.98, 1);
  return 2.3;
};

/** Brass wings, a landing, and a very deep breath with a lot of paper in it. */
const inspectorDragon: Sound = (k, t) => {
  clockwork(k, t);
  for (const at of [0.32, 0.62, 0.92]) {
    whoosh(k, t + at, 0.28, 0.75, 240, 1100);
    struck(k, t + at + 0.14, about(520, 0.04), [[1, 0.3, 0.2], [2.76, 0.2, 0.12], [5.4, 0.12, 0.08]], 0.7);
  }
  thud(k, t + 1.22, 1, 70);
  clang(k, t + 1.23, 240, 0.7, 0.45);
  tuba(k, t + 1.4, pitch('A1'), 0.5, 0.5);
  hiss(k, t + 1.45, { vol: knocks(Array.from({ length: 20 }, (_, i) => [i * 0.024, 0.8 - i * 0.02] as const), 0.02), pass: [['highpass', 1700]] });
  stamp(k, t + 2.02, 1);
  return 2.35;
};

/** It finds you, once, politely. Then a foghorn with a hand over it, and the hatch. */
const inspectorSuit: Sound = (k, t) => {
  clockwork(k, t);
  for (const to of [k.out, k.hall]) tone(k, t + 0.62, { wave: [1, 0.12], hz: [[0, 1480], [0.5, 1440]], vol: [[0.006, 0.4], [0.6, 0]], to });
  bubbles(k, t + 0.75, 9, 0.7, 0.5, 300);
  foghorn(k, t + 0.95, 131, 0.5, 0.75);
  clang(k, t + 1.56, 210, 0.45, 0.45);
  door(k, t + 1.57, 0.7);
  stamp(k, t + 1.98, 1);
  return 2.3;
};

export const INSPECTOR_SOUNDS = { inspectorCabinet, inspectorOffice, inspectorDragon, inspectorSuit };
