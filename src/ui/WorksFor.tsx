import { CompanyMark } from '../art/companies.tsx';
import { COMPANIES, WORKS_FOR } from '../content/companies.ts';
import { introduced } from '../game/companies.ts';
import type { DriverId } from '../game/types.ts';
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
