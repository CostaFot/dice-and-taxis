import { CompanyMark } from '../art/companies.tsx';
import { COMPANIES, STANDINGS, WORKS_FOR } from '../content/companies.ts';
import { benefitsFrom, introduced, loyaltyAfter, standingAt } from '../game/companies.ts';
import { LOYALTY } from '../game/tuning.ts';
import type { DriverId, Run } from '../game/types.ts';
import { Named } from './Named.tsx';
import { useStore } from './store.ts';

/** Who somebody drives for, under their name. */
export function WorksFor({ id }: { id: DriverId }) {
  const { save } = useStore();
  if (!introduced(save)) return null;
  const company = WORKS_FOR[id];
  return (
    <p className="dossier-company">
      <CompanyMark id={company} size={18} /> Drives for {COMPANIES[company].name}
    </p>
  );
}

/** Their company's paint behind their picture, on a driver's card when you're booking. */
export function Livery({ id }: { id: DriverId }) {
  const { save } = useStore();
  return introduced(save) ? <span className={`livery livery-${WORKS_FOR[id]}`} /> : null;
}

/**
 * Its emblem, after their name on the same card. Tapping it says what they'd do for the player because of it, and how
 * far the player's got.
 */
export function CompanyBadge({ id, run }: { id: DriverId; run: Run }) {
  const { save } = useStore();
  if (!introduced(save)) return null;
  const company = WORKS_FOR[id];
  const { name } = COMPANIES[company];
  const [benefit] = benefitsFrom(run.loadout, id);
  const favourite = run.loadout.companies?.[company] === 2;
  const points = loyaltyAfter(save.loyalty, run.results)[company];
  const standing = `${favourite ? 'Favourite' : STANDINGS[standingAt(points)]}, ${points} of ${LOYALTY.most} points`;
  return (
    <Named
      className="company-mark"
      says={`Drives for ${name}${benefit ? `: ${benefit.short}` : ''}. ${standing}`}
      name={
        <>
          {name}
          {benefit && <small>{benefit.short}</small>}
          <small>{standing}</small>
        </>
      }
    >
      <CompanyMark id={company} size={20} />
    </Named>
  );
}
