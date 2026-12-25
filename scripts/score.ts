import { readLine } from '../src/sound/band.ts';
import { type InstrumentId, ORCHESTRA } from '../src/sound/themes/orchestra.ts';
import { type Arrangement, type Part, readSection, type Theme } from '../src/sound/themes/theme.ts';

/** Looks at the music on paper: whether the bars add up, where the tune is, and who's treading on whom. */
export type Where = 'open' | 'body' | 'close';
export const PLACES: readonly Where[] = ['open', 'body', 'close'];

const midi = (hz: number): number => Math.round(69 + 12 * Math.log2(hz / 440));
const NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
export const named = (note: number): string => `${NAMES[((note % 12) + 12) % 12]}${Math.floor(note / 12) - 1}`;
const isDrum = (by: InstrumentId): boolean => 'drum' in ORCHESTRA[by];

/** Bars that don't add up, and parts that don't fit the others. */
export function slips(music: Arrangement): string[] {
  const wrong: string[] = [];
  for (const place of PLACES) {
    const parts = music[place];
    const lengths = parts.map(({ line }) => readLine(line).steps);
    const longest = Math.max(0, ...lengths);
    parts.forEach(({ by, line }, i) => {
      const long = lengths[i] as number;
      if (long === 0 || longest % long !== 0) wrong.push(`${place}: ${by} is ${long} steps, and that doesn't go into ${longest}`);
      if (!line.includes('|')) return;
      const bars = line.split('|');
      bars.forEach((bar, n) => {
        if (!bar.trim()) return;
        const steps = readLine(bar).steps;
        // The first one can be a pickup.
        if (steps % music.bar !== 0 && !(n === 0 && place === 'open')) wrong.push(`${place}: ${by} bar ${n + 1} is ${steps} steps: ${bar.trim().slice(0, 70)}`);
      });
    });
  }
  return wrong;
}

interface Tone {
  at: number;
  note: number;
}

/** Just the tune in it: the top note of whatever's played. */
const tuneOf = (notes: readonly { at: number; hz: readonly number[] }[]): Tone[] => notes.map(({ at, hz }) => ({ at, note: Math.max(...hz.map(midi)) }));

export interface Found {
  place: Where;
  /** Several of them, when it's passed round. */
  by: string;
  at: number;
  /** Up from how it's written, and how many times as long. */
  up: number;
  times: number;
  /** How much of it's there, 0 to 1. */
  share: number;
}

/** Every place the tune turns up, higher or lower, faster or slower. */
export function hunt(motif: string, music: Arrangement, least = 0.99): Found[] {
  const { notes } = readLine(motif);
  const drums = notes.every(({ hz }) => hz[0] === 220);
  const want = tuneOf(notes);
  const first = want[0] as Tone;
  const found: Found[] = [];
  for (const place of PLACES) {
    const { steps } = readSection(music[place]);
    for (const { by, line } of music[place]) {
      if (!drums && isDrum(by)) continue;
      const read = readLine(line);
      const once = tuneOf(read.notes);
      // It might carry on over the end of its own line.
      const has = read.steps < steps ? [...once, ...once.map(({ at, note }) => ({ at: at + read.steps, note }))] : once;
      once.forEach((start, i) => {
        for (const times of [1, 2, 3, 4, 0.5, 1.5, 2 / 3, 1 / 3, 0.25]) {
          let hits = 0;
          for (const { at, note } of want) {
            const due = start.at + (at - first.at) * times;
            // Threes don't go into fours, so a waltz gets to put a note on whichever step's nearest.
            if (has.slice(i, i + 60).some((it) => Math.abs(it.at - due) < (times % 1 ? 0.51 : 0.01) && (drums || it.note - start.note === note - first.note))) hits += 1;
          }
          const share = hits / want.length;
          if (share >= least) found.push({ place, by, at: start.at, up: start.note - first.note, times, share });
        }
      });
    }
  }
  return found;
}

/** The same, when it's handed from one player to another. Whoever has it can put it in their own octave. */
export function relay(motif: string, music: Arrangement): Found[] {
  const want = tuneOf(readLine(motif).notes);
  const first = want[0] as Tone;
  const same = (a: number, b: number) => (((a - b) % 12) + 12) % 12 === 0;
  const found: Found[] = [];
  for (const place of PLACES) {
    const all = readSection(music[place]).events.filter(({ part }) => !isDrum(part.by)).map(({ at, hz, part }) => ({ at, note: Math.max(...hz.map(midi)), by: part.by }));
    const tried = new Set<string>();
    for (const start of all) {
      for (const times of [1, 2, 0.5, 3]) {
        const key = `${start.at} ${((start.note % 12) + 12) % 12} ${times}`;
        if (tried.has(key)) continue;
        tried.add(key);
        const who = want.map(({ at, note }) => all.find((it) => Math.abs(it.at - start.at - (at - first.at) * times) < 0.01 && same(it.note - start.note, note - first.note))?.by);
        if (who.every(Boolean)) found.push({ place, by: [...new Set(who)].join(' to '), at: start.at, up: start.note - first.note, times, share: 1 });
      }
    }
  }
  return found;
}

