import { about, crunch, hiss, judder, type Kit, type Knob, knocks, mouth, type Points, struck, through, tone, up, type Vowel, volume, type Wave } from './kit.ts';

/** Things several sounds need: cars, bells, crowds, water, and what breaks. */

const between = (low: number, high: number) => low + Math.random() * (high - low);

/** Hits that come faster and faster, like a coin settling on a table. */
export function settling(from: number, gap: number, ratio: number, loud: number, fade = 0.93): [number, number][] {
  const hits: [number, number][] = [];
  for (let at = from, wait = gap, hard = loud; wait > 0.018; at += wait, wait *= ratio, hard *= fade) hits.push([at, hard]);
  return hits;
}

/* Cars */

const HOOTER: Wave = [0.5, 0.8, 1, 0.9, 0.75, 0.6, 0.5, 0.4, 0.3, 0.22, 0.16, 0.1];

/** Two notes that don't quite get on. */
export function hoot(k: Kit, t: number, notes: readonly number[], seconds: number, loud: number, to?: AudioNode): void {
  const grille = through(k, t, [['highpass', 260], ['peaking', 2300, 1, 6], ['lowpass', 6500]], to);
  for (const hz of notes) {
    const bend: Points = [[0, hz * 0.94], [0.025, hz], [seconds, hz], [seconds + 0.05, hz * 0.93]];
    tone(k, t, { wave: HOOTER, hz: bend, vol: [[0.012, loud * 0.3], [seconds, loud * 0.28], [seconds + 0.05, 0]], to: grille });
  }
}

const BANGS: Wave = Array.from({ length: 40 }, (_, i) => 1 / (1 + i / 13.7));
/** Four to a turn, and no two alike. */
const TURN: Wave = [1, 0.7, 0.5, 0.9, 0.3, 0.3, 0.2, 0.5, 0.1, 0.1, 0.1, 0.3];

/**
 * Mostly air going in and out. `revs` is how fast it's firing, in Hz: 30 is waiting at the
 * lights and 200 is a mistake. `top` is how open the bonnet is.
 */
export function engine(k: Kit, t: number, { revs, vol, top = 4700, to }: { revs: Knob; vol: Points; top?: Knob; to?: AudioNode }): void {
  const seconds = vol[vol.length - 1]?.[0] ?? 0;
  const turns: Knob = typeof revs === 'number' ? revs / 4 : revs.map(([at, hz]) => [at, hz / 4] as const);
  const all = (loud: number): Points => [[0.001, loud], [seconds, loud]];
  const body = through(k, t, [['peaking', 132, 1.2, 12], ['peaking', 340, 1, 11], ['lowpass', top]], volume(k, t, vol, to));
  const block = judder(k, t, seconds, turns, 0.85, body, TURN);
  hiss(k, t, { vol: all(2), pass: [['lowpass', 5200], ['highpass', 380]], to: judder(k, t, seconds, revs, 0.95, block, [1, 0.78, 0.6]) });
  hiss(k, t, { vol: all(0.4), pass: [['lowpass', 1500]], to: body });
  tone(k, t, { wave: BANGS, hz: revs, shake: 0.3, vol: all(0.7), to: crunch(k, 1.5, block) });
}

/** Rubber, against its will. */
export function skid(k: Kit, t: number, seconds: number, loud: number, hz = 980): void {
  const vol: Points = [[0.04, loud], [seconds * 0.7, loud * 0.8], [seconds, 0]];
  const box = through(k, t, [['peaking', 1900, 1, 6], ['highpass', 500]], volume(k, t, vol));
  for (const off of [0, 0.7, 4.8]) {
    const slip: [number, number][] = [];
    for (let at = 0; at <= seconds; at += 0.022) slip.push([at, up(hz, off + between(-0.7, 0.7) - (2.5 * at) / seconds)]);
    tone(k, t, { wave: [1, 0.7, 0.5, 0.3, 0.2], hz: slip, vol: [[0.005, 0.32], [seconds, 0.32]], to: box });
  }
  hiss(k, t, { vol: [[0.005, 0.5], [seconds, 0.5]], pass: [['bandpass', hz * 1.6, 1.4]], to: box });
}

