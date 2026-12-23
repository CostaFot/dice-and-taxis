import { driver } from '../content/drivers.ts';
import { offerBy, priceOf } from '../game/booking.ts';
import { type Level, levelFor } from '../game/progress.ts';
import { LAST, timeLeft } from '../game/time.ts';
import { CLOCK, DICE } from '../game/tuning.ts';
import type { ActiveEncounter, Band, ConditionId, DriverId, Run, SceneId } from '../game/types.ts';
import { encounter as encounterById } from '../content/encounters.ts';
import type { State } from '../ui/store.ts';
import type { EffectId } from './effects.ts';
import { LATE, LOUNGE, RADIO, type Tune } from './tunes.ts';

/**
 * What to play, worked out by comparing the game now with the game a moment ago. The rules don't
 * know there's any sound, and nothing in here makes any.
 */
export type Cue = {
  /** Seconds from now. */
  at?: number;
  /** Or seconds from the end of the one before it. */
  then?: number;
} & (
  | { play: EffectId; n?: number }
  | { scene: SceneId }
  | { news: ConditionId }
  | { horn: DriverId }
  | { who: DriverId; says: string }
  | { who: DriverId; hums: number }
  /** For phones that can. iPhones can't. */
  | { buzz: number | number[] }
);

/** Little things that happen on top of whatever else is going on. Anything else gets the floor to itself. */
const SMALL: ReadonlySet<EffectId> = new Set(['tap', 'pip', 'tick', 'level', 'good', 'bad', 'coin', 'photo']);
export const isSmall = (cue: Cue): boolean => 'buzz' in cue || ('play' in cue && SMALL.has(cue.play));

const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));

/* The time running out */

const TICK = 0.8;

/** A clock, for the last few minutes. `pace` is how many of them there are to a second. */
function tickCues(was: Run, run: Run, pace: number): Cue[] {
  const beat = (at: Run) => Math.floor(at.clock / (TICK * pace));
  return timeLeft(run).hurry === 'last' && beat(run) !== beat(was) ? [{ play: 'tick', n: beat(run) % 2 }] : [];
}

const justMissedIt = (was: Run, run: Run): boolean => timeLeft(run).hurry === 'late' && timeLeft(was).hurry !== 'late';

/** When minutes drop off the countdown, or land on it. The styles have the same numbers. */
const BLOCKS = { lost: { first: 0.46, gap: 0.06 }, saved: { first: 0.22, gap: 0.09 } };

/** One for each minute the last encounter cost you, going down, or saved you, going up. */
function minuteCues(was: Run, run: Run): Cue[] {
  if (justMissedIt(was, run)) return [{ at: 0.3, play: 'cuckoo' }];
  const { spare, full } = timeLeft(run);
  const from = clamp(timeLeft(was).spare, 0, full);
  const to = clamp(spare, 0, full);
  if (Math.abs(to - from) < 0.5) return [];
  const { first, gap } = to < from ? BLOCKS.lost : BLOCKS.saved;
  const blocks = Math.min(9, Math.ceil(Math.max(from, to)) - Math.floor(Math.min(from, to)));
  return Array.from({ length: blocks }, (_, n) => ({ at: first + gap * n, play: to < from ? 'bad' : 'good', n }));
}

/* How it went */

const STINGS: Record<Band, readonly EffectId[]> = {
  brilliant: ['airhorn', 'tada', 'heavens'],
  fine: ['rimshot', 'polite', 'deskBell'],
  rough: ['slide', 'boing', 'whoopee'],
  disaster: ['trombone', 'pipe', 'boom'],
};

/** Goes round instead of picking, so it's never the same joke twice running. */
const nextOf = <T>(items: readonly T[], turn: number): T => items[turn % items.length] as T;

