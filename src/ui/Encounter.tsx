import { type CSSProperties, Fragment, type ReactNode, useRef, useState } from 'react';
import type { Mood } from '../art/kit.tsx';
import { Icon, Picture } from '../art/icons.tsx';
import { Windscreen } from '../art/Windscreen.tsx';
import { driver } from '../content/drivers.ts';
import { encounter as encounterById } from '../content/encounters.ts';
import { POWERS } from '../content/powers.ts';
import { TRAITS } from '../content/traits.ts';
import { Burst, Jolt } from '../fx/Burst.tsx';
import { cooldownOf, ready } from '../game/booking.ts';
import { refundOf, taken } from '../game/money.ts';
import { atWork, formsOf, meterMove, movesNow, pleads } from '../game/powers.ts';
import { allOrNothing, canChoose, costOf, fill, handOf, oddsFor, refusalOf, rollSeconds, tale } from '../game/ride.ts';
import { cityFor } from '../game/run.ts';
import { isForegone, type Range, type Stake, stakesFor, upFront } from '../game/stakes.ts';
import { DICE } from '../game/tuning.ts';
import type { ActiveEncounter, Choice as Option, DriverId, Due, Encounter as Item, Outcome, Ride, Roll, Run, TraitId } from '../game/types.ts';
import { NO_ROLL, RESULTS } from '../content/words.ts';
import { SOMEBODY } from '../game/you.ts';
import { TAG } from '../sound/cues.ts';
import { bounce } from '../sound/desk.ts';
import { Opens } from './Dossier.tsx';
import { lightFor, mins, money, signed } from './format.ts';
import { freezeFor, lossIn, weightOf } from './losses.ts';
import { MapStage } from './MapStage.tsx';
import { Gauge, MoveChoices, Moves } from './Power.tsx';
import { useToldOfClock } from './Card.tsx';
import { Chance, Change, Choice, Result, SecretCard, Sheet, Speaking, Toast, TopBar, YourPhoto } from './parts.tsx';
import { game, useStore } from './store.ts';
import { TurnName, useTurn } from './Turn.tsx';

/** How far through a roll we are: null while the dice are in the air, then steps landed. */
function landed(active: ActiveEncounter): number | null {
  const { roll } = active;
  if (!roll) return null;
  if (active.stage === 'result') return roll.steps.length;
  const since = rollSeconds(roll) - active.timer - DICE.tumbling;
  return since < 0 ? null : Math.min(roll.steps.length, Math.floor(since / DICE.step));
}

/** Where a total sits on the track, as a percentage. Each band is a quarter of it. */
const place = (total: number) => `${Math.max(5, Math.min(95, ((total - 1.5) / 12) * 100))}%`;

interface TrackProps {
  roll: Roll;
  shown: number | null;
  extreme: boolean;
  /** It's happening now, and isn't something you've come back to. */
  live: boolean;
  /** Nobody's told them yet what they want. */
  first: boolean;
}

function Track({ roll, shown, extreme, live, first }: TrackProps) {
  const dice = roll.kept.reduce((sum, i) => sum + (roll.dice[i] ?? 0), 0);
  const total = dice + roll.steps.slice(0, shown ?? 0).reduce((sum, step) => sum + step.value, 0);
  const done = shown !== null && shown >= roll.steps.length;
  return (
    <div className={`track meter ${extreme ? 'track-extreme' : ''}`}>
      <div className="track-zones" aria-hidden="true">
        {(extreme ? (['disaster', 'brilliant'] as const) : (['disaster', 'rough', 'fine', 'brilliant'] as const)).map((band) => (
          <span key={band} className={`zone zone-${band} ${done && roll.band === band ? 'zone-on' : ''}`}>
            {band === (extreme ? 'brilliant' : 'fine') && <span className="track-goal">{DICE.fine}+</span>}
            {RESULTS[band]}
            {live && done && roll.band === band && <Burst of={band} />}
          </span>
        ))}
        {shown === null && first && <span className="track-hint">{DICE.fine} or more goes well</span>}
        {shown !== null && (
          <span className="marker" style={{ left: place(total) } as CSSProperties}>
            {total}
            {live && !done && <Burst key={shown} of="tick" wait={0.1} />}
          </span>
        )}
      </div>
      <ul className="sums">
        <li className={shown === null ? 'sum' : 'sum sum-in'}>
          {shown === null ? (
            'Rolling'
          ) : (
            <>
              Rolled <strong>{dice}</strong>
            </>
          )}
        </li>
        {roll.steps.map((step, i) => (
          <li key={step.label} className={`sum ${shown !== null && i < shown ? 'sum-in' : ''} ${step.value > 0 ? 'sum-up' : 'sum-down'}`}>
            <strong>{signed(step.value)}</strong> {step.label}
          </li>
        ))}
        {roll.steps.length > 0 && (
          <li className={done ? 'sum sum-total sum-in' : 'sum sum-total'}>
            = <strong>{roll.total}</strong>
          </li>
        )}
      </ul>
    </div>
  );
}

