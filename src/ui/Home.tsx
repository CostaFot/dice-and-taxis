import { useMemo, useRef, useState } from 'react';
import { CityMap, routeLine } from '../art/CityMap.tsx';
import { Icon, Picture } from '../art/icons.tsx';
import { INK } from '../art/kit.tsx';
import { Logo } from '../art/Logo.tsx';
import { Portrait } from '../art/portraits.tsx';
import { appointment } from '../content/appointments.ts';
import { DRIVERS, driver } from '../content/drivers.ts';
import { PERK_LIST } from '../content/perks.ts';
import { findRoute, nodeNear } from '../game/city.ts';
import { levelFor, perksOwed, type Save } from '../game/progress.ts';
import { JOURNEYS } from '../game/tuning.ts';
import type { DriverId, Run } from '../game/types.ts';
import { ring } from '../sound/desk.ts';
import { LevelCard, PerkPicker } from './DayOver.tsx';
import { count, money, time } from './format.ts';
import { useShape } from './hooks.ts';
import { Sheet, SoundButton, Speech, Stars, TraitLine } from './parts.tsx';
import { game, useStore } from './store.ts';

const VIEW = { x: 560, y: 540, width: 620 };

/** Loops for the cars on the home screen. They aren't going anywhere either. */
const LOOPS: readonly { driver: DriverId; seconds: number; via: readonly (readonly [number, number])[] }[] = [
  { driver: 'kev', seconds: 15, via: [[300, 300], [740, 330], [700, 800], [300, 760]] },
  { driver: 'doris', seconds: 62, via: [[420, 420], [620, 180], [820, 520], [560, 700]] },
  { driver: 'norman', seconds: 34, via: [[800, 700], [400, 690], [250, 420], [690, 480]] },
  { driver: 'cabby', seconds: 40, via: [[560, 850], [840, 830], [640, 330], [430, 560]] },
];

function Traffic() {
  const paths = useMemo(
    () =>
      LOOPS.map((loop) => {
        const stops = loop.via.map(([x, y]) => nodeNear(x, y));
        const route = stops.flatMap((stop, i) => findRoute(stop, stops[(i + 1) % stops.length] as number).slice(0, -1));
        return { ...loop, d: `${routeLine(route)}z` };
      }),
    [],
  );
  return (
    <g fill="none" stroke={INK} strokeWidth={3.4} strokeLinejoin="round">
      {paths.map(({ driver: id, seconds, d }) => (
        <g key={id}>
          <animateMotion dur={`${seconds}s`} repeatCount="indefinite" rotate="auto" path={d} />
          <rect x={-21} y={-12} width={42} height={24} rx={8} fill={driver(id).car} />
          <path d="M6-10c6 3 6 17 0 20zM-12-9c-3 4-3 14 0 18z" fill="#fff" strokeWidth={2.4} />
          <rect x={-8} y={-4} width={8} height={8} rx={1.5} fill="#FFD02E" strokeWidth={2} />
        </g>
      ))}
    </g>
  );
}

function People({ save }: { save: Save }) {
  const [open, setOpen] = useState<DriverId | null>(null);
  const met = DRIVERS.filter((d) => save.met.includes(d.id));
  const chosen = open && save.met.includes(open) ? driver(open) : null;
  const tap = (id: DriverId) => {
    if (open !== id) ring(id);
    setOpen(open === id ? null : id);
  };
  return (
    <section className="people">
      <h2>
        Drivers you’ve met <span>{met.length} of {DRIVERS.length}</span>
      </h2>
      <div className="people-grid">
        {DRIVERS.map((d) =>
          save.met.includes(d.id) ? (
            <button key={d.id} type="button" aria-pressed={open === d.id} aria-label={d.name} onClick={() => tap(d.id)}>
              <Portrait id={d.id} />
            </button>
          ) : (
            <span key={d.id} className="stranger" aria-hidden="true">
              ?
            </span>
          ),
        )}
      </div>
      {chosen && (
        <article className="person">
          <h3>
            {chosen.name} <Stars n={chosen.stars} />
          </h3>
          <Speech className="speech-plain">{chosen.quote}</Speech>
          {chosen.traits.map((id) => (
            <TraitLine key={id} id={id} />
          ))}
          {save.known.includes(chosen.id) ? <TraitLine id={chosen.hidden} hidden /> : <p className="trait-line">Hiding something. Finish a ride to find out what.</p>}
        </article>
      )}
    </section>
  );
}

