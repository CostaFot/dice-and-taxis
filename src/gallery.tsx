import { createRoot } from 'react-dom/client';
import { type BitId, BITS, draw, STAMP_ROOM } from './art/bits.ts';
import { Face, Portrait } from './art/portraits.tsx';
import { CompanyMark, MascotOf } from './art/companies.tsx';
import { Journalist } from './art/journalists.tsx';
import { Missed, PRESS } from './art/press.tsx';
import { SCENES } from './art/scenes.tsx';
import { backdropOf } from './art/views.ts';
import type { BackdropId, Light } from './art/backdrops.tsx';
import { Windscreen } from './art/Windscreen.tsx';
import { CarMarker, CityMap, Route, viewOf, YouMarker } from './art/CityMap.tsx';
import { Emblem, Picture, type PictureId } from './art/icons.tsx';
import { Logo } from './art/Logo.tsx';
import { cityOf, findRoute, nodeAt } from './game/city.ts';
import { appointment } from './content/appointments.ts';
import { ABILITIES } from './content/abilities.ts';
import { CITIES } from './content/cities.ts';
import { COMPANY_IDS, COMPANIES } from './content/companies.ts';
import { CONDITION_LIST, CONDITIONS } from './content/conditions.ts';
import type { Press, TitleId } from './game/edition.ts';
import { PERKS } from './content/perks.ts';
import { FORMS, MOVES, POWERS } from './content/powers.ts';
import { DRIVERS } from './content/drivers.ts';
import { ENCOUNTERS } from './content/encounters.ts';
import { CHAT } from './content/chat.ts';
import { GOSSIP } from './content/gossip.ts';
import { Air, setOff } from './fx/Burst.tsx';
import { type BurstId, BURSTS } from './fx/bursts.ts';
import { paints } from './fx/paint.ts';
import type { CityId, ConditionId, DriverId, Expression, Feeling, FormId, SceneId, You } from './game/types.ts';
import { LOOKS } from './content/looks.ts';
import { YourFace } from './art/You.tsx';
import { anybody, SOMEBODY } from './game/you.ts';
import { SOUNDS } from './sound/all.ts';
import { test } from './sound/desk.ts';
import { lightFor } from './ui/format.ts';
import { PRESSES } from './content/papers/index.ts';
import { Edition } from './ui/Edition.tsx';
import { FrontPage } from './ui/FrontPage.tsx';
import { Says } from './ui/Ride.tsx';
import { SoundButton } from './ui/parts.tsx';
import { game } from './ui/store.ts';
import { play, STYLES } from '../scripts/bot.ts';
import { plain } from './game/gossip.ts';
import { loadoutFor, newSave } from './game/progress.ts';
import { startRun } from './game/run.ts';
import { keyOf, streetsNow, unkey } from './game/trouble.ts';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800-italic.css';
import '@fontsource/barlow-condensed/900.css';
import '@fontsource/barlow-semi-condensed/500.css';
import '@fontsource/barlow-semi-condensed/700.css';
import '@fontsource-variable/shantell-sans';
import './styles/palette.css';
import './styles/cities.css';
import './styles/art.css';
import './styles/map.css';
import './styles/fx.css';
import './styles/you.css';
import './styles/paper.css';

/** Every drawing and every sound on one page, for checking new ones. Only served by `npm run dev`. */
const query = new URLSearchParams(location.search);
const only = query.get('only');
/** `&who=doris,kev` is only those, on any page that goes through the drivers. */
const who = query.get('who')?.split(',');
const CAST = DRIVERS.filter(({ id }) => !who || who.includes(id));
const light = (query.get('light') ?? 'day') as Light;
/** `rain`, or `market@1` for the second place it can be. */
const active = (query.get('city')?.split(',') ?? []).map((key) => ({ ...unkey(key), left: 1, since: 0 }));
const conditions = active.map(({ id }) => id);
const scenes = (Object.keys(SCENES) as SceneId[]).filter((id) => !query.get('scene') || query.get('scene')?.split(',').includes(id));

/** Everybody who writes for the two papers in each city. */
const TITLES: TitleId[] = ['redLight', 'gildedGazette', 'optimisedTimes', 'nullSignal', 'bentQuill', 'royalChronicle', 'drownedHerald', 'rationalObserver'];

