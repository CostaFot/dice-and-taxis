import { useSyncExternalStore } from 'react';
import { appointment } from '../content/appointments.ts';
import { OPEN } from '../content/cities.ts';
import { CONDITIONS } from '../content/conditions.ts';
import { driver } from '../content/drivers.ts';
import { encounter } from '../content/encounters.ts';
import { drivable } from '../game/city.ts';
import { advance, perform } from '../game/engine.ts';
import { outAfter, tripsSoFar } from '../game/familiar.ts';
import { bank, chaseFor, loadoutFor, markedIn, newSave, type Save, takePerk, tripsIn } from '../game/progress.ts';
import { startRun } from '../game/run.ts';
import { CHASE, STEP } from '../game/tuning.ts';
import type { Action, CityId, ConditionId, DriverId, MeterId, PerkId, Run, You } from '../game/types.ts';
import { recognise } from '../game/you.ts';
import { reading, watchCards } from './cards.ts';
import { sideways } from './hooks.ts';
import { atRedLight } from './lights.ts';

/**
 * The only place that holds state. The rules in `src/game` change a run directly, so they're
 * given a copy each time: React sees a new object, and nothing on screen changes underneath it.
 */
export interface State {
  save: Save;
  /** The day in progress, if there is one. Kept when the player goes back to the home screen. */
  run: Run | null;
  screen: 'home' | 'where' | 'day' | 'over' | 'broken';
  /** The day that just ended, and what the player had before it was counted. */
  finished: { run: Run; before: Save } | null;
  /** Whose dossier is open, if anybody's, and how much of it they'd read before now. It goes over any screen, and time stops for it. */
  dossier: { id: DriverId; read: number } | null;
  sound: SoundChoice;
}

/** Belongs to the phone and not to the player's progress, so starting from scratch leaves it alone. */
export interface SoundChoice {
  /** Nobody's asked yet when it's null, and that's as good as no. */
  on: boolean | null;
  music: boolean;
}

// The game's old name. Changing these would lose everybody's progress.
const SAVE_KEY = 'dice-and-taxis:save';
const RUN_KEY = 'dice-and-taxis:run';
const SOUND_KEY = 'dice-and-taxis:sound';

function read<T>(key: string, valid: (value: T) => boolean): T | null {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? 'null') as T | null;
    return value !== null && valid(value) ? value : null;
  } catch {
    // Storage can be blocked, or hold something from an old version. Either way, start clean.
    return null;
  }
}

function write(key: string, value: unknown): void {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private windows can refuse. The game still works, it just won't be remembered.
  }
}

/** A day saved by an older version can mention things that have gone. Looking them up throws, and the day is dropped. */
function playable(run: Run): boolean {
  if (run.version !== 2 || run.phase === 'over') return false;
  appointment(run.journey.appointment);
  // The streets have been moved about since some days started.
  const routes = [...run.journey.ways.map((way) => way.route), ...(run.ride ? [run.ride.route, run.ride.pickup.route] : []), ...run.market.slots.flatMap((offer) => (offer ? [[offer.node]] : []))];
  if (!routes.every(drivable)) return false;
  for (const offer of run.market.slots) if (offer) driver(offer.driver);
  if (run.ride) driver(run.ride.driver);
  if (run.encounter) encounter(run.encounter.id);
  for (const item of [...run.results.flatMap((result) => result.highlights), ...run.highlights]) if (item.encounter) encounter(item.encounter.id);
  return run.conditions.every(({ id }) => id in CONDITIONS);
}

// Anything added to a save since it was written starts out empty.
const saved: Save = { ...newSave(), ...read<Save>(SAVE_KEY, (value) => value.version === 1) };

let state: State = {
  save: { ...saved, you: recognise(saved.you) },
  run: read(RUN_KEY, playable),
  screen: 'home',
  finished: null,
  dossier: null,
  sound: read<SoundChoice>(SOUND_KEY, (value) => typeof value.on === 'boolean') ?? { on: null, music: true },
};

const listeners = new Set<() => void>();

function set(next: Partial<State>): void {
  state = { ...state, ...next };
  for (const listener of listeners) listener();
}

export const now = (): State => state;

export const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useStore = (): State => useSyncExternalStore(subscribe, now);

const keep = () => write(RUN_KEY, state.run);

/** Milliseconds a new screen ignores you for, so a second tap meant for the last one doesn't press something on it. */
const SETTLES = 350;
let changed = -SETTLES;

const screenOf = ({ phase, encounter }: Run): string => `${phase} ${encounter?.stage ?? ''}`;

function update(change: (run: Run) => void): void {
  if (!state.run) return;
  const run = structuredClone(state.run);
  const { phase } = run;
  try {
    change(run);
  } catch (error) {
    console.error(error);
    game.breakDown();
    return;
  }
  if (run.phase === 'over') {
    const before = state.save;
    const save = bank(before, run);
    set({ save, run: null, screen: 'over', finished: { run, before } });
    write(SAVE_KEY, save);
    keep();
    return;
  }
  if (screenOf(run) !== screenOf(state.run)) changed = performance.now();
  set({ run });
  if (run.phase !== phase) keep();
}

