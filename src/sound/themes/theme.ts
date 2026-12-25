import type { CityId } from '../../game/types.ts';
import { type Note, readLine } from '../band.ts';
import { type Kit, level } from '../kit.ts';
import { type Instrument, type InstrumentId, ORCHESTRA } from './orchestra.ts';
import type { Rage } from './rage.ts';
import { TRIMS } from './trims.ts';

/**
 * The drivers' themes, and what plays them. Each driver has one tune, which is theirs, and every city
 * has its own band. The band gets its own arrangement and never just the same notes on something else.
 */
export type { CityId };

export interface Part {
  by: InstrumentId;
  /** In the notation `readLine` reads. */
  line: string;
  /** Around 1. */
  loud: number;
  /** -1 is left and 1 is right. */
  pan?: number;
  /** How much of the room gets in, if it isn't the usual for that instrument. */
  wet?: number;
  /** Out of tune, in hundredths of a note, for whoever's meant to be. Under 50, or it's a different note. */
  off?: number;
}

export interface Arrangement {
  /** How long a step takes, in seconds. */
  step: number;
  /** How late every other step is, as a share of a step. */
  swing?: number;
  /** Steps in a bar, and in a beat. */
  bar: number;
  beat: number;
  /** Once, as you set off. The tune's in it. */
  open: readonly Part[];
  /** Round and round, for as long as you're in the car and then on the results. Short parts go round by themselves. */
  body: readonly Part[];
  /** How it ends, for anybody who's asked to hear it in a dossier. The last note anybody starts is the one that lands. Nobody hears it on a ride. */
  close: readonly Part[];
}

export interface Theme {
  /** A `DriverId`. Some of them have a theme before they've got a car. */
  id: string;
  /** The tune, or the rhythm, or the gap: whatever has to turn up in every city. */
  motif: string;
  /** What it says about them, for whoever changes it next. */
  idea: string;
  /** `how` is who's in the band, for anybody who plays it in a dossier. `rage` is for anybody who turns the lights red. */
  cities: Partial<Record<CityId, { how: string; band: () => Arrangement; rage?: Rage }>>;
}

/* Rooms */

interface Walls {
  seconds: number;
  /** How quickly the top goes: 0 never, 1 straight away. */
  dull: number;
  /** The first few bounces: [seconds, how loud]. */
  bounces: readonly (readonly [at: number, loud: number])[];
  loud: number;
}

const ROOMS: Record<CityId, Walls> = {
  // The back room of a pub, with a carpet.
  normal: { seconds: 0.9, dull: 0.62, bounces: [[0.011, 0.5], [0.019, 0.4], [0.031, 0.3]], loud: 0.9 },
  // A sheet of steel, in a rack.
  future: { seconds: 1.5, dull: 0.28, bounces: [[0.006, 0.3], [0.023, 0.3]], loud: 0.8 },
  // Stone, and not a cushion in it.
  fantasy: { seconds: 1.8, dull: 0.5, bounces: [[0.017, 0.5], [0.029, 0.42], [0.043, 0.34], [0.061, 0.26]], loud: 0.85 },
  // A boathouse, with some of the sea in it.
  eldritch: { seconds: 2.1, dull: 0.7, bounces: [[0.034, 0.4], [0.058, 0.32], [0.097, 0.24]], loud: 0.88 },
};

const built = new Map<string, AudioBuffer>();

/** The echo off a city's walls. It's kept once it's been worked out, so do it before anybody's listening. */
export function build(city: CityId, rate: number): AudioBuffer {
  const name = `${city} ${rate}`;
  const found = built.get(name);
  if (found) return found;
  const { seconds, dull, bounces } = ROOMS[city];
  const size = Math.ceil(rate * seconds);
  const buffer = new AudioBuffer({ length: size, numberOfChannels: 2, sampleRate: rate });
  const fades = 10 ** (-2.6 / size);
  for (const side of [0, 1]) {
    const data = buffer.getChannelData(side);
    let held = 0;
    let loud = 1;
    for (let i = 0; i < size; i++) {
      held += (Math.random() * 2 - 1 - held) * (1 - dull * (0.55 + (0.42 * i) / size));
      data[i] = held * loud * Math.min(1, i / (rate * 0.012));
      loud *= fades;
    }
    for (const [at, share] of bounces) {
      const spot = Math.floor(rate * at * (side ? 1.13 : 1));
      data[spot] = (data[spot] ?? 0) + share * 4 * (side ? -1 : 1);
    }
  }
  built.set(name, buffer);
  return buffer;
}

/* Reading it */

export type Place = 'open' | 'body' | 'close';

export interface Event extends Note {
  part: Part;
  /** The one it slides from. */
  from?: number;
}

export interface Section {
  events: Event[];
  steps: number;
}

