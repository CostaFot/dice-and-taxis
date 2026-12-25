import { CompanyMark } from '../art/companies.tsx';
import { COMPANIES, WORKS_FOR } from '../content/companies.ts';
import { benefitsFrom, introduced } from '../game/companies.ts';
import type { DriverId, Loadout } from '../game/types.ts';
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

/** The same in the corner of their picture, when there's no room for words. If they'd do something for the player because of it, the label says what. */
export function WorksForMark({ id, loadout }: { id: DriverId; loadout: Loadout }) {
  const { save } = useStore();
  if (!introduced(save)) return null;
  const company = WORKS_FOR[id];
  const { name } = COMPANIES[company];
  const [benefit] = benefitsFrom(loadout, id);
  return (
    <Named
      className="company-mark"
      says={`Drives for ${name}${benefit ? `: ${benefit.short}` : ''}`}
      name={
        <>
          {name}
          {benefit && <small>{benefit.short}</small>}
        </>
      }
    >
      <CompanyMark id={company} size={22} />
    </Named>
  );
}
