import { type ReactNode, useEffect, useRef } from 'react';
import { Icon, Picture } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { driver } from '../content/drivers.ts';
import { FORMS, OWING, POWERS } from '../content/powers.ts';
import { afterwards, formsOf, gaugeOf, movesNow, type Offered, owingSays, stateOf } from '../game/powers.ts';
import type { Range } from '../game/stakes.ts';
import type { Debt, Driver, Form, FormId, Meter, Owing, Ride, Run } from '../game/types.ts';
import { About, Card } from './Card.tsx';
import { useReading } from './cards.ts';
import { Opens } from './Dossier.tsx';
import { formSays, meterMoves, meterStarts, owedSays, owedTable } from './explain.ts';
import { money, signed } from './format.ts';
import { useSideways } from './hooks.ts';
import { Change, Result } from './parts.tsx';
import { game, useStore } from './store.ts';

/**
 * Drivers with more to them: a gauge for whatever they've got too much or too little of, buttons for what you
 * can ask of them, and what you owe anybody afterwards. What it all does is in `src/content/powers.ts`.
 */

/** What something does to a driver's meter. Less of some things is good news. */
export function Moves({ meter: { name, better }, by }: { meter: Pick<Meter, 'name' | 'better'>; by: number | Range }) {
  const [least, most] = typeof by === 'number' ? [by, by] : by;
  const up = most > 0;
  return (
    <span className={`change change-meter ${up === (better === 'up') ? 'change-up' : 'change-down'}`}>
      <Picture name="gauge" />
      <Icon name={up ? 'up' : 'down'} />
      <span>
        {least === most ? signed(most) : `${signed(least)} to ${signed(most)}`} {name}
      </span>
    </span>
  );
}

/** What they turn into when there's too much of something that nobody wants any of. */
const worstOf = ({ better, forms }: Meter) => (better === 'down' ? forms.at(-1) : undefined);

/**
 * One for each step, in groups. A gap is where they turn into something else. When it's better empty there's only the
 * one gap, and everything after it has a warning on it, so nobody needs the colour to know which end is the bad one.
 */
function Pegs({ meter, gauge, was = gauge }: { meter: Meter; gauge: number; was?: number }) {
  const { most, forms, better } = meter;
  const worst = worstOf(meter)?.from;
  const gap = (step: number) => step > 1 && (worst ? step === worst : forms.some(({ from }) => from === step));
  return (
    <span className={`pegs pegs-${better}`} aria-hidden="true">
      {Array.from({ length: most }, (_, i) => i + 1).map((step) => (
        <i
          key={step}
          className={`${step <= gauge ? 'peg-on' : ''} ${step > Math.min(was, gauge) && step <= Math.max(was, gauge) ? 'peg-moved' : ''} ${gap(step) ? 'peg-next' : ''} ${worst && step >= worst ? 'peg-worst' : ''}`}
        />
      ))}
    </span>
  );
}

const DUE = { arrival: 'on arrival', later: 'later' } as const;

/** Everything a move does to your money, your time and the meter, for better and for worse. */
function Costs({ offered: { gains, costs, why }, meter }: { offered: Offered; meter: Meter | undefined }) {
  if (why) return why;
  return [...costs, ...gains].map(({ of, amount, due }) => {
    if (of === 'money') {
      return (
        <Change key={due ?? of} money={amount}>
          {due && DUE[due]}
        </Change>
      );
    }
    return of === 'minutes' ? <Change key={of} minutes={-amount} /> : meter && <Moves key={of} meter={meter} by={amount} />;
  });
}

/** Asks for it, and puts away the card it was on. */
const ask = ({ move }: Offered) => (event: { currentTarget: Element }) => {
  event.currentTarget.closest<HTMLElement>('[popover]')?.hidePopover();
  game.act({ type: 'move', move: move.id });
};

/** Something to ask of them, with room to say what it is. */
function MoveChoice({ offered, meter }: { offered: Offered; meter: Meter | undefined }) {
  const { move, smallPrint, why } = offered;
  const does = move.form ? FORMS[move.form].does : move.does;
  return (
    <button type="button" className="choice choice-move" aria-disabled={why !== null} onClick={ask(offered)}>
      <span className="choice-label">{move.label}</span>
      <span className="choice-odds">
        <Costs offered={offered} meter={meter} />
      </span>
      {does && <span className="choice-says">{does}</span>}
      {smallPrint && <span className="choice-says">{smallPrint}</span>}
    </button>
  );
}

