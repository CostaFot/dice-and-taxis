import { type CSSProperties, type ReactNode, useEffect, useRef } from 'react';
import type { Mood } from '../art/kit.tsx';
import { Icon, Picture } from '../art/icons.tsx';
import { Windscreen } from '../art/Windscreen.tsx';
import { driver } from '../content/drivers.ts';
import { encounter as encounterById } from '../content/encounters.ts';
import { TRAITS } from '../content/traits.ts';
import { Burst, Jolt } from '../fx/Burst.tsx';
import { cooldownOf, ready } from '../game/booking.ts';
import { refundOf } from '../game/money.ts';
import { allOrNothing, canChoose, fill, oddsFor, rollSeconds, told } from '../game/ride.ts';
import { DICE } from '../game/tuning.ts';
import type { Action, ActiveEncounter, Band, Choice, Outcome, Ride, Roll, Run } from '../game/types.ts';
import { Opens } from './Dossier.tsx';
import { lightFor, mins, money, signed } from './format.ts';
import { MapStage } from './MapStage.tsx';
import { Chance, Change, SecretCard, Sheet, Speech, Tip, TopBar } from './parts.tsx';
import { game } from './store.ts';

const BANDS: Record<Band, string> = { disaster: 'Disaster', rough: 'Rough', fine: 'Fine', brilliant: 'Brilliant' };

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
}

