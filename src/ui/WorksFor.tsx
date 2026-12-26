import { CompanyMark } from '../art/companies.tsx';
import { COMPANIES, STANDINGS, WORKS_FOR } from '../content/companies.ts';
import { benefitsFrom, introduced, loyaltyAfter, standingAt } from '../game/companies.ts';
import { LOYALTY } from '../game/tuning.ts';
import type { DriverId, Run } from '../game/types.ts';
import { Icon } from '../art/icons.tsx';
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

/**
 * The same on a driver's card when you're booking, well away from their picture: the company's emblem next to the
 * price, and its paint down that end of the card. Tapping the emblem says what they'd do for the player because of it,
 * and how far the player's got.
 */
export function Livery({ id }: { id: DriverId }) {
  const { save } = useStore();
  if (!introduced(save)) return null;
  return <span className={`livery livery-${WORKS_FOR[id]}`} />;
}

export function WorksForMark({ id, run }: { id: DriverId; run: Run }) {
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
        className={`company-mark livery-${company}`}
        says={`Drives for ${name}${benefit ? `: ${benefit.short}` : ''}. ${standing}`}
        name={
          <>
            {name}
            {benefit && <small>{benefit.short}</small>}
            <small>{standing}</small>
          </>
        }
      >
        <CompanyMark id={company} size={22} />
        {favourite && (
          <span className="company-heart">
            <Icon name="heart" size={10} />
          </span>
        )}
      </Named>
  );
}
