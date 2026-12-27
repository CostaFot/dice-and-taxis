import { COMPANY_IDS } from '../content/companies.ts';
import { driver } from '../content/drivers.ts';
import { INSPECTOR } from '../content/inspector.ts';
import { MOVES } from '../content/powers.ts';
import { offerBy, priceOf } from '../game/booking.ts';
import { FEEL } from '../feel.ts';
import { behindBy, CLOSE, FAR, isChased } from '../game/chase.ts';
import { slipIn } from '../game/familiar.ts';
import { madeOn } from '../game/money.ts';
import { formsOf, isTurn, stateOf } from '../game/powers.ts';
import { type Level, levelFor } from '../game/progress.ts';
import { tale } from '../game/ride.ts';
import { cityFor, isLastMiss } from '../game/run.ts';
import { partingFrom } from '../game/singing.ts';
import { clockLeft, LAST, timeLeft } from '../game/time.ts';
import { CLOCK, DICE } from '../game/tuning.ts';
import type { Unlock } from '../game/unlocked.ts';
import type { ActiveEncounter, Band, CityId, ConditionId, DriverId, Form, FormId, MoveId, Ride, Run, SceneId, SongId } from '../game/types.ts';
import { isWarned } from '../ui/driving.ts';
import { buzzFor, lossIn, weightOf } from '../ui/losses.ts';
import type { State } from '../ui/store.ts';
import type { BootId, Turns } from './boot.ts';
import type { EffectId } from './effects.ts';
import { GOT_THERE, WON } from './march.ts';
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
  /** On top of whatever else is going on, instead of having the floor to itself. */
  over?: boolean;
} & (
  | { play: EffectId; n?: number }
  | { boot: Exclude<BootId, 'opening'>; n?: number }
  | { opens: Turns }
  | { scene: SceneId }
  | { news: ConditionId }
  | { horn: DriverId }
  | { form: FormId }
  | { move: MoveId }
  | { who: DriverId; says: string }
  | { who: DriverId; hums: number }
  /** A bit of it on the way, and the whole song once you're there. */
  | { by: DriverId; sings: SongId; whole?: boolean }
  /** For phones that can. iPhones can't. */
  | { buzz: number | number[] }
  /** Nothing at all for so many seconds, from now. Not even the music. Whatever else there is has to wait for it to finish by itself. */
  | { silence: number }
);

/** Little things that are always on top of whatever else is going on. */
const SMALL: ReadonlySet<EffectId> = new Set(['tap', 'pip', 'tick', 'level', 'good', 'bad', 'coin', 'photo', 'poke', 'toot', 'bounce', 'unlock', 'arrivals', 'squeal', 'tink']);
export const isSmall = (cue: Cue): boolean => 'buzz' in cue || cue.over === true || ('play' in cue && SMALL.has(cue.play));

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

/** What's gone into the purse or out of it, in time with the coins. */
function moneyCues(was: Run, run: Run, at = 0): Cue[] {
  if (run.money > was.money) return [{ at: at + 0.1, play: 'kaching', n: run.money - was.money }];
  return run.money < was.money ? [{ at, play: 'coin' }] : [];
}

/* How it went */

const STINGS: Record<Band, readonly EffectId[]> = {
  brilliant: ['airhorn', 'tada', 'heavens'],
  fine: ['rimshot', 'polite', 'deskBell'],
  rough: ['slide', 'boing', 'whoopee'],
  disaster: ['trombone', 'pipe', 'boom'],
};

const wentWell = (band: Band): boolean => band === 'brilliant' || band === 'fine';

/** Goes round instead of picking, so it's never the same joke twice running. */
function sting(run: Run, active: ActiveEncounter, band: Band): Cue {
  const jokes = STINGS[band];
  return { play: jokes[(run.seen.length + run.index + (active.rerolled ? 1 : 0)) % jokes.length] as EffectId };
}

/** What a phone does about something going wrong. It's always the same, unless it goes by what that cost, and then nothing's lost if a trait's about to put it right. */
function thud(run: Run, at: number, usual: number | number[], losses?: boolean): Cue[] {
  if (!losses) return [{ at, buzz: usual }];
  const loss = lossIn(run);
  return loss ? [{ at, buzz: buzzFor(weightOf(loss)) }] : [];
}

/**
 * How a stop went is stamped onto the sheet, and what happened comes up under it. Seconds from when the result's there:
 * when the stamp starts down, and how long it takes to hit. The styles get both from here.
 */
export const TAG = { stamp: 0.1, falls: 0.3 } as const;