function outcomeCues(run: Run, active: ActiveEncounter): Cue[] {
  const { outcome, roll, good } = active;
  if (!outcome) return [];
  const turn = run.seen.length + run.index + (active.rerolled ? 1 : 0);
  let sting: EffectId;
  if (outcome.stranded) sting = 'crash';
  else if (active.revealed) sting = 'drama';
  // No dice, no drama.
  else if (!roll) sting = good ? 'deskBell' : 'gulp';
  else {
    const went = roll.band === 'brilliant' || roll.band === 'fine';
    // A trait can turn it round, and then the dice are the last thing to go by.
    const band: Band = went === good ? roll.band : good ? 'fine' : 'rough';
    sting = nextOf(STINGS[band], turn);
  }
  const cues: Cue[] = [{ play: sting }];
  const change = (outcome.money ?? 0) + (outcome.refund ?? 0);
  if (change > 0) cues.push({ then: -0.35, play: 'kaching', n: Math.max(4, outcome.money ?? 6) });
  else if (change < 0) cues.push({ then: -0.2, play: 'coin' });
  if (!good) cues.push({ at: 0, buzz: outcome.stranded || roll?.band === 'disaster' ? [90, 60, 160] : 70 });
  return cues;
}

/** The dice land, then everything that's added to them lands, one rung at a time. */
function rollCues(active: ActiveEncounter): Cue[] {
  const steps = active.roll?.steps ?? [];
  let ups = 0;
  let downs = 0;
  return [
    { play: 'rattle' },
    { at: 0.25, play: 'drumroll', n: DICE.tumbling - 0.25 },
    { at: DICE.tumbling, play: 'clack' },
    { at: DICE.tumbling, buzz: 25 },
    ...steps.map(({ value }, i): Cue => ({ at: DICE.tumbling + DICE.step * (i + 1), ...(value > 0 ? { play: 'good', n: ups++ } : { play: 'bad', n: downs++ }) })),
  ];
}

function encounterCues(was: Run, run: Run, active: ActiveEncounter): Cue[] {
  const before = was.encounter;
  const who = run.ride?.driver;
  if (!before && who) return [{ play: 'scratch' }, { then: -0.1, scene: encounterById(active.id).scene }, { then: -0.25, who, says: active.says }];
  if (!before || before.stage === active.stage) return [];
  if (active.stage === 'result') return outcomeCues(run, active);
  if (active.stage === 'rolling') {
    const extra: Cue[] = run.money < was.money ? [{ play: 'coin' }] : [];
    return [...(before.stage === 'result' ? [{ play: 'shout' } satisfies Cue] : extra), ...rollCues(active)];
  }
  return [];
}

/* Finding a car */

function bookingCues(was: Run, run: Run, music: boolean): Cue[] {
  const { market } = run;
  const old = was.market;
  const offer = offerBy(run, market.selected);

  if (market.bid && !old.bid) {
    const asked = offerBy(run, market.bid.key);
    return asked ? [{ who: asked.driver, hums: market.bid.left }] : [];
  }
  if (old.bid && !market.bid) {
    const asked = offerBy(run, old.bid.key);
    if (asked?.says) return [{ play: 'buzzer' }, { at: 0, buzz: 60 }, { at: 0.42, who: asked.driver, says: asked.says }];
  }
  if (run.sobStory && !was.sobStory) return [{ play: 'violin' }];
  if (run.paused > 0 && was.paused <= 0) return [{ play: 'bingbong' }];
  if (run.known.length > was.known.length) return [{ play: 'drama' }];
  if (offer?.voucher && offerBy(was, offer.key)?.voucher === false) return [{ play: 'rip' }, { then: 0, play: 'kaching', n: 6 }];

  if (market.refreshes > old.refreshes) return [{ play: 'shuffle' }];
  if (market.wave > old.wave) return [{ play: 'shift' }];
  if (offer && market.selected !== old.selected) return [{ horn: offer.driver }];
  if (!offer && old.selected !== null) return [{ play: 'drivesOff' }];
  if (offer && market.amount !== old.amount) return [{ play: 'pip', n: clamp(market.amount - priceOf(offer), -14, 19) }];
  if (justMissedIt(was, run)) return [{ play: 'cuckoo' }];
  // The music says it better, if there is any.
  return music ? [] : tickCues(was, run, CLOCK.booking);
}