/** Nee naw nee naw, and then it's parking. */
export function siren(k: Kit, t: number, loud = 0.4): void {
  const [nee, naw] = [622, 466];
  const hz: Points = [[0, nee], [0.27, nee], [0.29, naw], [0.55, naw], [0.57, nee], [0.83, nee], [0.85, naw], [1.1, naw], [1.45, 150]];
  const roof = through(k, t, [['highpass', 300], ['peaking', 1500, 1, 8], ['lowpass', 5200]]);
  tone(k, t, { wave: [1, 0.6, 0.7, 0.35, 0.4, 0.2, 0.2, 0.1], hz, vol: [[0.02, loud], [1.1, loud], [1.45, 0]], to: roof });
}

export function door(k: Kit, t: number, loud: number): void {
  // The catch, then the door, then everything in the door.
  hiss(k, t, { vol: [[0.001, loud * 0.5], [0.02, 0]], pass: [['bandpass', 2600, 1]] });
  tone(k, t + 0.02, { wave: [1, 0.8, 0.5, 0.3, 0.15], hz: [[0, 190], [0.04, 105], [0.2, 78]], vol: [[0.003, loud], [0.22, 0]] });
  hiss(k, t + 0.02, { vol: [[0.002, loud], [0.05, loud * 0.3], [0.24, 0]], pass: [['lowpass', [[0, 2600], [0.2, 500]]], ['peaking', 340, 1, 8]] });
  for (const at of [0.075, 0.115]) struck(k, t + at, 1250, [[1, 0.16, 0.05], [1.62, 0.12, 0.03]], loud);
}

/* Bells and metal */

export function bell(k: Kit, t: number, hz: number, seconds: number, loud: number): void {
  const rings = [[0.5, 0.35, 1], [1, 0.6, 0.8], [1.19, 0.4, 0.6], [1.5, 0.25, 0.5], [2, 0.5, 0.45], [2.74, 0.25, 0.25], [4.07, 0.15, 0.12]] as const;
  for (const to of [k.out, k.hall]) struck(k, t, hz, rings.map(([times, share, long]) => [times, share, long * seconds]), loud * 0.7, to);
  hiss(k, t, { vol: [[0.001, loud * 0.25], [0.02, 0]], pass: [['bandpass', 3000, 0.8]] });
}

/** The good sort of ding. Bright, quick, and over before it's annoying. */
export function ding(k: Kit, t: number, hz: number, seconds: number, loud: number): void {
  struck(k, t, hz, [[1, 0.75, seconds], [2, 0.22, seconds * 0.6], [2.76, 0.2, seconds * 0.35], [5.4, 0.1, seconds * 0.15]], loud);
}

/** A tube, landing. Every ring is really two that don't quite agree. */
export function clang(k: Kit, t: number, hz: number, seconds: number, loud: number, to?: AudioNode): void {
  const rings = [[1, 0.2, 1], [2.76, 0.42, 0.9], [5.4, 0.5, 0.75], [8.93, 0.42, 0.55], [13.34, 0.3, 0.35], [18.6, 0.2, 0.2], [24.8, 0.12, 0.12]] as const;
  for (const off of [0.997, 1.003]) struck(k, t, hz * off, rings.map(([times, share, long]) => [times, share * 0.55, long * seconds]), loud, to);
  hiss(k, t, { vol: [[0.001, loud], [0.012, loud * 0.4], [0.09, 0]], pass: [['bandpass', 3200, 0.5]], to });
}