/** Whatever the dice haven't said already. */
function outcomeCues(run: Run, active: ActiveEncounter, losses?: boolean): Cue[] {
  const { outcome, roll, good, revealed } = active;
  if (!outcome) return [];
  // Its name comes down on top of whatever else there is. Something that's come out has a card instead.
  const tag: Cue[] = revealed && !outcome.stranded ? [] : [{ at: TAG.stamp, play: 'stamp' }];
  if (outcome.stranded) return [{ play: 'crash' }, ...tag, ...thud(run, 0, [90, 60, 160], losses)];
  // The dice had it wrong, because of something about the driver.
  const turned = roll !== null && wentWell(roll.band) !== good;
  const cues: Cue[] = good || (roll && !turned) ? [] : thud(run, 0, 70, losses);
  if (revealed) return [{ play: 'drama' }, ...cues];
  // No dice, no drama.
  if (!roll) return [{ play: good ? 'deskBell' : 'gulp' }, ...tag, ...cues];
  return turned ? [sting(run, active, good ? 'fine' : 'rough'), ...tag, ...cues] : [...tag, ...cues];
}

/** The dice land, then everything that's added to them lands, one rung at a time, and then you know. */
function rollCues(run: Run, active: ActiveEncounter, losses?: boolean): Cue[] {
  if (!active.roll) return [];
  const { steps, band } = active.roll;
  const known = DICE.tumbling + DICE.step * steps.length;
  let ups = 0;
  let downs = 0;
  return [
    { play: 'rattle' },
    { at: 0.25, play: 'drumroll', n: DICE.tumbling - 0.25 },
    { at: DICE.tumbling, play: 'clack' },
    { at: DICE.tumbling, buzz: 25 },
    ...steps.map(({ value }, i): Cue => ({ at: DICE.tumbling + DICE.step * (i + 1), ...(value > 0 ? { play: 'good', n: ups++ } : { play: 'bad', n: downs++ }) })),
    { ...sting(run, active, band), at: known + 0.05 },
    ...(wentWell(band) ? [] : thud(run, known, band === 'disaster' ? [90, 60, 160] : 70, losses)),
  ];
}

function encounterCues(was: Run, run: Run, active: ActiveEncounter, losses?: boolean): Cue[] {
  const before = was.encounter;
  const who = run.ride?.driver;
  if (!before && who) return [{ play: 'scratch' }, { then: -0.1, scene: tale(run, active).scene }, { then: -0.25, who, says: active.says }];
  if (!before) return [];
  if (before.stage === active.stage) return askedCues(was, run);
  // Some of the choices cost money.
  const paid = moneyCues(was, run);
  if (active.stage === 'result') return [...paid, ...outcomeCues(run, active, losses)];
  if (active.stage === 'rolling') {
    if (before.stage !== 'result') return [...paid, ...rollCues(run, active, losses)];
    // It's either a deal or a lot of shouting. The dice drown out whatever's said about it.
    const moved = movedCues(was, run);
    return [...(moved.length > 0 ? moved : [{ play: 'shout' } satisfies Cue]), ...rollCues(run, active, losses)];
  }
  return [];
}

/* Drivers who turn into things */

/**
 * The red light over the whole city, for somebody who's lost their temper (`redLight` on their form). It `starts` this
 * many seconds after `startsRedLight` says so, and everything else is in seconds from there: when their eyes come and
 * go, when the amber comes on, when it all starts to fade and when that's over. The taxi and the clock wait for all of it
 * (`lights.ts`), so any longer and it's in the way. `RedLight.tsx` draws it.
 */
export const RED_LIGHT = { starts: 0.1, eyes: [0.35, 0.9], amber: 1.45, fades: 2.2, lasts: 3 } as const;

/**
 * Seconds until a driver turns into this, once they've carried on. The minutes and the money go first, unless there's a
 * red light. Then they've changed by the time their eyes are on the map.
 */
export const turnsAfter = ({ redLight }: Form): number => (redLight ? RED_LIGHT.starts + RED_LIGHT.eyes[0] : 1);

/** Whether they've just carried on with somebody who's turned into that, for the first time on this ride. */
export function startsRedLight(was: Run, run: Run): boolean {
  if (was.phase !== 'encounter' || run.phase !== 'ride' || !run.ride) return false;
  const before = was.ride?.been ?? [];
  return formsOf(run, run.ride).some(({ id, redLight }) => redLight && !before.includes(id));
}

