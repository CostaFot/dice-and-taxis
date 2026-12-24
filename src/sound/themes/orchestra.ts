import { pitch } from '../band.ts';
import { judder, type Kit, level, through } from '../kit.ts';
import { amped, type Bump, crowd, crushed, hammered, type Held, held, type Hit, hit, patched, plucked, RATE, reversed, type Sample, struck, wired } from './samples.ts';
import { shapeOf, type SpectrumId } from './spectra.ts';

/** Everybody who plays on the drivers' themes. The radio has its own band, in `band.ts`. */
export interface Instrument {
  /**
   * One note. `hard` is how hard it's played, around 1, which changes how bright it is as well as
   * how loud. `from` is the note it slides from, if it does.
   */
  play(k: Kit, t: number, hz: number, seconds: number, hard: number, from?: number): void;
  /** What all of its notes go through: a wooden box, an amplifier, a very old tape. */
  rig?(k: Kit): AudioNode;
  /** Seconds between the notes of a chord, for anybody using fingers. */
  strum?: number;
  /** How much of the room gets in, 0 to 1. */
  wet?: number;
  /** Which of its samples it'd use for this: the nearest note there is, or any of the ways it's hit. */
  needs(hz: number): number[];
  /** Works one of those out. It takes a while, so it's done before it's wanted. See `pit.ts`. */
  make(which: number): Sample;
  /** For hitting, or shaking. It hasn't got notes. */
  drum?: true;
}

/* Played from samples */

interface How {
  /** How many semitones between the notes that are worked out. The rest are the nearest one, sped up or slowed down. */
  every?: number;
  /** Carries on after the note's over. */
  rings?: boolean;
  /** How long it takes to start, and to stop. */
  rise?: number;
  fall?: number;
  /** The highest pitch it lets out, in Hz, when it isn't played hard. */
  soft?: number;
  /** Seconds before the top end turns up. It's how you know that somebody's blowing. */
  blooms?: number;
  /** Seconds to slide in. */
  glide?: number;
  wet?: number;
  strum?: number;
  rig?: (k: Kit) => AudioNode;
}

interface Kept {
  buffer: AudioBuffer;
  loop?: Sample['loop'];
}

/** What's been worked out so far, by who plays it and which one it is: `piano 60`, or `snare 2`. */
const shelf = new Map<string, Kept>();

const midi = (hz: number): number => 69 + 12 * Math.log2(hz / 440);
const ofMidi = (note: number): number => 440 * 2 ** ((note - 69) / 12);

export const has = (name: string): boolean => shelf.has(name);

export function keep(name: string, { data, loop }: Sample): Kept {
  const buffer = new AudioBuffer({ length: data[0]?.length ?? 1, numberOfChannels: data.length, sampleRate: RATE });
  data.forEach((channel, i) => buffer.copyToChannel(channel, i));
  const made = { buffer, loop };
  shelf.set(name, made);
  return made;
}

/** Works one out from its name. Doesn't need a browser, so it can be done somewhere else. */
export function workOut(name: string): Sample {
  const [by, which] = name.split(' ') as [InstrumentId, string];
  return ORCHESTRA[by].make(Number(which));
}

/** The same, right here and now, unless it's been done. */
export function prepare(name: string): void {
  if (!has(name)) keep(name, workOut(name));
}

/** Forgets everything except these. A phone hasn't got all that much memory. */
export function forget(except: readonly string[]): void {
  const wanted = new Set(except);
  for (const name of shelf.keys()) if (!wanted.has(name)) shelf.delete(name);
}

const names = new Map<Instrument, string>();

/** Somebody's sample, even if nobody got it ready. */
function find(self: Instrument, which: number): Kept {
  if (names.size === 0) for (const [id, it] of Object.entries(ORCHESTRA)) names.set(it, id);
  const name = `${names.get(self)} ${which}`;
  return shelf.get(name) ?? keep(name, self.make(which));
}

function sampled(make: (hz: number) => Sample, { every = 3, rings = false, rise = 0, fall = 0.07, soft, blooms, glide = 0.07, ...rest }: How = {}): Instrument {
  const near = (hz: number): number => Math.round(midi(hz) / every) * every;
  const self: Instrument = {
    ...rest,
    needs: (hz) => [near(hz)],
    make: (note) => make(ofMidi(note)),
    play(k, t, hz, seconds, hard, from) {
      const base = ofMidi(near(hz));
      const { buffer, loop } = find(self, near(hz));
      const source = k.ctx.createBufferSource();
      source.buffer = buffer;
      const { playbackRate } = source;
      playbackRate.setValueAtTime((from ?? hz) / base, t);
      if (from) playbackRate.exponentialRampToValueAtTime(hz / base, t + Math.min(glide, seconds * 0.6));
      const gain = k.ctx.createGain();
      gain.connect(k.out);
      const loud = hard ** 1.3;
      gain.gain.setValueAtTime(rise ? 0 : loud, t);
      if (rise) gain.gain.linearRampToValueAtTime(loud, t + Math.min(rise, seconds * 0.6));
      const top = Math.min(15000, (soft ?? 3000) * 2.6 ** (hard * 1.6));
      if (blooms) source.connect(through(k, t, [['lowpass', [[0, Math.min(top, hz * 2)], [blooms, top], [Math.max(blooms + 0.05, seconds), top * 0.7]], 0.6]], gain));
      else if (soft && hard < 1.3) source.connect(through(k, t, [['lowpass', top]], gain));
      else source.connect(gain);
      let end = t + buffer.duration / (hz / base);
      if (loop) {
        source.loop = true;
        source.loopStart = loop[0];
        source.loopEnd = loop[1];
        end = Infinity;
      }
      if (!rings) {
        const stops = t + seconds;
        if (stops < end) gain.gain.setTargetAtTime(0, stops, fall / 2.5);
        end = Math.min(end, stops + fall * 3);
      }
      source.start(t);
      source.stop(end);
    },
  };
  return self;
}