/** Scenes that only happen with one driver. */
const STARS: Partial<Record<SceneId, DriverId>> = { update: 'cabby', soup: 'barry', argument: 'dunmores', race: 'kev', tentacle: 'bernadette', fog: 'vesper', crossing: 'madoria', stopwatch: 'brenda', phones: 'gary', bollard: 'unit404', reboot: 'nyx', daisies: 'hester', giveWay: 'pouncealot', chipVan: 'tattie', greenLights: 'misty', statue: 'mariner', bigSwitch: 'driverGuy', searchParty: 'flockhart', closedStop: 'una', changeForm: 'evelyn', noStopping: 'shoggoth', fieldWork: 'gillworthy', bootKnock: 'morrow', shortWay: 'vellum', moonRope: 'tuesday' };

/** Where it happens. The ones that can happen anywhere go by `stage`. */
const cityOfScene = (id: SceneId): CityId => {
  const stage = (query.get('stage') ?? 'normal') as CityId;
  const own = ENCOUNTERS.flatMap(({ scene, needs: [first] = [], cities, variants = [] }) => [
    ...(scene === id ? [first ? [CONDITIONS[first].city] : cities] : []),
    ...variants.filter((variant) => variant.scene === id).map(({ when }) => (when in CITIES ? [when as CityId] : [CONDITIONS[when as ConditionId].city])),
  ]);
  return own.some((cities) => !cities || cities.includes(stage)) ? stage : (own[0]?.[0] as CityId);
};

/** Every view of every city with nothing in the way. `?only=views&stage=future`. */
function Views() {
  const views: BackdropId[] = ['street', 'old', 'field', 'harbour', 'bridge', 'underpass', 'roundabout'];
  return ((query.get('stage')?.split(',') ?? ['normal', 'future', 'fantasy', 'eldritch']) as CityId[]).map((city) => (
    <div key={city} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 360px)', gap: 8, marginBottom: 24 }}>
      {views.flatMap((id) =>
        (['day', 'dusk', 'night'] as const).map((time) => {
          const Backdrop = backdropOf(city, id);
          return (
            <svg key={`${id} ${time}`} viewBox="0 0 360 236" width={360}>
              <Backdrop light={time} />
            </svg>
          );
        }),
      )}
    </div>
  ));
}

/** Somewhere to go in each city, for a picture with a route in it. */
const TRIPS: Record<CityId, readonly [from: readonly [number, number], to: readonly [number, number], taxi: readonly [number, number]]> = {
  normal: [[420, 420], [740, 850], [300, 300]],
  future: [[125, 610], [790, 420], [30, 800]],
  fantasy: [[420, 600], [846, 740], [310, 452]],
  eldritch: [[352, 600], [700, 1000], [205, 180]],
};

function Maps() {
  const shape = { width: 390, height: 420 };
  const whole = { x: 600, y: 600, width: 1330 };
  const cities = (query.get('stage')?.split(',') ?? ['normal', 'future', 'fantasy', 'eldritch']) as CityId[];
  return cities.map((id) => {
    const [from, to, taxi] = TRIPS[id].map(([x, y]) => cityOf(id).near(x, y)) as [number, number, number];
    const route = findRoute(from, to, streetsNow(active));
    const view = viewOf(route.map(nodeAt), shape);
    const k = view.width / shape.width;
    return (
      <div className="row" key={id}>
        {(['day', 'dusk', 'night'] as const).map((time) => (
          <div key={time} style={{ ...shape }}>
            <CityMap
              city={id}
              view={view}
              shape={shape}
              light={time}
              conditions={active}
              place={{ ...nodeAt(to), name: 'Somewhere' }}
              routes={
                <>
                  <Route route={route} k={k} kind="main" />
                  <Route route={findRoute(taxi, from)} k={k} kind="pickup" />
                </>
              }
            >
              <CarMarker city={id} {...nodeAt(taxi)} k={k} color="#C4F000" angle={30} />
              <YouMarker {...nodeAt(from)} k={k} />
            </CityMap>
          </div>
        ))}
        {(['day', 'dusk', 'night'] as const).map((time) => (
          <div key={time} style={{ width: 900, height: 900 }}>
            <CityMap city={id} view={whole} shape={{ width: 900, height: 900 }} light={time} conditions={active} />
          </div>
        ))}
      </div>
    );
  });
}

