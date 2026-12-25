import { Icon, Picture, StoppedClock } from '../art/icons.tsx';
import { appointment } from '../content/appointments.ts';
import { CONDITIONS } from '../content/conditions.ts';
import { DISTRICTS } from '../content/districts.ts';
import { Burst } from '../fx/Burst.tsx';
import { nodeAt } from '../game/city.ts';
import { wayOf } from '../game/run.ts';
import { PICKUP, timeLeft } from '../game/time.ts';
import type { Journey, Run } from '../game/types.ts';
import { Card, useToldOfClock } from './Card.tsx';
import { money, time } from './format.ts';
import { Warning } from './Inspector.tsx';
import { MapStage } from './MapStage.tsx';
import { Choice, ConditionLine, DaySoFar, GoingOn, Sheet, Tip, Toast, TopBar } from './parts.tsx';
import { Debts } from './Power.tsx';
import { game } from './store.ts';

/** How to get going: one button, or one for each way when it's a real choice. Whatever you press, you're off. */
function SetOff({ journey: { ways, event } }: { journey: Journey }) {
  const told = useToldOfClock();
  const roads = event && CONDITIONS[event].ways;
  if (!roads) {
    return (
      <button type="button" className="button" onClick={() => game.act({ type: 'start' })}>
        Find a ride
        <small>The clock starts when you press this</small>
      </button>
    );
  }
  const pick = (way: number) => {
    game.explain('clock');
    game.act({ type: 'start', way });
  };
  return (
    <>
      <p className="which-way">
        <StoppedClock size={19} /> <strong>Which way?</strong> {!told && 'The clock starts when you pick one.'}
      </p>
      <div className="choices">
        {[roads.through, roads.round].map(({ label, text }, i) => (
          <Choice key={label} label={label} aside={`${Math.round(ways[i]?.minutes ?? 0)} min`} onPick={() => pick(i)}>
            <span className="choice-says">{text}</span>
          </Choice>
        ))}
      </div>
    </>
  );
}

/** One number, or the least and the most of a few. */
const between = (amounts: readonly number[]) => [...new Set([Math.min(...amounts), Math.max(...amounts)])].join('–');

/** When you've got to be there. What that leaves is a tap away, because nothing's running yet. */
function BeThere({ run }: { run: Run }) {
  const { journey } = run;
  const way = wayOf(journey);
  // Until somebody's picked a way there are two answers to how long it takes, and to how long that leaves.
  const rides = (journey.event ? journey.ways : [way]).map(({ minutes }) => minutes);
  const spares = rides.map((minutes) => Math.max(0, Math.floor(timeLeft(run).spare + way.minutes - minutes)));
  const by = time(journey.deadline);
  return (
    <>
      <button type="button" className="be-there meter" popoverTarget="about-time">
        <small>Be there by</small>
        <strong>{by}</strong>
      </button>
      <Card id="about-time" name={`Be there by ${by}`}>
        <dl className="adds-up">
          <div>
            <dt>It’s now</dt>
            <dd>{time(run.clock)}</dd>
          </div>
          <div>
            <dt>Waiting for the taxi, about</dt>
            <dd>{PICKUP} min</dd>
          </div>
          <div>
            <dt>The ride, about</dt>
            <dd>{between(rides.map(Math.round))} min</dd>
          </div>
          <div>
            <dt>Which leaves you, to book one</dt>
            <dd>{between(spares)} min</dd>
          </div>
        </dl>
      </Card>
    </>
  );
}

/** Prices going up looks like everything else that's going on, because it is. */
function DearerToday({ surge, surgeReason }: Journey) {
  if (!surgeReason) return null;
  const more = `${Math.round((surge - 1) * 100)}%`;
  return (
    <>
      <GoingOn about="about-prices" name={`Prices are up ${more}`} picture={<Picture name="coin" size={34} />}>
        <span className="effect-bad">
          <Icon name="minus" size={13} />
          <span className="going-on-why">{surgeReason.charAt(0).toUpperCase() + surgeReason.slice(1)}</span>
        </span>
      </GoingOn>
      <Card id="about-prices" name={`Prices are up ${more}`}>
        <p>Every driver asks for {more} more than usual this time. It’s already in the prices you’ll see.</p>
      </Card>
    </>
  );
}

/** The next appointment. The clock is stopped here, and says so. */
export function Brief({ run, first }: { run: Run; first: boolean }) {
  const { journey } = run;
  const going = appointment(journey.appointment);
  const { district } = nodeAt(journey.to);
  return (
    <>
      <MapStage run={run}>
        <TopBar run={run} onHome={game.home} />
        <Toast notice={run.notice} />
      </MapStage>
      <Sheet name="brief">
        <div className="scroll">
          <DaySoFar run={run} />
          <h1>{going.title}</h1>
          <p className="where">
            <Icon name="pin" size={15} /> {going.place}, {DISTRICTS[district].name}
          </p>
          <p className="lead">{going.blurb}</p>
          <div className="deal">
            <BeThere run={run} />
            <p className="meter">
              <small>Pays if on time</small>
              <strong>{money(journey.pay)}</strong>
            </p>
          </div>
          {run.conditions.map((item) => (
            <ConditionLine key={item.id} item={item} here={journey.ways[0]?.meets.includes(item.id) === true} avoided={journey.avoided === item.id}>
              {item.since === run.index && CONDITIONS[item.id].rarity !== 'common' && <Burst of="strange" wait={0.3} once={`${run.seed} ${item.id}`} />}
            </ConditionLine>
          ))}
          <Warning run={run} />
          <DearerToday {...journey} />
          <Debts run={run} />
          {first && <Tip>You only get paid for being on time. Miss two appointments and the day’s over.</Tip>}
        </div>
        <footer className="actions">
          <SetOff journey={journey} />
        </footer>
      </Sheet>
    </>
  );
}
