import { Tester } from './Tester.tsx';
import { useEffect, useState } from 'react';
import { CompanyMark } from '../art/companies.tsx';
import { Icon } from '../art/icons.tsx';
import { Logo } from '../art/Logo.tsx';
import { Portrait } from '../art/portraits.tsx';
import { YourFace } from '../art/You.tsx';
import { appointment } from '../content/appointments.ts';
import { RELEASES, VERSION } from '../content/changes.ts';
import { CITIES } from '../content/cities.ts';
import { COMPANIES } from '../content/companies.ts';
import { DRIVERS, driver } from '../content/drivers.ts';
import { heldBack, PACKED, PACKS, REGULARS } from '../content/packs.ts';
import { introduced } from '../game/companies.ts';
import { isOpenBook, outAfter, tripsSoFar } from '../game/familiar.ts';
import { feelingOf } from '../game/feeling.ts';
import { canBeQuick, citiesFor, journeysOn, onBasics, perksOwed, type Save } from '../game/progress.ts';
import { FAMILIAR, OPENS_AT } from '../game/tuning.ts';
import type { CityId, Driver, DriverId, Run } from '../game/types.ts';
import { bounce } from '../sound/desk.ts';
import { BestDays, BestDaysButton } from './BestDays.tsx';
import { Boot } from './Boot.tsx';
import { CityEmblem } from './CityEmblem.tsx';
import { CityStage } from './CityStage.tsx';
import { LevelCard } from './DayOver.tsx';
import { Companies } from './Companies.tsx';
import { Opens } from './Dossier.tsx';
import { GlowButton, GlowCard } from './Encore.tsx';
import { day, money, time } from './format.ts';
import { useHeadStart } from './headstart.ts';
import { Villains } from './Inspector.tsx';
import { Corner, Pips, Sheet } from './parts.tsx';
import { Passengers } from './Passengers.tsx';
import { Perks } from './Perks.tsx';
import { Photo } from './Photo.tsx';
import { isTaken, SLOTS } from './slots.ts';
import { game, onPage, useStore } from './store.ts';
import { sayToday } from './today.ts';
import { Choosing } from './Track.tsx';

interface ProfileProps {
  save: Save;
  run: Run | null;
  onPhoto: () => void;
  /** Missing until there's somebody to switch from. */
  onSwitch: (() => void) | undefined;
}

/** Who the app thinks you are, and what to press if you aren't. */
function Profile({ save, run, onPhoto, onSwitch }: ProfileProps) {
  // A company that's picked them puts them in its jacket.
  const firm = introduced(save) ? save.favourite : null;
  return (
    <section className="profile">
      <button
        type="button"
        className={firm ? `photo photo-company livery-${firm}` : 'photo'}
        aria-label={firm ? `Change your photo. You’re ${COMPANIES[firm].name}’s favourite` : 'Change your photo'}
        onClick={onPhoto}
      >
        {save.you ? <YourFace you={save.you} crop={firm ? 'suited' : 'face'} wear={run ? feelingOf(run).wear : 0} uniform={firm} /> : <span className="stranger">?</span>}
        {firm && (
          <span className="photo-badge">
            <CompanyMark id={firm} size={19} />
          </span>
        )}
        <Icon name="pencil" size={15} />
      </button>
      <LevelCard save={save}>
        {onSwitch && (
          <p className="not-you">
            Not you?{' '}
            <button type="button" className="link" onClick={onSwitch}>
              Switch passenger
            </button>
          </p>
        )}
      </LevelCard>
    </section>
  );
}

/** How much somebody's let slip. Each step's filled in or it isn't, so nobody has to tell two colours apart. */
const Steps = ({ out }: { out: number }) => (
  <span className="steps" aria-hidden="true">
    {FAMILIAR.facts.map((needed, i) => (
      <i key={needed} className={i < out ? 'step-out' : undefined} />
    ))}
  </span>
);

/** Where somebody you haven't met could be: in one city, in any of them, or nowhere until you've got a bit further. */
type Whereabouts = CityId | 'anywhere' | 'later';
const whereabouts = (d: Driver, save: Save): Whereabouts => (onBasics(save) && heldBack(d) ? 'later' : (d.city ?? 'anywhere'));

function unmet(where: Whereabouts, save: Save): string {
  if (where === 'anywhere') return 'They could turn up in any city.';
  if (where === 'later') return `They could turn up once you’re on level ${OPENS_AT.everyone}.`;
  return `They only work in ${CITIES[where].name}${citiesFor(save).includes(where) ? '' : `, which opens at level ${OPENS_AT.cities[where]}`}.`;
}
const WHEREABOUTS: readonly Whereabouts[] = ['anywhere', 'later', ...(Object.keys(CITIES) as CityId[])];

/** Whether somebody could turn up today, in one of the cities that are open. */
function isAbout(d: Driver, save: Save): boolean {
  const where = whereabouts(d, save);
  return where === 'anywhere' || (where !== 'later' && citiesFor(save).includes(where));
}

