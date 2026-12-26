import type { CSSProperties } from 'react';
import { isDark } from '../art/Dice.tsx';
import { Icon, StoppedClock } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { appointment } from '../content/appointments.ts';
import { driver } from '../content/drivers.ts';
import { POWERS } from '../content/powers.ts';
import { Burst } from '../fx/Burst.tsx';
import { gossipBy, nameIn, plain } from '../game/gossip.ts';
import { forBeingLeft } from '../game/perks.ts';
import { formsOf } from '../game/powers.ts';
import { timeLeft } from '../game/time.ts';
import type { Ride as RideState, Run } from '../game/types.ts';
import { Countdown } from './Countdown.tsx';
import { Opens } from './Dossier.tsx';
import { arriving, isDialogue, mins, money, nested, time } from './format.ts';
import { Pursuit, UnusualBadge } from './Inspector.tsx';
import { useGetaway } from './getaway.ts';
import { MapStage } from './MapStage.tsx';
import { Conditions, Sheet, Speech, Stars, Toast, TopBar } from './parts.tsx';
import { DebtBadges, Gauge, MoveChoices, MoveRow } from './Power.tsx';
import { game } from './store.ts';
import { Traits } from './Traits.tsx';
import { Turning, useTurn } from './Turn.tsx';

/** What they're saying. When it's about another driver, the name's in the colour of that driver's car. */
export function Says({ driver: id, says, gossip }: Pick<RideState, 'driver' | 'says' | 'gossip'>) {
  const line = gossipBy(gossip);
  // They might have said something else since.
  if (!line || plain(line) !== says) return <Speech by={id} says={says} />;
  return (
    <Speech by={id} says={says}>
      {line.segments.map((segment, i) => {
        if (segment.type === 'text') return isDialogue(says) ? segment.text : nested(segment.text);
        const { car } = driver(segment.driver);
        return (
          <b key={i} className={`mention ${isDark(car) ? 'mention-dark' : ''}`} style={{ '--car': car } as CSSProperties}>
            {nameIn(segment, line.speaker)}
          </b>
        );
      })}
    </Speech>
  );
}

/** Everything from booking them to getting out, and them not turning up. */
export function Road({ run, ride }: { run: Run; ride: RideState }) {
  const fled = useGetaway(run);
  if (run.phase !== 'cancelled') return <Ride run={run} ride={ride} />;
  if (fled === undefined) return <Cancelled run={run} ride={ride} />;
  // While they're leaving it's still the screen you were waiting on, so the map stays where it is. The money isn't back
  // until the app's said why.
  const before: Run = { ...run, phase: 'pickup', money: run.money - ride.fare - forBeingLeft(run.loadout) };
  return <Ride run={before} ride={ride} fled={fled} />;
}

/** Waiting for the car, then sitting in it. */
function Ride({ run, ride, fled }: { run: Run; ride: RideState; fled?: number }) {
  const d = driver(ride.driver);
  const leaving = fled !== undefined;
  const waiting = run.phase === 'pickup';
  const turn = useTurn(run, ride);
  const { deadline, appointment: id } = run.journey;
  const { title, place } = appointment(id);
  const there = `arriving ${arriving(deadline - timeLeft(run).spare)}`;
  return (
    <>
      <MapStage run={run} fled={fled} raging={turn && turn.wait > 0 && turn.into.redLight ? turn.into.id : null}>
        <TopBar run={run} onHome={game.home} />
        <Conditions run={run}>
          <UnusualBadge run={run} />
          <DebtBadges run={run} />
        </Conditions>
        <p className="going">
          <Icon name="pin" size={15} /> {leaving ? `${d.short} is leaving` : ride.asking ? 'Not on the way to you yet' : waiting ? `With you in ${mins(ride.pickup.left)}` : `${mins(ride.left)} to ${place}`}
        </p>
        <Toast notice={run.notice} />
      </MapStage>
      <Pursuit run={run} id={ride.driver} />
      <Sheet name={waiting ? 'pickup' : 'ride'} className={turn && turn.wait > 0 ? 'sheet-turning' : ''} style={turn ? ({ '--turn': `${turn.wait}s` } as CSSProperties) : undefined} inert={leaving}>
        <div className="driving">
          <Turning id={d.id} mood={leaving ? 'bad' : waiting ? 'calm' : ride.mood} forms={formsOf(run, ride).map(({ id }) => id)} turn={turn} />
          {waiting && <Burst of="yes" beside wait={0.1} once={`${run.seed} ${run.index} ${run.rode.length} ${d.id}`} />}
          <Opens id={d.id} />
          <div className="driving-who">
            <h1 className={d.name.length > 24 ? 'name-long name-wraps' : d.name.length > 17 ? 'name-long' : ''}>{d.name}</h1>
            <span className="fare">{money(ride.fare - ride.refunded)}</span>
          </div>
          <div className="driving-traits">
            <Stars n={d.stars} of={5} size={13} />
            <Traits run={run} driver={d} known={run.known.includes(d.id)} />
          </div>
          <Says key={ride.says} driver={d.id} says={ride.says} gossip={ride.gossip} />
        </div>
        <Gauge run={run} ride={ride} />
        {ride.asking ? (
          <>
            <p className="which-way">
              <StoppedClock size={19} /> <strong>{POWERS[d.id]?.asks?.question}</strong> {POWERS[d.id]?.asks?.small}
            </p>
            <div className="choices">
              <MoveChoices run={run} ride={ride} />
            </div>
          </>
        ) : (
          <>
            <MoveRow run={run} ride={ride} />
            <Countdown run={run} spare={there} late={there} sure>
              <strong>{title}</strong>
              <p>by {time(deadline)}</p>
            </Countdown>
          </>
        )}
      </Sheet>
    </>
  );
}

function Cancelled({ run, ride }: { run: Run; ride: RideState }) {
  const d = driver(ride.driver);
  const left = run.journey.deadline - run.clock;
  const sorry = forBeingLeft(run.loadout);
  return (
    <>
      <MapStage run={run}>
        <TopBar run={run} onHome={game.home} />
      </MapStage>
      <Sheet name="cancelled">
        <div className="scroll">
          <div className="gone">
            <Portrait id={d.id} mood="bad" forms={formsOf(run, ride).map(({ id }) => id)} className="portrait-big" />
            <Burst of="gone" beside />
            <Opens id={d.id} />
          </div>
          <h1>{d.short} cancelled</h1>
          <p className="small">Reason given</p>
          <Speech by={d.id} says={d.cancelReason} className="speech-plain" />
          <p className="lead">
            You’ve got your {money(ride.fare)} back, {sorry > 0 && `${money(sorry)} compensation `}and {mins(left)} left.
          </p>
        </div>
        <footer className="actions">
          <button type="button" className="button" onClick={() => game.act({ type: 'continue' })}>
            Find someone else
          </button>
        </footer>
      </Sheet>
    </>
  );
}
