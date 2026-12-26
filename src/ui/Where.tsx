import { type CSSProperties, useRef, useState } from 'react';
import { CityMap } from '../art/CityMap.tsx';
import { Emblem, Icon, Picture } from '../art/icons.tsx';
import { Notice } from '../art/inspector.tsx';
import { INK } from '../art/kit.tsx';
import { LANDMARKS } from '../art/landmarks.tsx';
import { Portrait } from '../art/portraits.tsx';
import { CITIES, DIFFICULTY, OPEN } from '../content/cities.ts';
import { CONDITIONS } from '../content/conditions.ts';
import { DRIVERS } from '../content/drivers.ts';
import { promisedIn } from '../game/track.ts';
import { canBeQuick, isQuick, scoresOf } from '../game/progress.ts';
import { OPENS_AT } from '../game/tuning.ts';
import type { CityId, ConditionId } from '../game/types.ts';
import { STRIP, useShape, useStatusBar } from './hooks.ts';
import { markFor } from './Inspector.tsx';
import { Lengths } from './Lengths.tsx';
import { Sheet, Stars } from './parts.tsx';
import { ShortDay } from './ShortDay.tsx';
import { game, isBack, marked, open, useStore } from './store.ts';

/** Far enough out to see how the roads go, and for the map to leave its names off. */
const SCALE = 0.34;
/** The skyline's own size. Whatever it's on shows as much of it as there's room for. */
const SKYLINE = { width: 300, height: 92 };

/** Who only drives here. */
export const localsOf = (id: CityId) => DRIVERS.filter(({ city }) => city === id);
/** The first two are the city's faces. If there are any more, you find that out when you get there. */
export const facesOf = (id: CityId) => localsOf(id).slice(0, 2);

/** What stands along the front of a city, all in one colour. */
const Skyline = ({ id }: { id: CityId }) => (
  <svg className={`where-skyline map-${id} map-day`} viewBox={`0 0 ${SKYLINE.width} ${SKYLINE.height}`} aria-hidden="true">
    <filter id={`shade-${id}`}>
      <feFlood floodColor={INK} />
      <feComposite in2="SourceAlpha" operator="in" />
    </filter>
    <g filter={`url(#shade-${id})`}>
      {CITIES[id].skyline.map(([landmark, at, size = 1]) => {
        const Drawing = LANDMARKS[landmark];
        return (
          <g key={landmark} transform={`translate(${at} ${SKYLINE.height}) scale(${size})`}>
            <Drawing />
          </g>
        );
      })}
    </g>
  </svg>
);

/** What you'd see of a city from a long way up, which is how it looks on anything that's about the whole of it. */
export function FromAfar({ id }: { id: CityId }) {
  const frame = useRef<HTMLSpanElement>(null);
  const shape = useShape(frame);
  const { middle: [x, y] } = CITIES[id];
  return (
    <span className="where-map" ref={frame}>
      <CityMap city={id} view={{ x, y, width: shape.width / SCALE }} shape={shape} light="day" conditions={[]} smooth={false} />
      <Skyline id={id} />
    </span>
  );
}

/** The two on its card have no dossiers to open, because the whole card is one button. */
function City({ id, unusual, event, best }: { id: CityId; unusual: boolean; event: ConditionId | null; best: number | undefined }) {
  const { name, line } = CITIES[id];
  const faces = facesOf(id);
  return (
    <button type="button" className="where-city" onClick={() => game.go(id)}>
      <FromAfar id={id} />
      <span className="where-tags">
        <span className="where-record meter">
          <Stars n={DIFFICULTY[id]} of={OPEN.length} size={15} />
          {best !== undefined && <b>Best {best}</b>}
        </span>
        {unusual && (
          <span className="where-unusual">
            <Notice size={20} />
            {markFor(isBack())}
          </span>
        )}
      </span>
      <span className="where-says">
        <strong>
          <Emblem id={id} size={24} />
          {name}
        </strong>
        {event ? (
          <span className="where-event">
            <Picture name={event} size={20} /> {CONDITIONS[event].name}
          </span>
        ) : (
          <span>{line}</span>
        )}
      </span>
      <span className="where-locals" role="img" aria-label={`${faces.map((d) => d.name).join(' and ')} only drive here`}>
        {faces.map((d) => (
          <Portrait key={d.id} id={d.id} />
        ))}
      </span>
    </button>
  );
}

/** One that isn't open yet. It can still be pressed, by anybody who hasn't seen why not, and then it points at the reason. */
function Closed({ id }: { id: CityId }) {
  const [asked, setAsked] = useState(0);
  return (
    <button type="button" className="where-closed" aria-disabled="true" onClick={() => setAsked(asked + 1)}>
      <strong>
        <Emblem id={id} size={24} />
        {CITIES[id].name}
      </strong>
      <span key={asked} className={asked > 0 ? 'where-until where-until-asked' : 'where-until'}>
        <Icon name="lock" size={17} />
        Opens at level {OPENS_AT.cities[id]}
      </span>
    </button>
  );
}

/** Which city the day's in. One press and you're there. */
export function Where() {
  useStatusBar(STRIP);
  const watched = marked();
  const ready = open();
  const { save } = useStore();
  const [quick, choice] = [isQuick(save), canBeQuick(save)];
  const { bestIn } = scoresOf(save, quick);
  return (
    <>
      <header className="top photo-top">
        <button type="button" onClick={game.home} aria-label="Back to the home screen">
          <Icon name="back" size={22} />
        </button>
        <strong>Which city?</strong>
      </header>
      <Sheet name="where" className="sheet-page" style={{ '--open': ready.length } as CSSProperties}>
        {choice && <Lengths quick={quick} onPick={game.length} />}
        {ready.map((id) => (
          <City key={id} id={id} unusual={!quick && id === watched} event={quick ? null : promisedIn(save, id)} best={bestIn[id]} />
        ))}
        {OPEN.filter((id) => !ready.includes(id)).map((id) => (
          <Closed key={id} id={id} />
        ))}
      </Sheet>
      {quick && <ShortDay />}
    </>
  );
}
