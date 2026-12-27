import { type CSSProperties, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Icon, Picture, Star, StoppedClock } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { YourFace } from '../art/You.tsx';
import type { Mood } from '../art/kit.tsx';
import { CONDITIONS } from '../content/conditions.ts';
import { nearestTo } from '../content/districts.ts';
import { driver } from '../content/drivers.ts';
import { TRAITS } from '../content/traits.ts';
import { CHANCES, NO_ROLL, RESULTS } from '../content/words.ts';
import { Burst, still } from '../fx/Burst.tsx';
import { useRise } from '../fx/rise.ts';
import { isUnusual } from '../game/chase.ts';
import { feelingOf } from '../game/feeling.ts';
import { likely } from '../game/likely.ts';
import { movesNow } from '../game/powers.ts';
import { hurryFor, timeLeft } from '../game/time.ts';
import { told, troubleOf } from '../game/trouble.ts';
import { journeysIn } from '../game/run.ts';
import { JOURNEYS } from '../game/tuning.ts';
import type { ActiveCondition, Band, CityId, DriverId, FormId, Notice, Run, TraitId } from '../game/types.ts';
import { SOMEBODY } from '../game/you.ts';
import { RATES } from '../sound/cues.ts';
import { About } from './Card.tsx';
import { isDialogue, margin, money, nested, time } from './format.ts';
import { useRedLight } from './lights.ts';
import { type Poked, usePoke } from './poke.ts';
import { game, useStore } from './store.ts';

/** Shared pieces of the app. */

interface StarsProps {
  n: number;
  of?: number;
  size?: number;
  /** Seconds until they come down, one after another. Left out, they're just there. */
  land?: number;
  /** What to call it, so it only happens the first time. */
  once?: string;
  /** Or else they're all empty to begin with, and this is how long until they fill up, one after another. Nothing at all is not yet. */
  fill?: number | null;
}

export function Stars({ n, of = 3, size = 14, land, once, fill }: StarsProps) {
  return (
    <span className="stars" role="img" aria-label={`${n} of ${of} stars`}>
      {Array.from({ length: of }, (_, i) => {
        if (fill !== undefined && i < n) {
          const wait = fill === null ? null : fill + i * RATES.gap;
          return (
            <span key={i} className="star-fills">
              <Star on={false} size={size} />
              {wait !== null && (
                <span style={{ animationDelay: `${wait}s` }}>
                  <Star size={size} />
                </span>
              )}
              {wait !== null && <Burst of={i === 4 ? 'yes' : 'star'} wait={wait + 0.08} />}
            </span>
          );
        }
        if (land === undefined || i >= n) return <Star key={i} on={i < n} size={size} />;
        const wait = land + i * 0.24;
        return (
          <span key={i} className="star-lands" style={{ animationDelay: `${wait}s` }}>
            <Star size={size} />
            <Burst of="star" wait={wait + 0.14} once={once && `${once}-${i}`} />
          </span>
        );
      })}
    </span>
  );
}

interface TraitLineProps {
  id: TraitId;
  /** Where they are, because some of them are better in some parts of it. */
  city: CityId;
  hidden?: boolean;
  /** What it's come to since the last time you saw them, which is more use to know. */
  now?: { name: string; does: string };
}

export function TraitLine({ id, city, hidden, now }: TraitLineProps) {
  const { name, blurb } = TRAITS[id];
  return (
    <p className="trait-line">
      <strong className={hidden ? 'secret' : undefined}>{now?.name ?? name}.</strong> {now?.does ?? nearestTo(blurb, city)}
    </p>
  );
}

/** How likely something is, for anything that's down to luck. Nobody ever gets the number. */
export function Chance({ of, striped = false }: { of: number; striped?: boolean }) {
  const how = likely(of);
  return <span className={`chance chance-${how} ${striped ? 'stripe' : ''}`}>{CHANCES[how]}</span>;
}

/**
 * How a roll went, or that there wasn't one. All five are the same size wherever they are, so that a list of them is a
 * straight line of names, and the bar on the dice is the same four colours. It only ever says what it's told: nothing works
 * out a result from what it cost.
 */
export const Result = ({ of }: { of: Band | null }) => <span className={`result result-${of ?? 'none'}`}>{of ? RESULTS[of] : NO_ROLL}</span>;

/** One amount, or the least and the most it could be. */
type Amount = number | readonly [number, number];