export function readSection(parts: readonly Part[]): Section {
  const read = parts.map((part) => {
    const { notes, steps } = readLine(part.line);
    const { off } = part;
    return { part, steps, notes: off ? notes.map((note) => ({ ...note, hz: note.hz.map((hz) => hz * 2 ** (off / 1200)) })) : notes };
  });
  const steps = Math.max(1, ...read.map((it) => it.steps));
  const events = read.flatMap(({ part, notes, steps: long }) => {
    if (long === 0) return [];
    const all: Event[] = [];
    for (let start = 0; start < steps; start += long) {
      notes.forEach((note, i) => {
        const before = notes[i - 1] ?? notes[notes.length - 1];
        all.push({ ...note, at: start + note.at, part, ...(note.slides && before ? { from: before.hz[before.hz.length - 1] } : {}) });
      });
    }
    return all;
  });
  return { events: events.sort((a, b) => a.at - b.at), steps };
}

/* Playing it */

/** Nobody alive is exactly on time. Machines are, and it's how you can tell. */
const MACHINES: ReadonlySet<InstrumentId> = new Set<InstrumentId>(['sub', 'reese', 'rubber', 'acid', 'pulse', 'lead', 'sine', 'blip', 'seq', 'stab', 'brassy', 'chimes', 'crystal', 'tines', 'knock', 'fmBass', 'bits', 'bitLute', 'backwards', 'robots', 'glassy', 'haze', 'boom', 'punch', 'spark', 'chip', 'hush', 'servo', 'clock', 'coin']);

/** The bit of desk that belongs to one player. */
interface Strip {
  kit: Kit;
}

export interface Playing {
  /** Call it often. `left` is how many seconds until it has to be over, if it does. */
  tick(left?: number): void;
  /** Whether it's played its last note. */
  over(): boolean;
  /** Which bit you're hearing, and how many steps into it. */
  where(): { place: Place; step: number };
  /** For anybody playing along: when this step is, counting on from the last time round, and how long they are now. */
  clock(): { began: number; step: number };
  /** And the walls of the room they're in, to share. */
  walls: AudioNode;
}

/** When one of their steps is played, for one that can be partway between two of them. The odd ones are late. */
export function timeOf({ began, step }: ReturnType<Playing['clock']>, swing: number, at: number): number {
  const into = ((at % 2) + 2) % 2;
  return began + (at - into + (into < 1 ? into * (1 + swing) : 1 + swing + (into - 1) * (1 - swing))) * step;
}

const AHEAD = 0.32;
/** How much quicker or slower the last bit can go to land on time. */
const GIVE = 1.16;

/** The echo off the walls, on its way to somewhere. A phone can only just manage one of these at a time. */
function echoes(ctx: BaseAudioContext, to: AudioNode, city: CityId): AudioNode {
  const walls = ctx.createConvolver();
  walls.buffer = build(city, ctx.sampleRate);
  const back = ctx.createGain();
  back.gain.value = ROOMS[city].loud;
  walls.connect(back);
  back.connect(to);
  return walls;
}

/** Some players and a room to play in. Hand it a note, when it starts and how long a step is. `up` is for strumming the other way. */
export function players(ctx: BaseAudioContext, to: AudioNode, walls: AudioNode): (event: Event, t: number, step: number, up?: boolean) => void {
  const strips = new Map<string, Strip>();
  const stripFor = (part: Part): Strip => {
    const { by, pan = 0, wet = (ORCHESTRA[by] as { wet?: number }).wet ?? 0.15 } = part;
    const key = `${by} ${pan} ${wet}`;
    const found = strips.get(key);
    if (found) return found;
    const side = ctx.createStereoPanner();
    side.pan.value = pan;
    side.connect(to);
    side.connect(level({ ctx, out: walls, hall: walls }, wet, walls));
    const out = ctx.createGain();
    out.gain.value = TRIMS[by] ?? 1;
    out.connect(side);
    const kit: Kit = { ctx, out, hall: walls };
    const { rig } = ORCHESTRA[by] as { rig?: (k: Kit) => AudioNode };
    const made = { kit: rig ? { ...kit, out: rig(kit) } : kit };
    strips.set(key, made);
    return made;
  };

  return ({ part, hz, steps, loud, held = 0.94, grace = [], from }, due, step, up = false) => {
    const player = ORCHESTRA[part.by] as { play: (k: Kit, t: number, hz: number, seconds: number, hard: number, from?: number) => void; strum?: number };
    const { kit } = stripFor(part);
    const alive = MACHINES.has(part.by) ? 0 : 1;
    const t = Math.max(ctx.currentTime, due + alive * (Math.random() - 0.35) * 0.009);
    const hard = part.loud * loud * (1 + alive * (Math.random() - 0.5) * 0.12);
    const seconds = Math.max(0.03, steps * step * held);
    const quick = Math.min(0.055, step * 0.4);
    grace.forEach((note, i) => player.play(kit, Math.max(ctx.currentTime, t + (i - grace.length) * quick), note, quick * 1.1, hard * 0.75));
    const strum = hz.length > 1 ? (player.strum ?? 0) : 0;
    const order = strum && up ? [...hz].reverse() : hz;
    // A chord's several notes, and isn't meant to be several times as loud.
    const share = hard * hz.length ** -0.4;
    order.forEach((note, i) => player.play(kit, t + i * strum, note, seconds, share, hz.length === 1 ? from : undefined));
  };
}

