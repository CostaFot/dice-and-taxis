import { type CSSProperties, Fragment, type RefObject, useEffect, useMemo, useRef, useState } from 'react';
import { Icon, Picture } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { appointment } from '../content/appointments.ts';
import { driver } from '../content/drivers.ts';
import { PERKS } from '../content/perks.ts';
import { canWait, couldWait } from '../game/booking.ts';
import { FEEL } from '../feel.ts';
import { Burst, Jolt } from '../fx/Burst.tsx';
import { madeOn } from '../game/money.ts';
import { partedFrom } from '../game/powers.ts';
import { endingOf, isLastMiss, journeysIn, nextUp } from '../game/run.ts';
import { cityOf } from '../game/progress.ts';
import { MARKET } from '../game/tuning.ts';
import type { Ending, Highlight, JourneyResult, LedgerKind, Run } from '../game/types.ts';
import { SHOWS } from '../sound/cues.ts';
import { Opens } from './Dossier.tsx';
import { count, money, signedMoney } from './format.ts';
import { MapStage } from './MapStage.tsx';
import { Change, DaySoFar, Purse, Result, Sheet, SoundButton, Stars, useArrival, YourPhoto } from './parts.tsx';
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

const ORDER: readonly LedgerKind[] = ['fare', 'cost', 'refund', 'reward', 'pay', 'excused', 'early'];

/** Where it came from, for the lines you couldn't tell from their name. */
const WHY: Partial<Record<LedgerKind, string>> = { reward: 'on the way', pay: 'for being on time', excused: 'half the pay' };

/** Why there isn't a next one. */
const NO_MORE: Record<Exclude<Ending, 'complete'>, string> = {
  late: 'You’ve missed too many',
  broke: 'You can’t pay for another ride',
};

/** The same, when there just aren't any more. */
const allOf = (journeys: number): string => (journeys === 2 ? 'That was both of them' : `That was all ${journeys === 5 ? 'five' : journeys}`);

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
            <dd className={amount > 0 ? 'in' : 'out'}>{signedMoney(amount)}</dd>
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

/** An amount on its way from one place to another, over the top of everything. It's only there while it's moving. */
function Flight({ amount, wait, from, to }: { amount: number; wait: number; from: RefObject<HTMLElement | null>; to: RefObject<HTMLElement | null> }) {
  const here = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      const phone = here.current?.offsetParent?.getBoundingClientRect();
      if (!phone || !from.current || !to.current) return;
      const at = (place: HTMLElement, size: number) => {
        const { x, y, width, height } = place.getBoundingClientRect();
        return `translate(${x + width / 2 - phone.x}px, ${y + height / 2 - phone.y}px) translate(-50%, -50%) scale(${size})`;
      };
      const [smaller, bigger] = [0.75, 1.15];
      const [first, last] = amount > 0 ? [bigger, smaller] : [smaller, 1];
      here.current?.animate([{ transform: at(from.current, first), opacity: 1 }, { transform: at(to.current, last), opacity: 1 }], {
        duration: (SHOWS.lands - SHOWS.leaves) * 1000,
        easing: 'cubic-bezier(0.55, 0, 0.75, 0.5)',
      });
    }, wait * 1000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <span ref={here} className={amount > 0 ? 'made-flies' : 'made-flies made-less'} aria-hidden="true">
      {signedMoney(amount)}
    </span>
  );
}

/**
 * A tap while things are still coming up puts all of it there at once, and does nothing else, so nobody presses something
 * they couldn't see properly. The sound button is the exception. `busy` says whether anything's still on its way: the top
 * of the screen until the money's been counted, and the report for as long as somebody's watching it come up.
 */
function useHurry(coming: boolean, seconds: number): [done: boolean, busy: RefObject<{ top: boolean; report: boolean }>] {
  const [done, setDone] = useState(false);
  const busy = useRef({ top: coming, report: false });
  useEffect(() => {
    if (!coming || done) return;
    const timer = setTimeout(() => (busy.current.top = false), seconds * 1000);
    const hurry = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('.mute, [popover], .dossier')) return;
      if (busy.current.top || busy.current.report) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
      setDone(true);
    };
    window.addEventListener('click', hurry, true);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('click', hurry, true);
    };
  }, [done]);
  return [done, busy];
}

