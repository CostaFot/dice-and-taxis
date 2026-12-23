import { Icon } from '../art/icons.tsx';
import { appointment } from '../content/appointments.ts';
import { CONDITIONS } from '../content/conditions.ts';
import { DISTRICTS } from '../content/districts.ts';
import { Burst } from '../fx/Burst.tsx';
import { nodeAt } from '../game/city.ts';
import { wayOf } from '../game/run.ts';
import { JOURNEYS } from '../game/tuning.ts';
import type { Journey, Run } from '../game/types.ts';
import { money, time } from './format.ts';
import { MapStage } from './MapStage.tsx';
import { Choice, ConditionCard, Sheet, Tip, TopBar } from './parts.tsx';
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

/** The next appointment. The clock is stopped here, and says so. */
export function Brief({ run, first }: { run: Run; first: boolean }) {
  const { journey } = run;
  const going = appointment(journey.appointment);
  const { district } = nodeAt(journey.to);
  const window = Math.round(journey.deadline - journey.startsAt);
  const rides = (journey.event ? journey.ways : [wayOf(journey)]).map(({ minutes }) => Math.round(minutes));
  return (
    <>
      <MapStage run={run}>
        <TopBar run={run} onHome={game.home} />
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
              <dt>You’ve got</dt>
              <dd>{window} min</dd>
            </div>
            <div>
              <dt>The ride</dt>
              <dd>{rides.join('–')} min</dd>
            </div>
            <div>
              <dt>Pays</dt>
              <dd>{money(journey.pay)}</dd>
            </div>
          </dl>
          {run.conditions.map(({ id, since }) => (
            <ConditionCard key={id} id={id} here={journey.ways[0]?.meets.includes(id) === true} avoided={journey.avoided === id} news={since === run.index}>
              {since === run.index && CONDITIONS[id].rarity !== 'common' && <Burst of="strange" wait={0.3} once={`${run.seed} ${id}`} />}
            </ConditionCard>
          ))}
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