function Track({ roll, shown, extreme, live }: TrackProps) {
  const dice = roll.kept.reduce((sum, i) => sum + (roll.dice[i] ?? 0), 0);
  const total = dice + roll.steps.slice(0, shown ?? 0).reduce((sum, step) => sum + step.value, 0);
  const done = shown !== null && shown >= roll.steps.length;
  return (
    <div className={`track meter ${extreme ? 'track-extreme' : ''}`}>
      <div className="track-zones" aria-hidden="true">
        {(extreme ? (['disaster', 'brilliant'] as const) : (['disaster', 'rough', 'fine', 'brilliant'] as const)).map((band) => (
          <span key={band} className={`zone zone-${band} ${done && roll.band === band ? 'zone-on' : ''}`}>
            {BANDS[band]}
            {live && done && roll.band === band && <Burst of={band} />}
          </span>
        ))}
        {shown !== null && (
          <span className="marker" style={{ left: place(total) } as CSSProperties}>
            {total}
            {live && !done && <Burst key={shown} of="tick" wait={0.1} />}
          </span>
        )}
      </div>
      <ul className="sums">
        <li className={shown === null ? 'sum' : 'sum sum-in'}>
          <strong>{shown === null ? '?' : dice}</strong> dice
        </li>
        {roll.steps.map((step, i) => (
          <li key={step.label} className={`sum ${shown !== null && i < shown ? 'sum-in' : ''} ${step.value > 0 ? 'sum-up' : 'sum-down'}`}>
            <strong>{signed(step.value)}</strong> {step.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** What an option is sure to cost, so choosing it is a decision and not a guess. */
function price(option: Choice): string {
  const { minutes = 0, money: change = 0 } = option.certain ?? {};
  const lost = minutes + (option.minutes ?? 0);
  return [option.cost ? money(-option.cost) : '', lost > 0 ? `${lost} min lost` : '', change ? money(change) : ''].filter(Boolean).join(', ');
}

const HOPE: readonly Choice[] = [{ label: 'Hope for the best' }];

function Choices({ run, options }: { run: Run; options: readonly Choice[] | undefined }) {
  const d = driver((run.ride as Ride).driver);
  // Nothing's certain with somebody who's still hiding something.
  const knows = run.known.includes(d.id);
  return (
    <div className="choices">
      {(options ?? HOPE).map((option, i) => {
        const odds = oddsFor(run, options ? i : null);
        const first = price(option);
        return (
          <button key={option.label} type="button" className="choice" disabled={!canChoose(run, option)} onClick={() => game.act({ type: 'choose', choice: i })}>
            <span className="choice-label">{fill(option.label, d)}</span>
            {odds.trait ? (
              <span className={`choice-odds ${odds.helps ? 'odds-good' : 'odds-bad'}`}>
                <Icon name={odds.helps ? 'check' : 'cross'} size={16} />
                {TRAITS[odds.trait].name}
              </span>
            ) : option.certain ? (
              <span className="choice-odds">{canChoose(run, option) ? first || 'No harm done' : `You haven’t got ƒ${option.cost}`}</span>
            ) : (
              <span className="choice-odds">
                {knows && odds.good >= 1 ? 'Sure to go well' : knows && odds.good <= 0 ? 'Sure to go badly' : <Chance of={odds.good} />}
                {first && ` · ${first} first`}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function Effects({ outcome, run, ride }: { outcome: Outcome; run: Run; ride: Ride }) {
  const { minutes = 0, money: change = 0, refund = 0, label } = outcome;
  const back = refundOf(ride, refund);
  const list: { what: ReactNode; good: boolean }[] = [];
  if (minutes !== 0) list.push({ what: <Change minutes={minutes} />, good: minutes < 0 });
  // Nobody can take what you haven't got.
  if (change !== 0) list.push({ what: <Change money={Math.max(-run.money, change)}>{label}</Change>, good: change > 0 });
  if (back > 0) list.push({ what: <Change money={back}>back</Change>, good: true });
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

export function Encounter({ run, ride, active, first }: { run: Run; ride: Ride; active: ActiveEncounter; first: boolean }) {
  const d = driver(ride.driver);
  const item = told(encounterById(active.id), active.conditions);
  const shown = landed(active);
  const result = active.stage === 'result' && active.outcome !== null;
  const mood: Mood = result ? (active.good ? 'good' : 'bad') : 'calm';
  const secret = active.revealed ? TRAITS[active.revealed] : null;
  // Coming back to a result shouldn't set it off all over again.
  const live = useRef(active.stage !== 'result');
  // A second tap meant for a choice shouldn't also dismiss what it led to.
  const since = useRef(0);
  useEffect(() => {
    since.current = performance.now();
  }, [result]);
  const act = (action: Action) => {
    if (performance.now() - since.current > 350) game.act(action);
  };
  const cause = active.because ? TRAITS[active.because] : null;

  return (
    <>
      <MapStage run={run}>
        <TopBar run={run} onHome={game.home} />
      </MapStage>
      <div className="view">
        <Windscreen
          scene={item.scene}
          id={d.id}
          mood={mood}
          light={lightFor(run)}
          conditions={active.conditions}
          meter={money(ride.fare)}
          roll={active.roll}
          rolling={active.stage === 'rolling' && shown === null}
        />
        {live.current && active.roll?.band === 'disaster' && shown === active.roll.steps.length && <Jolt />}
        {/* Their face is in the mirror. Not while the dice are going, when everybody's tapping. */}
        {active.stage !== 'rolling' && <Opens id={d.id} />}
      </div>
      <Sheet name={`encounter-${active.stage}`} className="sheet-encounter">
        <div className="scroll">
          {active.stage === 'setup' && (
            <>
              <h1>{item.title}</h1>
              <p className="lead">{fill(item.setup, d)}</p>
              <Speech>{active.says}</Speech>
              {first && <Tip>The clock’s stopped. You want 8 or more.</Tip>}
            </>
          )}
          {active.roll && <Track roll={active.roll} shown={shown} extreme={allOrNothing(run)} live={live.current} />}
          {active.stage === 'rolling' && (
            <div className="rolling">
              <p className="over">{item.title}</p>
              <h1>{fill((item.choices ?? HOPE)[active.choice ?? 0]?.label ?? '', d)}</h1>
            </div>
          )}
          {result && active.outcome && (
            <div className="outcome" role="status">
              {secret ? (
                <SecretCard who={d.short} name={secret.name} />
              ) : (
                <h1 className={active.good ? 'went-well' : 'went-badly'}>
                  {cause?.name ?? (active.roll ? BANDS[active.roll.band] : item.title)}
                  {live.current && !active.roll && <Burst of={active.good ? 'fine' : 'rough'} />}
                </h1>
              )}
              <p className="lead">{active.outcome.text}</p>
              {active.aside && <p>{active.aside}</p>}
              <Effects outcome={active.outcome} run={run} ride={ride} />
            </div>
          )}
        </div>
        {active.stage === 'setup' && (
          <footer className="actions">
            <Choices run={run} options={item.choices} />
          </footer>
        )}
        {result && (
          <footer className="actions actions-row">
            {active.roll && !active.rerolled && !active.good && ready(run, 'backseat') && (
              <button type="button" className="button button-quiet" onClick={() => act({ type: 'ability', ability: 'backseat' })}>
                <Picture name="backseat" size={21} /> Shout, roll again
                <small>once in {mins(cooldownOf(run, 'backseat'))}</small>
              </button>
            )}
            <button type="button" className="button" onClick={() => act({ type: 'continue' })}>
              {active.outcome?.stranded ? 'Get out' : 'Carry on'}
            </button>
          </footer>
        )}
      </Sheet>
    </>
  );
}