interface ChangeProps {
  /** Above zero is money in. */
  money?: Amount;
  /** The way the rules count them: above zero is time lost, and below it's time saved. */
  minutes?: Amount;
  /** The other end of the one before it, which has already said whether it's money or time. */
  again?: boolean;
  /** What it's for, in a word or two. */
  children?: ReactNode;
}

/**
 * What something does to your money or your time: a coin or a clock, an arrow for whether it leaves
 * you with more of it or less, and how much. It looks like this wherever it turns up.
 */
export function Change({ money: florins, minutes = 0, again = false, children }: ChangeProps) {
  const ends = [florins ?? minutes].flat();
  const sizes = ends.map((end) => Math.ceil(Math.abs(end)));
  const [least, most] = [Math.min(...sizes), Math.max(...sizes)];
  const amount = least === most || least === 0 ? `${most}` : `${least}–${most}`;
  const upTo = least < most && least === 0 ? 'up to ' : '';
  const added = ends.some((end) => end > 0);
  const up = florins === undefined ? !added : added;
  return (
    <span className={`change ${most === 0 ? '' : up ? 'change-up' : 'change-down'}`}>
      {!again && <Picture name={florins === undefined ? 'watch' : 'coin'} />}
      {most > 0 && <Icon name={up ? 'up' : 'down'} />}
      <span>
        {upTo}
        {florins === undefined ? `${amount} min ${up ? 'saved' : 'lost'}` : `${most === 0 ? '±' : up ? '+' : '−'}ƒ${amount}`}
        {children && <> {children}</>}
      </span>
    </span>
  );
}

interface ChoiceProps {
  label: string;
  /** What to compare it by, at the end of the line. */
  aside?: string;
  /** A stripe at the end of the name's line, for how likely it is. */
  tag?: ReactNode;
  /** It can still be pressed, for anybody who wants telling why not. */
  disabled?: boolean;
  onPick: () => void;
  children?: ReactNode;
}

/** One thing the player can do. Tapping it is doing it: nothing ever asks them to confirm. */
export const Choice = ({ label, aside, tag, disabled = false, onPick, children }: ChoiceProps) => (
  <button type="button" className={aside ? 'choice choice-beside' : 'choice'} aria-disabled={disabled} onClick={onPick}>
    {tag ? (
      <span className="choice-head">
        <span className="choice-label">{label}</span>
        {tag}
      </span>
    ) : (
      <span className="choice-label">{label}</span>
    )}
    {children}
    {aside && <span className="choice-aside">{aside}</span>}
  </button>
);

/** One thing worth knowing, said once, at the moment it matters. */
export const Tip = ({ children }: { children: ReactNode }) => <p className="tip">{children}</p>;

interface SpokenProps {
  by: DriverId;
  says: string;
  /** The same thing, when there's more to it than the words. */
  children?: ReactNode;
}

/** What a driver says, in quote marks. Anybody who'd sooner write it down does that, and doesn't need them. Nor does somebody who's never said anything, and that's what he did. */
export function Words({ by, says, children }: SpokenProps) {
  if (driver(by).byHand) return <span className="by-hand">{children ?? says}</span>;
  if (driver(by).silent) return <em className="did">{children ?? says}</em>;
  // The two of them in one car have marks of their own, or you couldn't tell who's talking.
  return isDialogue(says) ? <span>{children ?? says}</span> : <q>{children ?? nested(says)}</q>;
}

/** The same, on a piece of card. */
export const Speech = ({ className = '', ...spoken }: SpokenProps & { className?: string }) => (
  <p className={`speech ${className}`}>
    <Words {...spoken} />
  </p>
);

interface SpeakingProps extends SpokenProps {
  /** How they look while they say it, which is how they look everywhere else on the screen. */
  mood?: Mood;
  forms?: readonly FormId[];
  className?: string;
}

/** The same again, next to the face of whoever's saying it. */
export const Speaking = ({ by, mood, forms, className = '', ...spoken }: SpeakingProps) => (
  <div className={`speaking ${className}`}>
    <Portrait id={by} mood={mood} forms={forms} />
    <Speech by={by} {...spoken} />
  </div>
);