/** What the meter's made of them, if it's something else now. */
function turnCues(was: Run, run: Run): Cue[] {
  const { ride } = run;
  if (!ride || was.ride?.driver !== ride.driver) return [];
  const form = stateOf(run, ride);
  if (!form || form.id === stateOf(was, was.ride)?.id) return [];
  // There's something to see for this one, if they've just come from somewhere.
  return [{ ...(isTurn(form) && was.phase !== run.phase ? { at: turnsAfter(form) } : { then: -0.1 }), form: form.id }];
}

/** They've been asked to do something. */
function movedCues(was: Run, run: Run): Cue[] {
  const move = run.ride?.moves?.at(-1);
  if (!move || run.ride?.moves?.length === was.ride?.moves?.length) return [];
  const { form, boost } = MOVES[move];
  return [...moneyCues(was, run), ...(form ? [{ form }] : boost?.form ? [] : [{ move }]), ...turnCues(was, run)];
}

/** The same, with what they've got to say about it. Or something's just occurred to them. */
function askedCues(was: Run, run: Run): Cue[] {
  const saying = (at: Run) => at.encounter?.says ?? at.ride?.says;
  const says = saying(run);
  const moved = movedCues(was, run);
  if (!run.ride || !says || (moved.length === 0 && says === saying(was))) return moved;
  return [...moved, { then: -0.1, who: run.ride.driver, says }];
}

/** Somebody who's called it off, making a run for it. They hang up once they're out of sight. */
const bolting: Cue[] = [{ at: 0, buzz: [80, 40, 120] }, { play: 'bolt' }];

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
  if (offer?.voucher && offerBy(was, offer.key)?.voucher === false) return [{ play: 'rip' }, { then: 0, play: 'kaching', n: 12 }];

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

function drivingCues(was: Run, run: Run, brakes?: boolean): Cue[] {
  const { ride } = run;
  if (!ride || !was.ride) return [];
  if (run.phase === 'pickup') {
    const near = ride.pickup.left <= NEARLY_HERE && was.ride.pickup.left > NEARLY_HERE;
    if (near) return [{ horn: ride.driver }];
  }
  // He's stopped for something else.
  if (run.chase?.ended === 'away' && !was.chase?.ended) return [{ play: 'deskBell' }, { then: 0, play: 'polite' }];
  if (brakes && isWarned(run) && !isWarned(was)) return [{ play: 'squeal' }];
  const asked = askedCues(was, run);
  return asked.length > 0 ? asked : tickCues(was, run, CLOCK.driving);
}

/* How the day's going */

const newsFor = (run: Run): Cue[] => [
  ...run.conditions.filter(({ since }) => since === run.index).map(({ id }): Cue => ({ then: 0.1, news: id })),
  ...(isChased(run) ? [{ then: 0.1, play: 'pursued' } satisfies Cue] : []),
];

/**
 * What they say on the way out, for the ones who say anything. If it's a song, it's the whole song, and it waits for
 * anything they've got to say first. It starts this many seconds in, or else as soon as whatever's before it is over.
 */
function partingCues(run: Run, music: boolean, at?: number): Cue[] {
  const first = at === undefined ? { then: 0.2 } : { at };
  // Something they've never told you before, in their own words. Otherwise it's whatever they say at the kerb.
  const slip = slipIn(run);
  const parting = partingFrom(run);
  const told: Cue[] = slip ? [{ ...first, who: slip.id, says: slip.says }] : [];
  if (parting?.sings && music) return [...told, { ...(slip ? { then: 0.2 } : first), by: parting.id, sings: parting.sings, whole: true }];
  return slip || !parting ? told : [{ ...first, who: parting.id, says: parting.says }];
}

