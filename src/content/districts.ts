import type { CityId, District, DistrictId } from '../game/types.ts';

/**
 * Where they are is in each city's `map.ts`. This is what they're like. `like` is the district in
 * Normal City that's nearest to it in spirit: anything said about that one goes for this one too.
 */
export const DISTRICTS_IN: Record<CityId, readonly District[]> = {
  normal: [
    { id: 'muchHonking', name: 'Much Honking', plain: 'Downtown', weights: { traffic: 1.5, conflict: 1.6 } },
    { id: 'contraflow', name: 'The Contraflow', plain: 'Financial district', weights: { opportunity: 1.6, police: 1.4 } },
    { id: 'oldToll', name: 'Old Toll', plain: 'Old town', weights: { route: 1.8, crowd: 1.3 } },
    { id: 'extraTime', name: 'Extra Time', plain: 'Stadium district', weights: { crowd: 2, conflict: 1.3 } },
    { id: 'laybyOnSea', name: 'Layby-on-Sea', plain: 'Harbour', weights: { animal: 2, crime: 1.3 } },
    { id: 'upperIdling', name: 'Upper Idling', plain: 'Airport', weights: { conversation: 1.6, opportunity: 1.3 } },
    { id: 'hardShoulder', name: 'Hard Shoulder', plain: 'Industrial zone', weights: { mechanical: 1.9, crime: 1.5 } },
    { id: 'culDeSac', name: 'Cul-de-Sac Heights', plain: 'Suburbs', weights: { errand: 1.8, animal: 1.4 } },
  ],
  future: [
    { id: 'upsell', name: 'The Upsell', plain: 'Shops and signs', like: 'muchHonking', weights: { traffic: 1.5, opportunity: 1.6 } },
    { id: 'synergyHeights', name: 'Synergy Heights', plain: 'Head offices', like: 'contraflow', weights: { opportunity: 1.6, conversation: 1.3 } },
    { id: 'dueProcess', name: 'Due Process', plain: 'Government', like: 'oldToll', weights: { police: 1.9, route: 1.3 } },
    { id: 'underneath', name: 'Underneath', plain: 'The lower levels', like: 'extraTime', weights: { crowd: 1.7, crime: 1.5 } },
    { id: 'dryDock', name: 'Dry Dock', plain: 'Waterworks', like: 'laybyOnSea', weights: { crime: 1.6, police: 1.3 } },
    { id: 'outOfScope', name: 'Out of Scope', plain: 'Desert', like: 'upperIdling', weights: { route: 1.7, mechanical: 1.4 } },
    { id: 'output', name: 'The Output', plain: 'Factories', like: 'hardShoulder', weights: { mechanical: 1.9, conflict: 1.3 } },
    { id: 'standardLiving', name: 'Standard Living', plain: 'Flats, mostly', like: 'culDeSac', weights: { errand: 1.8, crowd: 1.3 } },
  ],
  fantasy: [
    { id: 'theShuffle', name: 'The Shuffle', plain: 'Market quarter', like: 'muchHonking', weights: { crowd: 1.7, errand: 1.4 } },
    { id: 'littleDues', name: 'Little Dues', plain: 'Guild quarter', like: 'contraflow', weights: { opportunity: 1.5, conflict: 1.5 } },
    { id: 'quibbleHill', name: 'Quibble Hill', plain: 'Civic hill', like: 'oldToll', weights: { police: 1.6, conversation: 1.4 } },
    { id: 'lastOrders', name: 'Last Orders', plain: 'Inns', like: 'extraTime', weights: { crowd: 1.8, conflict: 1.4 } },
    { id: 'underbridge', name: 'Underbridge', plain: 'Riverside', like: 'laybyOnSea', weights: { crime: 1.5, animal: 1.5 } },
    { id: 'edgewise', name: 'Edgewise', plain: 'Forest gate', like: 'upperIdling', weights: { animal: 2, route: 1.4 } },
    { id: 'gravely', name: 'Gravely', plain: 'Cemetery', like: 'hardShoulder', weights: { conversation: 1.5, crime: 1.4 } },
    { id: 'misspell', name: 'Misspell', plain: 'Wizards', like: 'culDeSac', weights: { route: 1.6, mechanical: 1.4 } },
  ],
  eldritch: [
    { id: 'oldMarket', name: 'Old Market', plain: 'Shops', like: 'muchHonking', weights: { crowd: 1.5, opportunity: 1.6 } },
    { id: 'unusualAffairs', name: 'Unusual Affairs', plain: 'Government', like: 'contraflow', weights: { police: 1.9, conversation: 1.3 } },
    { id: 'folded', name: 'The Folded Quarter', plain: 'Old streets, mostly', like: 'oldToll', weights: { route: 2.2 } },
    { id: 'sunkenCathedral', name: 'Sunken Cathedral', plain: 'An island, usually', like: 'extraTime', weights: { crowd: 1.7, traffic: 1.3 } },
    { id: 'drownedHarbour', name: 'Drowned Harbour', plain: 'Docks', like: 'laybyOnSea', weights: { animal: 1.7, crime: 1.5 } },
    { id: 'university', name: 'University Quarter', plain: 'Students', like: 'upperIdling', weights: { conversation: 1.7, animal: 1.3 } },
    { id: 'lowTide', name: 'Low Tide', plain: 'Flats, mostly wet', like: 'hardShoulder', weights: { mechanical: 1.6, errand: 1.5 } },
    { id: 'ordinary', name: 'Ordinary Heights', plain: 'Suburbs, they say', like: 'culDeSac', weights: { errand: 1.6, conflict: 1.4 } },
  ],
};

export const DISTRICTS = Object.fromEntries(
  Object.values(DISTRICTS_IN)
    .flat()
    .map((district) => [district.id, district]),
) as Record<DistrictId, District>;

/** Some words that name districts in Normal City, for somebody who isn’t there. It’s the nearest thing to each of them. */
export const nearestTo = (text: string, city: CityId): string =>
  DISTRICTS_IN[city].reduce((said, { name, like }) => (like ? said.replace(DISTRICTS[like].name, name.replace(/^The /, 'the ')) : said), text);

/** What a list that goes by district has for this one. Away from Normal City that's often what it has for the nearest thing to it. */
export const forDistrict = <T>(list: Partial<Record<DistrictId, T>> | undefined, id: DistrictId): T | undefined => list?.[id] ?? list?.[DISTRICTS[id].like ?? id];