/** How it went, and what it cost. */
export function Results({ run }: { run: Run }) {
  const result = run.results[run.results.length - 1];
  const over = endingOf(run);
  const { feel } = useStore();
  const once = `${run.seed} ${run.index}`;
  const fresh = useArrival(run, once);
  // They could still pay somebody to wait, and that's on the receipt as well. What flies is what it was when they got here.
  const flies = useRef(fresh && result ? madeOn(result) : 0).current;
  const purse = useRef<HTMLElement>(null);
  const sum = useRef<HTMLParagraphElement>(null);
  const next = useMemo(() => nextUp(run), [run]);
  const city = cityOf(run);
  // The papers are next, so they'd better be here. If they aren't, the end of the day asks again.
  useEffect(() => {
    if (over) sendFor(city).catch(() => {});
  }, [over, city]);
  // The miss that ends the day gets a moment of nothing first, and then everything's that much later.
  const last = result !== undefined && feel.finish === true && isLastMiss(run);
  const { silence, stamp, shake } = FEEL.finish;
  const wait = last ? silence : 0;
  const [done, busy] = useHurry(fresh, wait + SHOWS.counted);
  if (!result) return null;
  const went = appointment(result.appointment);
  const strikes = run.loadout.lives - run.misses;
  const made = madeOn(result);
  // What's come out of the purse leaves it first, and what's going in it has to be read first.
  const [shown, moves] = flies > 0 ? [SHOWS.made, SHOWS.leaves] : [SHOWS.leaves, SHOWS.made];
  return (
    <>
      <MapStage run={run}>
        <header className="top results-top">
          <DaySoFar run={run} />
          <strong ref={purse} className="purse">
            <Purse key={done ? 'counted' : 'counting'} run={run} wait={done ? undefined : wait + moves} from={!done && flies !== 0 ? result.moneyAfter - flies : undefined} />
          </strong>
          <SoundButton />
        </header>
      </MapStage>
      <Sheet name="results" className={done ? 'sheet-tall results-done' : 'sheet-tall'}>
        <div className="scroll">
          {last && !done && <Jolt weight={shake} wait={wait + 0.1} once={`${once} last`} />}
          <div className="results-title">
            <YourPhoto run={run} />
            <div className={result.onTime ? 'stamp stamp-good' : 'stamp stamp-bad'} style={last ? ({ '--wait': `${wait}s`, '--big': stamp } as CSSProperties) : undefined}>
              {result.onTime ? 'On time' : 'Missed it'}
              {!done && <Burst of={result.onTime ? 'onTime' : 'missed'} wait={wait + 0.2} once={`${once} stamp`} />}
            </div>
            <h1>{went.title}</h1>
            <p className="results-stars">
              <Stars n={result.stars} size={26} land={done ? undefined : wait + SHOWS.stars.first} once={`${once} star`} />
              <span>{verdict(result)}</span>
            </p>
            {made !== 0 && (
              <p ref={sum} className={`made meter ${made > 0 ? '' : 'made-less'} ${flies !== 0 && !done ? 'made-comes' : ''}`} style={{ '--wait': `${wait + shown}s` } as CSSProperties}>
                <Change money={made} />
              </p>
            )}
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

          <DriverReport run={run} result={result} once={once} wait={fresh && !done ? wait + SHOWS.report : null} busy={busy} />
          <Waiting run={run} />
          <Receipt result={result} />
        </div>
        <footer className="actions">
          <button type="button" className="button" onClick={() => game.act({ type: 'continue' })}>
            {over ? 'Finish the day' : 'Next appointment'}
            <small>{over === 'complete' ? allOf(journeysIn(run)) : over ? NO_MORE[over] : next && `${run.index + 2} of ${journeysIn(run)}: ${appointment(next).title}`}</small>
          </button>
        </footer>
      </Sheet>
      {flies !== 0 && !done && <Flight amount={flies} wait={wait + moves} from={flies > 0 ? sum : purse} to={flies > 0 ? purse : sum} />}
    </>
  );
}