function resultCues(was: Run, run: Run, music: boolean, finish = false): Cue[] {
  const result = run.results.at(-1);
  if (!result) return [];
  if (finish && isLastMiss(run)) {
    const { silence } = FEEL.finish;
    return [{ silence }, ...resultCues(was, run, music).map((cue) => (cue.at === undefined ? cue : { ...cue, at: cue.at + silence }))];
  }
  const { stamp, stars, made, lands, report } = SHOWS;
  const cues: Cue[] = [{ at: stamp, play: 'stamp' }, { at: stamp, buzz: 40 }];
  for (let n = 0; n < result.stars; n++) cues.push({ at: stars.first + stars.falls + stars.gap * n, play: 'star', n });
  const sum = madeOn(result);
  if (sum > 0) cues.push({ at: lands, play: 'kaching', n: sum });
  else if (sum < 0) cues.push({ at: made, play: 'coin' });
  // It's come to nothing, but there's still what they've just been paid.
  else cues.push(...moneyCues(was, run, made));
  const slip = slipIn(run);
  // Whoever brought them has rated them by then. The stars make their own noise, once somebody can see them.
  const rated = result.review ? report + ratedIn(result.review.stars) : undefined;
  if (result.onTime) {
    if (slip) cues.push({ at: rated ?? report, play: slip.talent ? 'heavens' : 'rip' });
    // What they'd been hiding all day.
    else if (result.learned) cues.push({ at: rated ?? report, play: 'drama' });
    return [...cues, ...partingCues(run, music, slip || result.learned ? undefined : rated)];
  }
  if (result.missed === 'late') cues.push({ at: SHOWS.sorry, play: 'trombone' }, ...partingCues(run, music, rated));
  else if (result.missed === 'broke') cues.push({ then: 0.2, play: 'coin' }, { then: -0.4, play: 'violin' });
  else cues.push({ then: 0.25, play: 'crickets' }, { then: -0.9, play: 'cough' });
  return cues;
}

/**
 * When everything on the results happens, in seconds, and the screen goes by the same numbers. How you did comes first,
 * then the money, then whoever brought you. That's three seconds, and a tap in that time brings up all of it.
 */
export const SHOWS = {
  stamp: 0.1,
  /** Being late gets a trombone, straight after the stamp. */
  sorry: 0.5,
  /** The three for how you did, one after another, and how long each of them takes to come down. */
  stars: { first: 0.5, gap: 0.24, falls: 0.12 },
  /** What you made comes up, sets off for the purse and gets there. If you've lost money it leaves the purse at the first of these, and gets to where it says so at the second. */
  made: 1.15,
  leaves: 1.5,
  lands: 1.85,
  /** The purse has finished counting. Until then a tap on the results only hurries them up. */
  counted: 2.4,
  /** The driver's report. On a small phone it's further down, and it waits until somebody's got that far. */
  report: 2.1,
} as const;

/** The driver's own stars, in seconds from when their face turns up. */
export const RATES = { first: 0.35, gap: 0.15 } as const;

/** How long it takes them to give you this many, and for the last one to have finished ringing. */
export const ratedIn = (stars: number): number => RATES.first + RATES.gap * stars + 0.2;

/** Somebody's face turning up, and each of the stars they've given you. */
export const FACE: Cue = { play: 'arrivals', n: 1 };
export const tinkFor = (n: number): Cue => ({ play: 'tink', n });

/** Seconds before the level bar starts filling, and how long it takes. */
export const BAR = { waits: 0.6, fills: 1.6 };

/** Points on the bar at a moment, from 0 when it starts to 1 when it's done. */
export const barAt = (from: number, to: number, share: number): number => Math.round(from + (to - from) * (1 - (1 - clamp(share, 0, 1)) ** 3));

/** The bar going up, and a ding ding ding for every level it goes past. */
export function levelCues(from: number, to: number): Cue[] {
  const cues: Cue[] = [];
  let last: Level = levelFor(from);
  let shown = -1;
  for (let share = 0; share <= 1.0001; share += 0.02) {
    const level = levelFor(barAt(from, to, share));
    const at = BAR.waits + BAR.fills * share;
    const full = Math.floor((level.into / level.cost) * 16);
    if (level.number > last.number) cues.push({ at, play: 'levelUp' }, { at, buzz: [30, 50, 30, 50, 80] });
    else if (full !== shown && share > 0) cues.push({ at, play: 'level', n: level.into / level.cost });
    shown = full;
    last = level;
  }
  return cues;
}

/** Seconds from a card turning over to whoever's on it turning up. */
export const TURNS = 0.15;
/** The most faces on the card for more drivers. There isn't room for all of them. */
export const CROWD = 12;

/** Something new, once its card's turned over. `n` is how many there were before it. */
export function unlockCues(unlock: Unlock, n: number): Cue[] {
  const pop: Cue = { play: 'unlock', n };
  if ('city' in unlock) return [pop, { at: 0, buzz: [30, 50, 90] }, { at: TURNS, play: 'tada' }];
  if ('companies' in unlock) return [pop, { at: 0, buzz: 30 }, { at: TURNS, play: 'arrivals', n: COMPANY_IDS.length }];
  if ('favourite' in unlock) return [pop, { at: 0, buzz: 30 }, { at: TURNS, play: 'arrivals', n: 1 }];
  if ('wanted' in unlock) return [pop, { at: 0, buzz: 30 }, { at: TURNS, play: 'arrivals', n: unlock.wanted.length }];
  if ('welcome' in unlock) return [pop, { at: 0, buzz: 30 }, { at: TURNS, play: 'coin' }];
  if ('drivers' in unlock) return [pop, { at: 0, buzz: 30 }, { at: TURNS, play: 'arrivals', n: Math.min(unlock.drivers.length, CROWD) }];
  return [pop, { at: 0, buzz: 30 }];
}

