import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { hunt, relay } from '../scripts/score.ts';
import { Portrait } from './art/portraits.tsx';
import { DRIVERS } from './content/drivers.ts';
import type { Driver, DriverId } from './game/types.ts';
import { readLine } from './sound/band.ts';
import { place } from './sound/kit.ts';
import { LEVELS } from './sound/levels.ts';
import { play as startRadio } from './sound/music.ts';
import { prepare } from './sound/themes/orchestra.ts';
import { type CityId, type Event, perform, type Place, readSection, type Section, type Theme, wants } from './sound/themes/theme.ts';
import { VOLUMES } from './sound/themes/volumes.ts';
import { RADIO } from './sound/tunes.ts';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800-italic.css';
import '@fontsource/barlow-semi-condensed/500.css';
import '@fontsource/barlow-semi-condensed/700.css';
import './styles/palette.css';
import './styles/art.css';
import './styles/listen.css';

/** Every driver's theme in every city, to listen to and mark. Served by `npm run dev`, and `npm run listen` makes a copy to send somebody. */

const FILES = import.meta.glob<{ theme: Theme }>('./sound/themes/drivers/*.ts', { eager: true });
const order = (id: string) => (DRIVERS.findIndex((it) => it.id === id) + 1 || 999) as number;
const THEMES = Object.values(FILES).map(({ theme }) => theme).sort((a, b) => order(a.id) - order(b.id));
const who = (id: string): Driver | undefined => DRIVERS.find((it) => it.id === id);

type Which = CityId | 'radio';
const CITIES: readonly (readonly [Which, string])[] = [['normal', 'Normal'], ['future', 'Futuristic'], ['fantasy', 'Fantasy'], ['radio', 'Radio']];
const LIGHT: Record<Which, string> = { normal: 'app-day', future: 'app-night', fantasy: 'app-dusk', radio: 'app-day' };

/* Playing */

interface Going {
  id: string;
  which: Which;
  state: 'tuning' | 'riding' | 'arriving' | 'there';
}

/** What's going past: seconds from the start of each bit, and whether it's the tune. */
interface Road {
  step: number;
  bits: Record<Place, { long: number; notes: { at: number; long: number; high: number; tune: boolean; loud: number; drum: boolean }[] }>;
  range: readonly [low: number, high: number];
}

const midi = (hz: number) => 69 + 12 * Math.log2(hz / 440);

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let current: { stop(): void; arrive(): void; where(): { place: Place; at: number } | null } | null = null;

function speaker(): { ctx: AudioContext; master: GainNode } {
  if (!ctx || !master) {
    ctx = new AudioContext({ latencyHint: 'playback' });
    const cap = ctx.createDynamicsCompressor();
    cap.threshold.value = -7;
    cap.ratio.value = 14;
    cap.attack.value = 0.002;
    cap.connect(ctx.destination);
    master = ctx.createGain();
    master.gain.value = 1.5;
    master.connect(cap);
  }
  void ctx.resume();
  return { ctx, master };
}

const fade = (node: GainNode, at: number) => {
  node.gain.cancelScheduledValues(at);
  node.gain.setTargetAtTime(0, at, 0.05);
  setTimeout(() => node.disconnect(), 600);
};

