import type { CityId, DriverId, SongId } from '../game/types.ts';
import { now, subscribe, type State } from '../ui/store.ts';
import { BOOT, opening } from './boot.ts';
import { HORNS, hums, says } from './cast.ts';
import { FORM_SOUNDS, MOVE_SOUNDS } from './changes.ts';
import { type Cue, cuesFor, isSmall, RED_LIGHT, type Score, scoreFor, startsRedLight, type Theming } from './cues.ts';
import { type EffectId, EFFECTS } from './effects.ts';
import { type Kit, level, place, type Sound } from './kit.ts';
import { LEVELS } from './levels.ts';
import { GOT_THERE, WON } from './march.ts';
import { play as startTune } from './music.ts';
import { NEWS_SOUNDS } from './news.ts';
import { SCENE_SOUNDS, surprise } from './scenes.ts';
import { SONG_SOUNDS, WHOLE_SONGS } from './singing.ts';
import type { Band as Theirs } from './themes/pit.ts';
import type { Drumming } from './themes/rage.ts';
import type { Shading } from './themes/shade.ts';
import type { Playing } from './themes/theme.ts';
import { LATE, LOUNGE, type Tune } from './tunes.ts';

/** The mixing desk. Watches the game, plays what `cues.ts` asks for, and knows when to shut up. */

interface Desk {
  ctx: AudioContext;
  /** The last thing before the speaker. */
  last: AudioNode;
  /** Everything goes through here, so muting is one knob. */
  master: GainNode;
  /** Where all the noises are made. The music doesn't come through it. */
  room: Kit;
  /** Music makes way for whatever's being said over it. A driver's own doesn't go as far away as the radio does. */
  duck: GainNode;
  under: GainNode;
  opened: number;
}

/** How loud, and the highest and lowest it lets through, in Hz. */
interface Knobs {
  loud: number;
  top: number;
  bottom: number;
}

/** In seconds. */
interface Exit {
  rings: number;
  fades: number;
}

interface Band {
  /** A tune, or a driver's own band. */
  what: Tune | Theirs;
  /** Writes the next bit of it. */
  tick(score: Score): void;
  /** When it could hand over to another tune without missing a beat. Not yet, if it's null. */
  bar(): number | null;
  /** Says how it'd like to go: how long it's left alone for, and then how quickly it fades. That's quicker if somebody else is coming on. */
  leave(next?: Tune | Theirs, beat?: number): Exit;
  /** The lights have gone red, or it's over. */
  rage?(on: boolean): void;
  score: Score;
  set: Knobs;
  loud: GainNode;
  top: BiquadFilterNode;
  bottom: BiquadFilterNode;
}

/** Whoever's driving next, and their band once it's ready. It's null if they haven't got one. */
interface Seat {
  who: Theming['who'];
  city: Theming['city'];
  /** With the inspector's band behind them. */
  followed: boolean;
  band?: Theirs | null;
}

/** Somebody who's got the floor, and how to take it back off them. */
interface Turn {
  outs: GainNode[];
  ends: number;
}

/** Somebody singing. It has nothing to do with whoever's got the floor, so that the end of a ride doesn't cut it short. */
interface Encore extends Turn {
  by: DriverId;
  starts: number;
  /** What they're singing now, and then whatever's waiting for them to finish it. */
  songs: Singing[];
}

/** For anything that keeps time with it: which one it is, and when it starts and ends, going by `performance.now()`. */
export interface Singing {
  song: SongId;
  starts: number;
  ends: number;
}

/** Somebody's music that's being played because somebody asked for it, and how far it's got. */
export interface Request {
  who: DriverId;
  city: CityId;
  /** They're tuning up, or this is them, or they never turned up. */
  is: 'tuning' | 'playing' | 'missing';
  /** Who's in the band, and seconds from start to finish. */
  how?: string;
  long?: number;
}

/** The same, with the band. */
interface Turntable {
  shown: Request;
  playing?: Playing;
  out?: GainNode;
  ends: number;
}

