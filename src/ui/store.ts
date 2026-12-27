import { useSyncExternalStore } from 'react';
import { OPEN } from '../content/cities.ts';
import { CONDITIONS } from '../content/conditions.ts';
import { ENCOUNTERS } from '../content/encounters.ts';
import { ALL_ON, FEEL, type FeelId, type Feels } from '../feel.ts';
import { still } from '../fx/Burst.tsx';
import { isHeld } from '../fx/hold.ts';
import { advance, perform } from '../game/engine.ts';
import { outAfter, tripsSoFar } from '../game/familiar.ts';
import { bank, canBeQuick, chaseFor, citiesFor, isQuick, journeysOn, loadoutFor, markedIn, onBasics, perksOwed, type Save, takePerk, tripsIn } from '../game/progress.ts';
import { type StartOptions, startRun } from '../game/run.ts';
import { chooseCompany, promisedIn } from '../game/track.ts';
import { CHASE, STEP } from '../game/tuning.ts';
import type { Action, CityId, CompanyId, ConditionId, DriverId, PerkId, Run, You } from '../game/types.ts';
import { unlockedBy } from '../game/unlocked.ts';
import { trackChange, trackDay, trackPerk } from './analytics.ts';
import { depthOf, type Out, trail } from './back.ts';
import { reading, shutCard, watchCards } from './cards.ts';
import { speedOf } from './driving.ts';
import { sideways } from './hooks.ts';
import { cutIn, cuttingIn, dropCutIn } from './cutin.ts';
import { atRedLight } from './lights.ts';
import * as slots from './slots.ts';

/**
 * The only place that holds state. The rules in `src/game` change a run directly, so they're
 * given a copy each time: React sees a new object, and nothing on screen changes underneath it.
 */
export interface State {
  /** Which of the three passengers it is. */
  who: number;
  save: Save;
  /** The day in progress, if there is one. Kept when the player goes back to the home screen. */
  run: Run | null;
  screen: 'home' | 'where' | 'day' | 'over' | 'broken';
  /** The day that just ended, and what the player had before it was counted. */
  finished: { run: Run; before: Save } | null;
  /** Whose dossier is open, if anybody's, how much of it they'd read before now, and who else's there is to turn to. It goes over any screen, and time stops for it. */
  dossier: { id: DriverId; read: number; among?: readonly DriverId[] } | null;
  sound: SoundChoice;
  /** Which of the ways it feels are on, on this phone (`feel.ts`). It's all of them, unless somebody's turned one off. */
  feel: Feels;
  /** Who they've tapped while somebody else is making their mind up, and until when that counts. They're next if it's a no. */
  next: { key: number; until: number } | null;
}

/** Belongs to the phone and not to anybody's progress, so it's the same for all three passengers. */
export interface SoundChoice {
  /** Nobody's asked yet when it's null, and that's as good as no. */
  on: boolean | null;
  music: boolean;
  /** The glow round the screen while somebody's singing. It's on until somebody turns it off, and it wasn't always here to ask about. */
  glow?: boolean;
}

const SOUND_KEY = 'dice-and-taxis:sound';
/** It isn't `feel`, because that's from when they were all off to start with, and it'd keep them off for whoever had tried them. */
const FEEL_KEY = 'dice-and-taxis:felt';

const first = slots.lastSeen();