function playTheme(theme: Theme, city: CityId, tell: (state: Going['state'] | null) => void): void {
  current?.stop();
  const desk = speaker();
  const music = theme.cities[city]?.band();
  if (!music) return;
  const out = desk.ctx.createGain();
  out.gain.value = VOLUMES[`${theme.id}/${city}`] ?? 1;
  out.connect(desk.master);
  const jobs = wants(music);
  let playing: ReturnType<typeof perform> | null = null;
  let arrives = 0;
  let timer: ReturnType<typeof setTimeout>;
  let stopped = false;
  tell('tuning');
  const tick = () => {
    if (stopped) return;
    if (jobs.length > 0) {
      const until = performance.now() + 14;
      while (jobs.length > 0 && performance.now() < until) prepare(jobs.shift() as string);
      timer = setTimeout(tick, 0);
      return;
    }
    if (!playing) {
      playing = perform(desk.ctx, out, city, music);
      tell('riding');
    }
    playing.tick(arrives ? Math.max(0, arrives - desk.ctx.currentTime) : undefined);
    if (arrives && desk.ctx.currentTime > arrives + 1.8) {
      stopped = true;
      tell('there');
      return;
    }
    timer = setTimeout(tick, 60);
  };
  tick();
  current = {
    stop() {
      stopped = true;
      clearTimeout(timer);
      fade(out, desk.ctx.currentTime);
      tell(null);
    },
    arrive() {
      if (arrives || !playing) return;
      // The last bit's as long as it's written, near enough, so it needs about that much notice.
      arrives = desk.ctx.currentTime + Math.max(2.4, readSection(music.close).steps * music.step * 0.9);
      tell('arriving');
    },
    where: () => {
      const it = playing?.where();
      return it ? { place: it.place, at: it.step * music.step } : null;
    },
  };
}

function playRadio(id: DriverId, tell: (state: Going['state'] | null) => void): void {
  current?.stop();
  const desk = speaker();
  const out = desk.ctx.createGain();
  // The radio's meant to be a bit quieter than this in the game. Here it's as loud as the themes.
  out.gain.value = (LEVELS[`music/${id}`] ?? 0.2) * 1.41;
  out.connect(desk.master);
  const tune = RADIO[id];
  const began = desk.ctx.currentTime + 0.06;
  const playing = startRadio(place(desk.ctx, out), tune);
  const timer = setInterval(() => playing.tick(1), 60);
  tell('riding');
  const long = Math.max(...tune.parts.map(({ line }) => readLine(line).steps)) * tune.step;
  current = {
    stop() {
      clearInterval(timer);
      fade(out, desk.ctx.currentTime);
      tell(null);
    },
    arrive() {},
    where: () => ({ place: 'body', at: Math.max(0, desk.ctx.currentTime - began) % long }),
  };
}

function roadFor(id: string, which: Which): Road | null {
  const bit = ({ events, steps }: Section, step: number, tuneful: (event: Event) => boolean) => ({
    long: steps * step,
    notes: events.flatMap((event) => event.hz.map((hz) => ({ at: event.at * step, long: event.steps * step, high: midi(hz), tune: tuneful(event), loud: event.part.loud * event.loud, drum: hz === 220 && event.steps === 1 }))),
  });
  const measure = (bits: Road['bits']): Road['range'] => {
    const all = Object.values(bits).flatMap(({ notes }) => notes.filter(({ drum }) => !drum).map(({ high }) => high));
    return [Math.min(...all), Math.max(...all)];
  };
  if (which === 'radio') {
    const tune = RADIO[id as DriverId];
    if (!tune) return null;
    const body = bit(readSection(tune.parts.map(({ line, loud }) => ({ by: 'sine' as const, line, loud }))), tune.step, () => false);
    const bits = { open: { long: 0, notes: [] }, body, close: { long: 0, notes: [] } };
    return { step: tune.step, bits, range: measure(bits) };
  }
  const theme = THEMES.find((it) => it.id === id);
  const music = theme?.cities[which]?.band();
  if (!theme || !music) return null;
  const alone = hunt(theme.motif, music);
  const { notes } = readLine(theme.motif);
  const first = notes[0]?.at ?? 0;
  const said = new Set((alone.length > 0 ? alone : relay(theme.motif, music)).flatMap(({ place: where, by, at, times }) => notes.map((note) => `${where} ${(at + (note.at - first) * times).toFixed(2)} ${alone.length > 0 ? by : ''}`)));
  const made = (where: Place) => bit(readSection(music[where]), music.step, (event) => said.has(`${where} ${event.at.toFixed(2)} ${alone.length > 0 ? event.part.by : ''}`) && event.part.loud > 0.4);
  const bits = { open: made('open'), body: made('body'), close: made('close') };
  return { step: music.step, bits, range: measure(bits) };
}

