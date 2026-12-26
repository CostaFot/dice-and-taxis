import type { Company, CompanyId, DriverId } from '../game/types.ts';

/**
 * The three taxi companies, which are the same ones in every city, and who drives for each of them. This is the only
 * place their names are written down.
 */
export const COMPANIES: Record<CompanyId, Company> = {
  crown: {
    id: 'crown',
    name: 'Crown & Co.',
    short: 'Crown & Co.',
    mascot: 'Reginald the Pigeon',
    motto: 'We have been getting people there since before you knew where there was.',
    rival: 'velocity',
    does: [
      { off: 5, short: 'ƒ5 off a ride', says: 'their drivers charge you ƒ5 less' },
      { off: 10, short: 'ƒ10 off a ride', says: 'their drivers charge you ƒ10 less' },
    ],
  },
  velocity: {
    id: 'velocity',
    name: 'Velocity Unlimited',
    short: 'Velocity',
    mascot: 'Brisk the Jackrabbit',
    motto: 'If you’re not moving forward, you’re blocking someone.',
    rival: 'guild',
    does: [
      { drive: 0.95, short: 'A minute quicker', says: 'their drivers save you about a minute a ride' },
      { drive: 0.9, short: 'Two min quicker', says: 'their drivers save you about two minutes a ride' },
    ],
  },
  guild: {
    id: 'guild',
    // This one and Brisk aren't what MikeFot called them first. Those names were taken, and he said yes to these (issue 3).
    name: 'The Dragonback Guild',
    short: 'The Guild',
    mascot: 'Brindle the Pack Dragon',
    motto: 'The journey is important. The landing is negotiable.',
    rival: 'crown',
    does: [
      { when: { first: 1 }, short: '+1 on a first roll', says: 'the first roll of a ride with their drivers gets 1 more' },
      { when: { first: 2 }, short: '+2 on a first roll', says: 'the first roll of a ride with their drivers gets 2 more' },
    ],
  },
};

export const COMPANY_IDS = Object.keys(COMPANIES) as CompanyId[];

/** What a company calls somebody, every `LOYALTY.step` points. Only the first step up changes what it does for them. */
export const STANDINGS = ['Stranger', 'Recognised', 'Preferred', 'Trusted', 'Favoured'] as const;

/**
 * Everybody has one, and it's the one that suits who they already are. Each company has as many drivers with one star,
 * two and three as the others, or as near as it goes, so nobody's is the one to have. The tests count them.
 */
export const WORKS_FOR: Record<DriverId, CompanyId> = {
  // One star.
  barry: 'crown',
  colin: 'crown',
  cabby: 'crown',
  snooze: 'crown',
  kev: 'velocity',
  shelley: 'velocity',
  handbrake: 'velocity',
  influencer: 'velocity',
  cardboard: 'guild',
  pablo: 'guild',
  misty: 'guild',
  tuesday: 'guild',

  // Two.
  steve: 'crown',
  dunmores: 'crown',
  unit404: 'crown',
  pouncealot: 'crown',
  singh: 'crown',
  mortimer: 'crown',
  examiner: 'crown',
  una: 'crown',
  flockhart: 'crown',
  val: 'guild',
  gloria: 'velocity',
  ruby: 'velocity',
  gary: 'velocity',
  alex: 'velocity',
  jiyoon: 'velocity',
  momentum: 'velocity',
  voltage: 'velocity',
  tattie: 'velocity',
  viola: 'velocity',
  norman: 'guild',
  shoggoth: 'guild',
  stavros: 'guild',
  teddy: 'guild',
  cassandra: 'guild',
  altitude: 'guild',
  maximus: 'guild',
  gillworthy: 'guild',

  // Three.
  doris: 'crown',
  voss: 'crown',
  vesper: 'crown',
  brenda: 'crown',
  evelyn: 'crown',
  vito: 'crown',
  tanaka: 'crown',
  chronos: 'crown',
  gearshift: 'crown',
  overdrive: 'crown',
  dash: 'crown',
  hush: 'crown',
  tiny: 'velocity',
  nyx: 'velocity',
  missBehave: 'velocity',
  roxie: 'velocity',
  priya: 'velocity',
  kenji: 'velocity',
  zip: 'velocity',
  rex: 'velocity',
  blur: 'velocity',
  burst: 'velocity',
  lyra: 'velocity',
  vellum: 'velocity',
  bernadette: 'guild',
  hester: 'guild',
  xandria: 'guild',
  flashstep: 'guild',
  grit: 'guild',
  madoria: 'guild',
  hexa: 'guild',
  pompom: 'guild',
  mariner: 'guild',
  driverGuy: 'guild',
  morrow: 'guild',
};