/** A drum, or anything else that isn't a note. There are a few of each, because nobody hits a thing the same way twice. */
function drum(what: Hit, { kinds = 3, tuned = false, wet, rig }: { kinds?: number; tuned?: boolean; wet?: number; rig?: How['rig'] } = {}): Instrument & { drum: true } {
  let turn = 0;
  const self: Instrument & { drum: true } = {
    drum: true,
    wet,
    rig,
    needs: () => Array.from({ length: kinds }, (_, i) => i),
    make: (which) => hit(what, which + 1),
    play(k, t, hz, _seconds, hard) {
      turn = (turn + 1) % kinds;
      const { buffer } = find(self, turn);
      const source = k.ctx.createBufferSource();
      source.buffer = buffer;
      source.playbackRate.value = (tuned ? hz / 220 : 1) * (1 + (Math.random() - 0.5) * 0.02);
      source.connect(level(k, hard ** 1.3));
      source.start(t);
    },
  };
  return self;
}

/* What they play through */

/** Louder and quieter, this many times a second. */
const tremolo = (hz: number, deep: number) => (k: Kit): AudioNode => judder(k, k.ctx.currentTime, 3600, hz, deep);

/** The same again a moment later, and again. */
const echo = (seconds: number, again: number, loud = 0.5, top = 2600) => (k: Kit): AudioNode => {
  const into = level(k, 1);
  const late = k.ctx.createDelay(2);
  late.delayTime.value = seconds;
  const round = level(k, again, late);
  into.connect(late);
  late.connect(through(k, k.ctx.currentTime, [['lowpass', top], ['highpass', 240]], round));
  round.connect(level(k, loud / Math.max(0.05, again)));
  return into;
};

/** A bit sharp, a bit flat, the way a boat's a bit sharp and a bit flat. */
const swaying = (k: Kit): AudioNode => {
  const into = level(k, 1);
  const late = k.ctx.createDelay(0.1);
  late.delayTime.value = 0.02;
  const sway = k.ctx.createOscillator();
  sway.frequency.value = 0.37;
  sway.connect(level(k, 0.0026, late.delayTime));
  sway.start();
  into.connect(late);
  late.connect(level(k, 1));
  return into;
};

/** Two copies that keep drifting apart, one in each ear. */
const chorus = (k: Kit): AudioNode => {
  const into = level(k, 1);
  into.connect(level(k, 0.7));
  for (const [side, speed, wait] of [[-0.8, 0.43, 0.013], [0.8, 0.57, 0.017]] as const) {
    const late = k.ctx.createDelay(0.1);
    late.delayTime.value = wait;
    const drift = k.ctx.createOscillator();
    drift.frequency.value = speed;
    drift.connect(level(k, 0.0028, late.delayTime));
    drift.start();
    const pan = k.ctx.createStereoPanner();
    pan.pan.value = side;
    into.connect(late);
    late.connect(pan);
    pan.connect(level(k, 0.55));
  }
  return into;
};

/** How loud each harmonic is when there's a mouth, or a box, round it. */
const shaped =
  (rolls: number, bumps: readonly (readonly [hz: number, wide: number, loud: number])[], floor = 0.04) =>
  (hz: number, times: number): number =>
    times ** -rolls * (floor + bumps.reduce((sum, [at, wide, loud]) => sum + loud * Math.exp(-(((hz - at) / wide) ** 2)), 0));

/** Up to here and then quickly nothing. */
const under =
  (top: number, rolls = 1) =>
  (hz: number, times: number): number =>
    times ** -rolls / (1 + (hz / top) ** 4);

/** One person holding a note, by what was measured or by what shape their mouth is. */
const alone =
  (shape: SpectrumId | ((hz: number, times: number) => number), how: Omit<Held, 'shape'> = {}) =>
  (hz: number): Sample =>
    held(hz, { shape: typeof shape === 'string' ? shapeOf(shape)(hz) : shape, ...how });

/** The same loudness for each harmonic at any pitch. */
const reed =
  (...loud: readonly number[]) =>
  (_hz: number, times: number): number =>
    loud[times - 1] ?? 0;

const OO = shaped(0.75, [[330, 150, 1], [760, 170, 0.32], [2500, 420, 0.05]], 0.012);
const AH = shaped(0.7, [[640, 210, 1], [1120, 230, 0.6], [2700, 420, 0.16], [3300, 420, 0.1]], 0.02);
const MM = shaped(0.8, [[240, 130, 1], [1050, 220, 0.1], [2200, 380, 0.03]], 0.006);

/** What a violin's made of rings by itself at a few pitches, and the vibrato goes in and out of them. */
const WOOD: readonly Bump[] = [[280, 5, 4], [470, 7, 5], [700, 8, -4], [1050, 8, 5], [1550, 9, -4], [2500, 4, 4], [3300, 6, 4]];

