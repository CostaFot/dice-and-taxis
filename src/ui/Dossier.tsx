import { type CSSProperties, useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '../art/icons.tsx';
import type { Mood } from '../art/kit.tsx';
import { Portrait } from '../art/portraits.tsx';
import { CITIES, OPEN } from '../content/cities.ts';
import { DOSSIERS, type Fact } from '../content/dossiers.ts';
import { driver } from '../content/drivers.ts';
import { PAPER } from '../content/paper.ts';
import { TRAITS } from '../content/traits.ts';
import { hasNews, isOpenBook, outAfter } from '../game/familiar.ts';
import { formsOf } from '../game/powers.ts';
import { citiesWith, type History, historyWith, type Trip } from '../game/progress.ts';
import { FAMILIAR, REVIEW } from '../game/tuning.ts';
import type { Driver, DriverId } from '../game/types.ts';
import { say } from '../sound/desk.ts';
import { CityEmblem } from './CityEmblem.tsx';
import { useFlick } from './hooks.ts';
import { Speech, Stars, TraitLine } from './parts.tsx';
import { SoundTest } from './SoundTest.tsx';
import { game, useStore } from './store.ts';
import { WorksFor } from './WorksFor.tsx';

/**
 * Everything anybody knows about a driver, and a black line through the rest. It opens over
 * whatever's on screen from any picture of them, and shuts again without anything having moved.
 */

interface OpensProps {
  id: DriverId;
  /** Something else that tapping their face does. */
  first?: () => void;
  /** How many of their facts have come out, for a picture that shows it. */
  out?: number;
  /** There's nothing left to find out, so it's a tick and not a folder. Anything they haven't read yet still comes first. */
  done?: boolean;
  /** It's a list of people to choose from, so it says who they've never ridden with. */
  choosing?: boolean;
  /** Everybody else whose dossier you can turn to from this one, and them, in order. */
  among?: readonly DriverId[];
}

/** Goes over a driver's picture and makes it something to tap. Purple when there's something new to read. */
export function Opens({ id, first, out, done = false, choosing = false, among }: OpensProps) {
  const { save, run } = useStore();
  const news = hasNews(save, run, id);
  // On the first day it'd be everybody.
  const stranger = choosing && !news && save.days > 0 && run !== null && !run.met.includes(id);
  const { name, pronouns } = driver(id);
  const so = done ? ', which has everything in it' : out === undefined ? '' : `, with ${out} of ${FAMILIAR.facts.length} things in it`;
  const about = `${so}${news ? '. There’s something new' : stranger ? `. You’ve never ridden with ${pronouns.them}` : ''}`;
  const open = () => {
    first?.();
    game.open(id, among);
  };
  return (
    <button type="button" className="opens" aria-haspopup="dialog" aria-label={`${name}’s dossier${about}`} onClick={open}>
      <span className={news ? 'opens-tab opens-new' : stranger ? 'opens-tab opens-stranger' : done ? 'opens-tab opens-done' : 'opens-tab'}>
        {stranger ? null : <Icon name={done && !news ? 'check' : 'folder'} size={14} />}
      </span>
    </button>
  );
}

/** One thing about them. It's blacked out until it's come out, and the first time anybody looks they see it happen. */
function Entry({ id, fact, out, fresh }: { id: DriverId; fact: Fact; out: boolean; fresh: boolean }) {
  return (
    <li className="entry">
      <h3>
        {fact.title}
        {fresh && <small>New</small>}
      </h3>
      {out ? (
        <>
          <p>
            <span className={fresh ? 'uncovered' : undefined}>{fact.text}</span>
          </p>
          <Speech by={id} says={fact.says} className="speech-plain" />
        </>
      ) : (
        <p role="img" aria-label="Blacked out">
          <span className="covered">{fact.text}</span>
        </p>
      )}
    </li>
  );
}

const how = (spare: number): string => (spare > 0 ? `${spare} min early` : spare < 0 ? `${-spare} min late` : 'seconds to spare');

const Went = ({ name, trip }: { name: string; trip: Trip }) => (
  <div>
    <dt>{name}</dt>
    <dd>
      <strong>{trip.to}</strong> day {trip.day}, {how(trip.spare)}
    </dd>
  </div>
);

/** What's happened between the two of you. All of it really did. */
function Past({ d, history }: { d: Driver; history: History }) {
  const { trips, first, last, review, news } = history;
  return (
    <section>
      <h2>You and {d.short}</h2>
      <div className="past">
        {first && last && (
          <dl>
            <Went name={trips > 1 ? 'First' : 'So far'} trip={first} />
            {trips > 1 && <Went name="Latest" trip={last} />}
          </dl>
        )}
        {review && (
          <div className="past-review">
            <p className="past-rated">
              {d.short} rated you <Stars n={review.stars} of={5} size={16} />
            </p>
            <Speech by={d.id} says={review.text} className="speech-plain" />
          </div>
        )}
        {news && (
          <figure className="cutting">
            <figcaption>
              {PAPER}, day {news.day}
            </figcaption>
            <p>{news.text}</p>
          </figure>
        )}
      </div>
    </section>
  );
}

/** What somebody turns out to be good at. */
function Talent({ d, fresh }: { d: Driver; fresh: boolean }) {
  const talent = DOSSIERS[d.id]?.talent;
  if (!d.talent || !talent) return null;
  const { name, blurb } = TRAITS[d.talent];
  return (
    <section className="talent meter">
      <p className="over">What {d.pronouns.they} can do</p>
      <h2>{name}</h2>
      <p>
        <span className={fresh ? 'uncovered' : undefined}>{talent.text}</span>
      </p>
      <Speech by={d.id} says={talent.says} className="speech-plain" />
      <p className="talent-does">{blurb}</p>
    </section>
  );
}

/** How they feel about you, going by the last thing they said. */
const moodOf = (history: History | undefined): Mood => (!history?.review ? 'calm' : history.review.stars >= REVIEW.happy ? 'good' : 'bad');

/** Pokes before anybody would mind. */
const PATIENCE = 5;

/** Everything there is about one of them. `way` is which way they were turned to, if they were. */
function File({ id, read, way, shut }: { id: DriverId; read: number; way: number; shut: () => void }) {
  const { save, run } = useStore();
  const d = driver(id);
  const file = DOSSIERS[id];
  const history = useMemo(() => historyWith(save, run)[id], [save, run, id]);
  const trips = history?.trips ?? 0;
  const heard = history ? citiesWith(id, history) : [];
  const out = outAfter(id, trips);
  const known = (run ?? save).known.includes(id);
  const city = run?.city ?? 'normal';
  // Whoever's driving looks the way they do right now.
  const { ride } = run ?? {};
  const forms = run && ride?.driver === id ? formsOf(run, ride).map((form) => form.id) : undefined;
  const [pokes, setPokes] = useState(0);
  const lines = [d.quote, ...d.idle];
  const poke = () => {
    say(id, lines[(pokes + 1) % lines.length] as string);
    setPokes(pokes + 1);
  };
  const page = useRef<HTMLDivElement>(null);
  // Whatever's new might be further down.
  useEffect(() => {
    page.current?.querySelector('.uncovered')?.closest('li, section')?.scrollIntoView({ block: 'nearest' });
  }, []);

  return (
    <div ref={page} className={way === 0 ? 'dossier-page' : 'dossier-page dossier-turned'} style={{ '--way': way } as CSSProperties}>
      <header className="dossier-top" style={{ '--car': d.car } as CSSProperties}>
        <button type="button" className="dossier-shut" aria-label="Close" onClick={shut}>
          <span>
            <Icon name="cross" size={20} />
          </span>
        </button>
        <div className="dossier-cities" role="group" aria-label={`Where ${d.short} drives`}>
          {(d.city ? [d.city] : OPEN).map((id) => (
            <CityEmblem key={id} id={id} size={22} says={CITIES[id].name} />
          ))}
        </div>
        <button type="button" className="dossier-face" aria-label={`Poke ${d.short}`} onClick={poke}>
          <Portrait key={pokes} id={id} mood={pokes === 0 ? moodOf(history) : pokes % PATIENCE === 0 ? 'bad' : 'good'} forms={forms} />
        </button>
        <Speech key={pokes} by={id} says={lines[pokes % lines.length] as string} />
      </header>
      <div className="dossier-name meter">
        <h1>{d.name}</h1>
        <p>
          <Stars n={d.stars} of={5} size={14} /> {file?.role}
        </p>
        <WorksFor id={id} />
        <p className="dossier-trips">
          <strong>{trips}</strong> {trips === 1 ? 'journey' : 'journeys'}
        </p>
      </div>
      <div className="scroll">
        <section className="dossier-about">
          {file && <p>{file.about}</p>}
          {d.traits.map((trait) => (
            <TraitLine key={trait} id={trait} city={city} />
          ))}
          {known ? (
            <TraitLine id={d.hidden} city={city} hidden />
          ) : (
            <p className="trait-line">
              <strong className="secret">Hiding something.</strong> Finish a ride with {d.pronouns.them} to find out what.
            </p>
          )}
        </section>
        {out.talent && <Talent d={d} fresh={read < out.all} />}
        {file && (
          <section>
            <h2>On file</h2>
            <ul className="entries">
              {file.facts.map((fact, i) => (
                <Entry key={fact.title} id={id} fact={fact} out={i < out.facts} fresh={i < out.facts && i >= read} />
              ))}
            </ul>
          </section>
        )}
        {heard.length > 0 && <SoundTest d={d} heard={heard} />}
        {history && <Past d={d} history={history} />}
        <p className="small center">
          {isOpenBook(id, trips) ? `That’s everything anybody knows about ${d.short}.` : trips === 0 ? 'The rest only comes out in the car.' : `There’s more to ${d.short} than this.`}
        </p>
      </div>
    </div>
  );
}

interface DossierProps {
  id: DriverId;
  read: number;
  among?: readonly DriverId[];
}

/**
 * One of them, over the top of whatever's there. If it's one of several (issue 42) there's an arrow on each edge, a finger
 * going across does the same, and they're all as tall as each other so that the arrows stay under a thumb.
 */
export function Dossier({ id, read, among = [] }: DossierProps) {
  const [way, setWay] = useState(0);
  const box = useRef<HTMLDialogElement>(null);
  const shut = () => box.current?.close();
  useEffect(() => {
    const dialog = box.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    // Not on the first button, which is the one that shuts it.
    dialog.focus();
  }, []);

  // Somebody with a keyboard might have been on something that's gone.
  useEffect(() => {
    if (!box.current?.contains(document.activeElement)) box.current?.focus();
  }, [id]);

  const several = among.length > 1;
  const turn = (by: -1 | 1) => {
    if (!several) return;
    setWay(by);
    game.open(among[(among.indexOf(id) + by + among.length) % among.length] as DriverId, among);
  };
  const flick = useFlick(turn);

  return (
    <dialog
      ref={box}
      className={several ? 'dossier dossier-among' : 'dossier'}
      tabIndex={-1}
      aria-label={`${driver(id).name}’s dossier`}
      onClose={game.shut}
      // A tap that isn't on anything inside is on what's behind it.
      onClick={(event) => event.target === box.current && shut()}
      // Not over and over for as long as it's held down, which would be a lot of flashing.
      onKeyDown={({ key, repeat }) => (repeat ? undefined : key === 'ArrowLeft' ? turn(-1) : key === 'ArrowRight' ? turn(1) : undefined)}
      {...flick}
    >
      <File key={id} id={id} read={read} way={way} shut={shut} />
      {several && (
        <>
          <button type="button" className="dossier-turn dossier-back" aria-label="The driver before" onClick={() => turn(-1)}>
            <span>
              <Icon name="back" size={20} />
            </span>
          </button>
          <button type="button" className="dossier-turn dossier-next" aria-label="The next driver" onClick={() => turn(1)}>
            <span>
              <Icon name="next" size={20} />
            </span>
          </button>
        </>
      )}
    </dialog>
  );
}