/** Reminders on the map of what's going on. Tapping one says what it does, for anyone who's forgotten. */
export function Conditions({ run, children }: { run: Run; children?: ReactNode }) {
  if (run.conditions.length === 0 && !run.debts?.length && !isUnusual(run)) return null;
  const way = run.journey.ways[run.journey.way];
  return (
    <ul className="badges" aria-label="Going on in the city">
      {run.conditions.map((item) => (
        <li key={item.id}>
          <button type="button" className="badge" aria-label={CONDITIONS[item.id].name} popoverTarget={`about-${item.id}`}>
            <span>
              <Picture name={item.id} size={26} />
            </span>
          </button>
          <AboutCondition item={item} here={way?.meets.includes(item.id) === true} avoided={run.journey.avoided === item.id} />
        </li>
      ))}
      {children}
    </ul>
  );
}

/** The day's appointments, and it's the same stamps wherever they are: a tick, a cross, the one you're on, and the ones still to come. */
export function Pips({ run, of = run ? journeysIn(run) : JOURNEYS }: { run: Run | null; of?: number }) {
  const { index, results, misses } = run ?? { index: -1, results: [], misses: 0 };
  const kept = results.filter((result) => result.onTime).length;
  return (
    <ol className="pips" aria-label={run ? `Appointment ${index + 1} of ${of}. ${kept} kept, ${misses} missed.` : `${of} appointments`}>
      {Array.from({ length: of }, (_, i) => {
        const result = results[i];
        const kind = result ? (result.onTime ? 'kept' : 'missed') : i === index ? 'now' : 'later';
        return (
          <li key={i} className={`pip pip-${kind}`}>
            {result ? <Icon name={result.onTime ? 'check' : 'cross'} size={13} /> : <span>{i + 1}</span>}
          </li>
        );
      })}
    </ol>
  );
}

/** The same, with which one you're on in words. */
export const DaySoFar = ({ run }: { run: Run }) => (
  <div className="so-far">
    <Pips run={run} />
    <span aria-hidden="true">
      {run.index + 1} of {journeysIn(run)}
    </span>
  </div>
);

/** On every screen, always in the same corner. It's for when the bus goes quiet. */
export function SoundButton() {
  const { on } = useStore().sound;
  return (
    <button type="button" className="mute" aria-label="Sound" aria-pressed={on === true} onClick={() => game.sound({ on: !on })}>
      <Icon name={on ? 'sound' : 'mute'} size={24} />
    </button>
  );
}

/** The same, for screens with no strip to put it on. Music's a separate matter: some people have their own. With anything else in it, it goes down the side instead of across the sign. */
export function Corner({ children }: { children?: ReactNode }) {
  const { on, music } = useStore().sound;
  return (
    <div className={`corner meter ${children ? 'corner-down' : ''}`}>
      {children}
      {on && (
        <button type="button" className="mute" aria-label="Music" aria-pressed={music} onClick={() => game.sound({ music: !music })}>
          <Icon name={music ? 'music' : 'noMusic'} size={22} />
        </button>
      )}
      <SoundButton />
    </div>
  );
}

const TIRED = ['fresh', 'ruffled', 'tired', 'worn out', 'finished'];
const WARM = ['', ' and warm', ' and sweaty', ' and drenched'];

/** The player's photo, as the day has left them. */
export function YourPhoto({ run, crop, poked }: { run: Run; crop?: 'face'; poked?: Poked | null }) {
  const { you } = useStore().save;
  const { wear, sweat, face: own } = feelingOf(run);
  const face = poked?.held ? poked.face : own;
  const how = !poked ? '' : poked.held ? `poked-${poked.move}` : 'poked-over';
  return (
    // A new key for a new expression, so that it jumps. It doesn't when they've only gone back to the one they had.
    <span key={poked ? poked.n : face} className={`photo photo-${face} heat-${sweat} ${how}`} role="img" aria-label={`You look ${TIRED[wear]}${WARM[sweat]}`}>
      <YourFace you={you ?? SOMEBODY} crop={crop} wear={wear} sweat={sweat} face={face} />
    </span>
  );
}

/** You, at the top of the screen, over the day so far. Poking you is only for fun. */
function Me({ run }: { run: Run }) {
  const [poked, poke] = usePoke(feelingOf(run).face);
  return (
    <button type="button" className="me" onClick={poke}>
      <YourPhoto run={run} crop="face" poked={poked} />
      <Pips run={run} />
    </button>
  );
}

/** What was in the purse the last time anybody looked. Money often changes hands between two screens. */
let seen = { seed: 0, money: 0 };

