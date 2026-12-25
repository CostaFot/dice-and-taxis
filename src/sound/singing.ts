import type { DriverId, SongId } from '../game/types.ts';
import { type Player, clap, harp, hat, kick, musicBox, pitch, readLine } from './band.ts';
import { crunch, type Kit, level, mouth, type Points, type Sound, struck, through, tone, up, type Vowel, volume } from './kit.ts';

/**
 * The singers, singing. They're the only two people in the game who hold a note, and there still aren't any words:
 * it's the same throat that everybody else mumbles with, taken seriously. On the way it's two bars and somewhere to
 * land, because that's about as much road as there is. Once you're there it's six: the tune, the tune again going
 * somewhere else, and an ending. Who sings what, and when, is in `src/game/singing.ts`.
 *
 * The two of them have half a tune each. Lyra leaves room in hers and has never said who it's for, and Viola's got a bit
 * that doesn't start properly and doesn't finish. The duet's the only place that you hear them both.
 */
const BPM = 138;
const BEAT = 60 / BPM;
/** Half a beat, which is how it's all written down. */
const STEP = BEAT / 2;
/** Seconds to a bar, for anything that keeps time with it. It's a few of them and then the last note. */
export const BAR = BEAT * 4;

/** What they're singing over: two chords to a bar, and one to land on. */
interface Backing {
  chords: readonly (readonly number[])[];
  bars: number;
  /** When the last note is, in steps and in seconds. */
  lands: number;
  last: number;
}

function backing(chords: string): Backing {
  const all = chords.split(' | ').map((chord) => chord.split(' ').map(pitch));
  const bars = (all.length - 1) / 2;
  return { chords: all, bars, lands: bars * 8, last: bars * BAR };
}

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