/** Close enough to hear them coming. */
const NEARLY_HERE = 2.4;

function drivingCues(was: Run, run: Run): Cue[] {
  const { ride } = run;
  if (!ride || !was.ride) return [];
  if (run.phase === 'pickup') {
    const near = ride.pickup.left <= NEARLY_HERE && was.ride.pickup.left > NEARLY_HERE;
    if (near) return [{ horn: ride.driver }];
  }
  return tickCues(was, run, CLOCK.driving);
}

/* How the day's going */

const newsFor = (run: Run): Cue[] => run.conditions.filter(({ since }) => since === run.index).map(({ id }) => ({ then: 0.1, news: id }));

function resultCues(run: Run): Cue[] {
  const result = run.results.at(-1);
  if (!result) return [];
  const cues: Cue[] = [{ play: 'stamp' }, { at: 0, buzz: 40 }];
  for (let n = 0; n < result.stars; n++) cues.push({ at: STARS.first + STARS.gap * n, play: 'star', n });
  if (result.onTime) cues.push({ then: -0.35, play: 'kaching', n: 9 });
  else if (result.missed === 'late') cues.push({ then: 0.1, play: 'trombone' });
  else if (result.missed === 'broke') cues.push({ then: 0.2, play: 'coin' }, { then: -0.4, play: 'violin' });
  else cues.push({ then: 0.25, play: 'crickets' }, { then: -0.9, play: 'cough' });
  return cues;
}

/** When each star on the results screen turns up. The styles have the same numbers. */
export const STARS = { first: 0.45, gap: 0.27 };

/** Seconds before the level bar starts filling, and how long it takes. With the sound on it waits for the band. */
export const BAR = { quiet: 0.5, loud: 2.8, fills: 1.4 };

/** Points on the bar at a moment, from 0 when it starts to 1 when it's done. */
export const barAt = (from: number, to: number, share: number): number => Math.round(from + (to - from) * (1 - (1 - clamp(share, 0, 1)) ** 3));

/** The bar going up, and a ding ding ding for every level it goes past. */
export function levelCues(from: number, to: number): Cue[] {
  const cues: Cue[] = [];
  let last: Level = levelFor(from);
  let shown = -1;
  for (let share = 0; share <= 1.0001; share += 0.02) {
    const level = levelFor(barAt(from, to, share));
    const at = BAR.loud + BAR.fills * share;
    const full = Math.floor((level.into / level.cost) * 16);
    if (level.number > last.number) cues.push({ at, play: 'levelUp' }, { at, buzz: [30, 50, 30, 50, 80] });
    else if (full !== shown && share > 0) cues.push({ at, play: 'level', n: level.into / level.cost });
    shown = full;
    last = level;
  }
  return cues;
}

function overCues({ finished, save }: State): Cue[] {
  if (!finished) return [];
  const { run, before } = finished;
  const endings: Record<string, Cue[]> = {
    complete: [{ play: run.misses === 0 ? 'fanfare' : 'flatFanfare' }],
    broke: [{ play: 'coin' }, { at: 0.55, play: 'violin' }],
  };
  return [...(endings[run.ending ?? ''] ?? [{ play: 'funeral' }]), ...levelCues(before.points, save.points)];
}

