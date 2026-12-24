import { type ReactNode, useEffect, useMemo, useRef } from 'react';
import { Icon, Picture, Star } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { YourFace } from '../art/You.tsx';
import type { Mood } from '../art/kit.tsx';
import { CONDITIONS } from '../content/conditions.ts';
import { nearestTo } from '../content/districts.ts';
import { driver } from '../content/drivers.ts';
import { TRAITS } from '../content/traits.ts';
import { CHANCES } from '../content/words.ts';
import { Burst } from '../fx/Burst.tsx';
import { useRise } from '../fx/rise.ts';
import { feelingOf } from '../game/feeling.ts';
import { likely } from '../game/likely.ts';
import { wayOf } from '../game/run.ts';
import { timeLeft } from '../game/time.ts';
import { told, troubleOf } from '../game/trouble.ts';
import { JOURNEYS } from '../game/tuning.ts';
import type { ActiveCondition, CityId, Driver, DriverId, FormId, Notice, Run, TraitId } from '../game/types.ts';
import { SOMEBODY } from '../game/you.ts';
import { isDialogue, money, nested, time } from './format.ts';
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
}

export function Stars({ n, of = 3, size = 14, land, once }: StarsProps) {
  return (
    <span className="stars" role="img" aria-label={`${n} of ${of} stars`}>
      {Array.from({ length: of }, (_, i) => {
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

/** What today's weather and so on add to this one's rolls on the way, or take off them. */
function Today({ run, id }: { run: Run; id: TraitId }) {
  const by = wayOf(run.journey).meets.reduce((sum, condition) => sum + (CONDITIONS[condition].traitMods?.[id] ?? 0), 0);
  return by === 0 ? null : <b className={by > 0 ? 'today-up' : 'today-down'}>{by > 0 ? `+${by}` : `−${-by}`}</b>;
}

/** A driver's traits, and a word about there being one they haven't mentioned. */
export function Traits({ run, driver, known }: { run: Run; driver: Driver; known: boolean }) {
  return (
    <span className={known ? 'traits traits-known' : 'traits'}>
      {driver.traits.map((id) => (
        <span key={id} className="trait">
          {TRAITS[id].short ?? TRAITS[id].name}
          <Today run={run} id={id} />
        </span>
      ))}
      {known ? (
        <span className="trait trait-secret">
          {TRAITS[driver.hidden].name}
          <Today run={run} id={driver.hidden} />
        </span>
      ) : (
        <span className="trait trait-unknown">Hidden</span>
      )}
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
export function Chance({ of }: { of: number }) {
  const how = likely(of);
  return <span className={`chance chance-${how}`}>{CHANCES[how]}</span>;
}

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
  /** It can still be pressed, for anybody who wants telling why not. */
  disabled?: boolean;
  onPick: () => void;
  children?: ReactNode;
}

/** One thing the player can do. Tapping it is doing it: nothing ever asks them to confirm. */
export const Choice = ({ label, aside, disabled = false, onPick, children }: ChoiceProps) => (
  <button type="button" className={aside ? 'choice choice-beside' : 'choice'} aria-disabled={disabled} onClick={onPick}>
    <span className="choice-label">{label}</span>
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

/** What a driver says, in quote marks. Anybody who'd sooner write it down does that, and doesn't need them. */
export function Words({ by, says, children }: SpokenProps) {
  if (driver(by).byHand) return <span className="by-hand">{children ?? says}</span>;
  // The two of them in one car have marks of their own, or you couldn't tell who's talking.
  return isDialogue(says) ? <span>{children ?? says}</span> : <q>{children ?? nested(says)}</q>;
}

/** The same, on a piece of card. */
export const Speech = ({ className = '', ...spoken }: SpokenProps & { className?: string }) => (
  <p className={`speech ${className}`}>
    <Words {...spoken} />
  </p>
);

/** Reminders on the map of what's going on. Tapping one says what it does, for anyone who's forgotten. */
export function Conditions({ run, children }: { run: Run; children?: ReactNode }) {
  if (run.conditions.length === 0 && !run.debts?.length) return null;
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
          <div id={`about-${item.id}`} className="about" popover="auto">
            <ConditionCard item={item} here={way?.meets.includes(item.id) === true} avoided={run.journey.avoided === item.id} news />
          </div>
        </li>
      ))}
      {children}
    </ul>
  );
}

/** One mark per journey: done, missed, now, or still to come. */
export function Pips({ run }: { run: Run }) {
  const kept = run.results.filter((result) => result.onTime).length;
  return (
    <ol className="pips" aria-label={`Journey ${run.index + 1} of ${JOURNEYS}. ${kept} kept, ${run.misses} missed.`}>
      {Array.from({ length: JOURNEYS }, (_, i) => {
        const result = run.results[i];
        const kind = result ? (result.onTime ? 'kept' : 'missed') : i === run.index ? 'now' : 'later';
        return (
          <li key={i} className={`pip pip-${kind}`}>
            {result && <Icon name={result.onTime ? 'check' : 'cross'} size={11} />}
          </li>
        );
      })}
    </ol>
  );
}

/** On every screen, always in the same corner. It's for when the bus goes quiet. */
export function SoundButton() {
  const { on } = useStore().sound;
  return (
    <button type="button" className="mute" aria-label="Sound" aria-pressed={on === true} onClick={() => game.sound({ on: !on })}>
      <Icon name={on ? 'sound' : 'mute'} size={24} />
    </button>
  );
}

/** The same, for screens with no strip to put it on. Music's a separate matter: some people have their own. */
export function Corner() {
  const { on, music } = useStore().sound;
  return (
    <div className="corner meter">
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
export function YourPhoto({ run, crop }: { run: Run; crop?: 'face' }) {
  const { you } = useStore().save;
  const { wear, sweat, face } = feelingOf(run);
  return (
    // A new key for a new expression, so that it jumps.
    <span key={face} className={`photo photo-${face} heat-${sweat}`} role="img" aria-label={`You look ${TIRED[wear]}${WARM[sweat]}`}>
      <YourFace you={you ?? SOMEBODY} crop={crop} wear={wear} sweat={sweat} face={face} />
    </span>
  );
}

/** What was in the purse the last time anybody looked. Money often changes hands between two screens. */
let seen = { seed: 0, money: 0 };

interface PurseProps {
  run: Run;
  className?: string;
  /** Seconds before anything happens. */
  wait?: number;
}

/** Your money, which makes something of it when there's more or less than there was. */
export const Purse = ({ run, ...props }: PurseProps) => {
  const from = useMemo(() => (seen.seed === run.seed ? seen.money : run.money), [run.seed, run.money]);
  useEffect(() => {
    seen = { seed: run.seed, money: run.money };
  }, [run.seed, run.money]);
  return <Money key={run.money} from={from} to={run.money} {...props} />;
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

export function TopBar({ run, onHome }: { run: Run; onHome: () => void }) {
  const stopped = run.phase === 'brief' || run.phase === 'encounter' || run.phase === 'cancelled' || run.ride?.asking === true;
  const paused = run.paused > 0;
  return (
    <header className="top">
      <button type="button" className="pill-home" onClick={onHome} aria-label="Pause and go to the home screen">
        <Icon name="back" size={22} />
      </button>
      <span className={`pill pill-clock pill-${paused ? 'paused' : stopped ? 'stopped' : timeLeft(run).hurry}`}>
        {paused && <Picture name="airplane" size={18} />}
        {stopped && <Icon name="pause" size={13} />}
        {time(run.clock)}
      </span>
      <div className="me">
        <YourPhoto run={run} crop="face" />
        <Pips run={run} />
      </div>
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
export function Sheet({ name, children, className = '' }: { name: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (name) ref.current?.focus({ preventScroll: true });
  }, [name]);
  return (
    <section ref={ref} tabIndex={-1} className={`sheet sheet-${name} ${className}`}>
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

interface ConditionProps {
  item: ActiveCondition;
  here: boolean;
  /** The app's going round it without having to ask. */
  avoided: boolean;
  news: boolean;
  children?: ReactNode;
}

/** What's going on in the city and what it does to you. Shorter once the player has read it. */
export function ConditionCard({ item, here, avoided, news, children }: ConditionProps) {
  const { id } = item;
  const condition = CONDITIONS[id];
  const place = troubleOf(item)?.site.place;
  return (
    <article className={`condition condition-${condition.rarity}`}>
      <Picture name={id} size={40} />
      <div>
        <h3>
          {condition.name}
          {!news && <small>still going</small>}
        </h3>
        {news && <p>{condition.headline}</p>}
        {here ? (
          <ul>
            {condition.effects.map((effect) => (
              <li key={effect.text} className={effect.good ? 'effect-good' : 'effect-bad'}>
                <Icon name={effect.good ? 'plus' : 'minus'} size={14} />
                {told(item, effect.text)}
              </li>
            ))}
          </ul>
        ) : (
          <p className="condition-away">
            {place && `That’s ${place}. `}
            {avoided ? 'We’re taking you round it this time.' : place ? 'You don’t go near it on this one.' : 'You don’t go through it on this one.'}
          </p>
        )}
      </div>
      {children}
    </article>
  );
}
