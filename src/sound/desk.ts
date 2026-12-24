import type { DriverId } from '../game/types.ts';
import { driver } from '../content/drivers.ts';
import { now, subscribe, type State } from '../ui/store.ts';
import { BOOT, opening } from './boot.ts';
import { HORNS, hums, says } from './cast.ts';
import { FORM_SOUNDS, MOVE_SOUNDS } from './changes.ts';
import { type Cue, cuesFor, isSmall, type Score, scoreFor } from './cues.ts';
import { type EffectId, EFFECTS } from './effects.ts';
import { type Kit, level, place, type Sound } from './kit.ts';
import { LEVELS } from './levels.ts';
import { play as startTune, type Playing } from './music.ts';
import { NEWS_SOUNDS, SCENE_SOUNDS, surprise } from './scenes.ts';
import { LATE, type Tune } from './tunes.ts';

/** The mixing desk. Watches the game, plays what `cues.ts` asks for, and knows when to shut up. */

interface Desk {
  ctx: AudioContext;
  /** Everything goes through here, so muting is one knob. */
  master: GainNode;
  room: Kit;
  /** Music makes way for whatever's being said over it. */
  duck: GainNode;
  opened: number;
}

interface Band {
  id: string;
  tune: Tune;
  playing: Playing;
  loud: GainNode;
  top: BiquadFilterNode;
  bottom: BiquadFilterNode;
  score: Score;
}

/** Somebody who's got the floor, and how to take it back off them. */
interface Turn {
  outs: GainNode[];
  ends: number;
}

let desk: Desk | null = null;
let band: Band | null = null;
let turn: Turn | null = null;
/** How far everybody's got with their tapes, so a radio carries on where it was. */
const places = new Map<Tune, number>();
let stuck = 0;
let buzzes: ReturnType<typeof setTimeout>[] = [];

const wanted = (): boolean => now().sound.on === true;

function open(): Desk {
  const ctx = new AudioContext({ latencyHint: 'interactive' });
  // The last thing before the speaker: catches anything that's too much, like two horns at once.
  const cap = ctx.createDynamicsCompressor();
  cap.threshold.value = -7;
  cap.knee.value = 5;
  cap.ratio.value = 14;
  cap.attack.value = 0.002;
  cap.release.value = 0.14;
  // It turns itself back up afterwards, and nobody asked it to.
  const back = ctx.createGain();
  back.gain.value = 0.64;
  cap.connect(back);
  back.connect(ctx.destination);
  const master = ctx.createGain();
  master.connect(cap);
  const room = place(ctx, master);
  const duck = level(room, 1, master);
  ctx.addEventListener('statechange', () => {
    if (ctx.state === 'running') stuck = 0;
  });
  return { ctx, master, room, duck, opened: performance.now() };
}

/**
 * Phones only let a page make noise from inside a tap, and take it away again for phone calls and
 * other tabs. So every tap checks. One that's been refused too often gets a new desk.
 */
function wake(): void {
  if (!wanted() || document.hidden) return;
  if (desk && desk.ctx.state !== 'running' && ++stuck > 3) {
    void desk.ctx.close().catch(() => {});
    desk = null;
    band = null;
    turn = null;
    stuck = 0;
  }
  if (typeof AudioContext === 'undefined') return;
  desk ??= open();
  if (desk.ctx.state !== 'running') void desk.ctx.resume().catch(() => {});
}

/** Whether anybody would hear it. A desk that's asleep would save it all up and play it at once. */
const awake = (): Desk | null => (desk && wanted() && !document.hidden && (desk.ctx.state === 'running' || performance.now() - desk.opened < 800) ? desk : null);

/* Effects */