/** What could happen to the clock, or to the purse. If that's a gain or a loss, it goes from the best of it to the worst. */
function Swing({ minutes, money: florins = [0, 0] }: { minutes?: Range; money?: Range }) {
  const [least, most] = minutes ?? florins;
  if (least === 0 && most === 0) return null;
  const say = (amount: number | Range, again = false) => (minutes ? <Change minutes={amount} again={again} /> : <Change money={amount} again={again} />);
  if (least >= 0 || most <= 0) return say([least, most]);
  return (
    <span>
      {say(minutes ? least : most)} to {say(minutes ? most : least, true)}
    </span>
  );
}

/** What comes of something, in the same order every time: the clock, the purse, the driver's meter, then whether you're still in the car. */
function What({ is: { minutes, money: change, meter: by = [0, 0], onFoot }, driver: id }: { is: Stake; driver: DriverId }) {
  const meter = POWERS[id]?.meter;
  const changes = [...minutes, ...change, ...by].some((amount) => amount !== 0) && (
    <>
      <Swing minutes={minutes} />
      <Swing money={change} />
      {meter && by.some((amount) => amount !== 0) && <Moves meter={meter} by={by} />}
    </>
  );
  if (onFoot === 'never') return changes || 'No harm done';
  return (
    <>
      {onFoot === 'maybe' && changes}
      <span className="change change-down">{onFoot === 'maybe' ? 'or you’re on foot' : 'You’re on foot'}</span>
    </>
  );
}

const HOPE: readonly Option[] = [{ label: 'Hope for the best' }];
const LEAVE_IT: readonly Option[] = [{ label: 'Leave it to {driver}' }];

/** What there is to press. Two buttons that would do the same thing are one button. */
const optionsFor = (run: Run, item: Item): readonly Option[] => (isForegone(run) ? LEAVE_IT : (item.choices ?? HOPE));

/** A trait that has its own idea about this, and whether that's good news. */
const Because = ({ of, helps }: { of: TraitId; helps: boolean }) => (
  <span className={helps ? 'odds-good' : 'odds-bad'}>
    <Icon name={helps ? 'check' : 'cross'} size={16} />
    {TRAITS[of].name}
  </span>
);

/**
 * What the player needs to choose: how likely it is, which is the stripe next to the name, then what it costs whatever
 * happens and what each way it can go would do.
 */
function prospects(run: Run, option: Option, choice: number | null): { tag?: ReactNode; says: ReactNode } {
  const odds = oddsFor(run, choice);
  const stakes = stakesFor(run, choice);
  const refused = choice !== null && refusalOf(run, choice);
  if (refused) {
    return {
      says: (
        <span className="choice-odds">
          <Because of={refused} helps={false} /> Won’t hear of it
        </span>
      ),
    };
  }
  if (!stakes || !canChoose(run, option)) return { says: <span className="choice-odds">You haven’t got ƒ{costOf(run, option)}</span> };
  const { first, well, badly } = stakes;
  const id = (run.ride as Ride).driver;
  const before = (first.minutes !== 0 || first.money !== 0) && (
    <>
      {first.money !== 0 && <Change money={first.money} />}
      {first.minutes !== 0 && <Change minutes={first.minutes} />}
    </>
  );
  const only = well ?? badly;
  if (only && (odds.trait || option.certain)) {
    return {
      // A trait that's settled it says so itself. Without one there's nothing to throw.
      tag: !odds.trait && <span className="stripe stripe-none">{NO_ROLL}</span>,
      says: (
        <span className="choice-odds">
          {odds.trait && <Because of={odds.trait} helps={odds.helps} />}
          {before}
          <What is={only} driver={id} />
        </span>
      ),
    };
  }
  // Nothing's certain with somebody who's still hiding something, unless they've seen how it ends.
  const certain = (odds.seen !== null || run.known.includes(id)) && (!well || !badly);
  return {
    // What it costs up front goes with the stripe, so that a long name only ever pushes down one line.
    tag: (
      <span className="choice-tail">
        {before && <span className="choice-odds">{before} first</span>}
        {certain ? <span className={`stripe chance-${well ? 'high' : 'low'}`}>Sure to go {well ? 'well' : 'badly'}</span> : <Chance of={odds.good} striped />}
      </span>
    ),
    says: (
      <>
        {[well, badly].map((stake, i) => {
          if (!stake) return null;
          const what = (
            <span className="choice-odds">
              <What is={stake} driver={id} />
            </span>
          );
          if (certain) return <Fragment key={i}>{what}</Fragment>;
          return (
            <span key={i} className={`choice-goes ${i === 0 ? 'goes-well' : 'goes-badly'}`}>
              <span className="goes-name">
                <Icon name={i === 0 ? 'check' : 'cross'} size={12} />
                {i === 0 ? 'Goes well' : 'Goes badly'}
              </span>
              {what}
            </span>
          );
        })}
      </>
    ),
  };
}

