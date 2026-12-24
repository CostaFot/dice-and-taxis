import { useRef } from 'react';
import { CityMap } from '../art/CityMap.tsx';
import { Icon } from '../art/icons.tsx';
import { Notice } from '../art/inspector.tsx';
import { INK } from '../art/kit.tsx';
import { LANDMARKS } from '../art/landmarks.tsx';
import { Portrait } from '../art/portraits.tsx';
import { CITIES, OPEN } from '../content/cities.ts';
import { DRIVERS } from '../content/drivers.ts';
import type { CityId } from '../game/types.ts';
import { STRIP, useShape, useStatusBar } from './hooks.ts';
import { UNUSUAL } from './Inspector.tsx';
import { Sheet } from './parts.tsx';
import { game, marked } from './store.ts';

/** Far enough out to see how the roads go, and for the map to leave its names off. */
const SCALE = 0.34;
/** The skyline's own size. The card shows as much of it as there's room for. */
const SKYLINE = { width: 300, height: 92 };

/** The two who only drive here have no dossiers to open, because the whole card is one button. */
function City({ id, unusual }: { id: CityId; unusual: boolean }) {
  const frame = useRef<HTMLSpanElement>(null);
  const shape = useShape(frame);
  const { name, line, middle: [x, y], skyline } = CITIES[id];
  const locals = DRIVERS.filter(({ city }) => city === id);
  return (
    <button type="button" className="where-city" onClick={() => game.go(id)}>
      <span className="where-map" ref={frame}>
        <CityMap city={id} view={{ x, y, width: shape.width / SCALE }} shape={shape} light="day" conditions={[]} smooth={false} />
        <svg className={`where-skyline map-${id} map-day`} viewBox={`0 0 ${SKYLINE.width} ${SKYLINE.height}`} aria-hidden="true">
          <g filter="url(#shade)">
            {skyline.map(([landmark, at, size = 1]) => {
              const Drawing = LANDMARKS[landmark];
              return (
                <g key={landmark} transform={`translate(${at} ${SKYLINE.height}) scale(${size})`}>
                  <Drawing />
                </g>
              );
            })}
          </g>
        </svg>
        {unusual && (
          <span className="where-unusual">
            <Notice size={20} />
            {UNUSUAL}
          </span>
        )}
      </span>
      <span className="where-says">
        <strong>{name}</strong>
        <span>{line}</span>
      </span>
      <span className="where-locals" role="img" aria-label={`${locals.map((d) => d.name).join(' and ')} only drive here`}>
        {locals.map((d) => (
          <Portrait key={d.id} id={d.id} />
        ))}
      </span>
    </button>
  );
}

/** Which city the day's in. One press and you're there. */
export function Where() {
  useStatusBar(STRIP);
  const watched = marked();
  return (
    <>
      <header className="top photo-top">
        <button type="button" onClick={game.home} aria-label="Back to the home screen">
          <Icon name="back" size={22} />
        </button>
        <strong>Which city?</strong>
      </header>
      <svg width={0} height={0} aria-hidden="true" className="where-shade">
        <filter id="shade">
          <feFlood floodColor={INK} />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
      </svg>
      <Sheet name="where" className="sheet-page">
        {OPEN.map((id) => (
          <City key={id} id={id} unusual={id === watched} />
        ))}
      </Sheet>
    </>
  );
}