/** One breath's worth at a time: notes with nothing between them are all the same mouth, sliding from one to the next. With `la`, every note starts with an L. */
function sing(k: Kit, t: number, line: string, vowels: string, who: Singer, loud: number, la = false): void {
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
      if (la) says.push([at + 0.004, 'l'], [at + 0.045, 'l']);
      says.push([at + (la ? 0.08 : 0.03), shape], [at + long - 0.03, shape]);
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

const TUNE = 'E3 B3 E4 G4 | C3 C4 E4 G4 | G3 B3 D4 G4 | D3 A3 D4 F#4';
/** The last one's in a better mood than the rest. */
const HOME = 'E3 B3 E4 G#4';
const ROAD = backing(`${TUNE} | ${HOME}`);
/** The second time round it goes up instead, and then it takes the long way home. */
const WHOLE = backing(`${TUNE} | E3 B3 E4 G4 | C3 C4 E4 G4 | A3 C4 E4 A4 | B3 D#4 F#4 A4 | C3 C4 E4 G4 | A3 C4 E4 A4 | D3 A3 D4 F#4 | B3 D#4 F#4 A4 | ${HOME}`);

/** A warm wall of it, that gets out of the way of the drum. */
function wall(k: Kit, t: number, { chords, bars, last }: Backing, loud: number): void {
  const pumps: [number, number][] = [[0.02, 0.55]];
  for (let beat = 0; beat < bars * 4; beat++) pumps.push([beat * BEAT + 0.03, 0.4], [beat * BEAT + BEAT * 0.72, 1]);
  const pump = volume(k, t, [...pumps, [last, 1], [last + 1.3, 0]] satisfies Points);
  const soft = through(k, t, [['highpass', 170], ['lowpass', [[0, 900], [last, 3400], [last + 1.2, 1100]]]], pump);
  chords.forEach((chord, i) => {
    const at = i * BEAT * 2;
    const long = i === chords.length - 1 ? 1.3 : BEAT * 2;
    for (const hz of chord.slice(1)) for (const off of [-0.09, 0.09]) tone(k, t + at, { wave: 'sawtooth', hz: up(hz, off), vol: [[0.03, loud], [long - 0.03, loud], [long, 0]], to: soft });
  });
}

/** Every time the drum isn't there. */
function floor(k: Kit, t: number, { chords, lands, last }: Backing, loud: number): void {
  for (let step = 1; step < lands; step += 2) {
    const [low = 164] = chords[Math.floor(step / 4)] ?? [];
    tone(k, t + step * STEP, { wave: 'sawtooth', hz: low / 2, vol: [[0.006, loud], [STEP * 0.7, loud * 0.6], [STEP * 0.95, 0]], to: through(k, t + step * STEP, [['lowpass', [[0, 1500], [STEP, 380]], 2]]) });
  }
  tone(k, t + last, { wave: 'sawtooth', hz: pitch('E2'), vol: [[0.006, loud], [0.9, 0]], to: through(k, t + last, [['lowpass', [[0, 1500], [0.8, 260]], 2]]) });
}

/** Quick little ones up and down whatever the chord is, from one step to another. */
function sparks(k: Kit, t: number, { chords }: Backing, by: Player, from: number, to: number, loud: number): void {
  for (let half = from * 2; half < to * 2; half++) {
    const chord = chords[Math.floor(half / 8)] ?? [];
    const note = [1, 2, 3, 2][half % 4] ?? 1;
    by(k, t + (half * STEP) / 2, (chord[note] ?? 440) * 2, STEP / 2, loud * (half % 4 === 0 ? 1 : 0.7));
  }
}

const beats = (k: Kit, t: number, by: Player, steps: readonly number[], loud: number): void => {
  for (const step of steps) by(k, t + step * STEP, 0, STEP, loud);
};

/** The beats, and the gaps between them, from one step to another. */
const on = (from: number, to: number): number[] => Array.from({ length: Math.ceil((to - from) / 2) }, (_, i) => from + i * 2);
const off = (from: number, to: number): number[] => on(from + 1, to);

/** How long it all takes: the bars, the last note, and the walls. The whole song's last note is a bit longer. */
export const SONG = ROAD.last + 1.35;
export const WHOLE_SONG = WHOLE.last + 1.5;

/* The songs */

/** Higher every time, and then she stops and counts. It's the same gap as in the rest of her music. */
const LYRAS = 'B4 - E5 - G5 - - . | B5 - A5 - F#5 . . . | G#5 - - -';
const VIOLAS = "E5 - D#5 E5 - C5 G4 . | B4 D5 - G5 . . . F#5 | B5! - - -";
/** Lyra's again, with the room left in it, and what goes in the room. */
const ROOM = 'B4 - E5 - G5 - . . | B5 - A5 - . . . . | G#5 - - -';
const BIT = '. . . . . . E4 G4 | . . . B4 D5 F#5 - - | E5! - - -';

/** Whoever's playing, turned up until you can tell that there's a band. A voice is a lot louder than anything else in here. */
function behind(k: Kit, t: number, what: Backing): Kit {
  const band = { ...k, out: level(k, 2.1), hall: level(k, 2.1, k.hall) };
  wall(band, t, what, 0.05);
  floor(band, t, what, 0.3);
  return band;
}

/** Three. Four. */
const counts = (k: Kit, t: number, steps: readonly number[]): void => {
  for (const step of steps) struck(k, t + step * STEP, 2637, [[1, 0.5, 0.12], [2.76, 0.2, 0.05]], 0.4);
};

/** Glass, and a very small amount of drum. */
const lyraAlone: Sound = (k, t) => {
  const band = behind(k, t, ROAD);
  beats(band, t, kick, on(8, 16), 0.5);
  sparks(band, t, ROAD, harp, 0, 12, 0.13);
  counts(band, t, [13, 14]);
  musicBox(band, t + ROAD.last, pitch('E6'), 1, 0.2);
  sing(k, t, LYRAS, 'u u i a a a a', LYRA, 0.42);
  return SONG;
};

/** The band stop when she does. They’ve learnt to. */
const violaAlone: Sound = (k, t) => {
  const band = behind(k, t, ROAD);
  beats(band, t, kick, on(0, 12), 0.6);
  beats(band, t, hat, off(0, 12), 0.3);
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
    const band = behind(k, t, ROAD);
    beats(band, t, kick, on(0, 16), 0.55);
    beats(band, t, hat, off(0, 16), 0.24);
    sparks(band, t, ROAD, harp, 8, 16, 0.11);
    const there = onTheRadio(k, t);
    sing(radio === 'lyra' ? there : k, t, ROOM, 'u u i a a a', LYRA, 0.4);
    sing(radio === 'viola' ? there : k, t, BIT, 'a o a o a a', VIOLA, 0.42);
    return SONG;
  };

export const SONG_SOUNDS: Record<SongId, Sound> = { lyraAlone, violaAlone, lyraDuet: duet('viola'), violaDuet: duet('lyra') };

/* The whole of it */

/** The same again, and then up. She counts at the very end as well, and this time she comes down off it. */
const LYRAS_WHOLE = 'B4 - E5 - G5 - - . | B5 - A5 - F#5 . . . | B4 - E5 - G5 - - . | A5 - C6 - B5 - - . | G5 - E5 - A5 - - G5 | F#5 - A5 - B5 . . . | G#5 E5 - - -';
/** She only repeats herself for a bar. After that she runs up it, stops dead, and falls the whole way back down. */
const VIOLAS_WHOLE = "E5 - D#5 E5 - C5 G4 . | B4 D5 - G5 . . . F#5 | E5 - D#5 E5 - C5 G4 . | A4 C5 - E5 . D#5 F#5 A5 | G5! - E5 G5 - A5 C6 . | A5 F#5 - D5 . . . B5 | E5! - - - -";
/** They take turns, and then it's the same words at the same time, a third apart. What's in the last gap is Viola. */
const ROOM_WHOLE = 'B4 - E5 - G5 - . . | B5 - A5 - . . . . | . . . . . . G5 B5 | C6 - - - . . . . | G5 - E5 - A5 - - G5 | F#5 - A5 - B5 - . . | G#5 - - - -';
const BIT_WHOLE = '. . . . . . E4 G4 | . . . B4 D5 F#5 - - | E5 - D#5 E5 - C5 G4 . | . . . . D#5 F#5 A5 - | E5 - C5 - E5 - - E5 | D5 - F#5 - . B4 D#5 F#5 | E5! - - - -';

const lyraWhole: Sound = (k, t) => {
  const band = behind(k, t, WHOLE);
  beats(band, t, kick, [...on(8, 44), WHOLE.lands], 0.5);
  beats(band, t, hat, off(16, 44), 0.2);
  sparks(band, t, WHOLE, harp, 0, 12, 0.13);
  sparks(band, t, WHOLE, harp, 16, 44, 0.12);
  counts(band, t, [13, 14, 45, 46]);
  musicBox(band, t + WHOLE.last, pitch('E6'), 1.2, 0.2);
  sing(k, t, LYRAS_WHOLE, 'u u i a a a u u i a a a u u a a o a a a a', LYRA, 0.42);
  return WHOLE_SONG;
};

const violaWhole: Sound = (k, t) => {
  const band = behind(k, t, WHOLE);
  const claps = [2, 6, 10, 18, 22, 26, 30, 34, 38, 42];
  beats(band, t, kick, [...on(0, 12), ...on(16, 44), WHOLE.lands], 0.6);
  beats(band, t, hat, [...off(0, 12), ...off(16, 44)], 0.3);
  beats(band, t, clap, [...claps, WHOLE.lands], 0.34);
  sparks(band, t, WHOLE, harp, 32, 44, 0.12);
  sing(k, t, VIOLAS_WHOLE, 'a e a o a o a a e a e a o a a o a e a o a a o a a o a o a a', VIOLA, 0.42);
  return WHOLE_SONG;
};

const wholeDuet =
  (radio: 'lyra' | 'viola'): Sound =>
  (k, t) => {
    const band = behind(k, t, WHOLE);
    beats(band, t, kick, [...on(0, 44), WHOLE.lands], 0.55);
    beats(band, t, hat, off(0, 44), 0.24);
    beats(band, t, clap, [18, 22, 26, 30, 34, 38, 42, WHOLE.lands], 0.28);
    for (const from of [8, 24, 40]) sparks(band, t, WHOLE, harp, from, from + 8, 0.11);
    const there = onTheRadio(k, t);
    sing(radio === 'lyra' ? there : k, t, ROOM_WHOLE, 'u u i a a u a a o a a a a a a a', LYRA, 0.4);
    sing(radio === 'viola' ? there : k, t, BIT_WHOLE, 'a o a o a a e a o a a o a o a a a a a a o a a', VIOLA, 0.42);
    return WHOLE_SONG;
  };

export const WHOLE_SONGS: Record<SongId, Sound> = { lyraAlone: lyraWhole, violaAlone: violaWhole, lyraDuet: wholeDuet('viola'), violaDuet: wholeDuet('lyra') };

/* In the middle of a sentence */

/** Who can, and what they go up and down: the start of their own song, a note for every la. */
const TUNES: Partial<Record<DriverId, { who: Singer; notes: readonly string[]; loud: number }>> = {
  lyra: { who: LYRA, notes: ['B4', 'E5', 'G5'], loud: 0.6 },
  viola: { who: VIOLA, notes: ['E5', 'D#5', 'E5'], loud: 0.4 },
};

const LAS = /(\bl+a+\b(?:[ ,]+l+a+\b)*)/i;
/** What's said and what's sung, taking turns. It starts with whatever's said, even if that's nothing. */
export const saidAndSung = (line: string): string[] => line.split(LAS);

/** Says a line, and sings the parts of it that are “la”. The longer it's written, the longer it's held. */
export function breaksIntoSong(k: Kit, t: number, id: DriverId, line: string, talk: (t: number, said: string) => number): number {
  const tune = TUNES[id];
  if (!tune || !LAS.test(line)) return talk(t, line);
  let at = 0;
  saidAndSung(line).forEach((part, i) => {
    if (i % 2 === 0) {
      if (/[a-z]/i.test(part)) at += talk(t + at, part) + 0.04;
      return;
    }
    const las = part.match(/l+a+/gi) ?? [];
    const long = las.map((la) => Math.min(4, la.length - 1));
    const notes = las.map((la, n) => `${tune.notes[n % tune.notes.length]}${la === la.toUpperCase() && la.length > 2 ? '!' : ''}${' -'.repeat((long[n] ?? 1) - 1)}`);
    sing(k, t + at, notes.join(' '), las.map(() => 'a').join(' '), tune.who, tune.loud, true);
    at += long.reduce((sum, steps) => sum + steps, 0) * STEP + 0.16;
  });
  return at;
}
