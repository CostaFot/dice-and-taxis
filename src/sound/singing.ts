import type { SongId } from '../game/types.ts';
import { type Player, clap, harp, hat, kick, musicBox, pitch, readLine } from './band.ts';
import { crunch, type Kit, level, mouth, type Points, type Sound, struck, through, tone, up, type Vowel, volume } from './kit.ts';

/**
 * The singers, singing. They're the only two people in the game who hold a note, and there still aren't any words:
 * it's the same throat that everybody else mumbles with, taken seriously. It's two bars and somewhere to land, because
 * that's about as much road as there is. Who sings what, and when, is in `src/game/singing.ts`.
 *
 * The two of them have half a tune each. Lyra leaves room in hers and has never said who it's for, and Viola's got a bit
 * that doesn't start properly and doesn't finish. The duet's the only place that you hear them both.
 */
const BPM = 138;
const BEAT = 60 / BPM;
/** Half a beat, which is how it's all written down. */
const STEP = BEAT / 2;
/** Seconds to a bar, for anything that keeps time with it. It's two of them and then the last note. */
export const BAR = BEAT * 4;
const LAST = BAR * 2;

/* The singing */

interface Singer {
  size: number;
  breath: number;
  shake: number;
  /** Vibrato, and how long into a note it comes. */
  wobble: readonly [hz: number, semitones: number, after: number];
  /** How far under the first note she starts, in semitones, and how long it takes her to get from one to the next. */
  scoop: number;
  slide: number;
  /** What's round her voice. */
  tone: (k: Kit, t: number) => AudioNode;
}

/** Exactly in tune, exactly on time, and then a bit of vibrato, because it's correct. */
const LYRA: Singer = {
  size: 0.7, breath: 0.04, shake: 0.03, wobble: [5.7, 0.24, 0.26], scoop: -0.3, slide: 0.026,
  tone: (k, t) => {
    const clean = through(k, t, [['highpass', 260], ['peaking', 3300, 0.9, 7]]);
    clean.connect(level(k, 0.34, k.hall));
    return clean;
  },
};

/** She gets there from underneath, and she lets you know that she's got there. */
const VIOLA: Singer = {
  size: 0.84, breath: 0.12, shake: 0.2, wobble: [5.9, 0.6, 0.1], scoop: -2.4, slide: 0.07,
  tone: (k, t) => {
    const big = crunch(k, 1.4, through(k, t, [['highpass', 180], ['peaking', 1500, 0.9, 5]]));
    const near = level(k, 1, big);
    near.connect(level(k, 0.3, k.hall));
    return near;
  },
};

/** The same person, in somebody else's car. */
const onTheRadio = (k: Kit, t: number): Kit => {
  const speaker = through(k, t, [['highpass', 520], ['peaking', 1700, 1, 6], ['lowpass', 3100]], crunch(k, 1.8, level(k, 0.42)));
  return { ...k, out: speaker, hall: level(k, 0.2, k.hall) };
};

/** One breath's worth at a time: notes with nothing between them are all the same mouth, sliding from one to the next. */
function sing(k: Kit, t: number, line: string, vowels: string, who: Singer, loud: number): void {
  const { notes } = readLine(line);
  const said = vowels.split(' ') as Vowel[];
  const out = who.tone(k, t);
  let from = 0;
  while (from < notes.length) {
    let to = from;
    while (to + 1 < notes.length && (notes[to + 1]?.at ?? 0) === (notes[to]?.at ?? 0) + (notes[to]?.steps ?? 0) && (notes[to]?.held ?? 1) >= 1) to += 1;
    const breath = notes.slice(from, to + 1);
    const starts = (breath[0]?.at ?? 0) * STEP;
    const hz: [number, number][] = [];
    const vol: [number, number][] = [];
    const says: [number, Vowel][] = [];
    const wobble: [number, number][] = [];
    breath.forEach((note, i) => {
      const at = note.at * STEP - starts;
      const long = note.steps * STEP * (note.held ?? 1);
      const note_ = note.hz[0] ?? 440;
      const shape = said[from + i] ?? 'a';
      const hard = loud * note.loud;
      if (i === 0) hz.push([0, up(note_, who.scoop)]);
      hz.push([at + who.slide, note_], [at + long - 0.004, note_]);
      // A small dip is what makes it two notes and not a siren.
      if (i > 0) vol.push([at + 0.012, hard * 0.62]);
      vol.push([at + (i === 0 ? 0.045 : 0.05), hard], [at + long - 0.006, hard * 0.86]);
      says.push([at + 0.03, shape], [at + long - 0.03, shape]);
      const [, deep, after] = who.wobble;
      wobble.push([at + 0.001, 0], [at + Math.min(after, long * 0.6), long > after ? deep * 0.15 : 0], [at + long - 0.002, long > after ? deep : 0]);
    });
    const ends = vol.at(-1)?.[0] ?? 0;
    const last = to === notes.length - 1;
    vol.push([ends + (last ? 0.34 : 0.07), 0]);
    mouth(k, t + starts, { hz, vol, says, wobble: [who.wobble[0], wobble], size: who.size, breath: who.breath, shake: who.shake, to: out });
    from = to + 1;
  }
}

/* What's behind them */

/** One for each half of a bar, and one to land on. The last one's in a better mood than the rest. */
const CHORDS = ['E3 B3 E4 G4', 'C3 C4 E4 G4', 'G3 B3 D4 G4', 'D3 A3 D4 F#4', 'E3 B3 E4 G#4'].map((chord) => chord.split(' ').map(pitch));