export function cuesFor(before: State, after: State): Cue[] {
  if (after.screen === 'broken') return before.screen === 'broken' ? [] : [{ play: 'broken' }];
  if (after.screen === 'over' && before.screen !== 'over') return overCues(after);
  const perks = (state: State) => Object.values(state.save.perks).reduce((sum, rank) => sum + (rank ?? 0), 0);
  if (perks(after) > perks(before)) return [{ play: 'power' }];
  if (after.save.you && after.save.you !== before.save.you) return [{ play: 'photo' }];

  const { run } = after;
  if (after.screen !== 'day' || !run) return [];
  const was = before.run;
  // A new day, or one that's being carried on with, which has nothing new to say.
  if (before.screen !== 'day' || !was) return was?.seed === run.seed ? [] : [{ play: 'logo' }, ...newsFor(run)];
  if (was === run) return [];

  if (run.phase === was.phase) {
    if (run.phase === 'booking') return bookingCues(was, run, after.sound.music);
    if (run.phase === 'encounter' && run.encounter) return encounterCues(was, run, run.encounter);
    return drivingCues(was, run);
  }
  switch (run.phase) {
    case 'brief':
      return newsFor(run);
    case 'booking':
      if (was.phase === 'brief') return [{ play: 'whistle' }];
      return was.phase === 'encounter' ? [{ play: 'cardoor' }, { then: 0, play: 'drivesOff' }] : [];
    case 'pickup':
      return run.ride ? [{ play: 'kaching', n: run.ride.fare }, { at: 0, buzz: [30, 40, 30] }, { then: -0.4, who: run.ride.driver, says: run.ride.says }] : [];
    case 'cancelled':
      return run.ride ? [{ play: 'hangUp' }, { then: 0.05, who: run.ride.driver, says: driver(run.ride.driver).cancelReason }] : [];
    case 'ride':
      if (!run.ride) return [];
      if (was.phase === 'encounter') return [...minuteCues(was, run), { then: -0.2, who: run.ride.driver, says: run.ride.says }];
      return [{ play: 'cardoor' }, { at: 0, buzz: 40 }, { then: 0.05, play: 'engineStart' }, { then: -0.4, who: run.ride.driver, says: run.ride.says }];
    case 'encounter':
      return run.encounter ? encounterCues(was, run, run.encounter) : [];
    case 'results':
      return resultCues(run);
    default:
      return [];
  }
}

/* Music */

export interface Score {
  tune: Tune;
  /** Which one it is in `LEVELS`. */
  id: string;
  rate: number;
  loud: number;
  /** The highest and lowest it lets through, in Hz. A radio in a car, or a car down the road. */
  top: number;
  bottom: number;
}

const LOBBY: Score = { tune: LOUNGE, id: 'music/lounge', rate: 1, loud: 1, top: 9000, bottom: 60 };

/** What should be playing right now, if anything. */
export function scoreFor({ screen, run }: State): Score | null {
  if (screen === 'broken') return null;
  if (screen !== 'day' || !run) return LOBBY;
  if (run.phase === 'booking') {
    const { spare, full, hurry } = timeLeft(run);
    // No signal. You can still hear it through the wall.
    if (run.paused > 0) return { ...LOBBY, rate: 0.62, loud: 1.5, top: 380 };
    if (hurry === 'last') return { ...LOBBY, tune: LATE, id: 'music/late', rate: 1.9 - 0.9 * (spare / LAST) };
    // Nothing left to hurry for.
    if (hurry === 'late') return { ...LOBBY, rate: 0.82, top: 2400 };
    return { ...LOBBY, rate: 1.4 - 0.4 * clamp(spare / full, 0, 1) };
  }
  if ((run.phase === 'pickup' || run.phase === 'ride') && run.ride) {
    const { driver: id, pickup } = run.ride;
    const near = run.phase === 'ride' ? 1 : clamp(1 - pickup.left / Math.max(1, pickup.total), 0, 1);
    return { tune: RADIO[id], id: `music/${id}`, rate: 1, loud: 0.25 + 0.75 * near, top: 260 * 21 ** near, bottom: 60 + 130 * near };
  }
  // Nobody has the radio on for this bit.
  if (run.phase === 'encounter' || run.phase === 'cancelled') return null;
  return LOBBY;
}