/** The notes going past, with the tune picked out. */
function Passing({ road }: { road: Road | null }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const it = canvas.current;
    const pen = it?.getContext('2d');
    if (!it || !pen) return;
    let frame = 0;
    const draw = () => {
      frame = requestAnimationFrame(draw);
      const wide = it.clientWidth;
      const tall = it.clientHeight;
      const dots = Math.min(2, devicePixelRatio || 1);
      if (it.width !== wide * dots) {
        it.width = wide * dots;
        it.height = tall * dots;
      }
      pen.setTransform(dots, 0, 0, dots, 0, 0);
      pen.clearRect(0, 0, wide, tall);
      const here = current?.where();
      if (!road || !here) return;
      const head = 62;
      const scale = Math.max(46, wide / 9);
      const [low, high] = road.range;
      const row = (tall - 34) / (high - low + 1);
      // What came before and what comes next, so it doesn't start from nothing.
      const { open, body, close } = road.bits;
      const line: [number, Road['bits'][Place]][] = [[0, road.bits[here.place]]];
      if (here.place !== 'close') line.push([road.bits[here.place].long, body]);
      if (here.place === 'body') line.push([-(here.at < body.long && open.long ? open.long : body.long), open.long ? open : body]);
      void close;
      for (const [from, { notes }] of line) {
        for (const note of notes) {
          const x = head + (from + note.at - here.at) * scale;
          const long = Math.max(3, note.long * scale - 2);
          if (x > wide || x + long < 0) continue;
          const on = x <= head && x + long > head;
          pen.globalAlpha = note.tune ? 1 : Math.min(0.62, 0.16 + note.loud * 0.4) + (on ? 0.25 : 0);
          pen.fillStyle = note.tune ? '#ffd60a' : note.drum ? '#ff7a1a' : '#e0afb9';
          if (note.drum) pen.fillRect(x, tall - 25, 3, 4);
          else {
            pen.beginPath();
            pen.roundRect(x, 6 + (high - note.high) * row, long, Math.max(3, Math.min(8, row * (note.tune ? 1.5 : 0.95))), 2);
            pen.fill();
          }
        }
      }
      pen.globalAlpha = 1;
      pen.fillStyle = '#fff1d9';
      for (let x = -((here.at * scale) % 44); x < wide; x += 44) pen.fillRect(x, tall - 7, 22, 2);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [road]);
  return (
    <div className="passing">
      <canvas ref={canvas} aria-hidden="true" />
      <svg className="little-cab" viewBox="0 0 60 30" aria-hidden="true">
        <path d="M22 5h10v-4h-10z" fill="#fff3d9" stroke="#240a12" strokeWidth="1.6" />
        <path d="M3 22v-7q0-3 4-3h6l6-7h18l8 7 9 2q3 1 3 4v4z" fill="#ffd60a" stroke="#240a12" strokeWidth="2" strokeLinejoin="round" />
        <path d="M17 12l4-5h6v5zM30 7h6l5 5H30z" fill="#cff3ff" stroke="#240a12" strokeWidth="1.4" />
        <circle cx="15" cy="23" r="5" fill="#34131f" stroke="#240a12" strokeWidth="1.6" />
        <circle cx="45" cy="23" r="5" fill="#34131f" stroke="#240a12" strokeWidth="1.6" />
      </svg>
    </div>
  );
}

/* What Costa thinks */

interface Mark {
  verdict?: 'keep' | 'redo' | '';
  note?: string;
}

type Marks = Record<string, Mark>;
const RIDE = 'ride';
const KEY = 'taxi-themes';