/** Seconds for the paper to hit the mat. The same as in `paper.css`. */
const THUD = 0.78;

/** The paper turns up. The points are over the page, and they have their own. */
function overCues({ finished }: State): Cue[] {
  if (!finished) return [];
  const { run } = finished;
  const endings: Record<string, Cue[]> = {
    complete: [{ play: run.misses === 0 ? 'fanfare' : 'flatFanfare' }],
    broke: [{ play: 'coin' }, { at: 0.55, play: 'violin' }],
  };
  return [...(endings[run.ending ?? ''] ?? [{ play: 'funeral' }]), { at: THUD, play: 'stamp' }];
}

/** Whatever they've got to say, unless they'd sooner sing it. Anybody who's turned the music off has turned that off too. */
const spoken = ({ driver: id, says, sings }: Ride, music: boolean): Cue => (sings && music ? { by: id, sings } : { who: id, says });

export function cuesFor(before: State, after: State): Cue[] {
  if (after.screen === 'broken') return before.screen === 'broken' ? [] : [{ play: 'broken' }];
  if (after.screen === 'over' && before.screen !== 'over') return overCues(after);
  // Nobody's had their photo taken. It's somebody else.
  if (after.who !== before.who) return [];
  if (after.save.you && after.save.you !== before.save.you) return [{ play: 'photo' }];
  if (after.dossier && after.dossier !== before.dossier) {
    const { id } = after.dossier;
    return [{ horn: id }, { then: 0.05, who: id, says: driver(id).quote }];
  }

  const { run } = after;
  if (after.screen !== 'day' || !run) return [];
  const was = before.run;
  // A new day, or one that's being carried on with, which has nothing new to say.
  if (before.screen !== 'day' || !was) return was?.seed === run.seed ? [] : [{ play: 'logo' }, ...newsFor(run)];
  if (was === run) return [];

  if (run.phase === was.phase) {
    if (run.phase === 'booking') return bookingCues(was, run, after.sound.music);
    if (run.phase === 'encounter' && run.encounter) return encounterCues(was, run, run.encounter, after.feel.losses);
    if (run.phase === 'results') return moneyCues(was, run);
    return drivingCues(was, run, after.feel.brakes);
  }
  const { getaway } = after.feel;
  switch (run.phase) {
    case 'brief':
      return newsFor(run);
    case 'booking':
      if (was.phase === 'brief') return [{ play: 'whistle' }];
      return was.phase === 'encounter' ? [{ play: 'cardoor' }, { then: 0, play: 'drivesOff' }] : [];
    case 'pickup':
      return run.ride ? [{ play: 'kaching', n: run.ride.fare }, { at: 0, buzz: [30, 40, 30] }, { then: -0.4, who: run.ride.driver, says: run.ride.says }] : [];
    case 'cancelled':
      return run.ride ? [...(getaway ? bolting : []), { ...(getaway ? { then: 0 } : {}), play: 'hangUp' }, { then: 0.05, who: run.ride.driver, says: driver(run.ride.driver).cancelReason }] : [];
    case 'ride':
      if (!run.ride) return [];
      if (was.phase === 'encounter') return [...moneyCues(was, run), ...minuteCues(was, run), ...turnCues(was, run), { then: -0.2, ...spoken(run.ride, after.sound.music) }];
      return [{ play: 'cardoor' }, { at: 0, buzz: 40 }, { then: 0.05, play: 'engineStart' }, ...(isChased(run) ? [{ then: -0.3, play: 'pursued' } satisfies Cue] : []), { then: -0.4, who: run.ride.driver, says: run.ride.says }];
    case 'encounter':
      return run.encounter ? encounterCues(was, run, run.encounter, after.feel.losses) : [];
    case 'results':
      return resultCues(was, run, after.sound.music, after.feel.finish);
    default:
      return [];
  }
}

/* Music */