/** Everything that can go on, everywhere it can. `?only=events&stage=normal&city=market&light=dusk`. */
function Events() {
  const cities = query.get('stage')?.split(',') ?? ['normal'];
  const shape = { width: 300, height: 250 };
  return CONDITION_LIST.filter(({ city, id }) => cities.includes(city) && (conditions.length === 0 || conditions.includes(id))).map((condition) => (
    <div className="row" key={condition.id} style={{ alignItems: 'end' }}>
      {(condition.sites ?? [undefined]).flatMap((site, i) => {
        const [x, y] = site?.at ?? cityOf(condition.city).plan.home;
        const item = { id: condition.id, ...(site && { site: i }), left: 1, since: 0 };
        return [430, ...(i === 0 ? [1000] : [])].map((width) => (
          <div key={`${keyOf(item)} ${width}`}>
            <small>
              {condition.name}, {site?.place ?? 'everywhere'}
            </small>
            <div style={shape}>
              <CityMap city={condition.city} view={{ x, y, width }} shape={shape} light={light} conditions={[item]} />
            </div>
          </div>
        ));
      })}
    </div>
  ));
}

function Icons() {
  return (
    <>
      <div className="row" style={{ alignItems: 'end' }}>
        {[...Object.keys(CONDITIONS), ...Object.keys(ABILITIES), ...Object.keys(PERKS)].map((id, i) => (
          <div key={`${id}${i}`} style={{ width: 84, textAlign: 'center' }}>
            <Picture name={id as PictureId} size={56} /> <Picture name={id as PictureId} size={22} />
            <br />
            {id}
          </div>
        ))}
      </div>
      {/* The cities, at every size they're used, on anything they could be on. */}
      {['app-day', 'app-dusk', 'app-night'].flatMap((theme) =>
        ['card', 'field'].map((on) => (
          <div key={theme + on} className={`${theme} emblems`} style={{ display: 'inline-flex', gap: 12, alignItems: 'center', padding: 10, background: `var(--${on})` }}>
            {[18, 19, 22, 24, 44].flatMap((size) => (Object.keys(CITIES) as CityId[]).map((id) => <Emblem key={id + size} id={id} size={size} />))}
          </div>
        )),
      )}
      <div style={{ width: 330, marginTop: 20 }}>
        <Logo />
      </div>
    </>
  );
}