const UNRELEASED = 'unreleased';

/** A question mark, which says where they might be found. */
const Unmet = ({ who, save }: { who: Driver; save: Save }) => (
  <span className="unmet">
    <button type="button" className="stranger" aria-label="Somebody you haven’t met" popoverTarget={`unmet-${whereabouts(who, save)}`}>
      ?
    </button>
    {who.city && <CityEmblem id={who.city} size={18} says={CITIES[who.city].name} />}
  </span>
);

function People({ save, run }: { save: Save; run: Run | null }) {
  const trips = (id: DriverId): number => tripsSoFar(save, run, id);
  const met = DRIVERS.filter((d) => save.met.includes(d.id));
  const regulars = REGULARS.map(driver);
  // Everybody who's neither a regular nor in a pack.
  const others = DRIVERS.filter((d) => !PACKED.has(d.id) && !REGULARS.includes(d.id));
  const strangers = others.filter((d) => !save.met.includes(d.id));
  const known = new Set(met.filter(({ id }) => isOpenBook(id, trips(id))).map(({ id }) => id));
  const [open, setOpen] = useState(false);
  // Nobody's got any use for a page of question marks before they've met anybody.
  if (save.days === 0) {
    return (
      <p className="lead">
        There are {DRIVERS.filter((d) => isAbout(d, save)).length} drivers to meet. You only need {journeysOn(save) === 2 ? 'two' : journeysOn(save)}.
      </p>
    );
  }
  const packs = PACKS.map((pack) => ({ ...pack, people: DRIVERS.filter((d) => pack.drivers.includes(d.id)).sort((a, b) => a.stars - b.stars) }));
  // Everybody there's a picture of, in the order they're on the screen, which is the order a dossier's arrows go in.
  const among = [regulars, others, ...packs.map(({ people }) => people)].flatMap((group) => group.filter((d) => save.met.includes(d.id)).map(({ id }) => id));
  const face = ({ id }: Driver) => {
    const { facts } = outAfter(id, trips(id));
    return (
      <span key={id} className={known.has(id) ? 'met met-known' : 'met'}>
        <Portrait id={id} />
        <Steps out={facts} />
        <Opens id={id} out={facts} done={known.has(id)} among={among} />
      </span>
    );
  };
  return (
    <>
      <section className="people pack">
        <h2>
          Regulars
          <span>
            Met {regulars.filter((d) => save.met.includes(d.id)).length} of {regulars.length}
          </span>
        </h2>
        <div className="people-grid">{regulars.map((d) => (save.met.includes(d.id) ? face(d) : <Unmet key={d.id} who={d} save={save} />))}</div>
      </section>
      <section className="people">
        <h2>Drivers</h2>
        <p className="tally">
          <span>
            Met <b>{met.length}</b> of {DRIVERS.length}
          </span>
          <span>
            <span className="opens-tab opens-done">
              <Icon name="check" size={14} />
            </span>
            Know everything about <b>{known.size}</b> of {DRIVERS.length}
          </span>
        </p>
        <div className="people-grid">{others.filter((d) => save.met.includes(d.id)).map(face)}</div>
        {strangers.length > 0 && (
          <button type="button" className="button button-quiet strangers" aria-expanded={open} onClick={() => setOpen(!open)}>
            {strangers.length} you haven’t met
            <Icon name={open ? 'minus' : 'plus'} size={18} />
          </button>
        )}
        {open && (
          <div className="people-grid">
            {strangers.map((d) => (
              <Unmet key={d.id} who={d} save={save} />
            ))}
          </div>
        )}
      </section>
      {packs.map(({ id, name, places, people }) => (
        <section key={id} className="people pack">
          <h2>
            {name}
            {/* Only whoever's been released is counted. */}
            <span>
              Met {people.filter((d) => save.met.includes(d.id)).length} of {people.length}
            </span>
          </h2>
          <div className="people-grid">
            {people.map((d) => (save.met.includes(d.id) ? face(d) : <Unmet key={d.id} who={d} save={save} />))}
            {Array.from({ length: places - people.length }, (_, i) => (
              <button key={i} type="button" className="unreleased" aria-label="To be released" popoverTarget={UNRELEASED}>
                <Icon name="hourglass" size={22} />
              </button>
            ))}
          </div>
        </section>
      ))}
      {WHEREABOUTS.map((where) => (
        <div key={where} id={`unmet-${where}`} className="about" popover="auto">
          <article className="rules-card">
            <h3>Somebody you haven’t met</h3>
            <p>{unmet(where, save)}</p>
          </article>
        </div>
      ))}
      <div id={UNRELEASED} className="about" popover="auto">
        <article className="rules-card">
          <h3>To be released</h3>
          <p>This seat’s saved for a driver who isn’t here yet.</p>
        </article>
      </div>
    </>
  );
}

