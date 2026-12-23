import { useState } from 'react';
import { Icon, Picture } from '../art/icons.tsx';
import { Logo } from '../art/Logo.tsx';
import { Portrait } from '../art/portraits.tsx';
import { appointment } from '../content/appointments.ts';
import { DRIVERS, driver } from '../content/drivers.ts';
import { PERK_LIST } from '../content/perks.ts';
import { levelFor, perksOwed, type Save } from '../game/progress.ts';
import { JOURNEYS } from '../game/tuning.ts';
import type { DriverId, Run } from '../game/types.ts';
import { ring } from '../sound/desk.ts';
import { CityStage } from './CityStage.tsx';
import { LevelCard, PerkPicker } from './DayOver.tsx';
import { count, money, time } from './format.ts';
import { Corner, Sheet, Speech, Stars, TraitLine } from './parts.tsx';
import { game, useStore } from './store.ts';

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
  if (picking && owed > 0) return <PerkPicker save={save} />;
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
