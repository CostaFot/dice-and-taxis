import { Icon } from '../art/icons.tsx';
import { INSPECTOR_SCENES, Notice } from '../art/inspector.tsx';
import { INK } from '../art/kit.tsx';
import { Outside } from '../art/Windscreen.tsx';
import { CITIES } from '../content/cities.ts';
import { INSPECTOR } from '../content/inspector.ts';
import { Burst } from '../fx/Burst.tsx';
import { inspectorIn, isChased, isUnusual, losing } from '../game/chase.ts';
import { atFirst } from '../game/powers.ts';
import { caughtIn, type Save } from '../game/progress.ts';
import type { CityId, DriverId, Run } from '../game/types.ts';
import { Chance, Effect, GoingOn } from './parts.tsx';

/** Inspector Yesterday, wherever he isn't an encounter: on the front door, in the mirror, and on the home screen. */

const LOST = 'You’ve lost him';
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
            <p>{run.chase?.again || run.chase?.back ? again : first}</p>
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
 * second is how it's likely to go with them. It has a place of its own between the map and the sheet, and it keeps it
 * once they've lost him, until they get out.
 */
export function Pursuit({ run, id }: { run: Run; id: DriverId | undefined }) {
  const { ride } = run;
  const lost = ride?.lost !== undefined;
  if (!isChased(run) && !lost) return null;
  const { now } = inspectorIn(run).away;
  return (
    <>
      <button type="button" className={`pursuit ${lost ? 'pursuit-lost' : ''}`} popoverTarget="about-inspector">
        <span>
          <Notice size={30} />
          {lost && <Burst of="yes" beside once={`${run.seed} ${run.index} lost him`} />}
          <strong>{lost ? LOST : 'Inspector activity detected'}</strong>
          <small>
            {lost ? (
              now
            ) : id ? (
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
            <h3>{lost ? LOST : INSPECTOR.name}</h3>
            <p>{lost ? `${now}. He’ll be looking for you again tomorrow.` : `He’s after you on this journey, about a permit. ${HOW}`}</p>
          </div>
        </article>
      </div>
    </>
  );
}

/** What it says about a city he might be in. It's never more than that, because he often isn't. */
const UNUSUAL = 'Unusual activity detected';
/** And about the one he's in, for somebody who lost him yesterday. They know who it is by now. */
const LOOKING = 'The inspector’s looking for you';

export const markFor = (back: boolean): string => (back ? LOOKING : UNUSUAL);

/** The same on the day's map, with whatever else is going on. */
export function UnusualBadge({ run }: { run: Run }) {
  if (!isUnusual(run)) return null;
  const back = run.chase?.back === true;
  return (
    <li>
      <button type="button" className="badge badge-unusual" aria-label={markFor(back)} popoverTarget="about-unusual">
        <span>
          <Notice size={24} />
        </span>
      </button>
      <div id="about-unusual" className="about" popover="auto">
        <article className="condition">
          <Notice size={40} />
          <div>
            <h3>{markFor(back)}</h3>
            <p>{back ? 'You lost him yesterday, so he’s come here. He’ll be after you later today.' : 'Somebody’s been asking taxi drivers for their paperwork. It may be nothing.'}</p>
          </div>
        </article>
      </div>
    </li>
  );
}

const ART = '0 12 206 178';

/** Somewhere they've only ever lost him. It's all they saw of him, so there's nothing to read about him either. */
function Shadow({ id }: { id: CityId }) {
  const { outside: Him } = INSPECTOR_SCENES[INSPECTOR.cities[id].scene as keyof typeof INSPECTOR_SCENES];
  return (
    <span className="villain">
      <svg className="villain-shadow" viewBox={ART} aria-hidden="true">
        <filter id={`shadow-${id}`}>
          <feFlood floodColor={INK} />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
        <g filter={`url(#shadow-${id})`}>
          <Him />
        </g>
      </svg>
      <span className="villain-where">
        {CITIES[id].name} <strong>You got away</strong>
      </span>
    </span>
  );
}

function Villain({ id }: { id: CityId }) {
  const { vehicle, scene, blurb, quote } = INSPECTOR.cities[id];
  const art = (
    <svg viewBox={ART} aria-hidden="true">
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

/** Who's caught them, and where. There's nothing to win here. It's only so you know the face. */
export function Villains({ save }: { save: Save }) {
  const cities = Object.keys(INSPECTOR.cities) as CityId[];
  const caught = caughtIn(save);
  return (
    <section className="people">
      <h2>
        Villains <span>{caught.length} of {cities.length}</span>
      </h2>
      <div className="villains">
        {cities.map((id) =>
          caught.includes(id) ? (
            <Villain key={id} id={id} />
          ) : save.inspector[id] !== undefined ? (
            <Shadow key={id} id={id} />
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