function Choices({ run, item }: { run: Run; item: Item }) {
  const d = driver((run.ride as Ride).driver);
  const choose = (choice: number) => {
    // It says that it's stopped until the first one of these has been answered.
    game.explain('clock');
    game.act({ type: 'choose', choice });
  };
  return (
    <div className="choices">
      {optionsFor(run, item).map((option, i) => {
        const { tag, says } = prospects(run, option, item.choices ? i : null);
        return (
          <Choice key={option.label} label={fill(option.label, d)} tag={tag} disabled={!canChoose(run, option) || refusalOf(run, i) !== null} onPick={() => choose(i)}>
            {says}
          </Choice>
        );
      })}
    </div>
  );
}

/** What it did, down to what the option cost before anything had happened. */
function Effects({ run, ride, active, outcome }: { run: Run; ride: Ride; active: ActiveEncounter; outcome: Outcome }) {
  const { minutes = 0, money: change = 0, refund = 0, label = '' } = outcome;
  const option = encounterById(active.id).choices?.[active.choice ?? -1];
  const first = upFront(run, option);
  // Time put in and time got back both happened, even when they come to nothing.
  const lost = Math.max(0, first.minutes, minutes);
  const sums: Due[] = [{ label, amount: change }, { label: 'back', amount: refundOf(ride, refund) }, ...(active.extras ?? [])];
  const changes = taken(run.money, sums.map(({ amount }) => amount));
  const list: { what: ReactNode; good: boolean }[] = [];
  if (first.money < 0) list.push({ what: <Change money={first.money}>{option?.costLabel}</Change>, good: false });
  if (lost > 0) list.push({ what: <Change minutes={lost} />, good: false });
  if (lost > minutes) list.push({ what: <Change minutes={minutes - lost} />, good: true });
  for (const [i, { label: what, amount }] of sums.entries()) {
    const took = changes[i] ?? 0;
    // With nothing in your pocket a street light costs you nothing, and there's nothing to say about it.
    if (took !== 0) list.push({ what: <Change money={took}>{what}</Change>, good: amount > 0 });
  }
  const meter = POWERS[ride.driver]?.meter;
  const by = meterMove(run, ride, { ...active, rolled: active.roll !== null });
  if (meter && by) list.push({ what: <Moves meter={meter} by={by} />, good: by > 0 === (meter.better === 'up') });
  if (outcome.stranded) list.push({ what: 'You’re on foot', good: false });
  if (list.length === 0) list.push({ what: 'No harm done', good: true });
  return (
    <ul className="effects">
      {list.map(({ what, good }, i) => (
        <li key={i} className={good ? 'effect effect-up' : 'effect effect-down'}>
          {what}
        </li>
      ))}
    </ul>
  );
}

/** Shakes the view by how much the dice have just cost them. If that's nothing, nothing moves. */
function Thump({ run }: { run: Run }) {
  const [loss] = useState(() => lossIn(run));
  if (!loss) return null;
  const weight = weightOf(loss);
  return <Jolt weight={weight} after={freezeFor(weight)} />;
}