interface Snap {
  id: string;
  exists: boolean;
  data(): Record<string, unknown>;
}
interface Db {
  doc(path: string): { set(data: object): Promise<unknown> };
  collection(path: string): { onSnapshot(next: (snap: { docs: Snap[] }) => void, fail?: (error: unknown) => void): () => void };
}
declare global {
  interface Window {
    claude?: { use?(name: string): Promise<unknown> };
  }
}

const kept = (): Marks => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Marks;
  } catch {
    return {};
  }
};

/** Marks are kept on the phone, and with the page as well when it's been published, which is how they get back to whoever's asking. */
function useMarks(): { marks: Marks; put(id: string, mark: Mark): void; shared: boolean } {
  const [marks, setMarks] = useState<Marks>(kept);
  const [db, setDb] = useState<Db | null>(null);
  const waiting = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  useEffect(() => {
    let stop = () => {};
    void window.claude?.use?.('db').then((it) => {
      if (!it) return;
      setDb(it as Db);
      stop = (it as Db).collection('marks').onSnapshot(({ docs }) => {
        setMarks((was) => {
          const next = { ...was };
          for (const doc of docs) if (!waiting.current.has(doc.id)) next[doc.id] = doc.data() as Mark;
          return next;
        });
      });
    });
    return () => stop();
  }, []);
  return {
    marks,
    shared: db !== null,
    put(id, mark) {
      const next = { ...marks[id], ...mark };
      const all = { ...marks, [id]: next };
      setMarks(all);
      try {
        localStorage.setItem(KEY, JSON.stringify(all));
      } catch {
        // Then it's only for now.
      }
      if (!db) return;
      clearTimeout(waiting.current.get(id));
      waiting.current.set(id, setTimeout(() => void db.doc(`marks/${id}`).set({ verdict: next.verdict ?? '', note: next.note ?? '' }).finally(() => waiting.current.delete(id)), 500));
    },
  };
}

const ANSWERS = [
  ['theme', 'Their own theme', 'Their radio while you wait for them, then the theme once you’re in.'],
  ['radio', 'Their radio', 'As it is now. Themes stay in the box.'],
  ['both', 'It depends', 'Say who in the box below.'],
] as const;