const ofCue = (cue: Exclude<Cue, { buzz: unknown }>): { id: string; sound: Sound } => {
  if ('play' in cue) return { id: `app/${cue.play}`, sound: (k, t) => (EFFECTS[cue.play] as Sound)(k, t, cue.n) };
  if ('boot' in cue) return { id: `boot/${cue.boot}`, sound: (k, t) => (BOOT[cue.boot] as Sound)(k, t, cue.n) };
  if ('opens' in cue) return { id: 'boot/opening', sound: (k, t) => opening(k, t, cue.opens) };
  if ('scene' in cue) return SCENE_SOUNDS[cue.scene] ? { id: `scene/${cue.scene}`, sound: SCENE_SOUNDS[cue.scene] as Sound } : { id: 'scene/surprise', sound: surprise };
  if ('news' in cue) return { id: `news/${cue.news}`, sound: NEWS_SOUNDS[cue.news] };
  if ('horn' in cue) return { id: `horn/${cue.horn}`, sound: HORNS[cue.horn] };
  if ('form' in cue) return { id: `form/${cue.form}`, sound: FORM_SOUNDS[cue.form] };
  if ('move' in cue) return { id: `move/${cue.move}`, sound: MOVE_SOUNDS[cue.move] as Sound };
  if ('hums' in cue) return { id: `voice/${cue.who}`, sound: (k, t) => hums(k, t, cue.who, cue.hums) };
  return { id: `voice/${cue.who}`, sound: (k, t) => says(k, t, cue.who, cue.says) };
};

/** Takes the floor back, quickly but without a click. */
export function hush(seconds = 0.07): void {
  for (const buzz of buzzes) clearTimeout(buzz);
  buzzes = [];
  if (!desk || !turn) return;
  const t = desk.ctx.currentTime;
  const { outs } = turn;
  for (const { gain } of outs) {
    gain.cancelScheduledValues(t);
    gain.setTargetAtTime(0, t, seconds / 3);
  }
  setTimeout(() => outs.forEach((node) => node.disconnect()), seconds * 1000 + 400);
  desk.duck.gain.cancelScheduledValues(t);
  desk.duck.gain.setTargetAtTime(1, t, 0.2);
  turn = null;
}

function perform({ ctx, room, duck }: Desk, cues: readonly Cue[]): void {
  const floor = cues.some((cue) => !isSmall(cue));
  if (floor) hush();
  const out = level(room, 1, room.out);
  const hall = level(room, 1, room.hall);
  const start = ctx.currentTime + 0.02;
  let end = start;
  let last = start;
  for (const cue of cues) {
    if ('buzz' in cue) continue;
    const t = Math.max(start, cue.then === undefined ? start + (cue.at ?? 0) : end + cue.then);
    const { id, sound } = ofCue(cue);
    const loud = LEVELS[id] ?? 0.4;
    end = t + sound({ ctx, out: level(room, loud, out), hall: level(room, loud, hall) }, t);
    last = Math.max(last, end);
  }
  if (!floor) return;
  turn = { outs: [out, hall], ends: last };
  duck.gain.setTargetAtTime(0.16, start, 0.05);
  duck.gain.setTargetAtTime(1, last, 0.35);
}

/** Phones that can, and people who haven't asked for things to keep still. */
function shake(cues: readonly Cue[]): void {
  if (!('vibrate' in navigator) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const cue of cues) {
    if ('buzz' in cue) buzzes.push(setTimeout(() => navigator.vibrate(cue.buzz), (cue.at ?? 0) * 1000));
  }
}

/** Plays these, if there's any sound. Only for things the rest of the game can't see happen. */
export function play(cues: readonly Cue[]): void {
  if (cues.length === 0) return;
  const on = awake();
  if (on) perform(on, cues);
  shake(cues);
}

/** Somebody's face got tapped. */
export const ring = (id: DriverId): void => play([{ horn: id }, { then: 0.05, who: id, says: driver(id).quote }]);

/** Plays any one sound. For the soundboard. */
export function test(id: string, sound: Sound): void {
  wake();
  if (!desk) return;
  hush();
  const { ctx, room, duck } = desk;
  const out = level(room, 1, room.out);
  const hall = level(room, 1, room.hall);
  const loud = LEVELS[id] ?? 0.4;
  const start = ctx.currentTime + 0.02;
  const ends = start + sound({ ctx, out: level(room, loud, out), hall: level(room, loud, hall) }, start);
  turn = { outs: [out, hall], ends };
  duck.gain.setTargetAtTime(0, start, 0.03);
  duck.gain.setTargetAtTime(1, ends, 0.35);
}

/* Music */

