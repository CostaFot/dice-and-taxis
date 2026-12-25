import { type CSSProperties, useState } from 'react';
import { CompanyMark, MascotOf } from '../art/companies.tsx';
import { Portrait } from '../art/portraits.tsx';
import { COMPANIES, COMPANY_IDS, STANDINGS, WORKS_FOR } from '../content/companies.ts';
import { DRIVERS } from '../content/drivers.ts';
import { introduced, loyaltyAfter, movedBy, standingAt } from '../game/companies.ts';
import { loadoutFor, type Save } from '../game/progress.ts';
import { LOYALTY } from '../game/tuning.ts';
import type { CompanyId, DriverId, Run } from '../game/types.ts';
import { Opens } from './Dossier.tsx';
import { signed } from './format.ts';
import { useStore } from './store.ts';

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

/** Everything there is to know about one of them. */
function About({ id, save, run, points }: CompanyProps) {
  const { name, mascot, motto, rival, does } = COMPANIES[id];
  const [benefit] = does;
  const { companies = {} } = run?.loadout ?? loadoutFor(save);
  const { 5: five, 4: four } = LOYALTY.gives;
  const there = COMPANIES[rival].short;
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
        <strong>{STANDINGS[standingAt(points)]}.</strong> You’ve got {points} points out of {LOYALTY.most}.
        <Bar points={points} />
      </p>
      {benefit && (
        <p>
          <strong>{companies[id] ? 'Now.' : standingAt(points) > 0 ? 'From tomorrow.' : `From ${LOYALTY.step} points.`}</strong> {sentence(benefit.says)}
        </p>
      )}
      <p>
        <strong>Points.</strong> You get {five} when one of their drivers rates you 5 stars, and {four} when it’s 4 stars. Their rival is {there}, and you lose a quarter as many there.
      </p>
      <Fleet id={id} met={run?.met ?? save.met} />
      <button type="button" className="button button-quiet" popoverTarget={`company-${id}`} popoverTargetAction="hide">
        Close
      </button>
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
      <button type="button" className="company" popoverTarget={`company-${id}`}>
        <CompanyMark id={id} size={34} />
        <strong>{short}</strong>
        <span>{STANDINGS[standingAt(points)]}</span>
        <small>{companies[id] ? does[companies[id] - 1]?.short : standingAt(points) > 0 ? 'From tomorrow' : 'Nothing yet'}</small>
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
  const loyalty = loyaltyAfter(save.loyalty, run?.results ?? []);
  return (
    <ul className="companies" aria-label="Taxi companies">
      {COMPANY_IDS.map((id) => (
        <Company key={id} id={id} save={save} run={run} points={loyalty[id]} />
      ))}
    </ul>
  );
}

/** What the last ride did to where you stand. It's part of the driver's report, and it's their rating that did it. */
export function CompanyLine({ run }: { run: Run }) {
  const { save } = useStore();
  const moved = introduced(save) ? movedBy(save.loyalty, run.results) : [];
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
        if (standing === null) return null;
        const { short, does } = COMPANIES[company];
        const [benefit] = does;
        return (
          <p key={company}>
            {short} now has you down as <strong>{STANDINGS[standing]}</strong>.
            {by > 0 && standing === 1 && benefit && <> From tomorrow, {benefit.says}.</>}
            {standing === 0 && <> From tomorrow, their drivers treat you like anybody else.</>}
          </p>
        );
      })}
    </div>
  );
}
