import { Icon } from '../art/icons.tsx';
import { Notice } from '../art/inspector.tsx';
import { Outside } from '../art/Windscreen.tsx';
import { CITIES } from '../content/cities.ts';
import { INSPECTOR } from '../content/inspector.ts';
import { inspectorIn, isChased, isUnusual, losing } from '../game/chase.ts';
import { atFirst } from '../game/powers.ts';
import type { Save } from '../game/progress.ts';
import type { CityId, DriverId, Run } from '../game/types.ts';
import { Chance, Effect, GoingOn } from './parts.tsx';

/** Inspector Yesterday, wherever he isn't an encounter: on the front door, in the mirror, and on the home screen. */

const HOW = 'A quicker taxi’s likelier to lose him. None of them can promise.';

/** Fair warning, before there's a clock to worry about. */
export function Warning({ run }: { run: Run }) {
  if (!isChased(run)) return null;
  const { first, again } = inspectorIn(run).notice;
  return (
    <>
      <GoingOn about="about-inspector" name={INSPECTOR.name} picture={<Notice size={34} />}>
        <Effect good={false}>Can cost 15 min</Effect>
        <Effect good>Quick taxis help</Effect>
      </GoingOn>
      <div id="about-inspector" className="about" popover="auto">
        <article className="condition">
          <Notice size={40} />
          <div>
            <h3>{INSPECTOR.name}</h3>
            <p>{run.chase?.again ? again : first}</p>
            <ul>
              <li className="effect-bad">
                <Icon name="minus" size={14} />
                Being caught can cost you 15 minutes
              </li>
              <li className="effect-good">
                <Icon name="plus" size={14} />
                {HOW}
              </li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}

/**
 * It's about the journey and not about anybody in it, so the first line's the same whoever's being looked at. The
 * second is how it's likely to go with them. It has a place of its own between the map and the sheet.
 */
export function Pursuit({ run, id }: { run: Run; id: DriverId | undefined }) {
  if (!isChased(run)) return null;
  const { ride } = run;
  return (
    <>
      <button type="button" className="pursuit" popoverTarget="about-inspector">
        <span>
          <Notice size={30} />
          <strong>Inspector activity detected</strong>
          <small>
            {id ? (
              <>
                <Chance of={losing(run, ride ?? { driver: id, ...atFirst(run, id) }, false)} /> of losing him
              </>
            ) : (
              <>
                Pick a driver <span className="pursuit-more">to see your chances</span>
              </>
            )}
          </small>
        </span>
      </button>
      <div id="about-inspector" className="about" popover="auto">
        <article className="condition">
          <Notice size={40} />
          <div>
            <h3>{INSPECTOR.name}</h3>
            <p>He’s after you on this journey, about a permit. {HOW}</p>
          </div>
        </article>
      </div>
    </>
  );
}

/** What it says about a city he might be in. It's never more than that: he often isn't. */
export const UNUSUAL = 'Unusual activity detected';

/** The same on the day's map, with whatever else is going on. */
export function UnusualBadge({ run }: { run: Run }) {
  if (!isUnusual(run)) return null;
  return (
    <li>
      <button type="button" className="badge badge-unusual" aria-label={UNUSUAL} popoverTarget="about-unusual">
        <span>
          <Notice size={24} />
        </span>
      </button>
      <div id="about-unusual" className="about" popover="auto">
        <article className="condition">
          <Notice size={40} />
          <div>
            <h3>{UNUSUAL}</h3>
            <p>Somebody’s been asking taxi drivers for their paperwork. It may be nothing.</p>
          </div>
        </article>
      </div>
    </li>
  );
}

function Villain({ id }: { id: CityId }) {
  const { vehicle, scene, blurb, quote } = INSPECTOR.cities[id];
  const art = (
    <svg viewBox="0 12 206 178" aria-hidden="true">
      <Outside scene={scene} city={id} light="day" conditions={[]} />
    </svg>
  );
  return (
    <span className="villain">
      <button type="button" popoverTarget={`villain-${id}`} aria-label={`${INSPECTOR.name}, ${CITIES[id].name}`}>
        {art}
      </button>
      <span className="villain-where">{CITIES[id].name}</span>
      <div id={`villain-${id}`} className="about" popover="auto">
        <article className="wanted">
          {art}
          <h3>{INSPECTOR.name}</h3>
          <p className="small">{INSPECTOR.rank}</p>
          <p>
            <strong>{vehicle}.</strong> {blurb}
          </p>
          <p className="wanted-quote">“{quote}”</p>
        </article>
      </div>
    </span>
  );
}

/** Who's been after them, and where. There's nothing to win here. It's only so you know the face. */
export function Villains({ save }: { save: Save }) {
  const cities = Object.keys(INSPECTOR.cities) as CityId[];
  const seen = cities.filter((id) => save.inspector[id] !== undefined);
  return (
    <section className="people">
      <h2>
        Villains <span>{seen.length} of {cities.length}</span>
      </h2>
      <div className="villains">
        {cities.map((id) =>
          seen.includes(id) ? (
            <Villain key={id} id={id} />
          ) : (
            <span key={id} className="stranger" aria-hidden="true">
              ?
            </span>
          ),
        )}
      </div>
    </section>
  );
}
