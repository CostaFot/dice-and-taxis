import { CONDITIONS } from '../content/conditions.ts';
import { type Hurry, hurryFor, timeLeft } from './time.ts';
import type { Expression, Feeling, Run } from './types.ts';

/**
 * How the day shows on the player's face. It's a readout and nothing more: no rule looks at it,
 * and none of it is kept in the run. The numbers are how it reads, not how hard the game is.
 */

/** What a day has to throw at you for each stage of wear. An ordinary one goes up about one per journey. */
const WEAR = [1, 3, 5.5, 8.5];
const TOLL = { rough: 1, missed: 2, journey: 0.5 };

/** It gets warm when the clock gets nervous. */
const SWEAT: Record<Hurry, Feeling['sweat']> = { calm: 0, soon: 1, last: 2, late: 3 };

/** Minutes for a face to get over a driver saying yes. */
const NEWS = 2.5;

/** Eldritch City only. How many minutes they can go without checking what's behind them, and how long it takes. */
const BEHIND = { every: 9, takes: 1.6 };

function wearOf(run: Run): Feeling['wear'] {
  // Once a journey's written up, its own list is a copy of the last result's.
  const current = run.results.length > run.index ? [] : run.highlights;
  const rough = [...run.results.flatMap((result) => result.highlights), ...current].filter((item) => !item.good).length;
  const toll = rough * TOLL.rough + run.misses * TOLL.missed + run.results.length * TOLL.journey;
  return WEAR.filter((stage) => toll >= stage).length as Feeling['wear'];
}

function sweatOf(run: Run): Feeling['sweat'] {
  // The clock hasn't started, or it doesn't matter any more.
  if (run.phase === 'brief' || run.phase === 'results' || run.phase === 'over') return 0;
  // What's just happened counts as soon as it's on screen, not once it's been read.
  const news = run.encounter?.outcome?.minutes ?? 0;
  return SWEAT[hurryFor(timeLeft(run).spare - news)];
}

const underPressure = (sweat: Feeling['sweat']): Expression => (sweat === 3 ? 'panic' : sweat === 2 ? 'tense' : 'fine');

function faceOf(run: Run, sweat: Feeling['sweat']): Expression {
  const { market, ride, encounter } = run;
  switch (run.phase) {
    case 'brief': {
      const strange = run.conditions.some(({ id, since }) => since === run.index && ['rare', 'legendary'].includes(CONDITIONS[id].rarity));
      return strange ? 'gasp' : 'fine';
    }
    case 'booking':
      if (run.paused > 0) return 'calm';
      if (market.bid) return 'plead';
      if (market.slots.some((offer) => offer?.says)) return 'cross';
      return run.sobStory ? 'plead' : underPressure(sweat);
    case 'pickup':
      return ride && ride.pickup.total - ride.pickup.left < NEWS ? 'glad' : underPressure(sweat);
    case 'cancelled':
      return 'cross';
    case 'ride':
      // Nothing. It's never anything.
      if (sweat < 2 && ride?.mood === 'calm' && run.city === 'eldritch' && run.clock % BEHIND.every < BEHIND.takes) return 'behind';
      if (sweat > 1 || !ride || ride.mood === 'calm') return underPressure(sweat);
      return ride.mood === 'good' ? 'glad' : 'sour';
    case 'encounter':
      if (!encounter || encounter.stage === 'setup') return 'wary';
      if (encounter.stage === 'rolling') return 'wince';
      if (!encounter.good) return 'ouch';
      if (encounter.revealed) return 'gasp';
      return encounter.because || encounter.roll?.band === 'brilliant' ? 'grin' : 'glad';
    case 'results': {
      const result = run.results.at(-1);
      if (!result?.onTime) return run.misses >= run.loadout.lives ? 'out' : 'ouch';
      return result.stars === 3 ? 'grin' : 'glad';
    }
    default:
      if (run.ending !== 'complete') return 'out';
      return run.misses === 0 ? 'golden' : 'glad';
  }
}

export function feelingOf(run: Run): Feeling {
  const sweat = sweatOf(run);
  return { wear: wearOf(run), sweat, face: faceOf(run, sweat) };
}