/** Spins, wobbles, thinks about it, falls over. */
export function hubcap(k: Kit, t: number, loud: number): number {
  const hits = settling(0, 0.17, 0.89, loud);
  for (const [at, hard] of hits) struck(k, t + at, about(690, 0.03), [[1, 0.5, 0.16], [2.31, 0.45, 0.11], [3.87, 0.3, 0.07], [5.9, 0.2, 0.04]], hard);
  return (hits[hits.length - 1]?.[0] ?? 0) + 0.2;
}

export function glass(k: Kit, t: number, loud: number): void {
  hiss(k, t, { vol: [[0.002, loud * 0.8], [0.22, 0]], pass: [['highpass', 3200]] });
  for (let i = 0; i < 16; i++) struck(k, t + between(0, 1) ** 2 * 0.5, between(2400, 7200), [[1, 0.24, between(0.04, 0.2)], [1.51, 0.12, 0.05]], loud);
}

export function coins(k: Kit, t: number, many: number, over: number, loud: number): void {
  for (let i = 0; i < many; i++) struck(k, t + between(0, over), between(3300, 5600), [[1, 0.3, between(0.08, 0.25)], [1.52, 0.2, 0.09], [2.6, 0.1, 0.05]], loud);
}

export function shutter(k: Kit, t: number, loud: number): void {
  hiss(k, t, { vol: knocks([[0, loud], [0.045, loud * 0.35], [0.075, loud * 0.8]], 0.022), pass: [['bandpass', 3400, 0.9]] });
  struck(k, t, 1500, [[1, 0.25, 0.02]], loud);
}

/* People */

/** Several throats at once. `slide` is semitones up or down over the whole thing. */
export function crowd(
  k: Kit,
  t: number,
  { seconds, loud, says, hz = 230, spread = 9, slide = 0, many = 8, breath = 0.35, size = 0.95, late = 0.12 }: { seconds: number; loud: number; says: readonly Vowel[]; hz?: number; spread?: number; slide?: number; many?: number; breath?: number; size?: number; late?: number },
): void {
  for (let i = 0; i < many; i++) {
    const from = up(hz, (i / Math.max(1, many - 1) - 0.5) * spread + between(-0.6, 0.6));
    const long = seconds * between(0.8, 1);
    mouth(k, t + between(0, late), {
      hz: [[0, up(from, -2)], [0.09, from], [long * 0.6, up(from, slide * 0.4)], [long, up(from, slide)]],
      wobble: [between(4, 7), 0.35],
      vol: [[0.07, (loud * 1.5) / many], [long * 0.65, (loud * 1.2) / many], [long, 0]],
      says: says.map((vowel, n) => [(n / says.length) * long * 0.8, vowel] as const),
      size: size * between(0.88, 1.1),
      breath,
    });
  }
}

/** Two hands, each. */
export function applause(k: Kit, t: number, people: number, seconds: number, loud: number): void {
  for (let i = 0; i < people; i++) {
    const gap = 0.266 * between(0.85, 1.15);
    const hits: [number, number][] = [];
    for (let at = between(0.02, gap); at < seconds; at += gap * between(0.83, 1.17)) hits.push([at, loud * between(0.5, 1) * Math.min(1, (seconds - at) * 3)]);
    hiss(k, t, { vol: knocks(hits, 0.033), pass: [['peaking', between(660, 2890), 0.5, 16], ['highpass', 506], ['lowpass', 4360]] });
  }
}

/* Wet things */

export function splash(k: Kit, t: number, loud: number, seconds = 0.8): void {
  hiss(k, t, { vol: [[0.012, loud], [0.12, loud * 0.5], [seconds, 0]], pass: [['bandpass', [[0, 700], [0.09, 2600], [seconds, 1100]], 0.6]] });
  tone(k, t, { hz: [[0, 300], [0.07, 130], [0.18, 380]], vol: [[0.01, loud * 0.5], [0.22, 0]] });
}