/** Which of the opening's parts have the tune. If nobody's got all of it, it's whoever hands it round, and anybody who's going along with them. */
export function carriers(motif: string, music: Arrangement): number[] {
  const { open } = music;
  const { steps } = readSection(open);
  const whole = open.flatMap((part, i) => (hunt(motif, { ...music, open: [part, { by: part.by, line: `.*${steps}`, loud: 0 }], body: [], close: [] }).length > 0 ? [i] : []));
  if (whole.length > 0) return whole;
  const found = relay(motif, { ...music, body: [], close: [] })[0];
  if (!found) return [];
  const want = tuneOf(readLine(motif).notes);
  const due = want.map(({ at, note }) => ({ at: found.at + (at - (want[0] as Tone).at) * found.times, note: ((note % 12) + 12) % 12 }));
  const [from, to] = [due[0] as Tone, due[due.length - 1] as Tone];
  return open.flatMap(({ by, line }, i) => {
    if (isDrum(by)) return [];
    const its = tuneOf(readLine(line).notes).filter(({ at }) => at >= from.at && at <= to.at);
    // It might be a fifth away from the tune all the time, and that's still the tune.
    const apart = its.flatMap(({ at, note }) => due.filter((it) => Math.abs(it.at - at) < 0.01).map((it) => (((note - it.note) % 12) + 12) % 12));
    const along = Math.max(0, ...apart.map((one) => apart.filter((other) => other === one).length));
    return along >= 2 && along / its.length > 0.75 ? [i] : found.by.split(' to ').includes(by) ? [i] : [];
  });
}

/** How many notes in a row two tunes have in common, wherever they start: up by this, down by that, and about as quickly. */
export function alike(one: Theme, two: Theme): number {
  const read = ({ motif, cities }: Theme) => {
    const { step } = (Object.values(cities)[0] as { band: () => Arrangement }).band();
    const tune = tuneOf(readLine(motif).notes);
    return tune.slice(1).map(({ at, note }, i) => ({ up: note - (tune[i] as Tone).note, wait: (at - (tune[i] as Tone).at) * step }));
  };
  const [a, b] = [read(one), read(two)];
  let most = 0;
  a.forEach((_, i) => {
    b.forEach((_, j) => {
      const first = Math.log((a[i] as { wait: number }).wait / (b[j] as { wait: number }).wait);
      let n = 0;
      for (; i + n < a.length && j + n < b.length; n++) {
        const [x, y] = [a[i + n], b[j + n]] as [{ up: number; wait: number }, { up: number; wait: number }];
        // One of them can be faster than the other, as long as it's faster all the way along.
        if (x.up !== y.up || Math.abs(Math.log(x.wait / y.wait) - first) > 0.3) break;
      }
      most = Math.max(most, n);
    });
  });
  return most && most + 1;
}

/** Notes a semitone apart, for longer than anybody could have meant. In a low voice, even a tone's a lot. */
export function clashes(music: Arrangement): { place: Where; at: number; what: string; steps: number }[] {
  const found: { place: Where; at: number; what: string; steps: number }[] = [];
  for (const place of PLACES) {
    const { events } = readSection(music[place]);
    const held = events.filter(({ part }) => !isDrum(part.by)).flatMap(({ at, steps, hz, part, loud }) => hz.map((value) => ({ at, end: at + steps, note: midi(value), by: part.by, loud: loud * part.loud })));
    held.forEach((a, i) => {
      for (const b of held.slice(i + 1)) {
        if (b.at >= a.end) break;
        const gap = Math.abs(a.note - b.note);
        const both = Math.min(a.end, b.end) - b.at;
        const close = gap === 1 || gap === 13 || (gap === 2 && Math.max(a.note, b.note) < 50);
        if (close && a.by !== b.by && both * music.step > 0.42) found.push({ place, at: b.at, what: `${a.by} ${named(a.note)} and ${b.by} ${named(b.note)}`, steps: both });
      }
    });
  }
  return found;
}

