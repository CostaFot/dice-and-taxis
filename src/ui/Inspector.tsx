import { Icon } from '../art/icons.tsx';
import { Notice } from '../art/inspector.tsx';
import { Outside } from '../art/Windscreen.tsx';
import { CITIES } from '../content/cities.ts';
import { INSPECTOR } from '../content/inspector.ts';
import { inspectorIn, isChased, losing } from '../game/chase.ts';
import { atFirst } from '../game/powers.ts';
import type { Save } from '../game/progress.ts';
import type { CityId, DriverId, Run } from '../game/types.ts';
import { Chance } from './parts.tsx';

/** Inspector Yesterday, wherever he isn't an encounter: on the front door, in the mirror, and on the home screen. */

const HOW = 'A quicker taxi’s likelier to lose him. None of them can promise.';

/** Fair warning, before there's a clock to worry about. */
export function Warning({ run }: { run: Run }) {
  if (!isChased(run)) return null;
  const { first, again } = inspectorIn(run).notice;
  return (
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
  );
}

/** How that's going, for the driver who's being looked at or the one who's driving. */
export function Pursuit({ run, id }: { run: Run; id: DriverId | undefined }) {
  if (!isChased(run)) return null;
  const { ride } = run;
  return (
    <>
      <button type="button" className="pursuit" popoverTarget="about-inspector">
        <Notice size={26} />
        <span>
          {id ? (
            <>
              <Chance of={losing(run, ride ?? { driver: id, ...atFirst(run, id) }, false)} />
              <small>of losing him</small>
            </>
          ) : (
            <>
              <b>He’s coming</b>
              <small>Pick a driver</small>
            </>
          )}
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