let state: State = {
  who: first,
  ...slots.sitIn(first),
  screen: 'home',
  finished: null,
  dossier: null,
  sound: slots.read<SoundChoice>(SOUND_KEY, (value) => typeof value.on === 'boolean') ?? { on: null, music: true },
  feel: { ...ALL_ON, ...slots.read<Feels>(FEEL_KEY, (value) => typeof value === 'object') },
  next: null,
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

/** Gets off a page of the home screen, which only the home screen knows it's on. */
let offPage: Out | null = null;

/** For the home screen to say which page it's on, or that it's on none. Call what comes back when that changes. */
export function onPage(out: Out | null): () => void {
  offPage = out;
  stepped();
  return () => {
    offPage = null;
    stepped();
  };
}

/** Everything there is to get out of, from the bottom up: a screen, whoever's dossier is over it, and a card over that. */
const inside = (): Out[] =>
  [state.screen === 'home' ? offPage : game.home, state.dossier && game.shut, reading() ? shutCard : null].filter((out): out is Out => Boolean(out));

/** Something's opened or shut, so the browser's history might need to catch up. It waits until the screen has. */
let stepped: () => void = () => {};

function watchBack(): void {
  const back = trail(history, inside);
  let due = false;
  stepped = () => {
    if (due) return;
    due = true;
    setTimeout(() => {
      due = false;
      back.sync();
    });
  };
  window.addEventListener('popstate', ({ state }) => back.arrived(depthOf(state)));
  // It doesn't bubble.
  document.addEventListener('toggle', () => stepped(), true);
  for (const type of ['pointerup', 'keydown']) window.addEventListener(type, () => back.tapped(), true);
  subscribe(() => stepped());
  // After a reload the browser can be part of the way along what was there before.
  back.arrived(depthOf(history.state));
}

/** Writes the day down, wherever it's got to. */
const keep = () => slots.keep(state.who, { run: state.run });

/** The same for what they get to keep. */
function remember(save: Save): void {
  set({ save });
  slots.keep(state.who, { save });
}

/** Milliseconds a new screen ignores you for, so a second tap meant for the last one doesn't press something on it. */
const SETTLES = 350;
let changed = -SETTLES;

/** Until then nothing looks like it can be pressed either, which is for the styles. */
function settle(): void {
  changed = performance.now();
  if (!state.feel.taps) return;
  const { dataset } = document.documentElement;
  dataset.settling = '';
  setTimeout(() => performance.now() - changed >= SETTLES - 5 && delete dataset.settling, SETTLES);
}

/** Once a driver's said no, whoever they tapped in the meantime is the one they've picked. It says who's still next. */
function nextUp(run: Run): State['next'] {
  const { next } = state;
  if (!next || run.phase !== 'booking' || performance.now() > next.until) return null;
  if (run.market.bid) return next;
  perform(run, { type: 'select', key: next.key });
  return null;
}

const screenOf = ({ phase, encounter }: Run): string => `${phase} ${encounter?.stage ?? ''}`;

function update(change: (run: Run) => void, action?: Action): void {
  if (!state.run) return;
  const run = structuredClone(state.run);
  const { phase } = run;
  let next: State['next'];
  if (state.feel.taps) run.grace = FEEL.taps.stays;
  else delete run.grace;
  try {
    change(run);
    next = nextUp(run);
  } catch (error) {
    console.error(error);
    game.breakDown();
    return;
  }
  trackChange(state.run, run, action, state.save);
  if (run.cutIn && run.cutIn.n !== state.run.cutIn?.n) cutIn(run.cutIn);
  if (run.phase === 'over') {
    const before = state.save;
    const save = bank(before, run);
    set({ save, run: null, screen: 'over', finished: { run, before } });
    slots.keep(state.who, { save, run: null });
    return;
  }
  if (screenOf(run) !== screenOf(state.run)) settle();
  if (run.phase === 'ride' && phase !== 'ride') onTheRoad = 0;
  set({ run, next });
  if (run.phase !== phase) keep();
}

/** `?stage=future` picks the city, `?city=aliens,rain` forces conditions, `?chase=1` sends the inspector after the first journey (`&again` if you've met), `?unusual` makes it a day he could come on (`&again` if you lost him yesterday), `?open` opens everything whatever level you're on, `?comeback` brings old encounters back on every journey and `?seed=7` repeats a day. For looking at rare things. */
/** Every journey has an old encounter come back, as if they'd had them all before. */
function returning(save: Save): Pick<StartOptions, 'loadout' | 'heard'> {
  const loadout = loadoutFor(save, isQuick(save));
  if (!new URLSearchParams(location.search).has('comeback')) return { loadout, heard: save.heard };
  return { loadout: { ...loadout, comebacks: 1 }, heard: [...save.heard, ...ENCOUNTERS.flatMap(({ recalls }) => recalls ?? [])] };
}

function asked(): { seed?: number; city?: CityId; conditions?: ConditionId[]; chase?: { again: boolean; on: number } } {
  const query = new URLSearchParams(location.search);
  const seed = Number(query.get('seed'));
  const chase = Number(query.get('chase'));
  const conditions = (query.get('city') ?? '').split(',').filter((id): id is ConditionId => id in CONDITIONS);
  const city = OPEN.find((id) => id === query.get('stage')) ?? conditions.map((id) => CONDITIONS[id].city)[0];
  return { ...(seed ? { seed } : {}), ...(city ? { city } : {}), ...(conditions.length > 0 ? { conditions } : {}), ...(chase ? { chase: { again: query.has('again'), on: chase - 1 } } : {}) };
}

/** Everything's open, or it's a day that somewhere's marked and he's there, if anybody's asked for that. Nothing that gets saved is any different. */
function expecting(save: Save): Save {
  const query = new URLSearchParams(location.search);
  return {
    ...save,
    ...(query.has('open') && { allOpen: true }),
    ...(query.has('unusual') && { inspectorSince: save.days + 1 - CHASE.every[0], inspectorDue: save.days + 1, inspectorBack: query.has('again') }),
  };
}

/** The cities they can choose from, and the one that's marked today. */
export const open = (): CityId[] => citiesFor(expecting(state.save));
export const marked = (): CityId | null => markedIn(expecting(state.save));
/** Whether that's because they lost him yesterday. */
export const isBack = (): boolean => expecting(state.save).inspectorBack;

export const game = {
  /** For a screen that's changed without the game changing, so that a tap meant for the last one doesn't press it. */
  settle,

  /** Another day. It has to be somewhere, so that's the first question, once there's more than one answer. */
  start(): void {
    const [only, ...others] = open();
    // Once there's a short day to choose, there's something to ask even with one city.
    const { city = others.length === 0 && !canBeQuick(state.save) ? only : undefined } = asked();
    if (city) game.go(city);
    else set({ screen: 'where', finished: null });
  },
  go(city: CityId): void {
    const { save } = state;
    const quick = isQuick(save);
    const run = startRun({
      seed: Math.floor(Math.random() * 2 ** 31),
      known: save.known,
      met: save.met,
      ...returning(save),
      trips: tripsIn(save),
      shown: save.shown,
      journeys: journeysOn(save),
      quick,
      firstDay: save.days === 0,
      basics: onBasics(expecting(save)),
      // Neither the inspector nor anything big that's been promised turns up on a short day. They wait.
      ...(!quick && chaseFor(expecting(save), city)),
      promised: quick ? null : promisedIn(save, city),
      city,
      ...asked(),
    });
    set({ run, screen: 'day', finished: null });
    keep();
    trackDay(run, save);
  },
  resume: (): void => set({ screen: 'day' }),
  home(): void {
    dropCutIn();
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
    update((run) => perform(run, action), action);
    keep();
  },
  /** Somebody else, for if the one who's thinking about it says no. */
  after(key: number): void {
    if (performance.now() - changed < SETTLES) return;
    set({ next: { key, until: performance.now() + FEEL.taps.remembers * 1000 } });
  },
  perk(id: PerkId): void {
    const before = state.save;
    const after = takePerk(before, id);
    if (after !== before) trackPerk(id, before);
    remember(after);
    const { finished, save } = state;
    // At the end of a day that's all there was to it, unless something else is new.
    if (finished && perksOwed(save) === 0 && unlockedBy(finished.before, save).length === 0) game.home();
  },
  /** Whose favourite they'd like to be, when it's a tie. */
  choose(id: CompanyId): void {
    remember(chooseCompany(state.save, id));
  },
  sound(change: Partial<SoundChoice>): void {
    const sound = { ...state.sound, ...change };
    set({ sound });
    slots.write(SOUND_KEY, sound);
  },
  /** Tries something out, or stops. */
  feel(id: FeelId, on: boolean): void {
    const feel = { ...state.feel, [id]: on };
    set({ feel });
    slots.write(FEEL_KEY, feel);
  },
  /** A new photo of the player. */
  pose(you: You): void {
    remember({ ...state.save, you });
  },
  /** Opens somebody's dossier, by itself or as one of these. Whatever's new in it is only new once. */
  open(id: DriverId, among?: readonly DriverId[]): void {
    const seen = state.save.read[id] ?? 0;
    const { all } = outAfter(id, tripsSoFar(state.save, state.run, id));
    const dossier = { id, read: seen, ...(among && { among }) };
    if (all <= seen) {
      set({ dossier });
      return;
    }
    const save = { ...state.save, read: { ...state.save.read, [id]: all } };
    set({ dossier });
    remember(save);
  },
  shut: (): void => set({ dossier: null }),
  /** They've read how a gauge works, so it doesn't have to open by itself again. Or what a stopped clock looks like, or what they're here to do. */
  /** Which length of day they want. It's remembered, so anybody in a hurry only says once. */
  length(quick: boolean): void {
    if ((state.save.quick === true) !== quick) remember({ ...state.save, quick });
  },
  explain(id: Save['explained'][number]): void {
    if (state.save.explained.includes(id)) return;
    remember({ ...state.save, explained: [...state.save.explained, id] });
  },
  /** Somebody else on the same phone. Whoever it was keeps everything, and the day they were in the middle of. */
  switchTo(who: number): void {
    dropCutIn();
    keep();
    slots.switchTo(who);
    set({ who, ...slots.sitIn(who), screen: 'home', finished: null, dossier: null });
  },
  /** Deletes one of them. It can be undone until somebody new starts there. */
  remove(who: number): void {
    keep();
    slots.remove(who);
    set(who === state.who ? slots.sitIn(who) : {});
  },
  bringBack(who: number): void {
    slots.bringBack(who);
    set(who === state.who ? slots.sitIn(who) : {});
  },
};

/* The clock */

let last = 0;
let carry = 0;
/** Seconds since the taxi last set off, for as long as anybody's been watching. */
let onTheRoad = Infinity;

/** Whether time is passing for the player at all right now. */
const live = ({ screen, run, dossier }: State): boolean =>
  screen === 'day' &&
  dossier === null &&
  !sideways() &&
  !reading() &&
  !atRedLight() &&
  !cuttingIn() &&
  !isHeld() &&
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
  update((run) => {
    const { brakes, finish, pickup } = state.feel;
    const speed = speedOf(run, onTheRoad, { brakes, pickup, finish: finish && !still() });
    onTheRoad += elapsed;
    advance(run, elapsed * speed);
  });
}

export function run(): void {
  watchCards();
  watchBack();
  requestAnimationFrame((now) => {
    last = now;
    frame(now);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) keep();
  });
  window.addEventListener('pagehide', keep);
}