/** What's going on, bar by bar: how many are playing and how many notes there are. */
export const crowd = (parts: readonly Part[], bar: number): string =>
  Array.from({ length: Math.ceil(readSection(parts).steps / bar) }, (_, n) => {
    const { events } = readSection(parts);
    const here = events.filter(({ at }) => at >= n * bar && at < (n + 1) * bar);
    return `${new Set(here.map(({ part }) => part)).size}/${here.length}`;
  }).join(' ');

const COLOURS = ['#e4572e', '#17a398', '#4d7ea8', '#f3a712', '#a8327d', '#6b8f28', '#7a5cd6', '#c98bb9', '#2f9e44', '#b5651d', '#0b7285', '#868e96'];

/** The whole thing as a picture: time goes across and pitch goes up, with the drums underneath. */
export function picture({ id, motif }: Theme, city: string, music: Arrangement): string {
  const sections = PLACES.map((place) => ({ place, ...readSection(music[place]) }));
  const total = sections.reduce((sum, { steps }) => sum + steps + music.beat, 0);
  const wide = 1900;
  const scale = (wide - 150) / total;
  const parts = [...new Set(PLACES.flatMap((place) => music[place].map(({ by }) => by)))];
  const drums = parts.filter(isDrum);
  const notes = sections.flatMap(({ events }) => events.filter(({ part }) => !isDrum(part.by)).flatMap(({ hz }) => hz.map(midi)));
  const low = Math.min(...notes) - 1;
  const high = Math.max(...notes) + 1;
  const tall = 9;
  const under = (high - low + 1) * tall + 30;
  const colour = (by: string) => COLOURS[Math.max(0, parts.indexOf(by as InstrumentId)) % COLOURS.length] as string;
  const found = [...hunt(motif, music), ...relay(motif, music)];
  let left = 130;
  const drawn = sections.map(({ place, events, steps }) => {
    const x = (at: number) => left + at * scale;
    const y = (note: number) => 20 + (high - note) * tall;
    const bars = Array.from({ length: Math.floor(steps / music.bar) + 1 }, (_, n) => `<line x1="${x(n * music.bar)}" x2="${x(n * music.bar)}" y1="16" y2="${under + drums.length * 11}" stroke="${n % 4 ? '#ddd' : '#888'}"/>${n % 4 ? '' : `<text x="${x(n * music.bar) + 2}" y="12" font-size="10" fill="#666">${n + 1}</text>`}`).join('');
    const marks = events
      .map(({ at, steps: long, hz, part, loud }) => {
        const fade = Math.min(1, 0.25 + 0.75 * loud * part.loud);
        if (isDrum(part.by)) return `<rect x="${x(at)}" y="${under + drums.indexOf(part.by) * 11}" width="${Math.max(2, scale * 0.8)}" height="8" fill="${colour(part.by)}" opacity="${fade}"/>`;
        return hz.map((value) => `<rect x="${x(at)}" y="${y(midi(value))}" width="${Math.max(2, long * scale - 1)}" height="${tall - 1}" rx="2" fill="${colour(part.by)}" opacity="${fade}"/>`).join('');
      })
      .join('');
    const tunes = found.filter((it) => it.place === place).map((it) => `<rect x="${x(it.at)}" y="${under - 9}" width="${scale * readLine(motif).steps * it.times}" height="5" fill="${colour(it.by)}"/>`).join('');
    const label = `<text x="${left}" y="${under + drums.length * 11 + 14}" font-size="12">${place}</text>`;
    left += (steps + music.beat) * scale;
    return bars + marks + tunes + label;
  });
  const lines = Array.from({ length: high - low + 1 }, (_, i) => (((high - i) % 12) + 12) % 12 === 0 ? `<line x1="130" x2="${wide}" y1="${20 + i * tall + tall}" y2="${20 + i * tall + tall}" stroke="#bbb" stroke-dasharray="3 3"/><text x="108" y="${20 + i * tall + tall}" font-size="10" fill="#666">${named(high - i)}</text>` : '').join('');
  const key = parts.map((by, i) => `<text x="2" y="${30 + i * 14}" font-size="12" fill="${colour(by)}" font-weight="700">${by}</text>`).join('');
  const height = Math.max(under + drums.length * 11 + 24, 40 + parts.length * 14);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${wide}" height="${height}" font-family="sans-serif" style="background:#fff"><text x="2" y="12" font-size="13" font-weight="700">${id} · ${city}</text>${lines}${drawn.join('')}${key}</svg>`;
}
