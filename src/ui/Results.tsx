import { useEffect } from 'react';
import { Icon, Picture } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { appointment } from '../content/appointments.ts';
import { nearestTo } from '../content/districts.ts';
import { driver } from '../content/drivers.ts';
import { PERKS } from '../content/perks.ts';
import { canWait, couldWait } from '../game/booking.ts';
import { droppedBy } from '../game/run.ts';
import { TRAITS } from '../content/traits.ts';
import { Burst } from '../fx/Burst.tsx';
import { slipIn } from '../game/familiar.ts';
import { cityOf } from '../game/progress.ts';
import { JOURNEYS, MARKET } from '../game/tuning.ts';
import type { JourneyResult, LedgerKind, Run } from '../game/types.ts';
import { Discovery, Opens } from './Dossier.tsx';
import { count, money, signed } from './format.ts';
import { MapStage } from './MapStage.tsx';
import { Change, Pips, Purse, SecretCard, Sheet, SoundButton, Speech, Stars, YourPhoto } from './parts.tsx';
import { sendFor } from './rivals.ts';
import { game } from './store.ts';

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

/** What you paid first and what you were paid last. Then what that comes to, and what's in your pocket, which isn't the same thing. */
function Receipt({ result }: { result: JourneyResult }) {
  const lines = [...result.ledger].sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind));
  const why = { ...WHY, early: verdict(result) };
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
        {lines.length > 0 && (
          <div className="receipt-net">
            <dt>This appointment</dt>
            <dd>
              <Change money={lines.reduce((sum, { amount }) => sum + amount, 0)} />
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

/** How it went, and what it cost. */
export function Results({ run }: { run: Run }) {
  const result = run.results[run.results.length - 1];
  const over = run.misses >= run.loadout.lives || run.index >= JOURNEYS - 1;
  const city = cityOf(run);
  // The papers are next, so they'd better be here. If they aren't, the end of the day asks again.
  useEffect(() => {
    if (over) sendFor(city).catch(() => {});
  }, [over, city]);
  if (!result) return null;
  const went = appointment(result.appointment);
  const strikes = run.loadout.lives - run.misses;
  const once = `${run.seed} ${run.index}`;
  const dropped = droppedBy(result);
  const slip = slipIn(run);
  const cameOut = slip && <Discovery slip={slip} wait={1.6} />;
  return (
    <>
      <MapStage run={run}>
        <header className="top results-top">
          <Pips run={run} />
          <strong>
            <Purse run={run} wait={1.2} />
          </strong>
          <SoundButton />
        </header>
      </MapStage>
      <Sheet name="results" className="sheet-tall">
        <div className="scroll">
          <div className="results-title">
            <YourPhoto run={run} />
            <div className={result.onTime ? 'stamp stamp-good' : 'stamp stamp-bad'}>
              {result.onTime ? 'On time' : 'Missed it'}
              <Burst of={result.onTime ? 'onTime' : 'missed'} wait={0.2} once={`${once} stamp`} />
            </div>
            <h1>{went.title}</h1>
            <p className="results-stars">
              <Stars n={result.stars} size={26} land={0.5} once={`${once} star`} />
              <span>{verdict(result)}</span>
            </p>
          </div>
          <p className="lead">{result.onTime ? went.onTime : went.late}</p>
          {dropped?.farewell && (
            <div className="farewell">
              <Portrait id={dropped.id} mood={result.onTime ? 'good' : 'calm'} />
              <Opens id={dropped.id} />
              <Speech>{dropped.farewell}</Speech>
            </div>
          )}
          {result.review && (
            <section className="review">
              <Portrait id={result.review.driver} mood={result.review.stars >= 4 ? 'good' : 'bad'} />
              <Opens id={result.review.driver} />
              <div>
                <h2>{driver(result.review.driver).short} rated you</h2>
                <Stars n={result.review.stars} of={5} size={18} />
                {result.review.why && result.review.why.length > 0 && (
                  <ul className="review-why">
                    {result.review.why.map(({ label, stars }, i) => (
                      <li key={i}>
                        {label} {signed(stars)}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="speech speech-plain">{result.review.text}</p>
              </div>
            </section>
          )}

          <Waiting run={run} />

          {result.learned && (
            <SecretCard who={driver(result.learned.driver).short} name={TRAITS[result.learned.trait].name} wait={1.6} once={`${once} secret`}>
              {nearestTo(TRAITS[result.learned.trait].blurb, cityOf(run))}
            </SecretCard>
          )}
          {cameOut}

          <Receipt result={result} />

          {result.highlights.length > 0 && (
            <section>
              <h2>On the way</h2>
              <ul className="highlights">
                {result.highlights.map((item, i) => (
                  <li key={i} className={item.good ? 'highlight highlight-good' : 'highlight highlight-bad'}>
                    {/* Faces only help when there was more than one. */}
                    {result.drivers.length > 1 && (
                      <span className="highlight-face">
                        <Portrait id={item.driver} mood={item.good ? 'good' : 'bad'} />
                        <Opens id={item.driver} />
                      </span>
                    )}
                    <p>
                      <strong>{/[.?!…]$/.test(item.title) ? item.title : `${item.title}.`}</strong> {item.text}{' '}
                      {item.minutes !== 0 && <Change minutes={item.minutes} />} {item.money !== 0 && <Change money={item.money} />}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {!result.onTime && !over && (
            <p className="warning">
              <Icon name="clock" size={20} />
              {strikes === 1 ? 'Miss one more and the day’s over.' : `You can miss ${strikes - 1} more.`}
            </p>
          )}
        </div>
        <footer className="actions">
          <button type="button" className="button" onClick={() => game.act({ type: 'continue' })}>
            {over ? 'Finish the day' : 'Next appointment'}
          </button>
        </footer>
      </Sheet>
    </>
  );
}