export function perform(ctx: BaseAudioContext, to: AudioNode, city: CityId, music: Arrangement, start = ctx.currentTime + 0.06): Playing {
  const bus = ctx.createGain();
  bus.connect(to);
  const walls = echoes(ctx, bus, city);
  const played = players(ctx, bus, walls);

  const { swing = 0 } = music;
  const [open, body, close] = [readSection(music.open), readSection(music.body), readSection(music.close)];
  const lands = Math.max(...close.events.map(({ at }) => at), 0);
  let now: Section = open.events.length > 0 ? open : body;
  let step = music.step;
  let began = start;
  // It's written ahead of time, so what's being written isn't what's being heard.
  let heard: { place: Place; began: number; step: number }[] = [];
  const turned = (place: Place) => {
    heard = [...heard.slice(-2), { place, began, step }];
  };
  turned(now === open ? 'open' : 'body');
  let next = 0;
  let ended = false;

  const play = (event: Event) => {
    const late = event.at % 2 ? swing * step : 0;
    // Down, then up, then down.
    played(event, began + event.at * step + late, step, event.at % music.beat !== 0);
  };

  /** Where to go into the last bit, so that it lands on time. */
  const finish = (left: number, horizon: number): boolean => {
    const arrives = ctx.currentTime + left;
    const long = music.beat * step;
    const soonest = Math.ceil((Math.max(ctx.currentTime + 0.02, began + next * step - 0.001) - began) / long);
    const cost = (n: number) => Math.abs(Math.log((arrives - (began + n * long)) / (lands * music.step)));
    let best = soonest;
    for (let n = soonest; n < soonest + 24 && began + n * long < arrives - 0.1; n++) if (cost(n) < cost(best)) best = n;
    const at = began + best * long;
    if (at > horizon) return false;
    const room = Math.max(0.05, arrives - at);
    // Too late for all of it, so it comes in partway through.
    let skip = 0;
    while (skip + music.beat < lands && room / (lands - skip) < music.step / GIVE) skip += music.beat;
    step = Math.min(music.step * GIVE, Math.max(music.step / GIVE, room / Math.max(1, lands - skip)));
    now = close;
    began = at - skip * step;
    ended = true;
    cursor = Math.max(0, close.events.findIndex((event) => event.at >= skip));
    turned('close');
    bus.gain.cancelScheduledValues(at);
    bus.gain.setTargetAtTime(0.96, at, 0.4);
    return true;
  };

  let cursor = 0;
  // Says who it is, then steps back, but not so far that you'd lose it.
  const settled = start + (open.events.length > 0 ? open.steps * step : 6);
  bus.gain.setValueAtTime(1, start);
  bus.gain.setTargetAtTime(0.88, settled, 1.6);

  return {
    tick(left) {
      const horizon = ctx.currentTime + AHEAD;
      // Woken up after a sleep: carry on from here, and don't play what was missed all at once.
      const due = began + (now.events[cursor]?.at ?? now.steps) * step;
      if (due < ctx.currentTime - 0.15) {
        began += ctx.currentTime - due + 0.05;
        turned(heard[heard.length - 1]?.place ?? 'body');
      }
      for (;;) {
        const event = now.events[cursor];
        const at = began + (event?.at ?? now.steps) * step;
        if (at > horizon) break;
        if (!ended && left !== undefined) {
          next = event?.at ?? now.steps;
          if (finish(left, Math.max(horizon, at))) continue;
        }
        if (event) {
          play(event);
          cursor += 1;
        } else if (ended) break;
        else {
          began += now.steps * step;
          now = body;
          cursor = 0;
          turned('body');
        }
      }
    },
    over: () => ended && cursor >= close.events.length,
    where() {
      const it = [...heard].reverse().find(({ began: at }) => at <= ctx.currentTime) ?? (heard[0] as (typeof heard)[number]);
      return { place: it.place, step: Math.max(0, (ctx.currentTime - it.began) / it.step) };
    },
    clock: () => ({ began, step }),
    walls,
  };
}

/** Seconds from the first note to the last one that anybody starts, for the beginning, once round the middle, and the end. */
export function onceThrough({ step, open, body, close }: Arrangement): number {
  const lands = Math.max(0, ...readSection(close).events.map(({ at }) => at));
  return step * ((open.length > 0 ? readSection(open).steps : 0) + readSection(body).steps + lands);
}

/** The name of everything a band's going to want worked out, in the order it'll want it. */
export function wants(music: Pick<Arrangement, Place>): string[] {
  const names = new Set<string>();
  for (const parts of [music.open, music.body, music.close]) {
    for (const { part, hz, grace = [] } of readSection(parts).events) {
      for (const note of [...hz, ...grace]) for (const which of (ORCHESTRA[part.by] as Instrument).needs(note)) names.add(`${part.by} ${which}`);
    }
  }
  return [...names];
}
