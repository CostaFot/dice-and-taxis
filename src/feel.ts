/**
 * Every number that decides how the game feels. How hard it is stays in `game/tuning.ts`, and the rules don't know about
 * any of this, except that they get told how long somebody who's been picked `stays` for. Seconds are real ones, unless it
 * says they're seconds of road, which is how long that much of it would take at full speed.
 *
 * They're all on (COS-663). Each has a switch on the card at `/?feel`, for playing without it on one phone.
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
  /** A bad result shakes, buzzes and stops everything for a moment, by how much it took off you. */
  losses: {
    /** How much gets the shake that every Disaster used to get. Half of each is as bad as all of one. */
    usual: { minutes: 5, money: 20 },
    /** The lightest and the heaviest there is, as a share of that one. Being left on foot is always the heaviest. */
    least: 0.25,
    most: 1.7,
    /** How long everything stops for, for the lightest and the heaviest. */
    freeze: [0.05, 0.25],
    /** The usual one on a phone that can, in milliseconds: on, off and on again. Anything lighter than `short` is only the last of them. */
    buzz: [90, 60, 160],
    short: 0.6,
  },
  /** The map looks where the taxi's going, and not at the taxi. */
  ahead: {
    /** How far, as a share of the map on the screen: across, and up or down, where there's less of it. */
    across: 0.12,
    along: 0.08,
    /** How much of that when somebody's chasing them, because he's behind. */
    chased: 0.5,
    /** Which way that is goes by where the road's got to, this far in front. It's in map units, and a taxi does about 43 a second. */
    road: 90,
    /** Seconds to swing round once that's changed. */
    swing: 0.7,
    /** How closely the map follows. Without this it's `FOLLOWS` in `camera.ts`, and further behind. */
    follows: 5,
  },
  /** A finger always gets an answer. */
  taps: {
    /** How long a tap on somebody else is remembered for, while a driver's making their mind up. That takes 2.2 seconds at most. */
    remembers: 2.5,
    /** How much longer a driver stays if you've picked them. It's the only one of all these that's a rule (`grace` on a run). */
    stays: 1,
    /** How long a button that can't be used shakes its head for. */
    shakes: 0.3,
  },
  /** Slow motion when it's close, and a moment of nothing before the miss that ends the day. */
  finish: {
    /** It's close when you'll be there within this many minutes of when you should, early or late. */
    close: 1.5,
    /** How much road that's for, up to the door, and how fast it goes as a share of full speed. */
    road: 0.8,
    speed: 0.35,
    /** How long nothing happens for, or makes a sound, before the stamp comes down on the last miss. */
    silence: 0.35,
    /** How much bigger that stamp starts, and how hard it shakes everything as a share of what a Disaster does. */
    stamp: 1.6,
    shake: 1.5,
  },
  /** Waiting for the car is sped up when it's a long one. The day loses the same minutes either way. */
  pickup: {
    /** The longest the wait for a car takes. Shorter ones are left as they are. */
    most: 3.5,
  },
  /** Somebody who cancels spins round on the map and tears off it, before the app says so. */
  getaway: {
    /** How long turning round takes, and then getting out of sight. */
    turns: 0.25,
    leaves: 1.1,
  },
} as const;

export type FeelId = keyof typeof FEEL;

/** What's switched on, on this phone. */
export type Feels = Partial<Record<FeelId, boolean>>;

/** The way everybody gets it. */
export const ALL_ON: Record<FeelId, boolean> = { brakes: true, losses: true, ahead: true, taps: true, finish: true, pickup: true, getaway: true };

/** What the card says about each of them, and what to look out for. */
export const SWITCHES: Record<FeelId, { name: string; says: string; look: string }> = {
  brakes: {
    name: 'The taxi brakes',
    says: 'It slows down when something’s about to happen, with a “!” and a squeal.',
    look: 'Do you look at the map before the screen changes? Is the squeal still funny on the third ride?',
  },
  losses: {
    name: 'Losses hit harder',
    says: 'The more a bad result costs you, the more it shakes and buzzes.',
    look: 'Look away from the numbers when the dice land. Can you tell a bad one from a terrible one?',
  },
  ahead: {
    name: 'The map looks ahead',
    says: 'You see more of the road in front of the taxi than of the road behind it.',
    look: 'Take a long ride with a lot of corners. Can you see them coming? Does it ever make you feel seasick?',
  },
  taps: {
    name: 'Every tap counts',
    says: 'Tap somebody else while a driver’s thinking, and they’re next if it’s a no. A driver you’ve picked stays a second longer. Buttons that can’t be used shake.',
    look: 'Make a low offer, then tap another driver straight away. Then pick somebody whose ring is nearly empty.',
  },
  finish: {
    name: 'Close finishes',
    says: 'The last bit of road goes in slow motion if you’ll only just make it, or only just won’t. The miss that ends your day gets a moment of silence first.',
    look: 'Arrive with a minute to spare. Then miss everything on purpose. Is it exciting, or are you waiting for it to finish?',
  },
  pickup: {
    name: 'Short waits',
    says: 'The wait for a car that’s a long way off goes by faster. You lose the same minutes either way.',
    look: 'Pick somebody far away. Is there still time to read what they say?',
  },
  getaway: {
    name: 'Drivers make a run for it',
    says: 'A driver who cancels spins round and drives off the map in a hurry.',
    look: 'Get cancelled on. Do you know what happened before the screen tells you?',
  },
};