export function bubbles(k: Kit, t: number, many: number, over: number, loud: number, hz = 420): void {
  for (let i = 0; i < many; i++) {
    const from = hz * between(0.7, 1.8);
    tone(k, t + (i / many) * over + between(0, over / many), { hz: [[0, from], [0.05, from * 1.9]], vol: [[0.006, loud * between(0.4, 1)], [0.055, 0]] });
  }
}

/** Soup, being enjoyed. */
export function slurp(k: Kit, t: number, seconds: number, loud: number): void {
  const flutter = judder(k, t, seconds, [[0, 24], [seconds, 46]], 0.85);
  hiss(k, t, { vol: [[seconds * 0.2, loud * 0.6], [seconds * 0.9, loud], [seconds, 0]], pass: [['bandpass', [[0, 700], [seconds, 2500]], 2.2], ['peaking', 1500, 2, 8]], to: flutter });
  tone(k, t, { wave: [1, 0.4, 0.2], hz: [[0, 180], [seconds, 420]], vol: [[seconds * 0.4, loud * 0.25], [seconds, 0]], to: flutter });
}

/** Lips. */
export function raspberry(k: Kit, t: number, seconds: number, loud: number, hz = 88): void {
  const wander: [number, number][] = [];
  for (let at = 0; at < seconds; at += 0.035) wander.push([at, hz * between(0.75, 1.35) * (1 - (0.35 * at) / seconds)]);
  const vol: Points = [[0.02, loud], [seconds * 0.35, loud * 0.65], [seconds * 0.5, loud * 0.95], [seconds * 0.85, loud * 0.6], [seconds, 0]];
  const cheeks = through(k, t, [['bandpass', [[0, 420], [seconds * 0.5, 620], [seconds, 330]], 0.9], ['peaking', 1300, 1.5, 9]], volume(k, t, vol));
  tone(k, t, { wave: 'sawtooth', hz: wander, vol: [[0, 1.6], [seconds, 1.6]], to: crunch(k, 3, cheeks) });
}

/* Whooshes and thuds */

export function thud(k: Kit, t: number, loud: number, hz = 90): void {
  tone(k, t, { wave: [1, 0.7, 0.4, 0.2, 0.1], hz: [[0, hz * 2.6], [0.04, hz * 1.2], [0.2, hz * 0.8]], vol: [[0.002, loud], [0.24, 0]] });
  hiss(k, t, { vol: [[0.001, loud * 0.6], [0.05, 0]], pass: [['lowpass', 1800]] });
}

export function whoosh(k: Kit, t: number, seconds: number, loud: number, from = 500, to = 2600): void {
  hiss(k, t, { vol: [[seconds * 0.55, loud], [seconds, 0]], pass: [['bandpass', [[0, from], [seconds * 0.6, to], [seconds, from]], 1.4]] });
}

/* Birds */

export function coo(k: Kit, t: number, hz: number, loud: number): void {
  for (const [at, seconds, up] of [[0, 0.16, 1], [0.2, 0.42, 1.16], [0.68, 0.2, 0.94]] as const) mouth(k, t + at, { hz: [[0, hz * up * 0.9], [seconds * 0.4, hz * up], [seconds, hz * up * 0.88]], wobble: [19, 0.9], vol: [[0.03, loud], [seconds * 0.7, loud * 0.8], [seconds, 0]], says: [[0, 'u'], [seconds, 'o']], size: 0.7, breath: 0.25 });
}

export function quack(k: Kit, t: number, hz: number, loud: number): void {
  mouth(k, t, { hz: [[0, hz * 0.9], [0.04, hz], [0.17, hz * 0.8]], vol: [[0.01, loud], [0.1, loud * 0.7], [0.17, 0]], says: [[0, 'a'], [0.17, 'e']], size: 0.62, breath: 0.45, shake: 1.6, wave: Array.from({ length: 24 }, (_, i) => 1 / (i + 1) ** 0.4) });
}
