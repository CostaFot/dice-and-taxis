import { type CSSProperties, useEffect, useRef, useState } from 'react';
import type { Light } from '../art/backdrops.tsx';
import { MascotOf } from '../art/companies.tsx';
import { Emblem } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { CITIES } from '../content/cities.ts';
import { COMPANIES, COMPANY_IDS } from '../content/companies.ts';
import { driver } from '../content/drivers.ts';
import { Burst, getReady, setOff, still } from '../fx/Burst.tsx';
import type { Car, Paint } from '../fx/paint.ts';
import { standingAt } from '../game/companies.ts';
import type { CityId, CompanyId, DriverId, Loyalty } from '../game/types.ts';
import type { Unlock } from '../game/unlocked.ts';
import { CROWD, TURNS, unlockCues } from '../sound/cues.ts';
import { play } from '../sound/desk.ts';
import { ARRIVE } from '../sound/effects.ts';
import { Opens } from './Dossier.tsx';
import { FIELD, useStatusBar } from './hooks.ts';
import { Corner, Sheet } from './parts.tsx';
import { game, useStore } from './store.ts';
import { Chosen, ONLY_ONE, Suitors, wantedBy, Welcome } from './Track.tsx';
import { facesOf, FromAfar, localsOf } from './Where.tsx';

/**
 * Whatever's new at the end of a day, and the last thing anybody sees of it. Everything starts face down. A finger turns
 * one over, and if nobody's in a hurry they go by themselves: smallest first, and a city last. They're the size they'll
 * be from the start, so nothing moves when they do.
 */

/** Seconds before they start by themselves, which is also how long they leave it after a finger. */
const PATIENCE = 1.5;
/** Seconds from one to the next, and what's left between them once somebody's asked for the lot. */
const NEXT = 0.5;
const HURRY = 0.13;
/** Seconds before the button counts again, once it does something else. */
const STEADY = 0.45;
/** Seconds before there's another ring. Each of them's a flash, and more than three of those in a second can start a seizure. */
const RINGS = 0.5;
/** Seconds that a city has to itself before anything else as big can go off, for the same reason. */
const SPLASH = 0.8;

const carOf = (id: DriverId): Car => driver(id).car as Car;
/** What it goes off in. Anything that isn't about one driver is the yellow of a cab. */
const colourOf = (unlock: Unlock): Paint => ('met' in unlock ? carOf(unlock.met) : 'known' in unlock ? carOf(unlock.known) : 'cab');

/** A picture of somebody, which opens their dossier like any other. */
const Somebody = ({ id, done = false }: { id: DriverId; done?: boolean }) => (
  <span className={done ? 'met met-known' : 'met'}>
    <Portrait id={id} />
    <Opens id={id} done={done} />
  </span>
);

const Person = ({ id, done }: { id: DriverId; done?: boolean }) => (
  <>
    <Somebody id={id} done={done} />
    <strong style={{ '--letters': driver(id).short.length } as CSSProperties}>{driver(id).short}</strong>
    <span>{done ? 'Full dossier' : 'First ride'}</span>
  </>
);

/** A few of them, one after another. There are too many for all of them to fit. */
const Crowd = ({ drivers, open }: { drivers: readonly DriverId[]; open: boolean }) => (
  <>
    <strong>{drivers.length} more drivers can turn up</strong>
    <span>Here are a few of them.</span>
    <ul style={{ '--across': Math.ceil(Math.min(drivers.length, CROWD) / 2) } as CSSProperties}>
      {drivers.slice(0, CROWD).map((id, i) => (
        <li key={id} style={{ animationDelay: `${TURNS + i * ARRIVE}s` }}>
          <Somebody id={id} />
          {open && <Burst of="arrives" car={carOf(id)} wait={TURNS + i * ARRIVE} />}
        </li>
      ))}
    </ul>
  </>
);