/** Everything they'd do for you right now, one under another. */
export function MoveChoices({ run, ride }: { run: Run; ride: Ride }) {
  const meter = POWERS[ride.driver]?.meter;
  return movesNow(run).map((offered) => <MoveChoice key={offered.move.id} offered={offered} meter={meter} />);
}

/** The same, next to each other, for while the car's moving. */
export function MoveRow({ run, ride }: { run: Run; ride: Ride }) {
  const moves = movesNow(run);
  const meter = POWERS[ride.driver]?.meter;
  if (moves.length === 0) return null;
  return (
    <div className="moves">
      {moves.map((offered) => (
        <button key={offered.move.id} type="button" className="move" aria-disabled={offered.why !== null} onClick={ask(offered)}>
          <strong>{offered.move.label}</strong>
          {offered.move.does && <span>{offered.move.does}</span>}
          <span className="move-costs">
            <Costs offered={offered} meter={meter} />
          </span>
        </button>
      ))}
    </div>
  );
}

const CARD = 'about-gauge';

/** What each of these comes to, for somebody who counts in favours. */
function Owed({ owing, driver, count }: { owing: Owing; driver: Driver; count: number }) {
  return (
    <>
      <table className="owed">
        <thead>
          <tr>
            <th rowSpan={2}>Owed</th>
            <th rowSpan={2}>To pay</th>
            <th colSpan={2}>Off every roll</th>
          </tr>
          <tr>
            <th>in {driver.pronouns.their} cab</th>
            <th>in any other</th>
          </tr>
        </thead>
        <tbody>
          {owedTable(owing).map((row) => (
            <tr key={row.count} className={row.count === count ? 'owed-now' : undefined}>
              <th scope="row">{row.count}</th>
              <td>{money(row.pay)}</td>
              <td>{signed(-row.theirs)}</td>
              <td>{signed(-row.others)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="exactly">
        {owedSays(owing).map((text) => (
          <li key={text}>
            <i />
            {text}
          </li>
        ))}
      </ul>
    </>
  );
}

interface MeterRulesProps {
  run: Run;
  driver: Driver;
  meter: Meter;
  /** Where it is, for somebody who's in the car with it. */
  gauge?: number;
  /** What it's made of them. Some moves take over from it while they last. */
  state?: FormId;
  /** What you can do about it is on the same card already. */
  offered?: boolean;
  /** With its name on, for a card that's about something else. */
  named?: boolean;
}

/**
 * All there is to know about a meter: what they turn into and when, then what moves it, a line for each. It's the same
 * wherever it's asked. How a roll went is the same label as on the dice, so that's one thing to learn and not two.
 */
export function MeterRules({ run, driver, meter, gauge, state, offered, named }: MeterRulesProps) {
  const owing = meter.owed ? OWING[driver.id] : undefined;
  const moves = meterMoves(run, driver, meter, offered);
  const [rolls, others] = [moves.filter(({ band }) => band !== undefined), moves.filter(({ band }) => band === undefined)];
  return (
    <section className="meter-rules">
      {named && <h4>{meter.name}</h4>}
      {owing ? (
        <Owed owing={owing} driver={driver} count={gauge ?? 0} />
      ) : (
        <ol className="rungs">
          {meter.forms.map(({ from, form }) => (
            <li key={form} className={state === form ? 'rung rung-on' : 'rung'}>
              <b>{from}</b>
              <span>
                <strong>{FORMS[form].name}.</strong> {formSays(form)}
              </span>
            </li>
          ))}
        </ol>
      )}
      <h4>What moves it</h4>
      <div className="moves-it">
        {[rolls, others].map(
          (some, i) =>
            some.length > 0 && (
              <ul key={i}>
                {some.map(({ band, what, by }) => (
                  <li key={`${band} ${what}`}>
                    {band !== undefined && <Result of={band} />}
                    {what && <span>{what}</span>}
                    <b>{by}</b>
                  </li>
                ))}
              </ul>
            ),
        )}
      </div>
    </section>
  );
}

/** Where it starts, and anything else about it, for the end of whichever card it's on. */
export const startsAt = (meter: Meter): string => [meterStarts(meter), meter.about].filter(Boolean).join(' ');

/** Seconds on the screen before a card opens by itself, so they've seen what it's about. */
const NOTICE = 0.7;

interface GaugeCardProps {
  run: Run;
  ride: Ride;
  meter: Meter;
  /** Opens by itself for anybody who's never read it. */
  first: boolean;
  children?: ReactNode;
}

function GaugeCard({ run, ride, meter, first, children }: GaugeCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { save, dossier } = useStore();
  const [onItsSide, elsewhere] = [useSideways(), useReading()];
  const due = first && !save.explained.includes(meter.id) && dossier === null && !onItsSide && !elsewhere;
  useEffect(() => {
    if (!due) return;
    const wait = setTimeout(() => {
      ref.current?.showPopover();
      ref.current?.focus({ preventScroll: true });
    }, NOTICE * 1000);
    return () => clearTimeout(wait);
  }, [due]);

  const after = afterwards(run, ride);
  const gauge = gaugeOf(run, after) ?? 0;
  const state = stateOf(run, after);
  return (
    <Card
      ref={ref}
      id={CARD}
      name={meter.name}
      small={startsAt(meter)}
      // Not until it's closed. If the phone rings before that, they haven't read it.
      onBeforeToggle={({ newState }) => newState === 'closed' && game.explain(meter.id)}
    >
      <div className="meter gauge-now">
        <b>
          {gauge} of {meter.most}
        </b>
        {state && <strong>{state.name}</strong>}
        <Pegs meter={meter} gauge={gauge} />
      </div>
      {children && <div className="choices">{children}</div>}
      <MeterRules run={run} driver={driver(ride.driver)} meter={meter} gauge={gauge} state={state?.id} offered={children !== undefined} />
    </Card>
  );
}

/** What's waiting: anything paid for that works on the next roll, and anything there is to pay when you get there. */
function Waiting({ ride: { boosts = [], bills = [] } }: { ride: Ride }) {
  const adds = boosts.reduce((sum, { effects }) => sum + (effects.when?.always ?? 0), 0);
  const safe = boosts.some(({ effects }) => effects.softens);
  const due = bills.reduce((sum, { amount }) => sum + amount, 0);
  const next = [adds > 0 && signed(adds), safe && 'no disaster'].filter(Boolean).join(', ');
  if (!next && !due) return null;
  return (
    <span className="gauge-waiting">
      {next && <span className="change change-up">Next roll: {next}</span>}
      {due < 0 && <Change money={due}>on arrival</Change>}
    </span>
  );
}

/** Whether there's more to a form than its name. */
const matters = ({ when, drive, mods, stops, tips, softens, foresight, minutes }: Form): boolean =>
  Boolean(when || drive || mods || stops || tips || softens || foresight || minutes);

interface GaugeProps {
  run: Run;
  ride: Ride;
  /** One line of it, for the dashboard. What there is to ask for goes on the card. */
  small?: boolean;
}

/** Where a driver's meter is and what it's made of them. Tapping it says how it works. */
export function Gauge({ run, ride, small }: GaugeProps) {
  const power = POWERS[ride.driver];
  const meter = power?.meter;
  if (!power || !meter) return null;
  // Once it says “+1 Hunger” underneath, there had better be one more of it up here.
  const was = gaugeOf(run, ride) ?? 0;
  const after = afterwards(run, ride);
  const gauge = gaugeOf(run, after) ?? 0;
  const state = stateOf(run, ride);
  const next = stateOf(run, after);
  const others = formsOf(run, ride).filter((form) => form !== state);
  const moves = small ? movesNow(run) : [];
  const setup = run.encounter?.stage === 'setup';
  const worst = worstOf(meter);
  const owing = meter.owed ? OWING[ride.driver] : undefined;
  // Otherwise nothing says there's anything to ask for until the button turns up. Nothing to add once they won't go further.
  const made = power.moves.some((id) => ride.moves?.includes(id));
  const offer = meter.offer && (made ? meter.offer.made : gauge < meter.most && meter.offer.waiting);
  // What they've been told to be comes first, and how they are after it, unless that's nothing to speak of.
  const names = [...others, ...(state && (others.length === 0 || matters(state)) ? [state] : [])].map(({ name }) => name);
  return (
    <>
      <button
        type="button"
        className={`gauge meter ${small ? 'gauge-small' : ''} ${setup ? 'gauge-setup' : ''}`}
        popoverTarget={CARD}
        aria-label={`${meter.name}, ${gauge} of ${meter.most}. ${names.join(', ')}.${worst && gauge < worst.from ? ` ${FORMS[worst.form].name} at ${worst.from}.` : ''}`}
      >
        <span className="gauge-name">
          {meter.name}{' '}
          <b>
            {gauge}/{meter.most}
          </b>
        </span>
        <Pegs meter={meter} gauge={gauge} was={was} />
        <strong key={names.join()} className="gauge-state">
          {names.join(', ')}
          {next && next !== state && ` → ${next.name}`}
          {small && worst && !meter.owed && gauge < worst.from && (
            <small>
              {FORMS[worst.form].name} at {worst.from}
            </small>
          )}
        </strong>
        {setup && moves.length > 0 && <span className="gauge-ask">{power.verb}</span>}
        {!small && !ride.asking && (
          <span className="gauge-does">
            {[...others, ...(state ? [state] : [])].map(
              (form) =>
                (form !== state || others.length === 0 || matters(form)) && (
                  <span key={form.id}>
                    {names.length > 1 && <strong>{form.name}. </strong>}
                    {owing && gauge > 0 ? owingSays(owing, gauge) : form.does}
                  </span>
                ),
            )}
            {offer && <span>{offer}</span>}
            <Waiting ride={ride} />
          </span>
        )}
      </button>
      <GaugeCard run={run} ride={ride} meter={meter} first={!small}>
        {setup && moves.length > 0 ? <MoveChoices run={run} ride={ride} /> : undefined}
      </GaugeCard>
    </>
  );
}

/* Owing */

/** `pays` is for when there's a button, which says how much it is already. */
function DebtCard({ run, debt: { to, amount, count }, pays }: { run: Run; debt: Debt; pays?: boolean }) {
  const owing = OWING[to];
  if (!owing) return null;
  return (
    <article className="condition debt">
      <Portrait id={to} forms={debtForms(run, to)} />
      <Opens id={to} />
      <div>
        <h3>
          {owing.name}
          {count > 1 && ` ×${count}`}
          {!pays && <small>{money(amount)} owed</small>}
        </h3>
        <p>{owingSays(owing, count)}</p>
      </div>
      {pays ? (
        <button type="button" className="button button-pay" aria-disabled={amount > run.money} onClick={() => game.act({ type: 'repay', to })}>
          Pay {money(amount)}
        </button>
      ) : (
        <p className="debt-when">You can pay it before the next journey. Whatever’s still owed at the end of the day comes out of what you’ve got left.</p>
      )}
    </article>
  );
}

const debtForms = (run: Run, to: Debt['to']) => formsOf(run, { driver: to }).map(({ id }) => id);

/** Everybody you owe, with a way of doing something about it. */
export const Debts = ({ run }: { run: Run }) => run.debts?.map((debt) => <DebtCard key={debt.to} run={run} debt={debt} pays />);

/** The same as reminders on the map, next to what's going on in the city. */
export const DebtBadges = ({ run }: { run: Run }) =>
  run.debts?.map((debt) => (
    <li key={debt.to}>
      <button type="button" className="badge badge-debt" aria-label={`${OWING[debt.to]?.name}, ${money(debt.amount)} owed`} popoverTarget={`owed-${debt.to}`}>
        <span>
          <Portrait id={debt.to} forms={debtForms(run, debt.to)} />
          <b>{money(debt.amount)}</b>
        </span>
      </button>
      <About id={`owed-${debt.to}`}>
        <DebtCard run={run} debt={debt} />
      </About>
    </li>
  ));