/** Everything that's been watched from the start. */
const watched = new Set<string>();

/**
 * Whether they've only just got here, with everything still to happen. It isn't if they've been before, or if they've
 * just opened the app and this is where they'd left it, or if they've asked their phone for things to keep still.
 */
export function useArrival(run: Run, once: string): boolean {
  const [fresh] = useState(() => seen.seed === run.seed && !watched.has(once) && !still());
  useEffect(() => {
    watched.add(once);
  }, [once]);
  return fresh;
}

interface PurseProps {
  run: Run;
  className?: string;
  /** Seconds before anything happens. */
  wait?: number;
  /** What to start from the first time, if it isn't what was in there a moment ago. */
  from?: number;
}

/** Your money, which makes something of it when there's more or less than there was. */
export const Purse = ({ run, from, wait, className }: PurseProps) => {
  const looked = useRef(false);
  const change = useMemo(() => {
    const before = seen.seed === run.seed ? seen.money : run.money;
    // Anything they pay for after that is there and then.
    return looked.current ? { from: before } : { from: from ?? before, wait };
  }, [run.seed, run.money]);
  useEffect(() => {
    looked.current = true;
    seen = { seed: run.seed, money: run.money };
  }, [run.seed, run.money]);
  return <Money key={run.money} to={run.money} className={className} {...change} />;
};

function Money({ from, to, wait = 0, className = '' }: Omit<PurseProps, 'run'> & { from: number; to: number }) {
  // Coins take a moment to get there.
  const now = useRise(from, to, { wait: to > from ? wait + 0.4 : wait, takes: 0.45 });
  return (
    <span className={`${className} ${to > from ? 'pill-up' : to < from ? 'pill-down' : ''}`} style={wait ? { animationDelay: `${wait}s` } : undefined}>
      {money(now)}
      {to !== from && <Burst of={to > from ? 'earn' : 'spend'} wait={wait} />}
    </span>
  );
}

export function TopBar({ run, note, onHome }: { run: Run; /** Something about the clock, under the clock. */ note?: string; onHome: () => void }) {
  const red = useRedLight();
  const stopped = red || run.phase === 'brief' || run.phase === 'encounter' || run.phase === 'cancelled' || run.ride?.asking === true;
  const paused = run.paused > 0;
  const { spare, hurry } = timeLeft(run);
  const { stage, outcome } = (run.phase === 'encounter' && run.encounter) || {};
  // Somebody who can put it right asks you after it's gone wrong, as well. What that's lost you hasn't come off yet, and
  // when it's lost you the taxi there's no telling.
  const choosing = stage === 'setup' || (stage === 'result' && !outcome?.stranded && movesNow(run).length > 0);
  const left = spare - (stage === 'result' ? (outcome?.minutes ?? 0) : 0);
  return (
    <header className="top">
      <button type="button" className="pill-home" onClick={onHome} aria-label="Pause and go to the home screen">
        <Icon name="back" size={22} />
      </button>
      <span className={`pill pill-clock pill-${paused ? 'paused' : stopped ? 'stopped' : hurry}`}>
        {paused && <Picture name="airplane" size={18} />}
        {stopped && <StoppedClock size={20} />}
        <span>
          <small>now</small>
          {time(run.clock)}
        </span>
      </span>
      {(choosing || note) && (
        <p className="clock-note">
          {/* What there is to lose, next to what losing it would look like. */}
          {choosing && <strong className={`spare-${hurryFor(left)}`}>{margin(left)}</strong>}
          {note && <span>{note}</span>}
        </p>
      )}
      <Me run={run} />
      <Purse run={run} className="pill pill-money" />
      <SoundButton />
    </header>
  );
}

/** A short message that goes away by itself. */
export function Toast({ notice }: { notice: Notice | null }) {
  return (
    <div className="toasts" role="status">
      {notice && (
        <p key={notice.id} className={`toast toast-${notice.tone}`}>
          {notice.text}
        </p>
      )}
    </div>
  );
}

/** A driver's face with the time they'll wait shown round it. */
export function Ring({ id, share, mood, forms, children }: { id: DriverId; share: number; mood?: Mood; forms?: readonly FormId[]; children?: ReactNode }) {
  const tone = share < 0.25 ? 'ring-red' : share < 0.5 ? 'ring-amber' : '';
  return (
    <span className="face">
      <Portrait id={id} mood={mood} forms={forms} />
      <svg viewBox="0 0 64 64" className={`countdown ${tone}`} aria-hidden="true">
        <circle cx={32} cy={32} r={29.5} className="countdown-track" />
        <circle cx={32} cy={32} r={29.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - share} />
      </svg>
      {children}
    </span>
  );
}

