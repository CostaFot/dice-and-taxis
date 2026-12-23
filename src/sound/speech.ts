import { hiss, type Kit, mouth, type Points, up, type Vowel, type Wave } from './kit.ts';

/**
 * Nobody says any actual words. They mumble the line that's on the screen, letter by letter, in
 * about the right order and about the right tune, which turns out to be most of talking.
 */
export interface Voice {
  /** Pitch, and how far it wanders either side, in semitones. */
  hz: number;
  range: number;
  /** 1 is ordinary. */
  speed: number;
  /** 1 is a man. Smaller throats are higher and quicker. */
  size?: number;
  /** 1 is a whisper. */
  breath?: number;
  /** How unsteady it is, in semitones. */
  shake?: number;
  wave?: Wave;
  wobble?: readonly [hz: number, semitones: number];
  /** Picks notes instead of sliding between them. */
  robot?: boolean;
  /** What it comes out of, if it isn't just a face. */
  via?: (k: Kit, t: number, seconds: number) => AudioNode;
  loud?: number;
}

/** One noise a mouth makes. `hiss` is where the air is, for the ones that are mostly air. */
export interface Phone {
  long: number;
  shape?: Vowel;
  loud: number;
  hiss?: readonly [hz: number, loud: number];
  /** The start of a word that matters. */
  stress?: boolean;
  /** Not a noise at all. How the bit before it ended: `?` goes up. */
  stop?: string;
}

const vowel = (shape: Vowel, long = 0.085): Phone => ({ shape, long, loud: 1 });
const hum = (shape: Vowel, long = 0.055): Phone => ({ shape, long, loud: 0.55 });
const air = (hz: number, loud: number, long = 0.07): Phone => ({ long, loud: 0, hiss: [hz, loud] });
/** Shut, then a pop. */
const pop = (hz: number, loud: number): Phone[] => [{ long: 0.032, loud: 0 }, { long: 0.018, loud: 0.1, hiss: [hz, loud] }];

/** English, more or less. Longest first. */
const SOUNDS: readonly (readonly [letters: string, phones: readonly Phone[]])[] = [
  ['igh', [vowel('a'), vowel('i', 0.06)]],
  ['tch', [...pop(3200, 0.5), air(2900, 0.5, 0.05)]],
  ['ee', [vowel('i', 0.12)]],
  ['ea', [vowel('i', 0.11)]],
  ['oo', [vowel('u', 0.12)]],
  ['ou', [vowel('a', 0.07), vowel('u', 0.06)]],
  ['ow', [vowel('a', 0.07), vowel('u', 0.06)]],
  ['oa', [vowel('o', 0.12)]],
  ['oi', [vowel('o', 0.07), vowel('i', 0.06)]],
  ['oy', [vowel('o', 0.07), vowel('i', 0.06)]],
  ['ai', [vowel('e', 0.07), vowel('i', 0.05)]],
  ['ay', [vowel('e', 0.07), vowel('i', 0.05)]],
  ['ar', [vowel('a', 0.13)]],
  ['er', [vowel('er', 0.09)]],
  ['or', [vowel('o', 0.12)]],
  ['th', [air(5200, 0.16, 0.05)]],
  ['sh', [air(2900, 0.5)]],
  ['ch', [...pop(3200, 0.5), air(2900, 0.5, 0.05)]],
  ['ph', [air(4500, 0.2)]],
  ['ng', [hum('m', 0.07)]],
  ['ck', pop(1900, 0.5)],
  ['qu', [...pop(1900, 0.45), hum('u', 0.04)]],
  ['a', [vowel('a')]],
  ['e', [vowel('e')]],
  ['i', [vowel('i', 0.075)]],
  ['o', [vowel('o')]],
  ['u', [vowel('er')]],
  ['y', [vowel('i', 0.075)]],
  ['m', [hum('m', 0.065)]],
  ['n', [hum('m')]],
  ['l', [hum('l')]],
  ['r', [hum('r')]],
  ['w', [hum('u', 0.045)]],
  ['h', [{ long: 0.045, shape: 'er', loud: 0.08, hiss: [1500, 0.22] }]],
  ['s', [air(6200, 0.5)]],
  ['z', [{ long: 0.06, shape: 'i', loud: 0.25, hiss: [5600, 0.32] }]],
  ['x', [...pop(1900, 0.4), air(6200, 0.45, 0.05)]],
  ['f', [air(4500, 0.2)]],
  ['v', [{ long: 0.05, shape: 'er', loud: 0.35, hiss: [4200, 0.12] }]],
  ['j', [...pop(2600, 0.4), { long: 0.04, shape: 'i', loud: 0.25, hiss: [2700, 0.3] }]],
  ['p', pop(900, 0.45)],
  ['b', pop(700, 0.3)],
  ['t', pop(4200, 0.5)],
  ['d', pop(3400, 0.35)],
  ['k', pop(1900, 0.5)],
  ['c', pop(1900, 0.5)],
  ['g', pop(1500, 0.35)],
];

