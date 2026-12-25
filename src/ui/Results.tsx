import { type CSSProperties, Fragment, useEffect, useMemo } from 'react';
import { Icon, Picture } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { appointment } from '../content/appointments.ts';
import { driver } from '../content/drivers.ts';
import { PERKS } from '../content/perks.ts';
import { canWait, couldWait } from '../game/booking.ts';
import { FEEL } from '../feel.ts';
import { Burst, Jolt } from '../fx/Burst.tsx';
import { partedFrom } from '../game/powers.ts';
import { endingOf, isLastMiss, nextUp } from '../game/run.ts';
import { cityOf } from '../game/progress.ts';
import { JOURNEYS, MARKET } from '../game/tuning.ts';
import type { Ending, Highlight, JourneyResult, LedgerKind, Run } from '../game/types.ts';
import { Opens } from './Dossier.tsx';
import { count, money } from './format.ts';
import { MapStage } from './MapStage.tsx';
import { Change, DaySoFar, Purse, Result, Sheet, SoundButton, Stars, YourPhoto } from './parts.tsx';
import { DriverReport, TurnLine } from './Report.tsx';
import { sendFor } from './rivals.ts';
import { game, useStore } from './store.ts';

function verdict(result: JourneyResult): string {
  if (result.onTime) {
    const spare = Math.floor(result.deadline - (result.arrivedAt ?? result.deadline));
    return spare > 0 ? `${count(spare, 'minute')} early` : 'With seconds to spare';
  }
  switch (result.missed) {
    case 'late':
      return `${count(Math.max(1, Math.ceil((result.arrivedAt ?? result.deadline) - result.deadline)), 'minute')} late`;
    case 'broke':
      return 'You ran out of money';
    case 'skipped':
      return 'You didn’t go';
    default:
      return 'You never found a ride';
  }
}

const ORDER: readonly LedgerKind[] = ['fare', 'cost', 'refund', 'reward', 'pay', 'early'];

/** Where it came from, for the lines you couldn't tell from their name. */
const WHY: Partial<Record<LedgerKind, string>> = { reward: 'on the way', pay: 'for being on time' };

/** Everything that changed hands on this one, in or out. */
const madeOn = ({ ledger }: JourneyResult): number => ledger.reduce((sum, { amount }) => sum + amount, 0);

/** Why there isn't a next one. */
const NO_MORE: Record<Ending, string> = {
  complete: 'That was all five',
  late: 'You’ve missed too many',
  broke: 'You can’t pay for another ride',
};

/** What you paid first and what you were paid last. Then what that comes to, and what's in your pocket, which isn't the same thing. */
function Receipt({ result }: { result: JourneyResult }) {
  const lines = [...result.ledger].sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind));
  const why = { ...WHY, early: verdict(result) };
  const made = madeOn(result);
  return (
    <section className="receipt">
      <h2>Receipt</h2>
      {lines.length === 0 && <p className="small">Nothing. You didn’t go anywhere.</p>}
      <dl>
        {lines.map(({ kind, label, amount }) => (
          <div key={`${kind} ${label}`}>
            <dt>
              {label} {why[kind] && <small>{why[kind]}</small>}
            </dt>
            <dd className={amount > 0 ? 'in' : 'out'}>{amount > 0 ? `+${money(amount)}` : money(amount)}</dd>
          </div>
        ))}
        {made !== 0 && (
          <div className="receipt-net">
            <dt>This appointment</dt>
            <dd>
              <Change money={made} />
            </dd>
          </div>
        )}
        <div className="receipt-total">
          <dt>You’ve got</dt>
          <dd>{money(result.moneyAfter)}</dd>
        </div>
      </dl>
    </section>
  );
}

/** For anybody with the perk: having whoever brought them wait for the next one. */
function Waiting({ run }: { run: Run }) {
  const id = run.waiting ?? couldWait(run);
  if (!id) return null;
  const { short } = driver(id);
  const left = run.money - MARKET.waitCost;
  return (
    <article className="condition waiting">
      <Picture name="meter" size={34} />
      <div>
        <h3>{PERKS.meter.name}</h3>
        <p>
          {run.waiting
            ? `${short} agreed to wait round the corner.`
            : canWait(run)
              ? `${short} will be on your next list. The fare’s extra.`
              : `You’d have ${money(left)} left, and nobody drives for that.`}
        </p>
      </div>
      {!run.waiting && (
        <button type="button" className="button button-pay" aria-disabled={!canWait(run)} onClick={() => game.act({ type: 'wait' })}>
          Pay {money(MARKET.waitCost)}
        </button>
      )}
    </article>
  );
}

