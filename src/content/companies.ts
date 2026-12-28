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
 * Everybody has one, and it's the one that suits who they already are. Each company has as many drivers with each number of
 * stars as the others, or as near as it goes, so nobody's is the one to have. The tests count them.
 */
export const WORKS_FOR: Record<DriverId, CompanyId> = {
  // One star.
  barry: 'crown',
  pablo: 'crown',
  tuesday: 'crown',
  influencer: 'velocity',
  gloria: 'velocity',
  missBehave: 'velocity',
  shoggoth: 'guild',
  gillworthy: 'guild',
  dennis: 'guild',
  wally: 'crown',
  anthropomorph: 'velocity',
  voss: 'guild',
  cabby: 'velocity',

  // Two.
  steve: 'crown',
  unit404: 'crown',
  mortimer: 'crown',
  examiner: 'crown',
  handbrake: 'velocity',
  gary: 'velocity',
  rex: 'velocity',
  lyra: 'velocity',
  cardboard: 'guild',
  misty: 'guild',
  pouncealot: 'guild',
  stavros: 'guild',
  teddy: 'guild',
  altitude: 'guild',
  colin: 'crown',
  shelley: 'velocity',
  anita: 'velocity',
  queen: 'guild',
  doris: 'crown',

  // Three.
  snooze: 'crown',
  singh: 'crown',
  una: 'crown',
  gearshift: 'crown',
  overdrive: 'crown',
  ruby: 'velocity',
  alex: 'velocity',
  momentum: 'velocity',
  voltage: 'velocity',
  tattie: 'velocity',
  roxie: 'velocity',
  viola: 'guild',
  cassandra: 'guild',
  xandria: 'guild',
  madoria: 'guild',
  mariner: 'guild',
  morrow: 'guild',
  val: 'crown',
  vesper: 'guild',
  norman: 'crown',
  tiny: 'velocity',

  // Four.
  flockhart: 'crown',
  brenda: 'crown',
  evelyn: 'crown',
  vito: 'crown',
  tanaka: 'crown',
  chronos: 'crown',
  jiyoon: 'velocity',
  nyx: 'velocity',
  priya: 'velocity',
  kenji: 'velocity',
  vellum: 'velocity',
  maximus: 'guild',
  flashstep: 'guild',
  hexa: 'guild',
  dash: 'guild',
  kev: 'velocity',
  dunmores: 'guild',

  // Five.
  blur: 'crown',
  driverGuy: 'crown',
  zip: 'velocity',
  burst: 'velocity',
  hester: 'guild',
  grit: 'guild',
  pompom: 'guild',
  hush: 'crown',
  bernadette: 'velocity',
};