function strike(): void {
  if (!band || !desk) return;
  const { tune, playing, loud } = band;
  // Panic starts from the beginning every time.
  if (tune !== LATE) places.set(tune, playing.at());
  const t = desk.ctx.currentTime;
  loud.gain.cancelScheduledValues(t);
  loud.gain.setTargetAtTime(0, t, 0.05);
  setTimeout(() => loud.disconnect(), 900);
  band = null;
}

function conduct(score: Score | null): void {
  const on = awake();
  const ask = now().sound.music ? score : null;
  if (!on || !ask) {
    strike();
    return;
  }
  const { ctx, room, duck } = on;
  const t = ctx.currentTime;
  if (band?.tune !== ask.tune) {
    strike();
    const loud = level(room, 0, duck);
    const top = ctx.createBiquadFilter();
    const bottom = ctx.createBiquadFilter();
    top.type = 'lowpass';
    bottom.type = 'highpass';
    top.frequency.value = ask.top;
    bottom.frequency.value = ask.bottom;
    top.connect(bottom);
    bottom.connect(loud);
    loud.gain.setTargetAtTime(ask.loud * (LEVELS[ask.id] ?? 0.2), t, 0.25);
    const playing = startTune({ ctx, out: top, hall: top }, ask.tune, places.get(ask.tune) ?? 0);
    band = { id: ask.id, tune: ask.tune, playing, loud, top, bottom, score: ask };
    return;
  }
  const was = band.score;
  // This runs every frame while a car's moving, so only bother the knobs when there's something to hear.
  if (Math.abs(was.top / ask.top - 1) > 0.04) band.top.frequency.setTargetAtTime(ask.top, t, 0.08);
  else ask.top = was.top;
  if (Math.abs(was.bottom - ask.bottom) > 6) band.bottom.frequency.setTargetAtTime(ask.bottom, t, 0.08);
  else ask.bottom = was.bottom;
  if (Math.abs(was.loud - ask.loud) > 0.03) band.loud.gain.setTargetAtTime(ask.loud * (LEVELS[ask.id] ?? 0.2), t, 0.1);
  else ask.loud = was.loud;
  band.score = ask;
}

/* Watching */

function changed(before: State, after: State): void {
  if (after.sound.on !== before.sound.on) {
    if (after.sound.on) {
      wake();
      if (desk) desk.master.gain.setTargetAtTime(1, desk.ctx.currentTime, 0.02);
      // So there's no doubt about it. Pressing play on the first screen has its own.
      if (before.sound.on === false) play([{ play: 'deskBell' }]);
    } else if (desk) {
      hush();
      strike();
      const { ctx, master } = desk;
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
      setTimeout(() => {
        if (!wanted()) void ctx.suspend().catch(() => {});
      }, 250);
    }
  }
  // Walking out on somebody mid-sentence.
  if (before.screen === 'day' && after.screen === 'home') hush();
  play(cuesFor(before, after));
  conduct(scoreFor(after));
}

/** Starts listening. There's no sound at all until the player has asked for some. */
export function listen(): void {
  let before = now();
  subscribe(() => {
    const after = now();
    const was = before;
    before = after;
    try {
      changed(was, after);
    } catch (error) {
      // A day shouldn't end because of a kazoo.
      console.error(error);
    }
  });
  for (const type of ['pointerup', 'touchend', 'click', 'keydown'] as const) document.addEventListener(type, wake, { capture: true, passive: true });
  document.addEventListener(
    'click',
    ({ target }) => {
      const on = target instanceof Element ? target.closest('button:not(:disabled), .way input') : null;
      if (on?.closest('.stepper, .mute')) return;
      // Nearly everything sounds the same. A button that shouldn't says so.
      if (on instanceof HTMLElement) play([{ play: (on.dataset.sound ?? 'tap') as EffectId }]);
    },
    { capture: true, passive: true },
  );
  document.addEventListener('visibilitychange', () => {
    if (!desk) return;
    if (document.hidden) void desk.ctx.suspend().catch(() => {});
    else if (wanted()) void desk.ctx.resume().catch(() => {});
  });
  setInterval(() => {
    if (awake() && band) band.playing.tick(band.score.rate);
    else if (awake()) conduct(scoreFor(now()));
  }, 60);
}