/** Whoever that was, looking the way they did when you got out. */
const Face = ({ of: { driver: id, good }, result }: { of: Highlight; result: JourneyResult }) => (
  <span className="highlight-face">
    <Portrait id={id} mood={good ? 'good' : 'bad'} forms={partedFrom(result, id)?.forms} />
    <Opens id={id} />
  </span>
);

/** What somebody had turned into by the last of what happened with them. Whoever got you there has that in their report. */
function Turned({ after, result }: { after: number; result: JourneyResult }) {
  const item = result.highlights[after];
  if (!item || item.driver === result.review?.driver || result.highlights.findLastIndex(({ driver: id }) => id === item.driver) !== after) return null;
  const { turned } = partedFrom(result, item.driver) ?? {};
  if (!turned) return null;
  return (
    <li className="highlight highlight-turned">
      <Face of={item} result={result} />
      <TurnLine form={turned} />
    </li>
  );
}

/** How it went, and what it cost. */
export function Results({ run }: { run: Run }) {
  const result = run.results[run.results.length - 1];
  const over = endingOf(run);
  const { feel } = useStore();
  const next = useMemo(() => nextUp(run), [run]);
  const city = cityOf(run);
  // The papers are next, so they'd better be here. If they aren't, the end of the day asks again.
  useEffect(() => {
    if (over) sendFor(city).catch(() => {});
  }, [over, city]);
  if (!result) return null;
  const went = appointment(result.appointment);
  const strikes = run.loadout.lives - run.misses;
  const once = `${run.seed} ${run.index}`;
  const made = madeOn(result);
  // The miss that ends the day gets a moment of nothing first, and then everything's that much later.
  const last = feel.finish === true && isLastMiss(run);
  const { silence, stamp, shake } = FEEL.finish;
  const wait = last ? silence : 0;
  return (
    <>
      <MapStage run={run}>
        <header className="top results-top">
          <DaySoFar run={run} />
          {made !== 0 && <span className={made > 0 ? 'made' : 'made made-less'}>{made > 0 ? `+${money(made)}` : money(made)}</span>}
          <strong>
            <Purse run={run} wait={wait + 1.2} />
          </strong>
          <SoundButton />
        </header>
      </MapStage>
      <Sheet name="results" className="sheet-tall">
        <div className="scroll">
          {last && <Jolt weight={shake} wait={wait + 0.1} once={`${once} last`} />}
          <div className="results-title">
            <YourPhoto run={run} />
            <div className={result.onTime ? 'stamp stamp-good' : 'stamp stamp-bad'} style={last ? ({ '--wait': `${wait}s`, '--big': stamp } as CSSProperties) : undefined}>
              {result.onTime ? 'On time' : 'Missed it'}
              <Burst of={result.onTime ? 'onTime' : 'missed'} wait={wait + 0.2} once={`${once} stamp`} />
            </div>
            <h1>{went.title}</h1>
            <p className="results-stars">
              <Stars n={result.stars} size={26} land={wait + 0.5} once={`${once} star`} />
              <span>{verdict(result)}</span>
            </p>
          </div>
          <p className="lead">{result.onTime ? went.onTime : went.late}</p>
          {!result.onTime && !over && (
            <p className="warning">
              <Icon name="clock" size={20} />
              {strikes === 1 ? 'Miss one more and the day’s over.' : `You can miss ${strikes - 1} more.`}
            </p>
          )}

          {result.highlights.length > 0 && (
            <section>
              <h2>What happened</h2>
              <ol className="highlights">
                {result.highlights.map((item, i) => (
                  <Fragment key={i}>
                    <li className="highlight">
                      <Result of={item.encounter?.band ?? null} />
                      {/* Faces only help when there was more than one. */}
                      {result.drivers.length > 1 && <Face of={item} result={result} />}
                      <p>
                        <strong>{item.title}</strong> {item.minutes !== 0 && <Change minutes={item.minutes} />} {item.money !== 0 && <Change money={item.money} />}
                      </p>
                    </li>
                    <Turned after={i} result={result} />
                  </Fragment>
                ))}
              </ol>
            </section>
          )}

          <DriverReport run={run} result={result} once={once} />
          <Waiting run={run} />
          <Receipt result={result} />
        </div>
        <footer className="actions">
          <button type="button" className="button" onClick={() => game.act({ type: 'continue' })}>
            {over ? 'Finish the day' : 'Next appointment'}
            <small>{over ? NO_MORE[over] : next && `${run.index + 2} of ${JOURNEYS}: ${appointment(next).title}`}</small>
          </button>
        </footer>
      </Sheet>
    </>
  );
}
