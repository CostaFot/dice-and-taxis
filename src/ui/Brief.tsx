import { Icon } from '../art/icons.tsx';
import { appointment } from '../content/appointments.ts';
import { CONDITIONS } from '../content/conditions.ts';
import { DISTRICTS } from '../content/districts.ts';
import { Burst } from '../fx/Burst.tsx';
import { nodeAt } from '../game/city.ts';
import { timeLeft } from '../game/time.ts';
import { JOURNEYS } from '../game/tuning.ts';
import type { Run } from '../game/types.ts';
import { money, time } from './format.ts';
import { MapStage } from './MapStage.tsx';
import { ConditionCard, Sheet, Tip, TopBar } from './parts.tsx';
import { game } from './store.ts';

/** The next appointment. The clock is stopped here, and says so. */
export function Brief({ run, first }: { run: Run; first: boolean }) {
  const { journey } = run;
  const going = appointment(journey.appointment);
  const { district } = nodeAt(journey.to);
  const way = journey.ways[journey.way] ?? journey.ways[0];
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
              <dt>Time to book</dt>
              <dd>{Math.max(0, Math.floor(timeLeft(run).spare))} min</dd>
            </div>
            <div>
              <dt>Ride, about</dt>
              <dd>{Math.round(way?.minutes ?? 0)} min</dd>
            </div>
            <div>
              <dt>Pays if on time</dt>
              <dd>{money(journey.pay)}</dd>
            </div>
          </dl>
          {run.conditions.map((item) => (
            <ConditionCard key={item.id} item={item} way={journey.ways[0]} news={item.since === run.index}>
              {item.since === run.index && CONDITIONS[item.id].rarity !== 'common' && <Burst of="strange" wait={0.3} once={`${run.seed} ${item.id}`} />}
            </ConditionCard>
          ))}
          {journey.ways.length > 1 && (
            <fieldset className="ways">
              <legend>Which way?</legend>
              {journey.ways.map((option, i) => {
                const local = option.meets.some((id) => CONDITIONS[id].districts || CONDITIONS[id].sites);
                return (
                  <label key={i} className={i === journey.way ? 'way picked' : 'way'}>
                    <input type="radio" name="way" checked={i === journey.way} onChange={() => game.act({ type: 'way', way: i })} />
                    <strong>{i === 0 ? 'Straight through' : local ? 'Mostly round it' : 'Round it'}</strong>
                    <span>{Math.round(option.minutes)} min</span>
                  </label>
                );
              })}
            </fieldset>
          )}
          {first && <Tip>You only get paid for being on time. Miss two appointments and the day’s over.</Tip>}
          {journey.surgeReason && (
            <p className="small">
              Prices are up {Math.round((journey.surge - 1) * 100)}%, {journey.surgeReason}.
            </p>
          )}
        </div>
        <footer className="actions">
          <button type="button" className="button" onClick={() => game.act({ type: 'start' })}>
            Find a ride
            <small>The clock starts when you press this</small>
          </button>
        </footer>
      </Sheet>
    </>
  );
}
