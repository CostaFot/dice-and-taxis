import { Icon } from '../art/icons.tsx';
import { CONDITIONS } from '../content/conditions.ts';
import { TRAITS } from '../content/traits.ts';
import { fill } from '../game/ride.ts';
import { wayOf } from '../game/run.ts';
import type { Driver, Run, TraitId } from '../game/types.ts';
import { Card } from './Card.tsx';
import { explain, meterFor } from './explain.ts';
import { MeterRules, startsAt } from './Power.tsx';

/** What today's weather and so on add to this one's rolls on the way, or take off them. */
function Today({ run, id }: { run: Run; id: TraitId }) {
  const by = wayOf(run.journey).meets.reduce((sum, condition) => sum + (CONDITIONS[condition].traitMods?.[id] ?? 0), 0);
  return by === 0 ? null : <b className={by > 0 ? 'today-up' : 'today-down'}>{by > 0 ? `+${by}` : `−${-by}`}</b>;
}

/** One badge, and the card that says what's behind it. */
function Badge({ run, driver, id, secret = false }: { run: Run; driver: Driver; id: TraitId; secret?: boolean }) {
  const { name, blurb, lines, moves } = explain(run, driver, id);
  const meter = meterFor(run, driver, id);
  const card = `about-${driver.id}-${id}`;
  return (
    <>
      <button type="button" className="badge-trait" popoverTarget={card}>
        <span className={secret ? 'trait trait-secret' : 'trait'}>
          {(!secret && TRAITS[id].short) || name}
          <Today run={run} id={id} />
        </span>
      </button>
      <Card id={card} name={name} aside={driver.short} small={meter && startsAt(meter)}>
        <p>{blurb}</p>
        {lines.length > 0 && (
          <ul className="exactly">
            {lines.map(({ text, good }) => (
              <li key={text} className={good === undefined ? undefined : good ? 'effect-good' : 'effect-bad'}>
                {good === undefined ? <i /> : <Icon name={good ? 'plus' : 'minus'} size={14} />}
                {text}
              </li>
            ))}
          </ul>
        )}
        {moves.length > 0 && (
          <ul className="exactly">
            {moves.map(({ label, says }) => (
              <li key={label}>
                <i />
                <span>
                  <strong>{label}.</strong> {says}
                </span>
              </li>
            ))}
          </ul>
        )}
        {meter && <MeterRules run={run} driver={driver} meter={meter} offered={moves.length > 0} named />}
      </Card>
    </>
  );
}

/** A driver's traits, and a word about there being one they haven't mentioned. Tapping one says what it does. */
export function Traits({ run, driver, known }: { run: Run; driver: Driver; known: boolean }) {
  const unknown = `about-${driver.id}-hidden`;
  return (
    <span className={known ? 'traits traits-known' : 'traits'}>
      {driver.traits.map((id) => (
        <Badge key={id} run={run} driver={driver} id={id} />
      ))}
      {known ? (
        <Badge run={run} driver={driver} id={driver.hidden} secret />
      ) : (
        <>
          <button type="button" className="badge-trait" popoverTarget={unknown}>
            <span className="trait trait-unknown">Hidden</span>
          </button>
          <Card id={unknown} name="Hidden" aside={driver.short}>
            <p>{fill('{They} can do something else, and nobody’s mentioned it. Check, or ride with {them} and see.', driver)}</p>
          </Card>
        </>
      )}
    </span>
  );
}
