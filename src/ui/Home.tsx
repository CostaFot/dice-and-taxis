import { useState } from 'react';
import { Icon, Picture } from '../art/icons.tsx';
import { Logo } from '../art/Logo.tsx';
import { Portrait } from '../art/portraits.tsx';
import { YourFace } from '../art/You.tsx';
import { appointment } from '../content/appointments.ts';
import { DRIVERS, driver } from '../content/drivers.ts';
import { PERK_LIST, perkAt } from '../content/perks.ts';
import { feelingOf } from '../game/feeling.ts';
import { levelFor, perksOwed, type Save } from '../game/progress.ts';
import { JOURNEYS } from '../game/tuning.ts';
import type { DriverId, Run } from '../game/types.ts';
import { ring } from '../sound/desk.ts';
import { Boot } from './Boot.tsx';
import { CityStage } from './CityStage.tsx';
import { LevelCard } from './DayOver.tsx';
import { count, money, time } from './format.ts';
import { Corner, Sheet, Speech, Stars, TraitLine } from './parts.tsx';
import { Photo } from './Photo.tsx';
import { game, useStore } from './store.ts';

/** Who the app thinks you are. */
function Profile({ save, run, onPhoto }: { save: Save; run: Run | null; onPhoto: () => void }) {
  return (
    <section className="profile">
      <button type="button" className="photo" aria-label="Change your photo" onClick={onPhoto}>
        {save.you ? <YourFace you={save.you} crop="face" wear={run ? feelingOf(run).wear : 0} /> : <span className="stranger">?</span>}
        <Icon name="pencil" size={15} />
      </button>
      <LevelCard level={levelFor(save.points)} />
    </section>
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
        {owned.map((perk) => {
          const rank = save.perks[perk.id] ?? 0;
          const { title, blurb } = perkAt(perk, rank);
          return (
            <li key={perk.id}>
              <Picture name={perk.id} size={30} />
              <span>
                <strong>
                  {perk.name}
                  {perk.ranks > 1 && !title && ` ×${rank}`}
                </strong>
                {title && <em>{title}</em>}
                {blurb}
              </span>
            </li>
          );
        })}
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

/** Fair warning. */
const Loud = () => (
  <span className="where-to-loud">
    <Icon name="sound" size={20} /> with sound
  </span>
);

/** The same button, but nobody on the bus finds out. Only there until they've picked one or the other. */
const Quietly = ({ onClick }: { onClick: () => void }) => (
  <button type="button" className="where-to where-to-quiet" onClick={onClick}>
    <Icon name="mute" size={24} />
    <span>
      <strong>where to?</strong>
      The same, but quiet. For buses.
    </span>
  </button>
);

export function Home({ save, run }: { save: Save; run: Run | null }) {
  const owed = perksOwed(save);
  const [picking, setPicking] = useState(false);
  const { on } = useStore().sound;
  /** Having their photo taken, and what they were on their way to do. */
  const [posing, setPosing] = useState<'start' | 'home' | null>(null);
  if (picking && owed > 0) return <Boot save={save} who={save.met.at(-1)} />;
  if (posing) {
    return (
      <Photo
        you={save.you}
        onBack={() => setPosing(null)}
        onDone={(you) => {
          game.pose(you);
          if (posing === 'start') game.start();
          else setPosing(null);
        }}
      />
    );
  }
  const start = save.you ? game.start : () => setPosing('start');
  // The first tap decides about the sound, because a phone won't let us make any before it.
  const go = (next: () => void, loud = true) => () => {
    if (on === null) game.sound({ on: loud });
    next();
  };
  return (
    <>
      <CityStage>
        <Logo className="logo" />
        <Corner />
      </CityStage>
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
              <button type="button" className="where-to" onClick={owed > 0 ? () => setPicking(true) : go(start)}>
                <Icon name={owed > 0 ? 'plus' : 'search'} size={24} />
                <strong>{owed > 0 ? 'Pick a perk' : 'Where to?'}</strong>
                {on === null && owed === 0 && <Loud />}
              </button>
            </>
          )}
          {on === null && (run || owed === 0) && <Quietly onClick={go(run ? game.resume : start, false)} />}
          {(save.you || save.days > 0) && <Profile save={save} run={run} onPhoto={() => setPosing('home')} />}
          <People save={save} />
          <Perks save={save} />
          <StartOver save={save} />
        </div>
      </Sheet>
    </>
  );
}