let desk: Desk | null = null;
let band: Band | null = null;
let turntable: Turntable | null = null;
let turn: Turn | null = null;
let encore: Encore | null = null;
const audience = new Set<() => void>();
/** Whether another tune's waiting for this one to get to the end of its bar. */
let waiting = false;
let seat: Seat | null = null;
/** When the stage is clear, after somebody's last note. */
let clear = 0;
/** How far everybody's got with their tapes, so a radio carries on where it was. */
const places = new Map<Tune, number>();
let stuck = 0;
let buzzes: ReturnType<typeof setTimeout>[] = [];

/** Whether there's something on the turntable, or about to be. */
const spinning = (): boolean => turntable !== null && turntable.shown.is !== 'missing';
/** Somebody who's asked for some music wants to hear it, whether or not they've got the sound on. */
const wanted = (): boolean => now().sound.on === true || spinning();

/** Catches anything that's over this many decibels. It turns itself back up afterwards, which nobody asked for, so `back` undoes that. */
function limit(ctx: AudioContext, to: AudioNode, { over, knee, ratio, back }: { over: number; knee: number; ratio: number; back: number }): AudioNode {
  const cap = ctx.createDynamicsCompressor();
  cap.threshold.value = over;
  cap.knee.value = knee;
  cap.ratio.value = ratio;
  cap.attack.value = 0.002;
  cap.release.value = 0.14;
  const out = ctx.createGain();
  out.gain.value = back;
  cap.connect(out);
  out.connect(to);
  return cap;
}

function open(): Desk {
  // Any quicker than this and a phone can't keep up, and there are gaps in it.
  const ctx = new AudioContext({ latencyHint: 'balanced' });
  const last = limit(ctx, ctx.destination, { over: -2, knee: 2, ratio: 20, back: 0.91 });
  const master = ctx.createGain();
  if (now().sound.on !== true) master.gain.value = 0;
  master.connect(last);
  // Two horns at once are too much. This is only for them, because it used to turn the music down with them.
  const room = place(ctx, limit(ctx, master, { over: -7, knee: 5, ratio: 14, back: 0.64 }));
  const duck = level(room, 1, master);
  const under = level(room, 1, master);
  ctx.addEventListener('statechange', () => {
    if (ctx.state === 'running') stuck = 0;
  });
  return { ctx, last, master, room, duck, under, opened: performance.now() };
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
    bow();
    if (turntable?.out) {
      turntable = null;
      passOn();
    }
    stuck = 0;
  }
  if (typeof AudioContext === 'undefined') return;
  desk ??= open();
  if (desk.ctx.state !== 'running') void desk.ctx.resume().catch(() => {});
}

/** Whether anybody would hear it. A desk that's asleep would save it all up and play it at once. */
const awake = (): Desk | null => (desk && wanted() && !document.hidden && (desk.ctx.state === 'running' || performance.now() - desk.opened < 800) ? desk : null);

/** The soonest anything can start. Phones make sound a bit at a time, and a start that's inside a bit they've already done gets cut off. */
const soon = ({ currentTime, baseLatency }: AudioContext): number => currentTime + Math.max(0.02, baseLatency || 0);

/* Effects */