function App() {
  const [going, setGoing] = useState<Going | null>(null);
  const [road, setRoad] = useState<Road | null>(null);
  const { marks, put, shared } = useMarks();
  const [copied, setCopied] = useState(false);

  const go = (id: string, which: Which) => {
    if (going?.id === id && going.which === which && going.state !== 'there') {
      current?.stop();
      return;
    }
    const tell = (state: Going['state'] | null) => setGoing(state ? { id, which, state } : null);
    setRoad(roadFor(id, which));
    if (which === 'radio') playRadio(id as DriverId, tell);
    else {
      const theme = THEMES.find((it) => it.id === id);
      if (theme) playTheme(theme, which, tell);
    }
    setGoing({ id, which, state: which === 'radio' ? 'riding' : 'tuning' });
  };

  const theme = going && THEMES.find((it) => it.id === going.id);
  const mark = going ? (marks[`${going.id}-${going.which}`] ?? {}) : {};
  const set = (value: Mark) => going && put(`${going.id}-${going.which}`, value);
  const said = Object.entries(marks).filter(([, it]) => it.verdict || it.note);
  const list = said.map(([id, it]) => `${id === RIDE ? 'In the ride' : id.replace('-', ', ')}: ${[it.verdict, it.note].filter(Boolean).join('. ')}`).join('\n');

  return (
    <main className={going ? LIGHT[going.which] : 'app-day'}>
      <header>
        <h1>Theme music</h1>
        <p>Every driver has one tune, and every city has its own band to play it. {THEMES.length} drivers so far. Tap a city to set off.</p>
      </header>

      <section className="stage" aria-live="polite">
        {going && theme ? (
          <>
            <div className="on">
              <Face id={going.id} />
              <div>
                <h2>{who(going.id)?.name ?? going.id}</h2>
                <p>{going.which === 'radio' ? 'What’s on the radio in their car now.' : theme.cities[going.which]?.how}</p>
              </div>
            </div>
            <Passing road={road} />
            <div className="row">
              {going.which !== 'radio' && going.state !== 'there' && (
                <button type="button" className="press" disabled={going.state !== 'riding'} onClick={() => current?.arrive()}>
                  {going.state === 'tuning' ? 'Tuning up…' : going.state === 'arriving' ? 'Nearly there…' : 'Arrive'}
                </button>
              )}
              {going.state === 'there' ? (
                <button type="button" className="press" onClick={() => go(going.id, going.which)}>Go again</button>
              ) : (
                <button type="button" onClick={() => current?.stop()}>Stop</button>
              )}
              {going.which !== 'radio' && (
                <>
                  <button type="button" aria-pressed={mark.verdict === 'keep'} onClick={() => set({ verdict: mark.verdict === 'keep' ? '' : 'keep' })}>Keep it</button>
                  <button type="button" aria-pressed={mark.verdict === 'redo'} onClick={() => set({ verdict: mark.verdict === 'redo' ? '' : 'redo' })}>Do it again</button>
                </>
              )}
            </div>
            {going.which !== 'radio' && (mark.verdict || mark.note) && <input id="note" aria-label="What’s wrong with it, or right with it" placeholder="What’s wrong with it, or right with it" value={mark.note ?? ''} onChange={({ target }) => set({ note: target.value })} />}
          </>
        ) : (
          <p className="quiet">Nothing’s playing. The yellow notes are the driver’s tune. Everything else is the band.</p>
        )}
      </section>

      <ul className="drivers">
        {THEMES.map((it) => (
          <li key={it.id} style={{ '--car': who(it.id)?.car ?? '#f0ae00' } as CSSProperties}>
            <div className="on">
              <Face id={it.id} />
              <div>
                <h2>{who(it.id)?.name ?? it.id}</h2>
                <p>{it.idea}</p>
              </div>
            </div>
            <div className="cities">
              {CITIES.filter(([which]) => (which === 'radio' ? RADIO[it.id as DriverId] : it.cities[which])).map(([which, name]) => {
                const verdict = marks[`${it.id}-${which}`]?.verdict;
                return (
                  <button key={which} type="button" className={`city city-${which}`} aria-pressed={going?.id === it.id && going.which === which} onClick={() => go(it.id, which)}>
                    {name}
                    {verdict && <i>{verdict === 'keep' ? 'Keep' : 'Again'}</i>}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ul>

      <section className="ask">
        <h2>During the ride, which would you rather hear?</h2>
        <div className="answers">
          {ANSWERS.map(([id, title, what]) => (
            <button key={id} type="button" aria-pressed={marks[RIDE]?.verdict === (id as string)} onClick={() => put(RIDE, { verdict: id as Mark['verdict'] })}>
              <b>{title}</b>
              <span>{what}</span>
            </button>
          ))}
        </div>
        <input id="ride-note" aria-label="Anything else about the ride" placeholder="Anything else" value={marks[RIDE]?.note ?? ''} onChange={({ target }) => put(RIDE, { note: target.value })} />
      </section>

      <footer>
        <p>{said.length === 0 ? 'Nothing marked yet.' : `${said.length} marked.`} {shared ? 'Marks are saved with the page, so there’s nothing to send.' : 'Marks are saved on this device.'}</p>
        {said.length > 0 && (
          <button type="button" onClick={() => void navigator.clipboard.writeText(list).then(() => setCopied(true)).catch(() => setCopied(false))}>{copied ? 'Copied' : 'Copy them'}</button>
        )}
      </footer>
    </main>
  );
}

const Face = ({ id }: { id: string }) => <span className="face">{who(id) ? <Portrait id={id as DriverId} /> : id.slice(0, 1).toUpperCase()}</span>;

createRoot(document.getElementById('root') as HTMLElement).render(<App />);