/** What's on the doors of each company, and whoever's the face of it, at every size and on every background. `?only=companies`. */
function Companies() {
  return COMPANY_IDS.map((id) => (
    <div key={id}>
      <h2>{COMPANIES[id].name}</h2>
      <div className="row" style={{ alignItems: 'center' }}>
        {[160, 40, 28, 19, 14].map((size) => (
          <CompanyMark key={size} id={id} size={size} />
        ))}
        {(['day', 'dusk', 'night'] as const).map((time) => (
          <div key={time} className={`app-${time} row`} style={{ padding: 12, background: 'var(--field)' }}>
            <div className="row" style={{ padding: 10, background: 'var(--card)', alignItems: 'center' }}>
              {[40, 28, 19].map((size) => (
                <CompanyMark key={size} id={id} size={size} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="row" style={{ alignItems: 'end' }}>
        {[260, 132, 64, 44].flatMap((size) =>
          (['calm', 'good', 'bad'] as const).map((mood) => (
            <div key={`${size} ${mood}`} style={{ width: size }}>
              <MascotOf id={id} mood={mood} />
            </div>
          )),
        )}
      </div>
    </div>
  ));
}

/** A button for everything the game can play. `?only=sounds`. */
function Soundboard() {
  const press = (id: string) => {
    game.sound({ on: true });
    test(id, SOUNDS[id] ?? (() => 0));
  };
  return (
    <div className="row" style={{ gap: 6 }}>
      {Object.keys(SOUNDS).map((id) => (
        <button key={id} type="button" onClick={() => press(id)} style={{ padding: '10px 12px' }}>
          {id}
        </button>
      ))}
    </div>
  );
}

/** The small things that get thrown, big enough to see. */
function Bit({ id }: { id: BitId }) {
  const paint = (canvas: HTMLCanvasElement | null) => {
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const scale = canvas.width / 32 / STAMP_ROOM;
    context.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
    context.clearRect(-32, -32, 64, 64);
    draw(context, id, 'cab', paints(canvas));
  };
  return <canvas ref={paint} width={168} height={168} style={{ width: 84 }} />;
}

/** Press one to set it off. */
function Bursts() {
  return (
    <div style={{ position: 'relative', padding: '0 0 60px' }}>
      <div className="row">
        {(Object.keys(BITS) as BitId[]).map((id) => (
          <div key={id} style={{ textAlign: 'center' }}>
            <Bit id={id} />
            <br />
            {id}
          </div>
        ))}
      </div>
      <div className="row" style={{ margin: '120px 40px', gap: 90 }}>
        {(Object.keys(BURSTS) as BurstId[]).map((id) => (
          <button key={id} type="button" style={{ width: 120, height: 60 }} onClick={(event) => setOff(id, event.currentTarget, 0, '#25B7F2')}>
            {id}
          </button>
        ))}
      </div>
      <Air />
    </div>
  );
}

const FACES: Expression[] = ['fine', 'glad', 'grin', 'sour', 'wary', 'plead', 'cross', 'gasp', 'wince', 'ouch', 'tense', 'panic', 'calm', 'out', 'golden', 'behind', 'look', 'blink', 'wink', 'huh', 'rolls'];

/** Somebody different for each place in a list, and always the same somebody. */
const somebody = (i: number, fixed: Partial<You> = {}): You => ({ ...anybody({ rng: i * 7919 }), ...fixed });

function Player() {
  const Tile = ({ you, size = 104, label, ...feeling }: { you: You; size?: number; label?: string; crop?: 'face' } & Partial<Feeling>) => (
    <div style={{ width: size, textAlign: 'center', fontSize: 12 }}>
      <div style={{ width: size, height: size, borderRadius: size / 5, overflow: 'hidden', background: '#25B7F2' }}>
        <YourFace you={you} {...feeling} />
      </div>
      {label}
    </div>
  );
  const wears = [0, 1, 2, 3, 4] as const;
  return (
    <>
      <h2>A day</h2>
      {[somebody(3, { skin: 'two', beard: 'none' }), somebody(8, { hair: 'curls', skin: 'five', colour: 'black' })].map((you, n) => (
        <div key={n}>
          {([0, 1, 2, 3] as const).map((sweat) => (
            <div key={sweat} className="row" style={{ marginBottom: 8 }}>
              {wears.map((wear) => (
                <Tile key={wear} you={you} wear={wear} sweat={sweat} face={sweat === 3 ? 'panic' : sweat === 2 ? 'tense' : 'fine'} label={`wear ${wear}, sweat ${sweat}`} />
              ))}
              {wears.map((wear) => (
                <Tile key={`s${wear}`} you={you} size={50} crop="face" wear={wear} sweat={sweat} face={sweat === 3 ? 'panic' : sweat === 2 ? 'tense' : 'fine'} />
              ))}
            </div>
          ))}
        </div>
      ))}
      <h2>Faces</h2>
      <div className="row">
        {FACES.map((face, i) => (
          <Tile key={face} you={somebody(i)} face={face} label={face} />
        ))}
        {FACES.map((face, i) => (
          <Tile key={`s${face}`} you={somebody(i)} size={50} crop="face" face={face} />
        ))}
      </div>
      {(Object.keys(LOOKS) as (keyof You)[]).map((part) => (
        <div key={part}>
          <h2>{part}</h2>
          <div className="row">
            {Object.keys(LOOKS[part]).map((id, i) => (
              <Tile key={id} you={{ ...(part === 'hair' ? somebody(i, { beard: 'none', extra: 'none' }) : SOMEBODY), [part]: id }} label={id} />
            ))}
          </div>
        </div>
      ))}
      <h2>Anybody</h2>
      <div className="row">
        {Array.from({ length: 48 }, (_, i) => (
          <Tile key={i} you={somebody(i + 5)} size={80} wear={wears[i % 5]} />
        ))}
      </div>
    </>
  );
}

/** The front page after a day somebody else played. `?only=paper&seed=40,41&style=1&size=375x553`. Styles are the bots', 0 to 4. */
function Papers() {
  const [width, height] = (query.get('size') ?? '390x844').split('x').map(Number);
  const seeds = query.get('seed')?.split(',').map(Number) ?? [1, 2, 3, 4, 5, 6, 7, 8];
  const styles = query.get('style')?.split(',').map(Number) ?? [0];
  return (
    <div className="row">
      {seeds.map((seed, i) => {
        const how = STYLES[styles[i % styles.length] ?? 0];
        const run = startRun({ seed, loadout: loadoutFor(newSave()), ...(conditions.length > 0 && { conditions }) });
        if (how) play(run, how);
        return (
          <div key={seed} className={`app app-${lightFor(run)}`} style={{ width, height }}>
            <main className="phone" style={{ height, borderRadius: 0, boxShadow: 'none' }}>
              <header className="top results-top">
                <strong>Seed {seed}</strong>
                <SoundButton />
              </header>
              <section className="sheet sheet-page sheet-paper">
                <div className="paper-lands">
                  <FrontPage run={run} you={somebody(seed)} number={seed} />
                </div>
                <footer className="actions">
                  <button type="button" className="button">
                    Turn the page
                  </button>
                </footer>
              </section>
            </main>
          </div>
        );
      })}
    </div>
  );
}

/** Everything a driver can turn into. */
const formsFor = (id: DriverId): FormId[] => {
  const { meter, moves } = POWERS[id] ?? { moves: [] };
  const asked = moves.flatMap((move) => MOVES[move].form ?? MOVES[move].boost?.form ?? []);
  return [...(meter?.forms.map(({ form }) => form) ?? []), ...asked];
};

/** The ones who change, in everything they change into: on a card, in a list and in the mirror. `?only=forms`. */
function Changes() {
  return (
    <div className="row">
      {CAST.flatMap(({ id }) =>
        formsFor(id).map((form) => (
          <div key={`${id} ${form}`} style={{ width: 268 }}>
            <div className="row big" style={{ gap: 4, flexWrap: 'nowrap' }}>
              <Portrait id={id} forms={[form]} />
              <Portrait id={id} forms={[form]} mood="good" />
            </div>
            <div className="row small" style={{ gap: 4, alignItems: 'center', flexWrap: 'nowrap' }}>
              <Portrait id={id} forms={[form]} />
              <svg viewBox="-5 22 134 64" width={150} style={{ background: DRIVERS.find((d) => d.id === id)?.car, borderRadius: 18 }}>
                <Face id={id} mood="bad" forms={[form]} />
              </svg>
              {FORMS[form].name}
            </div>
          </div>
        )),
      )}
    </div>
  );
}

/** Everything the drivers say about each other, or to the player, as it looks on the way. `?only=gossip&who=doris,kev&size=360x640&light=night`, or `?only=chat`. */
function Overheard() {
  const width = parseInt(query.get('size') ?? '390', 10);
  const lines =
    only === 'chat'
      ? CHAT.map(({ id, speaker, kind, says }) => ({ id, speaker, kind, says, gossip: undefined }))
      : GOSSIP.map((line) => ({ id: line.id, speaker: line.speaker, kind: line.category, says: plain(line), gossip: line.id }));
  return (
    <div className="row">
      {CAST.map((d) => (
        <div key={d.id} className={`app app-${light}`} style={{ flexShrink: 0, width, height: 'auto' }}>
          <section className="sheet" style={{ gap: 10, maxHeight: 'none' }}>
            {lines.filter(({ speaker }) => speaker === d.id).map(({ id, kind, says, gossip }) => (
              <div key={id} className="driving" title={`${id}, ${kind}`}>
                <Portrait id={d.id} className="portrait-big" />
                <div className="driving-who">
                  <h1>{d.name}</h1>
                </div>
                <Says driver={d.id} says={says} gossip={gossip} />
              </div>
            ))}
          </section>
        </div>
      ))}
    </div>
  );
}

/**
 * Both papers after a day somebody else played, in as many cities as you like.
 * `?only=editions&stage=normal,eldritch&seed=40,41&style=1&size=375x553`. A seed's edition is also how many there've been.
 */
function Editions({ presses }: { presses: readonly (readonly [CityId, Press])[] }) {
  const [width, height] = (query.get('size') ?? '390x844').split('x').map(Number);
  const seeds = query.get('seed')?.split(',').map(Number) ?? [1, 2, 3, 4];
  const styles = query.get('style')?.split(',').map(Number) ?? [0];
  return (
    <div className="row">
      {presses.flatMap(([city, press]) =>
        seeds.map((seed, i) => {
          const how = STYLES[styles[i % styles.length] ?? 0];
          const run = startRun({ seed, city: city, loadout: loadoutFor(newSave()), ...(conditions.length > 0 && { conditions }) });
          if (how) play(run, how);
          run.city = city;
          return (
            <div key={`${city} ${seed}`} className={`app app-${lightFor(run)}`} style={{ width, height }}>
              <main className="phone" style={{ height, borderRadius: 0, boxShadow: 'none' }}>
                <header className="top results-top">
                  <strong>Seed {seed}</strong>
                  <SoundButton />
                </header>
                <section className="sheet sheet-page sheet-edition">
                  <Edition run={run} before={{ ...newSave(), editions: { [city]: seed }, days: seed }} city={city} press={press} number={seed} />
                  <footer className="actions">
                    <button type="button" className="button">
                      Turn the page
                    </button>
                  </footer>
                </section>
              </main>
            </div>
          );
        }),
      )}
    </div>
  );
}

function Gallery({ presses }: { presses: readonly (readonly [CityId, Press])[] }) {
  return (
    <main style={{ font: '14px system-ui', padding: 16, background: '#fff', color: '#240A12' }}>
      <style>{`.portrait{border-radius:14px}
        .row{display:flex;flex-wrap:wrap;gap:12px}.big .portrait{width:132px}.small .portrait{width:52px;border-radius:50%}`}</style>
      {(!only || only === 'portraits') && (
        <>
          <div className="row big">
            {CAST.map((d) => (
              <div key={d.id}>
                <div style={{ display: 'flex', gap: 4 }}>
                  <Portrait id={d.id} />
                  <Portrait id={d.id} mood="good" />
                  <Portrait id={d.id} mood="bad" />
                </div>
                {d.name}
              </div>
            ))}
          </div>
          <div className="row small" style={{ marginTop: 16 }}>
            {CAST.map((d) => (
              <Portrait key={d.id} id={d.id} />
            ))}
          </div>
        </>
      )}
      {(!only || only === 'forms') && <Changes />}
      {(!only || only === 'sounds') && <Soundboard />}
      {(!only || only === 'you') && <Player />}
      {(!only || only === 'icons') && <Icons />}
      {(!only || only === 'companies') && <Companies />}
      {(!only || only === 'journalists') && (
        <div className="row">
          {TITLES.map((id) => (
            <div key={id} className={`rival-${id} rival`} style={{ width: 260 }}>
              <Journalist of={id} />
              {id}
            </div>
          ))}
        </div>
      )}
      {(!only || only === 'map') && <Maps />}
      {only === 'events' && <Events />}
      {only === 'views' && <Views />}
      {(!only || only === 'bursts') && <Bursts />}
      {only === 'paper' && <Papers />}
      {(only === 'gossip' || only === 'chat') && <Overheard />}
      {only === 'editions' && <Editions presses={presses} />}
      {(!only || only === 'press') && (
        <div className="row">
          {Object.keys(PRESS).filter((id) => !query.get('stage') || query.get('stage') === (appointment(id).city ?? 'normal')).map((id) => (
            <div key={id} style={{ width: 360 }}>
              <svg viewBox="0 0 360 236" style={{ display: 'block' }}>
                <Missed id={id} light={light} />
              </svg>
              {id}
            </div>
          ))}
        </div>
      )}
      {(!only || only === 'scenes') && (
        <div className="row">
          {scenes.map((id, i) => {
            const star = STARS[id] ?? (DRIVERS[i % DRIVERS.length]?.id as DriverId);
            return (
              <div key={id} style={{ width: 360 }}>
                <Windscreen scene={id} city={cityOfScene(id)} id={star} mood="calm" light={light} conditions={conditions} meter="ƒ35" roll={null} rolling={false} you={SOMEBODY} />
                {id}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

// The rest of the app's styles would only get in the way of the drawings.
if (only === 'paper' || only === 'editions' || only === 'gossip' || only === 'chat') await import('./styles/app.css');
if (only === 'gossip' || only === 'chat') await import('./styles/dossier.css');
const stages = (query.get('stage')?.split(',') ?? ['normal']) as CityId[];
const presses = only === 'editions' ? await Promise.all(stages.map(async (city) => [city, await PRESSES[city]()] as const)) : [];
createRoot(document.getElementById('root') as HTMLElement).render(<Gallery presses={presses} />);