export const ORCHESTRA = {
  /* Pianos and things like them */
  piano: sampled((hz) => hammered(hz, { hammer: 2180, apart: 0.4, ring: 1.2, thunk: 0.6, body: [[70, 0.9, 9], [859, 0.9, -8]] }), { fall: 0.16, soft: 1400, wet: 0.22 }),
  felt: sampled((hz) => hammered(hz, { hammer: 780, apart: 0.45, thunk: 0.7, body: [[260, 1, 2], [3200, 0.7, -9]] }), { fall: 0.3, wet: 0.4 }),
  pub: sampled((hz) => hammered(hz, { hammer: 3000, apart: 6, ring: 0.8, thunk: 0.55, body: [[841, 1.1, -7], [2600, 1, 3]] }), { fall: 0.12, soft: 1800, wet: 0.16 }),
  toy: sampled((hz) => struck(hz, { rings: [[1, 0.7, 0.7], [2.09, 0.22, 0.55], [3.94, 0.5, 0.32], [6.4, 0.28, 0.18], [9.6, 0.12, 0.09]], stick: [2400, 0.25, 0.005] }), { rings: true, wet: 0.14 }),
  musicBox: sampled((hz) => struck(hz, { rings: [[1, 1, 2], [3.45, 0.02, 0.4], [4.32, 0.09, 1.2], [11.1, 0.034, 0.6]], lower: 0, stick: [1460, 0.05, 0.004] }), { rings: true, wet: 0.3 }),
  rhodes: sampled((hz) => wired(hz, { pairs: [{ times: 1, by: 1, much: 0.85, dulls: 0.5, loud: 1, ring: 3 }, { times: 1, by: 14, much: 0.3, dulls: 0.09, loud: 0.3, ring: 0.5 }], lower: 0.3 }), { fall: 0.18, soft: 1300, rig: tremolo(4.6, 0.22), wet: 0.2 }),
  wurli: sampled((hz) => wired(hz, { pairs: [{ times: 1, by: 2, much: 0.9, dulls: 0.35, loud: 1, ring: 2 }, { times: 1, by: 5, much: 0.5, dulls: 0.12, loud: 0.35, ring: 0.5 }], lower: 0.3 }), { fall: 0.1, soft: 1500, rig: tremolo(5.8, 0.3), wet: 0.16 }),
  spinet: sampled((hz) => plucked(hz, { ring: [5.6, 2.1], shine: [4, 1.6], nail: 9000, at: 0.05, strings: [-1.6, 1.6, 1200], body: [[518, 4, 5], [6000, 0.8, 9]], knock: 0.4 }), { fall: 0.05, wet: 0.24 }),

  /* Plucked */
  nylon: sampled((hz) => plucked(hz, { ring: [12, 1.3], shine: [0.8, 0.6], nail: 5200, at: 0.12, body: [[209, 1, 9], [92, 0.6, 6], [2390, 4, 1]], knock: 0.6 }), { fall: 0.12, soft: 1900, strum: 0.02, wet: 0.2 }),
  steel: sampled((hz) => plucked(hz, { ring: [7, 1.7], shine: [3.2, 1.15], nail: 11000, at: 0.14, body: [[152, 2.8, -6], [1430, 0.5, -8]], knock: 0.6 }), { fall: 0.08, soft: 2400, strum: 0.014, wet: 0.16 }),
  archtop: sampled((hz) => plucked(hz, { ring: [9, 1.35], shine: [0.7, 0.7], nail: 3200, at: 0.155, body: [[110, 0.84, 5], [1100, 0.5, 7]], knock: 0.05 }), { fall: 0.07, soft: 1600, strum: 0.012, wet: 0.18 }),
  twang: sampled((hz) => plucked(hz, { ring: [7.2, 2.3], shine: [1.2, 1.2], nail: 4800, at: 0.08, body: [[474, 0.6, 8], [3290, 0.95, 9]], knock: 0.05 }), { fall: 0.12, soft: 2200, strum: 0.02, wet: 0.45, rig: tremolo(5.2, 0.45) }),
  slide: sampled((hz) => plucked(hz, { ring: [9, 5], shine: [1.6, 1.1], nail: 4000, at: 0.14, body: [[500, 1, 4], [1500, 1, 3]], seconds: 3.4 }), { fall: 0.2, soft: 1900, glide: 0.42, wet: 0.42 }),
  uke: sampled((hz) => plucked(hz, { ring: [2.2, 0.85], shine: [0.5, 0.35], nail: 5000, at: 0.16, body: [[430, 1.4, 8], [900, 2, 3]], knock: 0.6 }), { fall: 0.06, strum: 0.013, wet: 0.12 }),
  banjo: sampled((hz) => plucked(hz, { ring: [3, 0.66], shine: [0.72, 0.8], nail: 6540, at: 0.063, body: [[733, 1.6, 10], [120, 1, -6], [1260, 1.8, 1]], knock: 0.15 }), { fall: 0.05, strum: 0.012, wet: 0.12 }),
  lute: sampled((hz) => plucked(hz, { ring: [5, 1.15], shine: [1.3, 0.7], nail: 7600, at: 0.11, strings: [-3, 3], body: [[190, 1.2, 6], [420, 2, 5], [1250, 1.5, 3]], knock: 0.5 }), { fall: 0.1, strum: 0.024, wet: 0.3 }),
  cittern: sampled((hz) => plucked(hz, { ring: [3.2, 0.95], shine: [1.8, 0.7], nail: 9500, at: 0.1, strings: [-5, 5], body: [[420, 1.6, 6], [2800, 1, 4]], knock: 0.4 }), { fall: 0.07, strum: 0.012, wet: 0.24 }),
  psaltery: sampled((hz) => plucked(hz, { ring: [5.5, 2.2], shine: [3.2, 1.1], nail: 8200, at: 0.06, strings: [-4, 4], body: [[409, 1.5, 7]], knock: 0.5 }), { rings: true, strum: 0.02, wet: 0.42 }),
  harp: sampled((hz) => plucked(hz, { ring: [6, 2.2], shine: [0.5, 0.6], nail: 2200, at: 0.36, body: [[300, 1.4, 7], [463, 0.8, 5]], knock: 0.4 }), { rings: true, soft: 1900, strum: 0.045, wet: 0.42 }),
  pizz: sampled((hz) => plucked(hz, { ring: [1.1, 0.6], shine: [0.09, 0.05], nail: 3500, at: 0.11, strings: [-7, 0, 7], body: [[133, 0.5, 8], [480, 2, 3]], knock: 0.8 }), { rings: true, wet: 0.3 }),
  upright: sampled((hz) => plucked(hz, { ring: [4.1, 2], shine: [0.33, 0.08], nail: 900, at: 0.276, body: [[70, 0.5, 7], [574, 1.6, 6], [1100, 1, 4]], knock: 0.55 }), { fall: 0.09, wet: 0.08 }),
  fingers: sampled((hz) => plucked(hz, { ring: [9, 2.8], shine: [0.5, 0.2], nail: 1700, at: 0.145, body: [[70, 3, 4], [193, 0.84, 6], [720, 1, 4]] }), { fall: 0.06, soft: 1300, wet: 0.05 }),
  viol: sampled((hz) => plucked(hz, { ring: [1.8, 0.8], shine: [0.3, 0.16], nail: 2400, at: 0.2, body: [[130, 1.4, 4], [260, 2, 5], [520, 2, 4]], knock: 0.7 }), { fall: 0.12, wet: 0.26 }),

  /* Plucked, and then very much turned up */
  // Two of them, with one in each ear. Every note's got the one above it held down as well.
  wall: sampled((hz) => amped(hz, { frets: [0, 7, 12], gain: 14, twice: 5 }), { fall: 0.035, wet: 0.08 }),
  chug: sampled((hz) => amped(hz, { frets: [0, 7], gain: 20, palm: 0.17, seconds: 0.5 }), { fall: 0.03, wet: 0.05 }),
  scream: sampled((hz) => amped(hz, { frets: [0], gain: 26, ring: [14, 9], seconds: 3 }), { fall: 0.09, glide: 0.1, wet: 0.34, rig: echo(0.33, 0.24, 0.12) }),

  /* Struck */
  marimba: sampled((hz) => struck(hz, { rings: [[1, 1, 1.1], [4.06, 0.3, 0.45], [9.62, 0.4, 0.064]], lower: 0.43, stick: [260, 0.09, 0.04] }), { rings: true, wet: 0.24 }),
  vibes: sampled((hz) => struck(hz, { rings: [[1, 1, 3.9], [4, 0.05, 2.5], [8.16, 0.03, 0.09]], lower: 0.3, stick: [1590, 0.14, 0.011], seconds: 3.4 }), { fall: 0.35, rig: tremolo(5.1, 0.42), wet: 0.32 }),
  glock: sampled((hz) => struck(hz, { rings: [[1, 0.4, 3.6], [2.76, 0.05, 0.6], [5.33, 0.9, 0.94], [11.1, 0.02, 0.8]], lower: 0.29, stick: [4310, 0.22, 0.012] }), { rings: true, wet: 0.35 }),
  celesta: sampled((hz) => struck(hz, { rings: [[1, 1, 2.1], [1.6, 0.022, 0.18], [4.1, 0.03, 0.4], [5.13, 0.01, 1.2]], lower: 0.06, stick: [939, 0.12, 0.03] }), { rings: true, wet: 0.38 }),
  xylo: sampled((hz) => struck(hz, { rings: [[1, 0.65, 0.58], [3.04, 0.25, 0.1], [5.7, 0.48, 0.19]], lower: 0.23, stick: [1960, 0.09, 0.022] }), { rings: true, wet: 0.2 }),
  kalimba: sampled((hz) => struck(hz, { rings: [[1, 0.9, 0.9], [2.01, 0.03, 1], [6.6, 0.33, 0.14]], lower: 0.1, stick: [544, 0.19, 0.036] }), { rings: true, wet: 0.24 }),
  tubular: sampled((hz) => struck(hz, { rings: [[1, 0.25, 2.6], [2, 1, 3.4], [3.01, 0.7, 2.7], [4.16, 0.45, 1.8], [5.43, 0.25, 1.1], [6.79, 0.12, 0.7]], lower: 0.2, stick: [2200, 0.2, 0.01], seconds: 3.4 }), { rings: true, wet: 0.5 }),
  bell: sampled((hz) => struck(hz, { rings: [[0.5, 0.45, 6], [1, 0.8, 4], [1.19, 0.5, 3], [1.5, 0.28, 2.4], [2, 0.9, 2.2], [2.74, 0.28, 1.2], [3, 0.22, 1], [4.07, 0.14, 0.6]], lower: 0.3, apart: 1.2, stick: [2600, 0.25, 0.008], seconds: 4 }), { rings: true, wet: 0.55 }),
  handbell: sampled((hz) => struck(hz, { rings: [[1, 1, 3.2], [3.01, 0.3, 1.4], [5.9, 0.08, 0.4]], apart: 1.4, stick: [3400, 0.08, 0.004], seconds: 3 }), { rings: true, wet: 0.45 }),

  /* Lots of people */
  strings: sampled((hz) => crowd(hz, { shape: shapeOf('strings')(hz), each: 5, apart: 11, wobble: [5.6, 16], breath: 0.035, air: 6 }), { every: 4, rise: 0.1, fall: 0.22, soft: 1700, wet: 0.36 }),
  viols: sampled((hz) => crowd(hz, { shape: shapeOf('viola')(hz), each: 2, apart: 5, wobble: [5, 3], breath: 0.05, air: 5 }), { every: 4, rise: 0.07, fall: 0.16, soft: 1700, wet: 0.42 }),
  men: sampled((hz) => crowd(hz, { shape: OO, each: 4, apart: 16, wobble: [4.6, 18], breath: 0.05, air: 4 }), { every: 4, rise: 0.16, fall: 0.35, wet: 0.55 }),
  women: sampled((hz) => crowd(hz, { shape: shaped(0.7, [[430, 190, 1], [960, 220, 0.4], [2800, 480, 0.07]], 0.012), each: 4, apart: 16, wobble: [5.3, 24], breath: 0.06, air: 3 }), { every: 4, rise: 0.17, fall: 0.38, wet: 0.55 }),
  chorus: sampled((hz) => crowd(hz, { shape: shapeOf('choir')(hz), each: 5, apart: 19, wobble: [5.2, 28], breath: 0.05, air: 4 }), { every: 4, rise: 0.11, fall: 0.3, wet: 0.5 }),
  humming: sampled((hz) => crowd(hz, { shape: MM, each: 3, apart: 14, wobble: [4.7, 14], breath: 0.03, air: 2 }), { every: 4, rise: 0.12, fall: 0.3, wet: 0.45 }),
  portative: sampled((hz) => crowd(hz, { shape: (_, n) => [0, 1, 0.42, 0.2, 0.24, 0.06, 0.08, 0, 0.05][n] ?? 0, each: 1, apart: 3, breath: 0.05, air: 3 }), { every: 4, rise: 0.022, fall: 0.07, wet: 0.45 }),
  organ: sampled((hz) => crowd(hz, { shape: shapeOf('organ')(hz), each: 1, apart: 3, breath: 0.03, air: 4 }), { every: 4, rise: 0.05, fall: 0.12, wet: 0.55 }),
  hammond: sampled((hz) => crowd(hz, { shape: (_, n) => [0, 1, 0.85, 0.7, 0.18, 0, 0.12, 0, 0.1][n] ?? 0, each: 1, apart: 2, wobble: [6.3, 5] }), { every: 4, rise: 0.008, fall: 0.05, wet: 0.2 }),
  musette: sampled((hz) => crowd(hz, { shape: shapeOf('accordion')(hz), each: 2, apart: 7 }), { every: 4, rise: 0.045, fall: 0.07, soft: 2600, wet: 0.2 }),
  hurdy: sampled((hz) => crowd(hz, { shape: shaped(0.42, [[420, 200, 0.7], [1200, 420, 1], [2600, 700, 0.8]], 0.12), each: 1, apart: 5, breath: 0.05, air: 7 }), { every: 4, rise: 0.05, fall: 0.09, wet: 0.24 }),
  pipes: sampled((hz) => crowd(hz, { shape: shapeOf('pipes')(hz), each: 1, apart: 4, breath: 0.01, air: 5 }), { every: 4, rise: 0.02, fall: 0.03, wet: 0.24 }),
  glassy: sampled((hz) => crowd(hz, { shape: (_, n) => [0, 1, 0.07, 0.05, 0, 0.015][n] ?? 0, each: 2, apart: 4, wobble: [4.2, 3], breath: 0.012, air: 1 }), { every: 4, rise: 0.22, fall: 0.5, wet: 0.55 }),
  warm: sampled((hz) => crowd(hz, { shape: under(1250, 1.05), each: 3, apart: 8 }), { every: 4, rise: 0.3, fall: 0.6, soft: 900, wet: 0.45 }),
  haze: sampled((hz) => crowd(hz, { shape: under(2400, 0.85), each: 4, apart: 16, wobble: [0.4, 9], breath: 0.1, air: 3 }), { every: 4, rise: 0.4, fall: 0.8, soft: 1100, wet: 0.55 }),

  /* Blown and bowed, one at a time */
  recorder: sampled(alone('recorder', { wobble: [4.8, 7, 0.35], scoop: [18, 0.05], air: [2, 1, 0.08], front: [3800, 0.35, 0.02] }), { rise: 0.026, fall: 0.05, wet: 0.36 }),
  tenor: sampled(alone(reed(1, 0.05, 0.34, 0.03, 0.12, 0.02, 0.04), { wobble: [4.6, 6, 0.4], scoop: [15, 0.05], air: [2, 0.8, 0.12], front: [2200, 0.28, 0.025] }), { rise: 0.035, fall: 0.06, wet: 0.38 }),
  flute: sampled(alone('flute', { wobble: [5.3, 16, 0.25], strays: 4, air: [2, 0.8, 0.12], front: [3000, 0.3, 0.02] }), { rise: 0.05, fall: 0.07, wet: 0.36 }),
  whistle: sampled(alone(reed(1, 0.03, 0.01), { wobble: [5.8, 20, 0.18], strays: 8, scoop: [80, 0.06], air: [1, 5, 0.5] }), { rise: 0.03, fall: 0.06, glide: 0.08, wet: 0.3 }),
  ocarina: sampled(alone('ocarina', { wobble: [5.4, 14, 0.22], scoop: [25, 0.05], air: [1.5, 1.2, 0.08], front: [2600, 0.2, 0.02] }), { rise: 0.03, fall: 0.06, wet: 0.4 }),
  clarinet: sampled(alone('clarinet', { wobble: [5, 4, 0.4], strays: 2, air: [3, 1.2, 0.03] }), { rise: 0.045, fall: 0.05, soft: 2600, wet: 0.26 }),
  bassClarinet: sampled(alone(reed(1, 0.05, 0.75, 0.08, 0.55, 0.08, 0.4, 0.07, 0.3, 0.05, 0.2, 0.04, 0.14), { strays: 2, air: [5, 1, 0.03], front: [700, 0.2, 0.015] }), { rise: 0.03, fall: 0.06, soft: 1500, wet: 0.24 }),
  bassoon: sampled(alone('bassoon', { wobble: [5, 8, 0.3], air: [6, 0.8, 0.02], front: [900, 0.2, 0.01] }), { rise: 0.035, fall: 0.05, soft: 1900, wet: 0.26 }),
  oboe: sampled(alone('oboe', { wobble: [5.5, 14, 0.2] }), { rise: 0.045, fall: 0.05, soft: 2600, wet: 0.3 }),
  shawm: sampled(alone('shawm', { wobble: [5.8, 9, 0.25], scoop: [35, 0.05], front: [2400, 0.2, 0.015] }), { rise: 0.02, fall: 0.04, soft: 3000, wet: 0.3 }),
  crumhorn: sampled(alone(reed(1, 0.3, 0.75, 0.3, 0.6, 0.28, 0.5, 0.24, 0.4, 0.2, 0.32, 0.14, 0.2), { strays: 7, body: [[620, 2.2, 7], [1650, 2, 5], [5200, 0.8, -12]], front: [1200, 0.25, 0.008] }), { rise: 0.014, fall: 0.03, wet: 0.24 }),
  sax: sampled(alone('sax', { wobble: [5, 18, 0.25], strays: 4, scoop: [60, 0.06], air: [4, 0.6, 0.1] }), { rise: 0.035, fall: 0.07, soft: 1900, wet: 0.28 }),
  trumpet: sampled(alone('trumpet', { wobble: [5.4, 12, 0.3], scoop: [20, 0.04], front: [2500, 0.12, 0.012] }), { rise: 0.02, fall: 0.05, soft: 2200, blooms: 0.07, wet: 0.3 }),
  muted: sampled(alone('muted', { wobble: [5.6, 16, 0.25], scoop: [35, 0.05], body: [[300, 0.8, -8], [1750, 1.6, 7]] }), { rise: 0.02, fall: 0.05, soft: 2800, wet: 0.34 }),
  flugel: sampled(alone('trumpet', { wobble: [5, 13, 0.3], scoop: [20, 0.05], air: [3, 0.8, 0.04] }), { rise: 0.04, fall: 0.08, soft: 700, blooms: 0.1, wet: 0.36 }),
  horn: sampled(alone('horn', { wobble: [4.8, 4, 0.5], scoop: [20, 0.05] }), { rise: 0.06, fall: 0.12, soft: 1500, blooms: 0.12, wet: 0.45 }),
  trombone: sampled(alone('trombone', { wobble: [5, 10, 0.35], scoop: [30, 0.06] }), { rise: 0.035, fall: 0.06, soft: 1500, blooms: 0.09, glide: 0.16, wet: 0.28 }),
  tuba: sampled(alone('tuba', { front: [420, 0.25, 0.02] }), { rise: 0.03, fall: 0.06, soft: 900, blooms: 0.05, wet: 0.2 }),
  fiddle: sampled(alone('violin', { wobble: [5.7, 24, 0.12], scoop: [14, 0.05], strays: 4, air: [7, 0.6, 0.05], front: [2500, 0.3, 0.02], body: WOOD }), { rise: 0.055, fall: 0.09, soft: 2600, glide: 0.12, wet: 0.34 }),
  cello: sampled(alone('cello', { wobble: [5.2, 22, 0.12], scoop: [14, 0.05], strays: 5, air: [10, 0.6, 0.05], front: [1500, 0.25, 0.03] }), { rise: 0.075, fall: 0.13, soft: 1900, glide: 0.14, wet: 0.36 }),
  gamba: sampled(alone('cello', { wobble: [4.8, 5, 0.35], strays: 6, air: [9, 0.6, 0.07], front: [1700, 0.4, 0.03], body: [[90, 0.8, -7], [610, 2, 4], [1500, 1.6, 4]] }), { rise: 0.05, fall: 0.1, soft: 2100, wet: 0.4 }),
  harmonica: sampled(alone('harmonica', { wobble: [5.2, 10, 0.2], strays: 5, scoop: [55, 0.07], air: [3, 0.7, 0.07] }), { rise: 0.045, fall: 0.07, soft: 2600, wet: 0.4 }),

  /* Singing, one at a time */
  hums: sampled(alone(MM, { wobble: [5, 20, 0.2], scoop: [60, 0.1], strays: 6 }), { rise: 0.07, fall: 0.12, wet: 0.5 }),
  oohs: sampled(alone(shaped(0.7, [[430, 190, 1], [960, 220, 0.4], [2800, 480, 0.07]], 0.012), { wobble: [5.3, 26, 0.2], scoop: [40, 0.08], strays: 6, air: [3, 0.8, 0.05] }), { rise: 0.07, fall: 0.14, wet: 0.5 }),
  bah: sampled(alone('choir', { wobble: [5, 22, 0.2], scoop: [90, 0.08], strays: 7, front: [900, 0.3, 0.02] }), { rise: 0.02, fall: 0.1, wet: 0.3 }),

  /* Things with a plug on */
  // A phone can't play the bottom of it, so there's something further up to say it's there.
  sub: sampled((hz) => patched(hz, { waves: [['sine', 0], [[0.2, 0.5, 0.7, 0.6, 0.45, 0.3, 0.18], 0, 0.42]], opens: [5, 10, 6.5], sweep: [0.01, 0.14] }), { rise: 0.006, fall: 0.05, wet: 0.02 }),
  reese: sampled((hz) => patched(hz, { waves: [['saw', -0.13], ['saw', 0.13], ['sine', -12, 0.6]], opens: [2, 5, 3], sweep: [0.12, 0.6], q: 1.4 }), { rise: 0.004, fall: 0.07, wet: 0.06 }),
  rubber: sampled((hz) => patched(hz, { waves: [['saw', 0], ['square', -12, 0.4]], opens: [1.5, 9, 2], sweep: [0.012, 0.16], q: 5, dies: 1.6 }), { rise: 0.003, fall: 0.05, glide: 0.07, wet: 0.06 }),
  acid: sampled((hz) => patched(hz, { waves: [['saw', 0]], opens: [2, 16, 2.4], sweep: [0.006, 0.17], q: 11, dies: 2.2 }), { rise: 0.003, fall: 0.03, glide: 0.06, soft: 5000, wet: 0.1 }),
  pulse: sampled((hz) => patched(hz, { waves: [['square', 0.04], ['square', -0.06, 0.7]], opens: [3, 8, 4], sweep: [0.01, 0.2], wobble: [5.4, 0.06] }), { rise: 0.004, fall: 0.06, glide: 0.05, wet: 0.26 }),
  lead: sampled((hz) => patched(hz, { waves: [['saw', 0.05], ['saw', -0.05], ['square', -12, 0.3]], opens: [3, 9, 6], sweep: [0.03, 0.3], wobble: [5.2, 0.1] }), { rise: 0.004, fall: 0.1, glide: 0.09, wet: 0.34 }),
  sine: sampled((hz) => patched(hz, { waves: [['sine', 0], [[0, 0.02, 1, 0, 0.12], 0, 0.09]], opens: [9, 9, 9], wobble: [5.1, 0.12] }), { rise: 0.02, fall: 0.09, glide: 0.09, wet: 0.42 }),
  blip: sampled((hz) => patched(hz, { waves: [[[1, 0, 0.3, 0, 0.14], 0]], opens: [6, 9, 5], dies: 0.22 }), { rise: 0.002, fall: 0.02, wet: 0.24 }),
  seq: sampled((hz) => patched(hz, { waves: [['saw', 0], ['square', 0.07, 0.6]], opens: [1.6, 7, 1.7], sweep: [0.004, 0.11], q: 3.5, dies: 0.5 }), { rise: 0.002, fall: 0.03, wet: 0.2 }),
  stab: sampled((hz) => patched(hz, { waves: [['saw', -0.11], ['saw', 0.11], ['square', 0, 0.4]], opens: [2.4, 11, 3], sweep: [0.006, 0.22], q: 2, dies: 0.9 }), { rise: 0.003, fall: 0.07, wet: 0.36 }),
  brassy: sampled((hz) => patched(hz, { waves: [['saw', -0.09], ['saw', 0.09], ['saw', -12, 0.3]], opens: [1.4, 6.5, 4], sweep: [0.09, 0.4], q: 1.2 }), { rise: 0.03, fall: 0.14, wet: 0.36 }),
  chimes: sampled((hz) => wired(hz, { pairs: [{ times: 1, by: 3.51, much: 2.1, dulls: 0.9, loud: 1, ring: 3.2 }, { times: 2, by: 1.4, much: 0.5, dulls: 0.3, loud: 0.2, ring: 1.4 }], lower: 0.2 }), { rings: true, wet: 0.45 }),
  crystal: sampled((hz) => wired(hz, { pairs: [{ times: 1, by: 2, much: 0.55, dulls: 0.35, loud: 1, ring: 1.6 }, { times: 4, by: 1.01, much: 0.8, dulls: 0.08, loud: 0.16, ring: 0.5 }], lower: 0.25 }), { rings: true, wet: 0.4 }),
  tines: sampled((hz) => wired(hz, { pairs: [{ times: 1, by: 2, much: 2.4, dulls: 0.1, loud: 1, ring: 0.8 }], lower: 0.35 }), { fall: 0.12, wet: 0.24 }),
  knock: sampled((hz) => wired(hz, { pairs: [{ times: 1, by: 1.41, much: 2.6, dulls: 0.03, loud: 1, ring: 0.3 }], lower: 0.35 }), { rings: true, wet: 0.2 }),
  fmBass: sampled((hz) => wired(hz, { pairs: [{ times: 1, by: 1, much: 2.6, dulls: 0.2, loud: 1, ring: 1.5 }], lower: 0.15 }), { fall: 0.05 }),
  bits: sampled((hz) => crushed(hammered(hz, { hammer: 2600, apart: 0.5, seconds: 1.6 }), 4, 10), { fall: 0.08, wet: 0.18 }),
  bitLute: sampled((hz) => crushed(plucked(hz, { ring: [3, 1], shine: [1.2, 0.4], nail: 6000, at: 0.18, seconds: 1.3 }), 3, 12), { fall: 0.06, wet: 0.2 }),
  backwards: sampled((hz) => reversed(hammered(hz, { hammer: 1700, apart: 0.6, seconds: 1.4 }), 1.2), { rings: true, wet: 0.5 }),
  robots: sampled((hz) => crowd(hz, { shape: AH, each: 1, apart: 14, breath: 0.02 }), { every: 4, rise: 0.012, fall: 0.05, wet: 0.36, rig: (k) => judder(k, k.ctx.currentTime, 3600, 57, 0.35) }),

  /* What the sea's had, and given back */
  // A piano that's been under twice. It's dry now, and it's never been the same.
  sunk: sampled((hz) => hammered(hz, { hammer: 1500, apart: 8, ring: 0.95, thunk: 0.6, body: [[380, 1, 5], [2600, 0.8, -8]] }), { fall: 0.3, soft: 1200, rig: swaying, wet: 0.42 }),
  // Two feet and a pair of bellows with a slow leak.
  harmonium: sampled((hz) => crowd(hz, { shape: (_, n) => [0, 1, 0.66, 0.5, 0.34, 0.28, 0.17, 0.12, 0.08, 0.05][n] ?? 0, each: 1, apart: 6, wobble: [0.8, 4], breath: 0.06, air: 5 }), { every: 4, rise: 0.07, fall: 0.13, soft: 1700, wet: 0.34 }),
  // For wood, and it's bent over somebody's knee.
  saw: sampled(alone(reed(1, 0.04, 0.014), { wobble: [6.1, 32, 0.12], strays: 8, scoop: [45, 0.09], air: [6, 0.7, 0.025] }), { rise: 0.08, fall: 0.3, glide: 0.34, wet: 0.55 }),
  buoy: sampled((hz) => struck(hz, { rings: [[0.5, 0.35, 4.6], [1, 1, 3.6], [1.48, 0.3, 2.2], [2.07, 0.42, 1.5], [2.93, 0.14, 0.8]], lower: 0.3, apart: 2, stick: [1100, 0.16, 0.014], seconds: 3.6 }), { rings: true, soft: 1300, wet: 0.7 }),

  /* Drums */
  thump: drum({ drop: [118, 52, 0.07], skin: [0.34, 1], noise: [[60, 900, 0.03, 0.25]], body: [[90, 1, 3], [1400, 0.8, 2]], seconds: 0.45 }),
  stomp: drum({ drop: [150, 62, 0.05], skin: [0.24, 1], noise: [[80, 1600, 0.05, 0.5], [900, 4000, 0.02, 0.2]], body: [[120, 1.4, 4]], seconds: 0.4 }, { wet: 0.2 }),
  snare: drum({ drop: [240, 180, 0.04], skin: [0.16, 0.55], rings: [[1.6, 0.16, 0.12]], noise: [[1400, 9000, 0.22, 0.8]], body: [[230, 2, 3]], seconds: 0.4 }, { wet: 0.16 }),
  brush: drum({ drop: [210, 170, 0.04], skin: [0.1, 0.22], noise: [[1700, 8200, 0.2, 0.6, 0.012]], seconds: 0.36 }, { wet: 0.14 }),
  swish: drum({ noise: [[1500, 7200, 0.26, 0.6, 0.13]], seconds: 0.5 }, { wet: 0.12 }),
  rim: drum({ drop: [1750, 1700, 0.01], skin: [0.05, 0.5], rings: [[0.47, 0.6, 0.06], [1.6, 0.2, 0.03]], noise: [[2000, 9000, 0.01, 0.3]], seconds: 0.16 }, { wet: 0.2 }),
  tick: drum({ noise: [[7200, 15000, 0.045, 1]], seconds: 0.09 }),
  tss: drum({ noise: [[6400, 15000, 0.34, 0.8, 0.002]], seconds: 0.45 }),
  ride: drum({ drop: [3100, 3100, 0.01], skin: [0.9, 0.07], rings: [[1.34, 0.07, 0.8], [1.79, 0.06, 0.8], [2.41, 0.05, 0.6], [0.71, 0.05, 0.9]], noise: [[5200, 14000, 0.8, 0.26], [6000, 15000, 0.03, 0.5]], seconds: 1.1 }, { wet: 0.2 }),
  crash: drum({ noise: [[3400, 14000, 1.9, 0.6, 0.004], [6000, 15000, 0.3, 0.4]], rings: [[7.7, 0.03, 1.4], [10.4, 0.03, 1.2], [13.9, 0.02, 1]], seconds: 2.2 }, { kinds: 1, wet: 0.3 }),
  shaker: drum({ noise: [[4600, 13000, 0.07, 0.7, 0.024]], seconds: 0.13 }, { wet: 0.1 }),
  tambourine: drum({ rings: [[13, 0.1, 0.18], [17.6, 0.08, 0.15], [22, 0.05, 0.1]], noise: [[6600, 15000, 0.16, 0.6], [2000, 5000, 0.02, 0.2]], seconds: 0.26 }, { wet: 0.18 }),
  clap: drum({ noise: [[850, 5200, 0.012, 0.6], [900, 4800, 0.12, 0.8, 0.02]], body: [[1300, 1.2, 6]], seconds: 0.2 }, { wet: 0.3 }),
  snap: drum({ rings: [[5.2, 0.4, 0.035]], noise: [[1700, 6500, 0.045, 0.8]], body: [[2300, 2, 7]], seconds: 0.1 }, { wet: 0.4 }),
  conga: drum({ drop: [232, 220, 0.03], skin: [0.34, 1], rings: [[1.5, 0.2, 0.12], [2.3, 0.12, 0.07]], noise: [[300, 2600, 0.02, 0.35]], seconds: 0.42 }, { tuned: true, wet: 0.18 }),
  slap: drum({ drop: [300, 260, 0.02], skin: [0.08, 0.5], noise: [[700, 5200, 0.06, 0.8]], body: [[950, 1.5, 6]], seconds: 0.15 }, { wet: 0.2 }),
  frame: drum({ drop: [130, 92, 0.05], skin: [0.6, 1], rings: [[1.6, 0.25, 0.25], [2.14, 0.15, 0.18]], noise: [[90, 1400, 0.04, 0.35]], seconds: 0.75 }, { tuned: false, wet: 0.36 }),
  finger: drum({ drop: [420, 390, 0.02], skin: [0.09, 0.5], rings: [[2.4, 0.2, 0.05]], noise: [[1400, 7000, 0.03, 0.5]], seconds: 0.14 }, { wet: 0.32 }),
  tabor: drum({ drop: [205, 178, 0.03], skin: [0.2, 0.9], noise: [[900, 6000, 0.13, 0.35], [200, 1500, 0.02, 0.4]], body: [[300, 1.4, 3]], seconds: 0.32 }, { wet: 0.3 }),
  war: drum({ drop: [104, 58, 0.09], skin: [1, 1], rings: [[1.7, 0.2, 0.4]], noise: [[60, 700, 0.06, 0.45]], body: [[160, 1, 4]], seconds: 1.15 }, { wet: 0.5 }),
  timpani: drum({ drop: [224, 220, 0.03], skin: [1.3, 0.9], rings: [[1.5, 0.45, 0.8], [1.99, 0.3, 0.55], [2.44, 0.16, 0.35]], noise: [[100, 900, 0.03, 0.3]], seconds: 1.4 }, { kinds: 2, tuned: true, wet: 0.45 }),
  wood: drum({ drop: [905, 880, 0.006], skin: [0.11, 0.9], rings: [[2.7, 0.2, 0.04]], noise: [[1200, 6000, 0.006, 0.4]], seconds: 0.16 }, { tuned: true, wet: 0.28 }),
  claves: drum({ drop: [2450, 2440, 0.01], skin: [0.09, 1], seconds: 0.13 }, { kinds: 1, wet: 0.36 }),
  triangle: drum({ drop: [4100, 4100, 0.01], skin: [1.3, 0.4], rings: [[1.63, 0.3, 1.1], [2.31, 0.24, 0.8], [2.9, 0.12, 0.5]], seconds: 1.5 }, { kinds: 1, wet: 0.36 }),
  zills: drum({ drop: [2900, 2900, 0.01], skin: [0.9, 0.3], rings: [[1.013, 0.3, 0.9], [2.52, 0.2, 0.5], [4.1, 0.1, 0.25]], noise: [[5000, 14000, 0.05, 0.3]], seconds: 1 }, { kinds: 2, wet: 0.4 }),
  box: drum({ drop: [170, 120, 0.04], skin: [0.09, 0.8], noise: [[180, 2400, 0.06, 0.7], [1500, 5000, 0.02, 0.25]], body: [[330, 1.6, 7], [780, 2, 4]], seconds: 0.18 }, { wet: 0.12 }),
  spoons: drum({ rings: [[6.8, 0.4, 0.05], [9.7, 0.3, 0.04], [15.2, 0.2, 0.03]], noise: [[2600, 9000, 0.012, 0.5]], seconds: 0.1 }, { wet: 0.2 }),
  boom: drum({ drop: [96, 44, 0.05], skin: [0.75, 1], noise: [[1200, 5000, 0.006, 0.2]], body: [[70, 1, 2]], seconds: 0.95 }, { kinds: 1 }),
  punch: drum({ drop: [210, 50, 0.045], skin: [0.24, 1], noise: [[1500, 8000, 0.006, 0.45]], seconds: 0.32 }, { kinds: 1 }),
  spark: drum({ drop: [5200, 380, 0.05], skin: [0.07, 0.4], noise: [[2800, 14000, 0.025, 0.6]], seconds: 0.12 }, { wet: 0.2 }),
  chip: drum({ noise: [[8000, 15800, 0.018, 1]], seconds: 0.04 }),
  hush: drum({ noise: [[3000, 11000, 0.12, 0.6, 0.005]], body: [[1800, 1, 5]], seconds: 0.2 }, { wet: 0.4 }),
  servo: drum({ drop: [240, 620, 0.12], skin: [0.16, 0.5], rings: [[3.1, 0.12, 0.1]], noise: [[900, 4000, 0.12, 0.2]], body: [[1300, 2, 7]], seconds: 0.2 }, { wet: 0.2 }),
  coin: drum({ rings: [[9.8, 0.5, 0.2], [14.9, 0.35, 0.14], [22.7, 0.2, 0.08]], noise: [[4000, 14000, 0.008, 0.4]], seconds: 0.28 }, { wet: 0.3 }),
  pen: drum({ noise: [[1800, 7600, 0.05, 0.5, 0.02]], body: [[3200, 2, 6]], seconds: 0.1 }, { wet: 0.08 }),
  tape: drum({ noise: [[1100, 8800, 0.2, 0.7, 0.05]], body: [[2600, 1, 5], [900, 1.5, 4]], seconds: 0.3 }, { wet: 0.12 }),
  clock: drum({ rings: [[6.2, 0.5, 0.035], [11.4, 0.3, 0.02], [1.3, 0.35, 0.05]], noise: [[2500, 9000, 0.004, 0.4]], seconds: 0.09 }, { tuned: true, wet: 0.2 }),
  // In, over some small stones, and out.
  tide: drum({ noise: [[260, 2400, 1.3, 0.55, 0.55], [1500, 7000, 1, 0.34, 0.8]], seconds: 2.4 }, { wet: 0.3 }),
  drip: drum({ drop: [560, 1450, 0.045], skin: [0.06, 0.9], rings: [[1.52, 0.2, 0.04]], noise: [[1800, 7000, 0.006, 0.25]], seconds: 0.16 }, { tuned: true, wet: 0.65 }),
} satisfies Record<string, Instrument>;

export type InstrumentId = keyof typeof ORCHESTRA;

export { chorus, echo, pitch };