const ofCue = (cue: Exclude<Cue, { buzz: unknown } | { silence: unknown }>): { id: string; sound: Sound } => {
  if ('play' in cue) return { id: `app/${cue.play}`, sound: (k, t) => (EFFECTS[cue.play] as Sound)(k, t, cue.n) };
  if ('boot' in cue) return { id: `boot/${cue.boot}`, sound: (k, t) => (BOOT[cue.boot] as Sound)(k, t, cue.n) };
  if ('opens' in cue) return { id: 'boot/opening', sound: (k, t) => opening(k, t, cue.opens) };
  if ('scene' in cue) return SCENE_SOUNDS[cue.scene] ? { id: `scene/${cue.scene}`, sound: SCENE_SOUNDS[cue.scene] as Sound } : { id: 'scene/surprise', sound: surprise };
  if ('news' in cue) return { id: `news/${cue.news}`, sound: NEWS_SOUNDS[cue.news] };
  if ('horn' in cue) return { id: `horn/${cue.horn}`, sound: HORNS[cue.horn] };
  if ('form' in cue) return { id: `form/${cue.form}`, sound: FORM_SOUNDS[cue.form] };
  if ('move' in cue) return { id: `move/${cue.move}`, sound: MOVE_SOUNDS[cue.move] as Sound };
  if ('sings' in cue) return cue.whole ? { id: `whole/${cue.sings}`, sound: WHOLE_SONGS[cue.sings] } : { id: `song/${cue.sings}`, sound: SONG_SOUNDS[cue.sings] };
  if ('hums' in cue) return { id: `voice/${cue.who}`, sound: (k, t) => hums(k, t, cue.who, cue.hums) };
  // The singers break into it now and then. With the music off, nobody does.
  return { id: `voice/${cue.who}`, sound: (k, t) => says(k, t, cue.who, cue.says, now().sound.music) };
};

/** Turns the music down a little, from one time until another. There's a horn every time you look at somebody and an encounter every few seconds, so any more than this and nobody could follow the tune. */
function makeWay({ duck, under }: Desk, from: number, until: number, [radio, theirs]: readonly [radio: number, theirs: number] = [0.7, 0.8]): void {
  const song = encore && encore.ends > from ? encore : null;
  for (const [{ gain }, to] of [[duck, radio], [under, theirs]] as const) {
    gain.setTargetAtTime(to, from, 0.1);
    // Nobody's band plays over a song. It's got one of its own, and it's in another key.
    if (song) gain.setTargetAtTime(0, Math.max(from, song.starts), 0.1);
    gain.setTargetAtTime(1, song ? Math.max(until, song.ends) : until, 0.2);
  }
}

/** Takes the floor back, quickly but without a click. */
export function hush(seconds = 0.07): void {
  for (const buzz of buzzes) clearTimeout(buzz);
  buzzes = [];
  if (!desk || !turn) return;
  const t = desk.ctx.currentTime;
  const { outs } = turn;
  silence(outs, t, seconds);
  turn = null;
  comeBack(desk);
}

function silence(outs: readonly GainNode[], t: number, seconds: number): void {
  for (const { gain } of outs) {
    gain.cancelScheduledValues(t);
    gain.setTargetAtTime(0, t, seconds / 3);
  }
  setTimeout(() => outs.forEach((node) => node.disconnect()), seconds * 1000 + 400);
}

/** The music comes back up, once there's nobody left to make way for. */
function comeBack(on: Desk): void {
  const t = on.ctx.currentTime;
  for (const { gain } of [on.duck, on.under]) gain.cancelScheduledValues(t);
  if (encore && encore.ends > t) makeWay(on, t, encore.ends);
  else for (const { gain } of [on.duck, on.under]) gain.setTargetAtTime(1, t, 0.2);
}

/* Singing */

const tellEverybody = (): void => audience.forEach((tell) => tell());

/** Whether somebody's singing, for whatever wants to join in without making a noise. */
export const singing = (): Singing | null => encore?.songs[0] ?? null;
export function whenSinging(tell: () => void): () => void {
  audience.add(tell);
  return () => audience.delete(tell);
}

/** They stop, whether or not they'd finished. */
function bow(seconds = 0.12): void {
  if (!encore) return;
  const { outs } = encore;
  encore = null;
  clear = Math.min(clear, performance.now() + seconds * 1000);
  if (desk) {
    silence(outs, desk.ctx.currentTime, seconds);
    if (!turn) comeBack(desk);
  }
  tellEverybody();
}

