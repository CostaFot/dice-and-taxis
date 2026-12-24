import { Icon } from '../art/icons.tsx';
import { appointment } from '../content/appointments.ts';
import { CONDITIONS } from '../content/conditions.ts';
import { DISTRICTS } from '../content/districts.ts';
import { Burst } from '../fx/Burst.tsx';
import { nodeAt } from '../game/city.ts';
import { wayOf } from '../game/run.ts';
import { timeLeft } from '../game/time.ts';
import { JOURNEYS } from '../game/tuning.ts';
import type { Journey, Run } from '../game/types.ts';
import { money, time } from './format.ts';
import { Warning } from './Inspector.tsx';
import { MapStage } from './MapStage.tsx';
import { Choice, ConditionCard, Sheet, Tip, Toast, TopBar } from './parts.tsx';
import { Debts } from './Power.tsx';
import { game } from './store.ts';

/** How to get going: one button, or one for each way when it's a real choice. Whatever you press, you're off. */
function SetOff({ journey: { ways, event } }: { journey: Journey }) {
  const roads = event && CONDITIONS[event].ways;
  if (!roads) {
    return (
      <button type="button" className="button" onClick={() => game.act({ type: 'start' })}>
        Find a ride
        <small>The clock starts when you press this</small>
      </button>
    );
  }
  return (
    <>
      <p className="which-way">
        <strong>Which way?</strong> The clock starts when you pick one.
      </p>
      <div className="choices">
        {[roads.through, roads.round].map(({ label, text }, i) => (
          <Choice key={label} label={label} aside={`${Math.round(ways[i]?.minutes ?? 0)} min`} onPick={() => game.act({ type: 'start', way: i })}>
            <span className="choice-says">{text}</span>
          </Choice>
        ))}
      </div>
    </>
  );
}

/** One number, or the least and the most of a few. */
const between = (amounts: readonly number[]) => [...new Set([Math.min(...amounts), Math.max(...amounts)])].join('–');

/** The next appointment. The clock is stopped here, and says so. */
export function Brief({ run, first }: { run: Run; first: boolean }) {
  const { journey } = run;
  const going = appointment(journey.appointment);
  const { district } = nodeAt(journey.to);
  const way = wayOf(journey);
  // Until somebody's picked a way there are two answers to how long that leaves.
  const spares = (journey.event ? journey.ways : [way]).map(({ minutes }) => Math.max(0, Math.floor(timeLeft(run).spare + way.minutes - minutes)));
  return (
    <>
      <MapStage run={run}>
        <TopBar run={run} onHome={game.home} />
        <Toast notice={run.notice} />
      </MapStage>
      <Sheet name="brief">
        <div className="scroll">
          <p className="where">
            <Icon name="pin" size={15} /> {going.place}, {DISTRICTS[district].name}
            <span>
              {run.index + 1} of {JOURNEYS}
            </span>
          </p>
          <h1>{going.title}</h1>
          <p className="lead">{going.blurb}</p>
          <dl className="facts meter">
            <div>
              <dt>Be there by</dt>
              <dd>{time(journey.deadline)}</dd>
            </div>
            <div>
              <dt>Time to book</dt>
              <dd>{between(spares)} min</dd>
            </div>
            {/* When there are two, it's next to each of them. */}
            {!journey.event && (
              <div>
                <dt>Ride, about</dt>
                <dd>{Math.round(way.minutes)} min</dd>
              </div>
            )}
            <div>
              <dt>Pays if on time</dt>
              <dd>{money(journey.pay)}</dd>
            </div>
          </dl>
          {run.conditions.map((item) => (
            <ConditionCard key={item.id} item={item} here={journey.ways[0]?.meets.includes(item.id) === true} avoided={journey.avoided === item.id} news={item.since === run.index}>
              {item.since === run.index && CONDITIONS[item.id].rarity !== 'common' && <Burst of="strange" wait={0.3} once={`${run.seed} ${item.id}`} />}
            </ConditionCard>
          ))}
          <Warning run={run} />
          <Debts run={run} />
          {first && <Tip>You only get paid for being on time. Miss two appointments and the day’s over.</Tip>}
          {journey.surgeReason && (
            <p className="small">
              Prices are up {Math.round((journey.surge - 1) * 100)}%, {journey.surgeReason}.
            </p>
          )}
        </div>
        <footer className="actions">
          <SetOff journey={journey} />
        </footer>
      </Sheet>
    </>
  );
}