/** The three taxi companies, on the day they say hello. They've been counting since the first one, so somebody might get something already. */
const Trio = ({ loyalty, open }: { loyalty: Loyalty; open: boolean }) => (
  <>
    <strong>Meet the taxi companies</strong>
    <span>Every driver works for one. It hears how they rate you.</span>
    <ul>
      {COMPANY_IDS.map((id, i) => {
        const { short, does } = COMPANIES[id];
        return (
          <li key={id} style={{ animationDelay: `${TURNS + i * ARRIVE}s` }}>
            <MascotOf id={id} mood="good" />
            <b>{short}</b>
            <span>{standingAt(loyalty[id]) > 0 ? does[0]?.short : 'Nothing yet'}</span>
            {open && <Burst of="arrives" wait={TURNS + i * ARRIVE} />}
          </li>
        );
      })}
    </ul>
  </>
);

/** More than one of them likes you best, so it's up to you. */
const Tie = ({ wanted, open }: { wanted: readonly CompanyId[]; open: boolean }) => (
  <>
    <strong>{wantedBy(wanted)}</strong>
    <span>{ONLY_ONE}</span>
    <Suitors wanted={wanted}>{(_, i) => open && <Burst of="arrives" wait={TURNS + i * ARRIVE} />}</Suitors>
  </>
);

const Place = ({ id }: { id: CityId }) => (
  <>
    <FromAfar id={id} />
    <span className="where-says">
      <strong>
        <Emblem id={id} size={24} />
        {CITIES[id].name}
      </strong>
      <span>You can go there now. These two only work there{localsOf(id).length > 2 && ', and so do some others'}.</span>
    </span>
    <span className="where-locals">
      {facesOf(id).map((d) => (
        <Somebody key={d.id} id={d.id} />
      ))}
    </span>
  </>
);

type Size = 'person' | 'note' | 'trio' | 'crowd' | 'place';
const sizeOf = (unlock: Unlock): Size => ('city' in unlock ? 'place' : 'companies' in unlock || 'wanted' in unlock ? 'trio' : 'favourite' in unlock || 'welcome' in unlock ? 'note' : 'drivers' in unlock ? 'crowd' : 'person');
const isBig = (unlock: Unlock): boolean => sizeOf(unlock) !== 'person';
const keyOf = (unlock: Unlock): string => ('city' in unlock ? unlock.city : 'drivers' in unlock ? 'crowd' : 'companies' in unlock ? 'trio' : 'wanted' in unlock || 'favourite' in unlock || 'welcome' in unlock ? 'verdict' : 'met' in unlock ? `met-${unlock.met}` : `known-${unlock.known}`);

function Front({ unlock, open }: { unlock: Unlock; open: boolean }) {
  if ('city' in unlock) return <Place id={unlock.city} />;
  if ('drivers' in unlock) return <Crowd drivers={unlock.drivers} open={open} />;
  if ('companies' in unlock) return <Trio loyalty={unlock.companies} open={open} />;
  if ('favourite' in unlock) return <Chosen id={unlock.favourite} />;
  if ('welcome' in unlock) return <Welcome amount={unlock.welcome} />;
  if ('wanted' in unlock) return <Tie wanted={unlock.wanted} open={open} />;
  return 'met' in unlock ? <Person id={unlock.met} /> : <Person id={unlock.known} done />;
}

/** How many people go next to each other. Four of them are two and two, and any more than three wouldn't have room for a name. */
const acrossFor = (people: number): number => (people <= 2 || people === 4 ? 2 : 3);