export function Encounter({ run, ride, active, first }: { run: Run; ride: Ride; active: ActiveEncounter; first: boolean }) {
  const { save, feel } = useStore();
  const { you } = save;
  const told = useToldOfClock();
  const d = driver(ride.driver);
  const item = tale(run, active);
  const shown = landed(active);
  const result = active.stage === 'result' && active.outcome !== null;
  const mood: Mood = result ? (active.good ? 'good' : 'bad') : 'calm';
  const secret = active.revealed ? TRAITS[active.revealed] : null;
  // Coming back to a result shouldn't set it off all over again.
  const live = useRef(active.stage !== 'result');
  const cause = active.because ? TRAITS[active.because] : null;
  // Somebody who can put it right has more to say when it's gone wrong, and nothing may jump when it does.
  const more = useRef(pleads(run, ride)).current;
  const wordy = useRef(active.says.length > 62).current;
  const forms = formsOf(run, ride);
  const bursting = forms.some(({ shakes }) => shakes);
  const turn = useTurn(run, ride);
  // Bad dice have done it as soon as they've landed. Anything else hasn't until it says so.
  const badDice = active.roll?.band === 'disaster' || active.roll?.band === 'rough';
  const over = badDice ? shown === active.roll?.steps.length : result && !active.good;

  return (
    <>
      <MapStage run={run}>
        <TopBar run={run} note={!told && active.stage === 'setup' ? 'The clock’s stopped' : undefined} onHome={game.home} />
      </MapStage>
      <div className={`view ${more ? 'view-more' : ''} ${wordy ? 'view-wordy' : ''} ${bursting ? 'view-bursting' : ''}`}>
        <Windscreen
          scene={item.scene}
          city={cityFor(run).id}
          id={d.id}
          mood={mood}
          forms={forms.map(({ id }) => id)}
          light={lightFor(run)}
          conditions={active.conditions}
          meter={money(ride.fare)}
          roll={active.roll}
          seen={active.dice}
          holds={handOf(atWork(run, ride)).thrown}
          rolling={active.stage === 'rolling' && shown === null}
          you={you ?? SOMEBODY}
          onKnock={active.stage === 'rolling' ? undefined : bounce}
        />
        {live.current && over && (feel.losses ? <Thump run={run} /> : active.roll?.band === 'disaster' && <Jolt />)}
        {bursting && <Jolt />}
        {turn && <TurnName turn={turn} />}
        <Gauge run={run} ride={ride} small />
        {/* Their face is in the mirror. Not while the dice are going, when everybody's tapping. */}
        {active.stage !== 'rolling' && <Opens id={d.id} />}
        <Toast notice={run.notice} />
      </div>
      <Sheet name={`encounter-${active.stage}`} className="sheet-encounter">
        {active.stage === 'setup' && <Speaking by={d.id} says={active.says} mood={mood} forms={forms.map(({ id }) => id)} />}
        <div className="scroll">
          {active.stage === 'setup' && (
            <>
              <h1>{item.title}</h1>
              <p className="lead">{fill(item.setup, d)}</p>
            </>
          )}
          {active.roll && <Track roll={active.roll} shown={shown} extreme={allOrNothing(run)} live={live.current} first={first} />}
          {active.stage === 'rolling' && (
            <div className="rolling">
              <p className="over">{item.title}</p>
              <h1>{fill(optionsFor(run, item)[active.choice ?? 0]?.label ?? '', d)}</h1>
            </div>
          )}
          {result && active.outcome && (
            <div
              className={live.current ? 'outcome outcome-live' : 'outcome'}
              style={{ '--wait': `${TAG.stamp}s`, '--falls': `${TAG.falls}s` } as CSSProperties}
              role="status"
            >
              {secret ? (
                <SecretCard who={d.short} name={secret.name} />
              ) : (
                <h1 className={cause || !active.roll ? (active.good ? 'went-well' : 'went-badly') : 'went'}>
                  {cause?.name ?? (active.roll ? <Result of={active.roll.band} /> : item.title)}
                  {live.current && !active.roll && <Burst of={active.good ? 'fine' : 'rough'} wait={TAG.stamp + TAG.falls} />}
                </h1>
              )}
              <p className="lead">{active.outcome.text}</p>
              {active.aside && <p>{active.aside}</p>}
              <Effects run={run} ride={ride} active={active} outcome={active.outcome} />
            </div>
          )}
        </div>
        {active.stage === 'setup' && (
          <footer className="actions">
            <h2 className="asks-you">
              <YourPhoto run={run} crop="face" /> What do you do?
            </h2>
            <Choices run={run} item={item} />
          </footer>
        )}
        {result && (
          <footer className="actions">
            {movesNow(run).length > 0 && (
              <div className="choices">
                <MoveChoices run={run} ride={ride} />
              </div>
            )}
            <div className="actions actions-row">
            {active.roll && !active.rerolled && !active.good && ready(run, 'backseat') && (
              <button type="button" className="button button-quiet" onClick={() => game.act({ type: 'ability', ability: 'backseat' })}>
                <Picture name="backseat" size={21} /> Shout, roll again
                <small>once in {mins(cooldownOf(run, 'backseat'))}</small>
              </button>
            )}
            <button type="button" className="button" onClick={() => game.act({ type: 'continue' })}>
              {active.outcome?.stranded ? 'Get out' : 'Carry on'}
            </button>
            </div>
          </footer>
        )}
      </Sheet>
    </>
  );
}
