import { Icon } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { appointment } from '../content/appointments.ts';
import { driver } from '../content/drivers.ts';
import type { Ride as RideState, Run } from '../game/types.ts';
import { mins, money, time } from './format.ts';
import { MapStage } from './MapStage.tsx';
import { Conditions, Sheet, Speech, Stars, TimeBar, Toast, TopBar, Traits } from './parts.tsx';
import { game } from './store.ts';

/** Waiting for the car, then sitting in it. */
export function Ride({ run, ride }: { run: Run; ride: RideState }) {
  const d = driver(ride.driver);
  const left = run.journey.deadline - run.clock;
  const waiting = run.phase === 'pickup';
  const pickup = waiting ? ride.pickup.left : 0;
  const spare = left - pickup - ride.left;
  return (
    <>
      <MapStage run={run}>
        <TopBar run={run} onHome={game.home} urgent={spare < 3} />
        <Conditions run={run} />
        <p className="going">
          <Icon name="pin" size={15} /> {waiting ? 'On the way to you' : `On the way to ${appointment(run.journey.appointment).place}`}
        </p>
        <Toast notice={run.notice} />
      </MapStage>
      <Sheet name={waiting ? 'pickup' : 'ride'}>
        <div className="driving">
          <Portrait id={d.id} mood={waiting ? 'calm' : ride.mood} className="portrait-big" />
          <div className="driving-who">
            <h1>{d.name}</h1>
            <span className="fare">{money(ride.fare - ride.refunded)}</span>
          </div>
          <div className="driving-traits">
            <Stars n={d.stars} size={15} />
            <Traits driver={d} known={run.known.includes(d.id)} />
          </div>
          <Speech key={ride.says}>{ride.says}</Speech>
        </div>
        <div className="drive-meter meter">
          <TimeBar left={left} pickup={pickup} ride={ride.left} />
          <div className="driving-times">
            <p>
              <strong>{waiting ? mins(pickup) : mins(ride.left)}</strong>
              {waiting ? 'until pickup' : 'of road left'}
            </p>
            <p className={`there-${spare < 0 ? 'late' : spare < 4 ? 'tight' : 'fine'}`}>
              <strong>{time(run.clock + pickup + ride.left)}</strong>
              {spare >= 0 ? `${Math.floor(spare)} to spare` : `${Math.ceil(-spare)} late`}
            </p>
          </div>
        </div>
      </Sheet>
    </>
  );
}

export function Cancelled({ run, ride }: { run: Run; ride: RideState }) {
  const d = driver(ride.driver);
  const left = run.journey.deadline - run.clock;
  return (
    <>
      <MapStage run={run}>
        <TopBar run={run} onHome={game.home} />
      </MapStage>
      <Sheet name="cancelled">
        <div className="scroll">
          <Portrait id={d.id} mood="bad" className="portrait-big" />
          <h1>{d.short} cancelled</h1>
          <p className="small">Reason given</p>
          <Speech className="speech-plain">{d.cancelReason}</Speech>
          <p className="lead">
            You’ve got your {money(ride.fare)} back, and {mins(left)} left.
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
