import { type CSSProperties, useState } from 'react';
import { CompanyMark, MascotOf } from '../art/companies.tsx';
import { Icon } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { COMPANIES, COMPANY_IDS, STANDINGS, WORKS_FOR } from '../content/companies.ts';
import { DRIVERS } from '../content/drivers.ts';
import { introduced, loyaltyAfter, movedBy, standingAt } from '../game/companies.ts';
import { loadoutFor, type Save } from '../game/progress.ts';
import { settledOn } from '../game/track.ts';
import { LOYALTY } from '../game/tuning.ts';
import type { CompanyId, DriverId, Run } from '../game/types.ts';
import { Opens } from './Dossier.tsx';
import { signed } from './format.ts';
import { useStore } from './store.ts';
import { Track } from './Track.tsx';

/**
 * The three taxi companies, wherever they turn up: where you stand with each of them on the home screen, what the last
 * ride did about it in the results. `WorksFor.tsx` is the line in a dossier. None of it shows until they've been
 * introduced.
 */

const sentence = (words: string): string => `${words.charAt(0).toUpperCase()}${words.slice(1)}.`;

const Bar = ({ points }: { points: number }) => <span className="company-bar" style={{ '--share': points / LOYALTY.most } as CSSProperties} />;

/** Whoever they've met out of the ones who drive for it, and how many more there are. */
function Fleet({ id, met }: { id: CompanyId; met: readonly DriverId[] }) {
  const fleet = DRIVERS.filter((d) => WORKS_FOR[d.id] === id);
  const known = fleet.filter((d) => met.includes(d.id));
  return (
    <section>
      <h4>
        Their drivers{' '}
        <small>
          you’ve met {known.length} of {fleet.length}
        </small>
      </h4>
      {known.length > 0 && (
        <div className="fleet">
          {known.map((d) => (
            <span key={d.id} className="met">
              <Portrait id={d.id} />
              <Opens id={d.id} />
            </span>
          ))}
        </div>
      )}
    </section>
  );
}

interface CompanyProps {
  id: CompanyId;
  save: Save;
  run: Run | null;
  points: number;
}

/** What a good rating is worth here: from their own drivers, and from the ones whose company has them down as its rival. */
function Moves({ id }: { id: CompanyId }) {
  const from = COMPANY_IDS.filter((other) => other === id || COMPANIES[other].rival === id).sort((a) => (a === id ? -1 : 1));
  const ratings = Object.keys(LOYALTY.gives).map(Number).sort((a, b) => b - a);
  return (
    <table className="owed company-moves">
      <thead>
        <tr>
          <th scope="col">A rating from</th>
          {ratings.map((stars) => (
            <th key={stars} scope="col">
              {stars} stars
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {from.map((other) => (
          <tr key={other}>
            <th scope="row">
              <CompanyMark id={other} size={22} /> {COMPANIES[other].short}
            </th>
            {ratings.map((stars) => {
              const gives = LOYALTY.gives[stars] ?? 0;
              return <td key={stars}>{signed(other === id ? gives : -Math.floor(gives * LOYALTY.rival))}</td>;
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Everything there is to know about one of them. */
function About({ id, save, run, points }: CompanyProps) {
  const { name, mascot, motto, does } = COMPANIES[id];
  const { companies = {} } = run?.loadout ?? loadoutFor(save);
  const benefit = does[companies[id] === 2 ? 1 : 0];
  return (
    <article className="rules-card company-card">
      <header>
        <MascotOf id={id} />
        <div>
          <h3>{name}</h3>
          <p>
            <q>{motto}</q>
          </p>
          <small>{mascot}</small>
        </div>
      </header>
      <p>
        <strong>{STANDINGS[standingAt(points)]}.</strong> {points} of {LOYALTY.most} points.
        <Bar points={points} />
      </p>
      <p>
        <strong>{companies[id] ? 'Now.' : standingAt(points) > 0 ? 'From tomorrow.' : `From ${LOYALTY.step} points.`}</strong> {sentence(benefit.says)}
        {save.favourite === id && ` You’re the favourite until the end of day ${settledOn(save)}.`}
      </p>
      <Moves id={id} />
      <Fleet id={id} met={run?.met ?? save.met} />
      <footer>
        <button type="button" className="button button-quiet" popoverTarget={`company-${id}`} popoverTargetAction="hide">
          Close
        </button>
      </footer>
    </article>
  );
}

/** One of them on the home screen. Tapping it says the rest. */
function Company({ id, save, run, points }: CompanyProps) {
  // Up to twenty-two portraits each, so they're only drawn when somebody's looking.
  const [open, setOpen] = useState(false);
  const { name, short, does } = COMPANIES[id];
  const { companies = {} } = run?.loadout ?? loadoutFor(save);
  return (
    <li>
      <button type="button" className={`company livery-${id} ${save.favourite === id ? 'company-mine' : ''}`} popoverTarget={`company-${id}`}>
        <CompanyMark id={id} size={34} />
        <strong>{short}</strong>
        <span>
          {save.favourite === id ? (
            <>
              <Icon name="heart" size={20} /> Favourite
            </>
          ) : (
            STANDINGS[standingAt(points)]
          )}
        </span>
        <small>{companies[id] ? does[companies[id] === 2 ? 1 : 0].short : standingAt(points) > 0 ? 'From tomorrow' : 'Nothing yet'}</small>
        <Bar points={points} />
      </button>
      <div id={`company-${id}`} className="about" popover="auto" role="dialog" aria-label={name} tabIndex={-1} onBeforeToggle={(event) => setOpen(event.newState === 'open')}>
        {open && <About id={id} save={save} run={run} points={points} />}
      </div>
    </li>
  );
}

/** Where you stand with all three, counting what's happened today. */
export function Companies({ save, run }: { save: Save; run: Run | null }) {
  if (!introduced(save)) return null;
  const loyalty = loyaltyAfter(save.loyalty, run?.quick ? [] : (run?.results ?? []));
  return (
    <section className="partners">
      <Track save={save} run={run} />
      <ul className="companies" aria-label="Taxi companies">
        {COMPANY_IDS.map((id) => (
          <Company key={id} id={id} save={save} run={run} points={loyalty[id]} />
        ))}
      </ul>
    </section>
  );
}

/** What the last ride did to where you stand. It's part of the driver's report, and it's their rating that did it. */
export function CompanyLine({ run }: { run: Run }) {
  const { save } = useStore();
  // Nothing moves on a short day.
  const moved = introduced(save) && !run.quick ? movedBy(save.loyalty, run.results) : [];
  if (moved.length === 0) return null;
  return (
    <div className="report-companies">
      <ul>
        {moved.map(({ company, by }) => (
          <li key={company}>
            <CompanyMark id={company} size={20} /> {COMPANIES[company].short} <b className={by > 0 ? 'in' : 'out'}>{signed(by)}</b>
          </li>
        ))}
      </ul>
      {moved.map(({ company, by, standing }) => {
        // Nothing changes for a favourite until the four days are over.
        const same = company === save.favourite;
        if (standing === null) return null;
        const { short, does } = COMPANIES[company];
        const [benefit] = does;
        return (
          <p key={company}>
            {short} now has you down as <strong>{STANDINGS[standing]}</strong>.
            {!same && by > 0 && standing === 1 && <> From tomorrow, {benefit.says}.</>}
            {!same && standing === 0 && <> From tomorrow, their drivers treat you like anybody else.</>}
          </p>
        );
      })}
    </div>
  );
}