/** The bottom part of the screen. Takes focus when it changes so a screen reader starts there. */
export function Sheet({ name, children, className = '', style, inert }: { name: string; children: ReactNode; className?: string; style?: CSSProperties; inert?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (name) ref.current?.focus({ preventScroll: true });
  }, [name]);
  return (
    <section ref={ref} tabIndex={-1} className={`sheet sheet-${name} ${className}`} style={style} inert={inert}>
      {children}
    </section>
  );
}

interface SecretProps {
  who: string;
  name: string;
  children?: ReactNode;
  /** Seconds before it goes off, and what to call it so it only does that the first time. */
  wait?: number;
  once?: string;
}

/** The moment a hidden trait comes out. */
export function SecretCard({ who, name, children, wait = 0.15, once }: SecretProps) {
  return (
    <div className="secret-card">
      <Picture name="check" size={36} />
      <p>
        {who}’s been hiding something:
        <strong>{name}</strong>
        {children}
      </p>
      <Burst of="secret" wait={wait} once={once} />
    </div>
  );
}

/** Something that helps or something that doesn't, whichever way round it's said. */
export const Effect = ({ good, children }: { good: boolean; children: ReactNode }) => (
  <span className={good ? 'effect-good' : 'effect-bad'}>
    <Icon name={good ? 'plus' : 'minus'} size={13} />
    {children}
  </span>
);

interface GoingOnProps {
  /** The card with the rest of it, which is what tapping this opens. */
  about: string;
  picture: ReactNode;
  name: string;
  className?: string;
  /** What it does to you, in two or three words each. */
  children: ReactNode;
}

/** Something that changes this journey, in one line: what it is, what it costs you and what it's good for. */
export const GoingOn = ({ about, picture, name, className = '', children }: GoingOnProps) => (
  <button type="button" className={`going-on ${className}`} popoverTarget={about}>
    {picture}
    <strong>{name}</strong>
    <span className="going-on-does">{children}</span>
  </button>
);

interface ConditionProps {
  item: ActiveCondition;
  here: boolean;
  /** The app's going round it without having to ask. */
  avoided: boolean;
}

/** What's going on in the city, in a line. `children` is whatever goes off when it's new. */
export function ConditionLine({ item, here, avoided, children }: ConditionProps & { children?: ReactNode }) {
  const { name, rarity, effects } = CONDITIONS[item.id];
  return (
    <>
      <GoingOn
        about={`about-${item.id}`}
        name={name}
        className={`going-on-${rarity}`}
        picture={
          <>
            <Picture name={item.id} size={34} />
            {children}
          </>
        }
      >
        {!here && <span>{avoided ? 'We’re going round it' : 'Not on your way'}</span>}
        {effects.map(({ good, short, text, anywhere }) => short && (here || anywhere) && <Effect key={text} good={good}>{short}</Effect>)}
      </GoingOn>
      <AboutCondition item={item} here={here} avoided={avoided} />
    </>
  );
}

/** What it is and everything it does to you, for whoever's tapped it. */
function AboutCondition({ item, here, avoided }: ConditionProps) {
  const { id } = item;
  const condition = CONDITIONS[id];
  const place = troubleOf(item)?.site.place;
  return (
    <About id={`about-${id}`}>
      <article className={`condition condition-${condition.rarity}`}>
        <Picture name={id} size={40} />
        <div>
          <h3>{condition.name}</h3>
          <p>{condition.headline}</p>
          {!here && (
            <p className="condition-away">
              {place && `That’s ${place}. `}
              {avoided ? 'We’re taking you round it this time.' : place ? 'You don’t go near it on this one.' : 'You don’t go through it on this one.'}
            </p>
          )}
          <ul>
            {condition.effects.map(
              ({ good, text, anywhere }) =>
                (here || anywhere) && (
                  <li key={text} className={good ? 'effect-good' : 'effect-bad'}>
                    <Icon name={good ? 'plus' : 'minus'} size={14} />
                    {told(item, text)}
                  </li>
                ),
            )}
          </ul>
        </div>
      </article>
    </About>
  );
}