/** `?stage=future` picks the city, `?city=aliens,rain` forces conditions, `?chase=1` sends the inspector after the first journey (`&again` if you've met), `?unusual` makes it a day he could come on and `?seed=7` repeats a day. For looking at rare things. */
function asked(): { seed?: number; city?: CityId; conditions?: ConditionId[]; chase?: { again: boolean; on: number } } {
  const query = new URLSearchParams(location.search);
  const seed = Number(query.get('seed'));
  const chase = Number(query.get('chase'));
  const conditions = (query.get('city') ?? '').split(',').filter((id): id is ConditionId => id in CONDITIONS);
  const city = OPEN.find((id) => id === query.get('stage')) ?? conditions.map((id) => CONDITIONS[id].city)[0];
  return { ...(seed ? { seed } : {}), ...(city ? { city } : {}), ...(conditions.length > 0 ? { conditions } : {}), ...(chase ? { chase: { again: query.has('again'), on: chase - 1 } } : {}) };
}

/** It's a day that somewhere's marked, and he's there, if anybody's asked for that. Nothing that gets saved is any different. */
const expecting = (save: Save): Save => (new URLSearchParams(location.search).has('unusual') ? { ...save, inspectorSince: save.days + 1 - CHASE.every[0], inspectorDue: save.days + 1 } : save);

/** The city that's marked today, for whoever's choosing one. */
export const marked = (): CityId | null => markedIn(expecting(state.save));

export const game = {
  /** Another day. It has to be somewhere, so that's the first question. */
  start(): void {
    const { city = OPEN.length === 1 ? OPEN[0] : undefined } = asked();
    if (city) game.go(city);
    else set({ screen: 'where', finished: null });
  },
  go(city: CityId): void {
    const { save } = state;
    const run = startRun({
      seed: Math.floor(Math.random() * 2 ** 31),
      loadout: loadoutFor(save),
      known: save.known,
      met: save.met,
      heard: save.heard,
      trips: tripsIn(save),
      shown: save.shown,
      firstDay: save.days === 0,
      ...chaseFor(expecting(save), city),
      city,
      ...asked(),
    });
    set({ run, screen: 'day', finished: null });
    keep();
  },
  resume: (): void => set({ screen: 'day' }),
  home(): void {
    keep();
    set({ screen: 'home', finished: null });
  },
  /** Something threw. The day can't be trusted any more, but everything else can. */
  breakDown(): void {
    set({ run: null, screen: 'broken', finished: null, dossier: null });
    keep();
  },
  act: (action: Action): void => {
    if (performance.now() - changed < SETTLES) return;
    update((run) => perform(run, action));
    keep();
  },
  perk(id: PerkId): void {
    const save = takePerk(state.save, id);
    set({ save });
    write(SAVE_KEY, save);
  },
  sound(change: Partial<SoundChoice>): void {
    const sound = { ...state.sound, ...change };
    set({ sound });
    write(SOUND_KEY, sound);
  },
  /** A new photo of the player. */
  pose(you: You): void {
    const save = { ...state.save, you };
    set({ save });
    write(SAVE_KEY, save);
  },
  /** Opens somebody's dossier. Whatever's new in it is only new once. */
  open(id: DriverId): void {
    const seen = state.save.read[id] ?? 0;
    const { all } = outAfter(id, tripsSoFar(state.save, state.run, id));
    if (all <= seen) {
      set({ dossier: { id, read: seen } });
      return;
    }
    const save = { ...state.save, read: { ...state.save.read, [id]: all } };
    set({ dossier: { id, read: seen }, save });
    write(SAVE_KEY, save);
  },
  shut: (): void => set({ dossier: null }),
  /** They've read how a gauge works, so it doesn't have to open by itself again. */
  explain(id: MeterId): void {
    if (state.save.explained.includes(id)) return;
    const save = { ...state.save, explained: [...state.save.explained, id] };
    set({ save });
    write(SAVE_KEY, save);
  },
  /** Everything: levels, perks, who you've met and what you look like. */
  forget(): void {
    set({ save: newSave(), run: null, screen: 'home', finished: null });
    write(SAVE_KEY, null);
    keep();
  },
};

/* The clock */

let last = 0;
let carry = 0;

/** Whether time is passing for the player at all right now. */
const live = ({ screen, run, dossier }: State): boolean =>
  screen === 'day' &&
  dossier === null &&
  !sideways() &&
  !reading() &&
  !atRedLight() &&
  run !== null &&
  !run.ride?.asking &&
  (run.phase === 'booking' || run.phase === 'pickup' || run.phase === 'ride' || (run.phase === 'encounter' && (run.encounter?.timer ?? 0) > 0));

function frame(now: number): void {
  requestAnimationFrame(frame);
  // Capped, so coming back to the tab doesn't cost anybody ten minutes.
  const seconds = Math.min(STEP, (now - last) / 1000);
  last = now;
  if (!live(state)) {
    carry = 0;
    return;
  }
  carry += seconds;
  // A car on a map has to move every frame. Everything else is happy with ten a second.
  const moving = state.run?.phase === 'ride' || state.run?.phase === 'pickup';
  if (!moving && carry < STEP) return;
  const elapsed = carry;
  carry = 0;
  update((run) => advance(run, elapsed));
}

export function run(): void {
  watchCards();
  requestAnimationFrame((now) => {
    last = now;
    frame(now);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) keep();
  });
  window.addEventListener('pagehide', keep);
}