/** Something new, or a few things. Their cards share whatever height there is. */
export function Unlocks({ unlocks, light }: { unlocks: readonly Unlock[]; light: Light }) {
  useStatusBar(FIELD[light]);
  const [opened, setOpened] = useState<readonly number[]>(() => (still() ? unlocks.map((_, i) => i) : []));
  const reading = useStore().dossier !== null;
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  /** How long the next one waits before it goes by itself, and when the last big one's finished. */
  const patience = useRef(PATIENCE);
  const finished = useRef(0);
  /** When the button counts again, and when there can be another ring. */
  const steady = useRef(0);
  const ring = useRef(0);
  const [hurrying, setHurrying] = useState(false);
  /** A big one that's been tapped before another one was finished. It goes as soon as that has. */
  const [asked, setAsked] = useState<number | null>(null);
  const next = unlocks.findIndex((_, i) => !opened.includes(i));
  const left = () => Math.max(0, finished.current - performance.now());

  const turn = (i: number, patient: number) => {
    const [unlock, card] = [unlocks[i], cards.current[i]];
    if (!unlock || opened.includes(i)) return;
    if (isBig(unlock)) finished.current = performance.now() + ('drivers' in unlock ? TURNS + Math.min(unlock.drivers.length, CROWD) * ARRIVE : SPLASH) * 1000;
    // Somebody can still turn over a small one while they're waiting for it.
    setAsked((waiting) => (waiting === i ? null : waiting));
    patience.current = patient;
    // The button's about to do something else, and there might be a finger on its way to it.
    if (opened.length + 1 === unlocks.length) steady.current = performance.now() + STEADY * 1000;
    setOpened([...opened, i]);
    play(unlockCues(unlock, opened.length));
    if (!card) return;
    // Only when there are more of them than anybody's phone has room for.
    card.scrollIntoView({ block: 'nearest' });
    const kind = 'city' in unlock ? 'city' : 'unlock';
    if (performance.now() >= ring.current) {
      ring.current = performance.now() + RINGS * 1000;
      setOff(`${kind}Ring`, card, 0, colourOf(unlock));
    }
    setOff(kind, card, 0, colourOf(unlock));
  };

  useEffect(() => {
    getReady(['unlock', 'arrives', 'city'], [...new Set(unlocks.map(colourOf))]);
    if (still()) play([{ play: 'star', n: 2 }]);
  }, []);

  // They wait for anybody who's reading about one of them.
  useEffect(() => {
    if (next < 0 || reading) return;
    const patient = (hurrying ? HURRY : patience.current) * 1000;
    const timer = asked === null ? setTimeout(() => turn(next, NEXT), left() + patient) : setTimeout(() => turn(asked, PATIENCE), left());
    return () => clearTimeout(timer);
  }, [opened, reading, hurrying, asked]);

  const onwards = () => {
    if (performance.now() < steady.current) return;
    if (next < 0 || hurrying) return game.start();
    steady.current = performance.now() + STEADY * 1000;
    setHurrying(true);
  };

  // There's nothing to go on to until they've picked somebody.
  const choosing = next < 0 && unlocks.some((unlock) => 'wanted' in unlock);
  const people = unlocks.filter((unlock) => sizeOf(unlock) === 'person').length;
  const across = acrossFor(people);
  const over = people % across;
  const rows = [...Array<Size>(Math.ceil(people / across)).fill('person'), ...unlocks.map(sizeOf).filter((size) => size !== 'person')];
  return (
    <Sheet name="unlocks" className="sheet-page">
      <Corner />
      <h1>New today</h1>
      <ul
        className="unlocks"
        aria-live="polite"
        style={{ '--people': across, gridTemplateRows: rows.map((size) => `minmax(var(--${size}), var(--${size}-most))`).join(' ') } as CSSProperties}
      >
        {unlocks.map((unlock, i) => {
          const open = opened.includes(i);
          const size = sizeOf(unlock);
          // Whoever's left over goes in the middle.
          const first = size === 'person' && over > 0 && i === people - over ? { gridColumnStart: across - over + 1 } : undefined;
          return (
            <li
              key={keyOf(unlock)}
              className={`unlock unlock-${size} ${open ? 'unlock-open' : i === asked ? 'unlock-asked' : i === next ? 'unlock-next' : ''}`}
              style={first}
              ref={(node) => {
                cards.current[i] = node;
              }}
            >
              <div className="unlock-front">
                <Front unlock={unlock} open={open} />
              </div>
              {!open && (
                <button type="button" className="unlock-back" aria-label="Something new. Turn it over." onClick={() => (isBig(unlock) && left() > 0 ? setAsked(i) : turn(i, PATIENCE))}>
                  ?
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <footer className="actions">
        <button type="button" className="button" disabled={choosing} onClick={onwards}>
          {choosing ? 'Pick a company first' : next < 0 || hurrying ? 'Another day' : unlocks.length - opened.length > 1 ? 'Open them all' : 'Open it'}
        </button>
        <button type="button" className="link center" onClick={game.home}>
          Home screen
        </button>
      </footer>
    </Sheet>
  );
}
