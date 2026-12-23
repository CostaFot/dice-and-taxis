import type { District, DistrictId } from '../game/types.ts';

/** Where they are on the map is in `src/game/city.ts`. This is what they're like. */
const list: District[] = [
  { id: 'muchHonking', name: 'Much Honking', plain: 'Downtown', weights: { traffic: 1.5, conflict: 1.6 } },
  { id: 'contraflow', name: 'The Contraflow', plain: 'Financial district', weights: { opportunity: 1.6, police: 1.4 } },
  { id: 'oldToll', name: 'Old Toll', plain: 'Old town', weights: { route: 1.8, crowd: 1.3 } },
  { id: 'extraTime', name: 'Extra Time', plain: 'Stadium district', weights: { crowd: 2, conflict: 1.3 } },
  { id: 'laybyOnSea', name: 'Layby-on-Sea', plain: 'Harbour', weights: { animal: 2, crime: 1.3 } },
  { id: 'upperIdling', name: 'Upper Idling', plain: 'Airport', weights: { conversation: 1.6, opportunity: 1.3 } },
  { id: 'hardShoulder', name: 'Hard Shoulder', plain: 'Industrial zone', weights: { mechanical: 1.9, crime: 1.5 } },
  { id: 'culDeSac', name: 'Cul-de-Sac Heights', plain: 'Suburbs', weights: { errand: 1.8, animal: 1.4 } },
];

export const DISTRICTS = Object.fromEntries(list.map((district) => [district.id, district])) as Record<
  DistrictId,
  District
>;