function Perks({ save }: { save: Save }) {
  const owned = PERK_LIST.filter((perk) => save.perks[perk.id]);
  if (owned.length === 0) return null;
  return (
    <section>
      <h2>Your perks</h2>
      <ul className="owned">
        {owned.map((perk) => (
          <li key={perk.id}>
            <Picture name={perk.id} size={30} />
            <span>
              <strong>
                {perk.name}
                {perk.ranks > 1 && ` ×${save.perks[perk.id]}`}
              </strong>
              {perk.blurb}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function StartOver({ save }: { save: Save }) {
  const [sure, setSure] = useState(false);
  if (save.days === 0) return null;
  return (
    <p className="small center">
      {count(save.days, 'day')} played, best {save.best} points.{' '}
      {sure ? (
        <>
          Forget all of it? It can’t be undone.{' '}
          <button type="button" className="link link-red" onClick={game.forget}>
            Forget it
          </button>{' '}
          <button type="button" className="link" onClick={() => setSure(false)}>
            Keep it
          </button>
        </>
      ) : (
        <button type="button" className="link" onClick={() => setSure(true)}>
          Start from scratch
        </button>
      )}
    </p>
  );
}

/** Music's a separate matter. Some people have their own. */
function MusicButton() {
  const { on, music } = useStore().sound;
  if (!on) return null;
  return (
    <button type="button" className="mute mute-music" aria-label="Music" aria-pressed={music} onClick={() => game.sound({ music: !music })}>
      <Icon name="music" size={22} />
    </button>
  );
}

/** Fair warning. */
const Loud = () => (
  <span className="where-to-loud">
    <Icon name="sound" size={20} /> with sound
  </span>
);

/** The same button, but nobody on the bus finds out. Only there until they've picked one or the other. */
const Quietly = ({ onClick }: { onClick: () => void }) => (
  <button type="button" className="where-to where-to-quiet" onClick={onClick}>
    <Icon name="mute" size={22} />
    <span>
      <strong>where to?</strong>
      The same, but quiet. For buses.
    </span>
  </button>
);

export function Home({ save, run }: { save: Save; run: Run | null }) {
  const frame = useRef<HTMLDivElement>(null);
  const shape = useShape(frame);
  const owed = perksOwed(save);
  const [picking, setPicking] = useState(false);
  const { on } = useStore().sound;
  if (picking && owed > 0) return <PerkPicker save={save} />;
  // The first tap decides about the sound, because a phone won't let us make any before it.
  const go = (next: () => void, loud = true) => () => {
    if (on === null) game.sound({ on: loud });
    next();
  };
  return (
    <>
      <div className="stage stage-home" ref={frame}>
        <CityMap view={VIEW} shape={shape} light="day" conditions={[]}>
          <Traffic />
        </CityMap>
        <Logo className="logo" />
        <div className="home-corner">
          <MusicButton />
          <SoundButton />
        </div>
      </div>
      <Sheet name="home">
        <div className="scroll">
          {run ? (
            <button type="button" className="where-to where-to-resume" onClick={go(game.resume)}>
              <span>
                <strong>Carry on with today</strong>
                {appointment(run.journey.appointment).title}, {run.index + 1} of {JOURNEYS}. It’s {time(run.clock)} and you’ve got {money(run.money)}.
              </span>
              {on === null ? <Loud /> : <Icon name="next" size={24} />}
            </button>
          ) : (
            <>
              <p className="lead">
                {save.days === 0 ? 'You said yes to five things today. They’re all over the city, and you don’t drive.' : 'You’ve said yes to five more things.'}
              </p>
              <button type="button" className="where-to" onClick={owed > 0 ? () => setPicking(true) : go(game.start)}>
                <Icon name={owed > 0 ? 'plus' : 'search'} size={24} />
                <strong>{owed > 0 ? 'Pick a perk' : 'Where to?'}</strong>
                {on === null && owed === 0 && <Loud />}
              </button>
            </>
          )}
          {on === null && (run || owed === 0) && <Quietly onClick={go(run ? game.resume : game.start, false)} />}
          {save.days > 0 && <LevelCard level={levelFor(save.points)} />}
          <People save={save} />
          <Perks save={save} />
          <StartOver save={save} />
        </div>
      </Sheet>
    </>
  );
}