/** A driver's own music. It gets ready while you wait for the car, starts when you get in, and goes on until you've finished with them. */
export interface Theming {
  who: DriverId;
  city: CityId;
  /** The car isn't here yet. */
  waits: boolean;
  loud: number;
  /** The highest it lets through, in Hz. */
  top: number;
  /** The inspector's after them, so his band had better come as well. */
  followed?: boolean;
  /** Where he's got to. Once there isn't one, he fades out. */
  near?: { close: number; stopped: boolean; loud: number };
  /** Takes its time getting there, because somebody else is arriving or leaving. */
  gently?: boolean;
}

export interface Score {
  tune: Tune;
  /** Which one it is in `LEVELS`. */
  id: string;
  rate: number;
  loud: number;
  /** The highest and lowest it lets through, in Hz. A radio in a car, or a car down the road. */
  top: number;
  bottom: number;
  /** What takes over from the tune, if it's ready. */
  theme?: Theming;
}

const LOBBY: Score = { tune: LOUNGE, id: 'music/lounge', rate: 1, loud: 1, top: 9000, bottom: 60 };

/**
 * On hold. Which tune it is goes by the clock, so that looking at one driver after another doesn't keep
 * starting and stopping them. How it's played goes by whoever you're looking at, which nobody has to stop for.
 */
function holding(run: Run): Score {
  const { spare, full, hurry } = timeLeft(run);
  const panic = clockLeft(run).hurry === 'last';
  const on: Score = panic ? { ...LOBBY, tune: LATE, id: 'music/late', rate: 1.9 - 0.9 * clamp(spare / LAST, 0, 1) } : LOBBY;
  // No signal. You can still hear it through the wall.
  if (run.paused > 0) return { ...on, rate: 0.62, loud: 1.5, top: 380 };
  if (panic) return on;
  // Nothing left to hurry for.
  if (hurry === 'late') return { ...on, rate: 0.82, top: 2400 };
  return { ...on, rate: 1.4 - 0.4 * clamp(spare / full, 0, 1) };
}

/** How far he's got: 0 a couple of streets back, and 1 on their bumper. */
const closeTo = (run: Run, ride: Ride): number => clamp((FAR - (behindBy(run, ride) ?? FAR)) / (FAR - CLOSE), 0, 1);

/** Everybody who finished gets a march to read the paper to. Anybody who didn't is back on hold. */
function marching({ run }: NonNullable<State['finished']>): Score {
  if (run.ending !== 'complete') return LOBBY;
  return run.misses === 0 ? { ...LOBBY, tune: WON, id: 'music/won' } : { ...LOBBY, tune: GOT_THERE, id: 'music/gotThere' };
}

/** What should be playing right now, if anything. */
export function scoreFor({ screen, run, finished }: State): Score | null {
  if (screen === 'broken') return null;
  if (screen === 'over' && finished) return marching(finished);
  if (screen !== 'day' || !run) return LOBBY;
  // Somebody who's cancelled has put you back on hold.
  if (run.phase === 'booking' || run.phase === 'cancelled') return holding(run);
  // They're on the results as well, if they got you there, so their music carries on until you've got somewhere else to be.
  const there = run.phase === 'results' && run.results.at(-1)?.review;
  if ((run.phase === 'pickup' || run.phase === 'ride' || run.phase === 'encounter' || there) && run.ride) {
    const { driver: id, pickup } = run.ride;
    const waits = run.phase === 'pickup';
    const near = waits ? clamp(1 - pickup.left / Math.max(1, pickup.total), 0, 1) : 1;
    const radio = { tune: RADIO[id], id: `music/${id}`, rate: 1, loud: 0.25 + 0.75 * near, top: 260 * 21 ** near, bottom: 60 + 130 * near };
    const his = run.encounter?.id === INSPECTOR.id;
    const followed = !there && (isChased(run) || his);
    // Nothing that happens on the road turns it down or stops it. There's always something happening on the road.
    const theme: Theming = { who: id, city: cityFor(run).id, waits, loud: 1, top: 18000, ...(followed && { followed }) };
    // Except him. It's his until it's settled, one way or the other, and you can only just hear theirs, through the wall.
    if (his) return { ...radio, theme: { ...theme, gently: true, ...(run.encounter?.stage !== 'result' && { loud: 0.14, top: 480, near: { close: 1, stopped: true, loud: 1 } }) } };
    if (followed && !waits) {
      const close = closeTo(run, run.ride);
      // Theirs carries on over the top of it, and gives up a little.
      return { ...radio, theme: { ...theme, loud: 1 - 0.15 * close, near: { close, stopped: false, loud: 1 } } };
    }
    return { ...radio, theme };
  }
  return LOBBY;
}