function strikeUp({ ctx }: Desk, by: DriverId, song: SongId, outs: GainNode[], t: number, ends: number): void {
  // When it's heard, and not when it's worked out. Some speakers are a long way behind.
  const ms = (at: number) => performance.now() + (at - ctx.currentTime + (ctx.outputLatency || 0)) * 1000;
  const mine: Singing = { song, starts: ms(t), ends: ms(ends) };
  encore = { by, starts: encore?.starts ?? t, outs: [...(encore?.outs ?? []), ...outs], ends, songs: [...(encore?.songs ?? []), mine] };
  // Nobody else comes on until it's over.
  clear = Math.max(clear, mine.ends);
  setTimeout(() => {
    if (!encore?.songs.includes(mine)) return;
    const songs = encore.songs.filter((each) => each !== mine);
    encore = songs.length > 0 ? { ...encore, songs } : null;
    tellEverybody();
  }, mine.ends - performance.now());
  tellEverybody();
}

function perform(on: Desk, cues: readonly Cue[]): void {
  const { ctx, room } = on;
  const floor = cues.some((cue) => !isSmall(cue));
  if (floor) hush();
  const out = level(room, 1, room.out);
  const hall = level(room, 1, room.hall);
  const start = soon(ctx);
  let end = start;
  let last = start;
  let speaks = start;
  for (const cue of cues) {
    if ('buzz' in cue) continue;
    if ('silence' in cue) {
      speaks = start + cue.silence;
      for (const { gain } of [on.duck, on.under]) gain.setTargetAtTime(0, start, 0.02);
      continue;
    }
    let t = Math.max(start, cue.then === undefined ? start + (cue.at ?? 0) : end + cue.then);
    const { id, sound } = ofCue(cue);
    const loud = LEVELS[id] ?? 0.4;
    if ('sings' in cue) {
      // If they're still at it from the road, they finish that first.
      if (encore) t = Math.max(t, encore.ends);
      const outs = [level(room, loud, room.out), level(room, loud, room.hall)] as const;
      const [to, walls] = outs;
      end = t + sound({ ctx, out: to, hall: walls }, t);
      strikeUp(on, cue.by, cue.sings, [...outs], t, end);
      continue;
    }
    // Nobody can talk and sing.
    if ('who' in cue && encore?.by === cue.who) t = Math.max(t, encore.ends);
    end = t + sound({ ctx, out: level(room, loud, out), hall: level(room, loud, hall) }, t);
    last = Math.max(last, end);
  }
  if (!floor) return;
  turn = { outs: [out, hall], ends: last };
  makeWay(on, speaks, last);
}

