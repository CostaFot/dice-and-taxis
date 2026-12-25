/**
 * Every number that decides how the game feels. How hard it is stays in `game/tuning.ts`, and nothing in the rules
 * knows about any of this. Seconds are real ones, unless it says they're seconds of road, which is how long that much of
 * it would take at full speed.
 *
 * Each of these has a switch on the card at `/?feel`, and they're all off until somebody's turned them on there (COS-663).
 */
export const FEEL = {
  /** The taxi slows down when something's about to happen, with a warning, and takes a moment to get going again. */
  brakes: {
    /** How long before it stops the “!” and the squeal are. */
    warning: 0.45,
    /** The end of the road before a stop, and how long that takes with the brakes on. */
    stopping: { road: 0.6, takes: 1 },
    /** The same for setting off. */
    starting: { road: 0.5, takes: 0.8 },
  },
} as const;

export type FeelId = keyof typeof FEEL;

/** What's switched on, on this phone. */
export type Feels = Partial<Record<FeelId, boolean>>;

/** What the card says about each of them, and what to look out for. */
export const SWITCHES: Record<FeelId, { name: string; says: string; look: string }> = {
  brakes: {
    name: 'The taxi brakes',
    says: 'It slows down when something’s about to happen, with a “!” and a squeal.',
    look: 'Do you look at the map before the screen changes? Is the squeal still funny on the third ride?',
  },
};