/** A warm wall of it, that gets out of the way of the drum. */
function wall(k: Kit, t: number, loud: number): void {
  const pumps: [number, number][] = [[0.02, 0.55]];
  for (let beat = 0; beat < 8; beat++) pumps.push([beat * BEAT + 0.03, 0.4], [beat * BEAT + BEAT * 0.72, 1]);
  const pump = volume(k, t, [...pumps, [LAST, 1], [LAST + 1.3, 0]] satisfies Points);
  const soft = through(k, t, [['highpass', 170], ['lowpass', [[0, 900], [LAST, 3400], [LAST + 1.2, 1100]]]], pump);
  CHORDS.forEach((chord, i) => {
    const at = i * BEAT * 2;
    const long = i === CHORDS.length - 1 ? 1.3 : BEAT * 2;
    for (const hz of chord.slice(1)) for (const off of [-0.09, 0.09]) tone(k, t + at, { wave: 'sawtooth', hz: up(hz, off), vol: [[0.03, loud], [long - 0.03, loud], [long, 0]], to: soft });
  });
}

/** Every time the drum isn't there. */
function floor(k: Kit, t: number, loud: number): void {
  for (let step = 1; step < 16; step += 2) {
    const [low = 164] = CHORDS[Math.floor(step / 4)] ?? [];
    tone(k, t + step * STEP, { wave: 'sawtooth', hz: low / 2, vol: [[0.006, loud], [STEP * 0.7, loud * 0.6], [STEP * 0.95, 0]], to: through(k, t + step * STEP, [['lowpass', [[0, 1500], [STEP, 380]], 2]]) });
  }
  tone(k, t + LAST, { wave: 'sawtooth', hz: pitch('E2'), vol: [[0.006, loud], [0.9, 0]], to: through(k, t + LAST, [['lowpass', [[0, 1500], [0.8, 260]], 2]]) });
}

/** Quick little ones up and down whatever the chord is, from one step to another. */
function sparks(k: Kit, t: number, by: Player, from: number, to: number, loud: number): void {
  for (let half = from * 2; half < to * 2; half++) {
    const chord = CHORDS[Math.floor(half / 8)] ?? [];
    const note = [1, 2, 3, 2][half % 4] ?? 1;
    by(k, t + (half * STEP) / 2, (chord[note] ?? 440) * 2, STEP / 2, loud * (half % 4 === 0 ? 1 : 0.7));
  }
}

const beats = (k: Kit, t: number, by: Player, steps: readonly number[], loud: number): void => {
  for (const step of steps) by(k, t + step * STEP, 0, STEP, loud);
};

const FLOOR = [0, 2, 4, 6, 8, 10, 12, 14];
const OFF = [1, 3, 5, 7, 9, 11, 13, 15];

/** How long it all takes: two bars, the last note, and the walls. */
export const SONG = LAST + 1.35;

/* The songs */

/** Higher every time, and then she stops and counts. It's the same gap as in the rest of her music. */
const LYRAS = 'B4 - E5 - G5 - - . | B5 - A5 - F#5 . . . | G#5 - - -';
const VIOLAS = "E5 - D#5 E5 - C5 G4 . | B4 D5 - G5 . . . F#5 | B5! - - -";
/** Lyra's again, with the room left in it, and what goes in the room. */
const ROOM = 'B4 - E5 - G5 - . . | B5 - A5 - . . . . | G#5 - - -';
const BIT = '. . . . . . E4 G4 | . . . B4 D5 F#5 - - | E5! - - -';

/** Whoever's playing, turned up until you can tell that there's a band. A voice is a lot louder than anything else in here. */
function behind(k: Kit, t: number): Kit {
  const band = { ...k, out: level(k, 2.1), hall: level(k, 2.1, k.hall) };
  wall(band, t, 0.05);
  floor(band, t, 0.3);
  return band;
}

/** Glass, and a very small amount of drum. */
const lyraAlone: Sound = (k, t) => {
  const band = behind(k, t);
  beats(band, t, kick, FLOOR.slice(4), 0.5);
  sparks(band, t, harp, 0, 12, 0.13);
  // Three. Four.
  for (const step of [13, 14]) struck(band, t + step * STEP, 2637, [[1, 0.5, 0.12], [2.76, 0.2, 0.05]], 0.4);
  musicBox(band, t + LAST, pitch('E6'), 1, 0.2);
  sing(k, t, LYRAS, 'u u i a a a a', LYRA, 0.42);
  return SONG;
};

/** The band stop when she does. They’ve learnt to. */
const violaAlone: Sound = (k, t) => {
  const band = behind(k, t);
  beats(band, t, kick, FLOOR.slice(0, 6), 0.6);
  beats(band, t, hat, OFF.slice(0, 6), 0.3);
  beats(band, t, clap, [2, 6, 10], 0.32);
  beats(band, t, kick, [16], 0.7);
  beats(band, t, clap, [16], 0.4);
  sing(k, t, VIOLAS, 'a e a o a o a a e a', VIOLA, 0.42);
  return SONG;
};

/** Whoever’s in the car, and then the other one. */
const duet =
  (radio: 'lyra' | 'viola'): Sound =>
  (k, t) => {
    const band = behind(k, t);
    beats(band, t, kick, FLOOR, 0.55);
    beats(band, t, hat, OFF, 0.24);
    sparks(band, t, harp, 8, 16, 0.11);
    const there = onTheRadio(k, t);
    sing(radio === 'lyra' ? there : k, t, ROOM, 'u u i a a a', LYRA, 0.4);
    sing(radio === 'viola' ? there : k, t, BIT, 'a o a o a a', VIOLA, 0.42);
    return SONG;
  };

export const SONG_SOUNDS: Record<SongId, Sound> = { lyraAlone, violaAlone, lyraDuet: duet('viola'), violaDuet: duet('lyra') };