/** Somebody who's asked for less going on. */
const still = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Phones that can, and people who haven't asked for things to keep still. */
function shake(cues: readonly Cue[]): void {
  if (!('vibrate' in navigator) || still()) return;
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

/** Somebody's been poked, and has something to say about it. */
export const say = (who: DriverId, says: string): void => {
  if (encore?.by !== who) play([{ who, says }]);
};

/** Somebody's tapped some fuzzy dice. */
export const bounce = (): void => play([{ play: 'bounce' }]);

/** Plays any one sound. For the soundboard. */
export function test(id: string, sound: Sound): void {
  wake();
  if (!desk) return;
  hush();
  const { ctx, room } = desk;
  const out = level(room, 1, room.out);
  const hall = level(room, 1, room.hall);
  const loud = LEVELS[id] ?? 0.4;
  const start = soon(ctx);
  const ends = start + sound({ ctx, out: level(room, loud, out), hall: level(room, loud, hall) }, start);
  turn = { outs: [out, hall], ends };
  makeWay(desk, start, ends, [0, 0]);
}

/* Music */

/** Turns a driver's own music down until it's about as loud as their radio was. How loud that is is in `scripts/sounds.ts`, so change both together. */
const THEIRS = 1;

/** The inspector's band and the drums for a red light, which go over the top of somebody else's. */
const OVER = { his: 1.25, drums: 1.4 };

const pit = () => import('./themes/pit.ts');

/** A driver's own band, if it's ready. It's undefined while it's still tuning up, and null if there isn't one. */
function bandFor({ ctx }: Desk, { who, city, followed = false }: Theming): Theirs | null | undefined {
  // Somebody who's just been lost is still on their way out, so it's the same band.
  if (seat?.who === who && seat.city === city && (seat.followed || !followed)) return seat.band;
  const mine: Seat = { who, city, followed };
  seat = mine;
  // It has to be fetched, and there's always the radio if it can't be.
  void pit()
    .then((it) => it.seat(who, city, ctx.sampleRate, followed))
    .catch(() => null)
    .then((it) => {
      mine.band = it;
      if (seat === mine) conduct(scoreFor(now()));
    });
  return undefined;
}

/** Takes them off, for whoever's next, who might be coming in on a beat. */
function strike(next?: Tune | Theirs, beat?: number): void {
  if (!band || !desk) return;
  const { leave, loud } = band;
  const { rings, fades } = leave(next, beat);
  const t = desk.ctx.currentTime;
  loud.gain.cancelScheduledValues(t);
  loud.gain.setTargetAtTime(0, t + rings, fades);
  setTimeout(() => loud.disconnect(), (rings + fades * 6) * 1000 + 600);
  band = null;
}

/** Puts somebody on the stage, and says how to work them. */
function start({ ctx, room, under, master }: Desk, what: Tune | Theirs, to: AudioNode, beat?: number): Pick<Band, 'tick' | 'bar' | 'leave' | 'rage'> {
  if ('play' in what) {
    // Once the door's shut.
    const playing = what.play(ctx, to, ctx.currentTime + 0.3);
    // It doesn't go through their knobs, because one of them's usually on its way up while the other's on its way down.
    const own = level(room, OVER.his, under);
    const his: Shading | undefined = what.shade?.(ctx, own, playing);
    let drums: Drumming | undefined;
    return {
      tick({ theme }) {
        playing.tick();
        drums?.tick();
        his?.tick(theme?.near);
      },
      bar: () => null,
      // They don't make way for him, because it's him that they're about.
      rage(on) {
        drums?.stop();
        drums = on ? what.rage?.(ctx, level(room, OVER.drums, master), playing, RED_LIGHT) : undefined;
      },
      // They don't stop dead, unless there's a brass band coming in.
      leave(next) {
        drums?.stop();
        const fades = next && isMarch(next) ? 0.08 : 0.3;
        clear = Math.max(clear, performance.now() + fades * 1000);
        own.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
        setTimeout(() => own.disconnect(), 2000);
        return { rings: 0, fades };
      },
    };
  }
  const playing = startTune({ ctx, out: to, hall: to }, what, places.get(what) ?? 0, beat);
  let going = 1;
  return {
    tick: ({ rate }) => playing.tick((going = rate)),
    bar: playing.bar,
    leave(next, on) {
      // Panic starts from the beginning every time, and so does winning.
      if (what !== LATE && !isMarch(what)) places.set(what, playing.at());
      if (on !== undefined) return { rings: Math.max(0, on - ctx.currentTime), fades: 0.08 };
      // The car door shuts on the radio, and anybody who's been switched off just stops. Otherwise they go on playing while they're faded out.
      if (!next || 'play' in next) return { rings: 0, fades: 0.1 };
      playing.tick(going, 1);
      return { rings: 0, fades: 0.22 };
    },
  };
}

/** The app's own tunes, which take over from each other on the beat. */
const isMarch = (what: Tune | Theirs): boolean => what === WON || what === GOT_THERE;
const isHold = (what: Tune | Theirs): boolean => what === LOUNGE || what === LATE || isMarch(what);
/** The most anybody waits for a beat. A march that's still behind its fanfare hasn't got one yet. */
const PATIENCE = 2;

/** One band at a time. */
function conduct(score: Score | null): void {
  if (spinning()) return;
  waiting = false;
  const on = awake();
  const ask = now().sound.music ? score : null;
  if (!on || !ask) {
    strike();
    return;
  }
  const { ctx, room } = on;
  const { theme } = ask;
  const ready = theme && bandFor(on, theme);
  const theirs = theme?.waits ? null : ready;
  // They won't be long. If the radio's on it can stay on, but it isn't worth turning on.
  if (theme && theirs === undefined && !band) return;
  const what = theirs ?? ask.tune;
  const want: Knobs = theme && theirs ? { loud: theme.loud * theirs.loud * THEIRS, top: theme.top, bottom: 20 } : { loud: ask.loud * (LEVELS[ask.id] ?? 0.2), top: ask.top, bottom: ask.bottom };
  const t = ctx.currentTime;
  if (band?.what !== what) {
    let beat: number | undefined;
    // The fanfare doesn't wait for the hold music, so the hold music just goes.
    if (band && isHold(band.what) && isHold(what) && !isMarch(what)) {
      const bar = band.bar();
      waiting = bar === null;
      if (bar === null) return;
      if (bar - t < PATIENCE) beat = bar;
    }
    strike(what, beat);
    // The fanfare runs straight into it, and there's nothing else to make way for by then.
    if (isMarch(what) && turn && turn.ends > t) {
      beat = turn.ends;
      on.duck.gain.cancelScheduledValues(t);
      on.duck.gain.setTargetAtTime(1, t, 0.3);
    }
    if (performance.now() < clear) return;
    // Their first note's the start of their tune, so there's no creeping in. There isn't on a beat either.
    const loud = level(room, theirs || beat !== undefined ? want.loud : 0, theirs ? on.under : on.duck);
    const top = ctx.createBiquadFilter();
    const bottom = ctx.createBiquadFilter();
    top.type = 'lowpass';
    // Otherwise it's worked out again for every sample while it's moving, and it's nearly always moving.
    top.frequency.automationRate = 'k-rate';
    bottom.type = 'highpass';
    top.frequency.value = want.top;
    bottom.frequency.value = want.bottom;
    top.connect(bottom);
    bottom.connect(loud);
    loud.gain.setTargetAtTime(want.loud, t, 0.4);
    band = { what, ...start(on, what, top, beat), score: ask, set: want, loud, top, bottom };
    return;
  }
  const { set } = band;
  const slow = theirs ? (theme?.gently ? 6 : 3) : 1;
  // This runs every frame while a car's moving, so only bother the knobs when there's something to hear.
  if (Math.abs(set.top / want.top - 1) > 0.04) band.top.frequency.setTargetAtTime((set.top = want.top), t, 0.08 * slow);
  if (Math.abs(set.bottom - want.bottom) > 6) band.bottom.frequency.setTargetAtTime((set.bottom = want.bottom), t, 0.08);
  if (Math.abs(set.loud - want.loud) > 0.03 * (LEVELS[ask.id] ?? 0.2)) band.loud.gain.setTargetAtTime((set.loud = want.loud), t, 0.1 * slow);
  band.score = ask;
}

/* Requests */

const requesters = new Set<() => void>();
const passOn = (): void => requesters.forEach((tell) => tell());

/** Whose music somebody's asked for, for whatever has the button. */
export const requested = (): Request | null => turntable?.shown ?? null;
export function whenRequested(tell: () => void): () => void {
  requesters.add(tell);
  return () => requesters.delete(tell);
}

/** Takes off whatever's on there. */
function lift(): void {
  if (turntable?.out && desk) silence([turntable.out], desk.ctx.currentTime, 0.2);
  turntable = null;
}

/** Everything else can go on again. */
function backToNormal(): void {
  passOn();
  if (!desk) return;
  if (wanted()) conduct(scoreFor(now()));
  else sleep(desk);
}

/**
 * Plays somebody's music once, from the first note to the last, and nothing else until it's over. It's heard with the
 * sound off as well, because they've pressed play. Everything else goes through a knob that's turned down.
 */
export function request(who: DriverId, city: CityId): void {
  lift();
  const mine: Turntable = { shown: { who, city, is: 'tuning' }, ends: Infinity };
  turntable = mine;
  const missing = () => {
    mine.shown = { ...mine.shown, is: 'missing' };
    backToNormal();
  };
  wake();
  if (!desk) return missing();
  passOn();
  const { ctx, last, under } = desk;
  hush();
  bow();
  strike();
  // Nobody has room for two bands' notes, so whoever's driving starts again afterwards.
  seat = null;
  void pit()
    .then((it) => it.seat(who, city, ctx.sampleRate))
    .catch(() => null)
    .then((it) => {
      if (turntable !== mine) return;
      // There's a new desk if the phone's been difficult, and this one belongs to the old one.
      if (!it || desk?.ctx !== ctx) return missing();
      const out = ctx.createGain();
      out.gain.value = it.loud * THEIRS;
      out.connect(now().sound.on ? under : last);
      const starts = soon(ctx) + 0.1;
      Object.assign(mine, { shown: { ...mine.shown, is: 'playing', how: it.how, long: it.long }, out, playing: it.play(ctx, out, starts), ends: starts + it.long });
      passOn();
    });
}

/** Sends them home, and whatever was on before comes back. */
export function send(): void {
  if (!turntable) return;
  lift();
  backToNormal();
}

/** The next bit of it. The last note's allowed to ring. */
function spin({ ctx }: Desk, { playing, ends }: Turntable): void {
  playing?.tick(Math.max(0, ends - ctx.currentTime));
  if (ctx.currentTime > ends + 2) send();
}

/** Nobody's listening, so nothing needs working out. */
function sleep({ ctx }: Desk): void {
  setTimeout(() => {
    if (!wanted()) void ctx.suspend().catch(() => {});
  }, 250);
}

/* Watching */

function changed(before: State, after: State): void {
  // Whoever it was about, they've shut it or gone on to somebody else.
  if (turntable && after.dossier?.id !== turntable.shown.who) send();
  if (after.sound.on !== before.sound.on) {
    if (after.sound.on) {
      wake();
      if (desk) desk.master.gain.setTargetAtTime(1, desk.ctx.currentTime, 0.02);
      // So there's no doubt about it. Pressing play on the first screen has its own.
      if (before.sound.on === false) play([{ play: 'deskBell' }]);
    } else if (desk) {
      hush();
      bow();
      strike();
      desk.master.gain.setTargetAtTime(0, desk.ctx.currentTime, 0.015);
      sleep(desk);
    }
  }
  // So that the bands are here by the time anybody books a car.
  if (after.screen === 'day' && before.screen !== 'day' && wanted() && after.sound.music) void pit().catch(() => {});
  // Walking out on somebody mid-sentence, or on a brass band.
  if ((before.screen === 'day' && after.screen === 'home') || (before.screen === 'over' && after.screen !== 'over')) hush();
  // There's something in the road, or somebody's turned the music off, or it's stopped being any of their business.
  if (encore && (after.screen !== 'day' || !after.sound.music || !after.run || !['ride', 'results'].includes(after.run.phase))) bow();
  play(cuesFor(before, after));
  conduct(scoreFor(after));
  if (before.run && after.run && startsRedLight(before.run, after.run)) {
    if (!still()) band?.rage?.(true);
  } else if (before.run?.phase === 'ride' && after.run?.phase !== 'ride') band?.rage?.(false);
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
      const on = target instanceof Element ? target.closest('button:not(:disabled)') : null;
      if (on?.closest('.stepper, .mute')) return;
      // It's not listening yet, so it doesn't make out that it is.
      if (document.documentElement.dataset.settling !== undefined) return;
      // Nearly everything sounds the same. A button that shouldn't says so.
      if (on instanceof HTMLElement) play([{ play: (on.dataset.sound ?? 'tap') as EffectId }]);
    },
    { capture: true, passive: true },
  );
  document.addEventListener('visibilitychange', () => {
    if (!desk) return;
    if (document.hidden) {
      // It'd be out of time with itself by the time they came back.
      bow();
      send();
      void desk.ctx.suspend().catch(() => {});
    } else if (wanted()) void desk.ctx.resume().catch(() => {});
  });
  setInterval(() => {
    const on = awake();
    if (!on) return;
    if (turntable && spinning()) return spin(on, turntable);
    band?.tick(band.score);
    if (!band || waiting) conduct(scoreFor(now()));
  }, 60);
}