/** What a line would sound like if you could hear it through a wall. */
export function phones(line: string): Phone[] {
  const out: Phone[] = [];
  const words = line.toLowerCase().replaceAll('’', '').match(/[a-z]+|\d+|[.,?!…]/g) ?? [];
  for (const word of words) {
    if (/^[.,?!…]$/.test(word)) {
      const last = out[out.length - 1];
      if (last && !last.stop) out.push({ long: word === ',' ? 0.1 : 0.16, loud: 0, stop: word });
      continue;
    }
    // Numbers are said one digit at a time, as something with a vowel in.
    let rest = word.replace(/\d/g, (digit) => ['ero', 'un', 'too', 'ree', 'for', 'fiv', 'sik', 'sen', 'ayt', 'nin'][Number(digit)] ?? '');
    if (rest.length > 3) rest = rest.replace(/e$/, '');
    let stress = word.length > 3;
    while (rest) {
      const [letters, said] = SOUNDS.find(([start]) => rest.startsWith(start)) ?? [rest.charAt(0), []];
      for (const phone of said) {
        const loudest = phone.loud === 1 && stress;
        out.push(loudest ? { ...phone, long: phone.long * 1.25, stress: true } : phone);
        if (loudest) stress = false;
      }
      // Double letters are only said once.
      rest = rest.slice(letters.length).replace(new RegExp(`^${letters.charAt(letters.length - 1)}(?![aeiou])`), '');
    }
  }
  return out;
}

/** The longest anybody gets, in seconds. The rest is on the screen. */
const ENOUGH = 2.7;

/** Says it. Hands back how long it took. */
export function speak(k: Kit, t: number, line: string, voice: Voice): number {
  const { hz, range, speed, robot, loud = 1, via, wobble, ...throat } = voice;
  let said = phones(line);
  if (said.length === 0) return 0;
  const total = said.reduce((sum, phone) => sum + phone.long, 0) / speed;
  // In a hurry, up to a point. After that they're cut off at a breath.
  const rate = speed * Math.min(1.3, Math.max(1, total / ENOUGH));
  let sum = 0;
  const cut = said.findIndex((phone) => (sum += phone.long / rate) > ENOUGH && phone.stop);
  if (cut > 0) said = said.slice(0, cut);

  const vol: [number, number][] = [[0.004, 0.02]];
  const says: [number, Vowel][] = [];
  const pitch: [number, number][] = [];
  const noise: [number, number][] = [[0.004, 0.001]];
  const where: [number, number][] = [];
  const ends = said.map((phone, i) => (phone.stop || i === said.length - 1 ? i : -1)).filter((i) => i >= 0);
  let at = 0.01;
  let from = 0;
  said.forEach((phone, i) => {
    const long = phone.long / rate;
    const end = ends.find((n) => n >= i) ?? said.length - 1;
    if (i > 0 && said[i - 1]?.stop) from = i;
    const through = (i - from) / Math.max(1, end - from);
    const slide = Math.min(0.022, long * 0.4);
    if (phone.shape) {
      says.push([at + slide, phone.shape], [at + long, phone.shape]);
      // Starts high, comes down, and the last word says whether it was a question.
      let tune = range * (0.55 - through * 1.1) + (phone.stress ? range * 0.5 : 0) + (Math.random() - 0.5) * range * 0.5;
      if (said[end]?.stop === '?' && through > 0.7) tune = range * (through - 0.45) * 2.2;
      if (robot) tune = [0, 0, 3, 5, 7, -2][Math.floor(Math.random() * 6)] ?? 0;
      const note = up(hz, tune);
      if (robot) pitch.push([at, note], [at + long * 0.97, note]);
      else if (phone.loud === 1) pitch.push([at + long * 0.4, note]);
    }
    vol.push([at + slide, Math.max(0.001, phone.loud * (phone.stress ? 1.15 : 0.9))], [at + long, Math.max(0.001, phone.loud * 0.85)]);
    const [centre, puff] = phone.hiss ?? [3000, 0.001];
    where.push([at + 0.002, centre], [at + long, centre]);
    noise.push([at + Math.min(0.008, long * 0.3), puff], [at + long, phone.hiss ? puff * 0.6 : 0.001]);
    at += long;
  });
  vol.push([at + 0.05, 0]);
  noise.push([at + 0.03, 0]);
  if (says.length === 0) says.push([0, 'er']);
  if (pitch.length === 0) pitch.push([0, hz]);
  const seconds = at + 0.05;
  const out = via?.(k, t, seconds) ?? k.out;
  const scaled = (points: [number, number][], by: number): Points => points.map(([when, value]) => [when, value * by]);
  mouth(k, t, { ...throat, wobble, hz: [[0, pitch[0]?.[1] ?? hz], ...pitch], says, vol: scaled(vol, loud), to: out });
  hiss(k, t, { vol: scaled(noise, loud * 0.8), pass: [['bandpass', where, 1.3]], to: out });
  return seconds;
}
