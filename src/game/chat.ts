import { CHAT } from '../content/chat.ts';
import { encounter as encounterById } from '../content/encounters.ts';
import { tripsWith } from './familiar.ts';
import { chance, pickWeighted, type Rng } from './rng.ts';
import { slotOf } from './run.ts';
import { timeLeft, toRead, untilNext } from './time.ts';
import { JOURNEYS, REVIEW } from './tuning.ts';
import type { ActiveEncounter, Chat, Chose, Fact, Ride, Run } from './types.ts';

/**
 * When a driver talks to the player. It's at most once a ride, never on one with gossip in it, and never while
 * the inspector's about. It takes the place of something they'd have said anyway, it asks for nothing, and
 * nothing depends on it.
 */

/** How often they do: as they set off, when they do and there's something in particular to say it about, and just after a choice. */
const CHANCE = { settingOff: 0.4, timely: 0.75, chose: 0.35 };
/** How many other lines go by before one can come round again. */
const REST = 12;
/** Anything with a reason to be said now comes before what could be said any time. */
const WEIGHT = { timely: 6, fitting: 2, anyTime: 1 };
/** These are true every day, so they're not much of a reason. */
const ORDINARY: readonly Fact[] = ['again', 'first', 'last', 'night', 'early'];
/** Minutes to spare that anybody would call early. */
const EARLY = 9;

const byId = new Map(CHAT.map((line) => [line.id, line]));

/** Nothing, if it's been cut since the day was saved. */
export const chatBy = (id: string | undefined): Chat | undefined => byId.get(id ?? '');

/** Dice of its own, so that the rest of the day goes the way it would have without. */
const diceFor = ({ seed, index, rode, highlights }: Run): Rng => ({
  rng: Math.imul(seed ^ 0x7a1c, 0x9e3779b1) + 7919 * index + 104729 * rode.length + 1299709 * highlights.length,
});

/** Everything that's true as they set off. */
export function factsNow(run: Run, ride: Ride): Set<Fact> {
  const { journey, index, rode } = run;
  const { fare, asked = fare } = ride;
  const { spare } = timeLeft(run);
  const all: Record<Fact, boolean> = {
    again: tripsWith(run, ride.driver) > 0,
    // Whoever's in `rode` before this one either cancelled or broke down.
    letDown: rode.length > 1,
    haggled: fare < asked * REVIEW.haggled,
    tipped: fare > asked * REVIEW.tipped,
    round: journey.event !== undefined && journey.way === 1,
    first: index === 0,
    last: slotOf(run) === JOURNEYS - 1,
    night: journey.night,
    early: spare >= EARLY,
    late: spare < 0,
  };
  return new Set((Object.keys(all) as Fact[]).filter((fact) => all[fact]));
}

/** What sort of choice it was. Nothing, when there wasn't really one. */
export function chosen(ride: Ride, { id, choice, rerolled }: ActiveEncounter): Chose | null {
  const { choices = [], settles, chases } = encounterById(id);
  const option = choice === null ? undefined : choices[choice];
  // Those are between them and somebody else.
  if (settles || chases) return null;
  if (rerolled && ride.shouted) return 'shouted';
  if (!option) return null;
  if (option.cost || (option.certain?.money ?? 0) < 0) return 'paid';
  if (option.certain) return 'safe';
  // It's only a gamble if there was a way of not taking it.
  return choices.some((other) => other.certain) ? 'risked' : null;
}

const mayTalk = (run: Run, ride: Ride): boolean => !ride.gossip && !ride.chat && run.chase?.on !== run.index;

const isTimely = ({ needs, after, when = [] }: Chat): boolean => Boolean(needs ?? after) || when.some((fact) => !ORDINARY.includes(fact));

const weightOf = (line: Chat): number => (isTimely(line) ? WEIGHT.timely : line.when || line.went ? WEIGHT.fitting : WEIGHT.anyTime);

/** Everything they could say, as long as there's time to read it. It's only what hasn't been said before, until there isn't any. */
function linesFor(run: Run, ride: Ride, fits: (line: Chat) => boolean): Chat[] {
  const seconds = untilNext(run, ride);
  const told = (run.overheard ?? []).filter((id) => byId.has(id));
  const lately = told.slice(-REST);
  const could = CHAT.filter((line) => line.speaker === ride.driver && fits(line) && toRead(line.says) <= seconds && !lately.includes(line.id));
  const fresh = could.filter(({ id }) => !told.includes(id));
  return fresh.length > 0 ? fresh : could;
}

function say(run: Run, ride: Ride, line: Chat | null): void {
  if (!line) return;
  ride.says = line.says;
  ride.chat = line.id;
  run.overheard = [...(run.overheard ?? []).filter((id) => id !== line.id), line.id];
}

/** As they set off, if there isn't any gossip. */
export function chat(run: Run, ride: Ride): void {
  if (!mayTalk(run, ride)) return;
  const facts = factsNow(run, ride);
  const last = run.rode.length === 1 ? run.results.at(-1)?.review?.driver : undefined;
  const lines = linesFor(
    run,
    ride,
    ({ chose, needs, when = [], after }) =>
      !chose &&
      when.every((fact) => facts.has(fact)) &&
      (!needs || run.conditions.some(({ id }) => needs.includes(id))) &&
      (!after || (last !== undefined && after.includes(last))),
  );
  const dice = diceFor(run);
  if (chance(dice, lines.some(isTimely) ? CHANCE.timely : CHANCE.settingOff)) say(run, ride, pickWeighted(dice, lines, weightOf));
}

/** Once something's over, about what the player did in it. Each one's in the highlights by now, so they all have dice of their own. */
export function chatAfter(run: Run, ride: Ride, active: ActiveEncounter): void {
  const did = chosen(ride, active);
  if (!did || !mayTalk(run, ride)) return;
  const dice = diceFor(run);
  if (!chance(dice, CHANCE.chose)) return;
  const lines = linesFor(run, ride, ({ chose, went }) => chose === did && (!went || went === (active.good ? 'good' : 'bad')));
  say(run, ride, pickWeighted(dice, lines, weightOf));
}