const LOG = 'change-log';

/** Which version this is, for anybody who's asked, and what's in it. */
const ChangeLog = () => (
  <>
    <button type="button" className="log-open" popoverTarget={LOG} aria-label={`Change log. This is version ${VERSION}.`}>
      <span>
        Change log <b>v{VERSION}</b>
      </span>
    </button>
    <div id={LOG} className="about" popover="auto">
      <article className="log">
        <h2>Change log</h2>
        <ol>
          {RELEASES.map(({ version, date, changes }) => (
            <li key={version}>
              <h3>
                v{version} <small>{day(date)}</small>
              </h3>
              <ul>
                {changes.map(({ says }) => (
                  <li key={says}>{says}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <button type="button" className="button" popoverTarget={LOG} popoverTargetAction="hide">
          Close
        </button>
      </article>
    </div>
  </>
);

/** Fair warning. */
const Loud = () => (
  <span className="where-to-loud">
    <Icon name="sound" size={20} /> with sound
  </span>
);

/** The same button, but nobody on the bus finds out. Only there until they've picked one or the other. */
const Quietly = ({ says, onClick }: { says: string; onClick: () => void }) => (
  <button type="button" className="where-to where-to-quiet" onClick={onClick}>
    <Icon name="mute" size={24} />
    <span>
      <strong>{says}</strong>
      The same, but quiet. For buses.
    </span>
  </button>
);

export function Home({ save, run }: { save: Save; run: Run | null }) {
  useHeadStart();
  const owed = perksOwed(save);
  const [picking, setPicking] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const { on } = useStore().sound;
  /** Having their photo taken, and what they were on their way to do. */
  const [posing, setPosing] = useState<'start' | 'home' | null>(null);
  const [switching, setSwitching] = useState(false);
  // The same order as what's shown, below.
  const away = switching || (picking && owed > 0) || (choosing && save.wanted.length > 0) || posing !== null;
  useEffect(() => {
    if (!away) return;
    return onPage(() => {
      setSwitching(false);
      setPicking(false);
      setChoosing(false);
      setPosing(null);
    });
  }, [away]);
  if (switching) return <Passengers onBack={() => setSwitching(false)} />;
  if (picking && owed > 0) return <Boot save={save} who={save.met.at(-1)} />;
  if (choosing && save.wanted.length > 0) return <Choosing wanted={save.wanted} />;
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
  const today = save.days + 1;
  const tied = save.wanted.length > 0;
  const start = save.you ? game.start : () => setPosing('start');
  // Somebody who's only just got here has nobody to switch to, and nothing to lose.
  const others = SLOTS.some(isTaken);
  // The first tap decides about the sound, because a phone won't let us make any before it.
  const go = (next: () => void, loud = true) => () => {
    if (on === null) game.sound({ on: loud });
    next();
  };
  return (
    <>
      <CityStage city={run?.city}>
        <Logo className="logo" onKnock={bounce} />
        <Corner>
          <GlowButton />
        </Corner>
        <GlowCard />
        <ChangeLog />
      </CityStage>
      <Sheet name="home">
        <div className="scroll">
          <div className="today">
            <h1>Day {today}</h1>
            {(run || !canBeQuick(save)) && <Pips run={run} of={run ? undefined : journeysOn(save)} />}
            {save.days > 0 && <BestDaysButton />}
            <p className="lead">{sayToday(today, run)}</p>
          </div>
          {run ? (
            <button type="button" className="where-to where-to-resume" onClick={go(game.resume)}>
              <span>
                <strong>Carry on with today</strong>
                {appointment(run.journey.appointment).title}. It’s {time(run.clock)} and you’ve got {money(run.money)}.
              </span>
              {on === null ? <Loud /> : <Icon name="next" size={24} />}
            </button>
          ) : (
            <button type="button" className="where-to" onClick={owed > 0 ? () => setPicking(true) : tied ? () => setChoosing(true) : go(start)}>
              {(owed > 0 || tied) && <Icon name="plus" size={24} />}
              <strong>{owed > 0 ? 'Pick a perk' : tied ? 'Pick a company' : `Start day ${today}`}</strong>
              {on === null && owed === 0 && !tied && <Loud />}
            </button>
          )}
          {on === null && (run || (owed === 0 && !tied)) && <Quietly says={run ? 'carry on' : `start day ${today}`} onClick={go(run ? game.resume : start, false)} />}
          <Tester />
          {(save.you || save.days > 0 || others) && <Profile save={save} run={run} onPhoto={() => setPosing('home')} onSwitch={others ? () => setSwitching(true) : undefined} />}
          <Companies save={save} run={run} />
          <People save={save} run={run} />
          {save.days > 0 && <Villains save={save} />}
          <Perks save={save} />
          {save.days > 0 && <BestDays save={save} />}
        </div>
      </Sheet>
    </>
  );
}
