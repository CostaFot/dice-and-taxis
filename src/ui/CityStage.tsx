import { type ReactNode, useMemo, useRef } from 'react';
import type { Light } from '../art/backdrops.tsx';
import { CityMap, routeLine } from '../art/CityMap.tsx';
import { Taxi } from '../art/taxis.tsx';
import { driver } from '../content/drivers.ts';
import { cityOf, findRoute } from '../game/city.ts';
import type { CityId, DriverId } from '../game/types.ts';
import { UNMEASURED, useShape } from './hooks.ts';

const VIEW = { x: 560, y: 540, width: 620 };

type Loop = { driver: DriverId; seconds: number; via: readonly (readonly [number, number])[] };

/** Loops for the cars on the home screen. They aren't going anywhere either. */
const LOOPS: Record<CityId, readonly Loop[]> = {
  normal: [
    { driver: 'kev', seconds: 15, via: [[300, 300], [740, 330], [700, 800], [300, 760]] },
    { driver: 'doris', seconds: 62, via: [[420, 420], [620, 180], [820, 520], [560, 700]] },
    { driver: 'gloria', seconds: 34, via: [[800, 700], [400, 690], [250, 420], [690, 480]] },
    { driver: 'cabby', seconds: 40, via: [[560, 850], [840, 830], [640, 330], [430, 560]] },
  ],
  future: [
    { driver: 'kev', seconds: 17, via: [[220, 230], [790, 230], [790, 800], [220, 800]] },
    { driver: 'doris', seconds: 66, via: [[410, 420], [600, 610], [790, 420], [600, 230]] },
    { driver: 'gloria', seconds: 36, via: [[980, 610], [505, 740], [410, 420], [600, 520]] },
    { driver: 'cabby', seconds: 30, via: [[600, 520], [980, 460], [600, 990], [220, 700]] },
  ],
  fantasy: [
    { driver: 'kev', seconds: 16, via: [[540, 268], [692, 392], [560, 546], [388, 424]] },
    { driver: 'doris', seconds: 60, via: [[540, 546], [512, 812], [690, 800], [808, 650]] },
    { driver: 'gloria', seconds: 40, via: [[310, 452], [452, 640], [512, 812], [680, 470]] },
    { driver: 'cabby', seconds: 34, via: [[790, 220], [692, 380], [470, 446], [552, 170]] },
  ],
  // The road round the market's a spiral. Kev's still looking for the way out, and Doris is happy where she is.
  eldritch: [
    { driver: 'kev', seconds: 17, via: [[482, 351], [448, 587], [640, 702], [815, 508], [640, 352]] },
    { driver: 'doris', seconds: 38, via: [[503, 508], [640, 427], [740, 508], [640, 627]] },
    { driver: 'gloria', seconds: 38, via: [[470, 706], [650, 755], [809, 751], [717, 585], [549, 599]] },
    { driver: 'cabby', seconds: 18, via: [[330, 506], [448, 587], [355, 654]] },
  ],
};

function Traffic({ city }: { city: CityId }) {
  const paths = useMemo(
    () =>
      LOOPS[city].map((loop) => {
        const stops = loop.via.map(([x, y]) => cityOf(city).near(x, y));
        const route = stops.flatMap((stop, i) => findRoute(stop, stops[(i + 1) % stops.length] as number).slice(0, -1));
        return { ...loop, d: `${routeLine(route)}z` };
      }),
    [city],
  );
  return (
    <>
      {paths.map(({ driver: id, seconds, d }) => (
        <g key={`${city}-${id}`}>
          <animateMotion dur={`${seconds}s`} repeatCount="indefinite" rotate="auto" path={d} />
          <g transform="scale(1.5)">
            <Taxi city={city} color={driver(id).car} />
          </g>
        </g>
      ))}
    </>
  );
}

/** The city going about its business, for when there's no journey to show. */
export function CityStage({ city = 'normal', light = 'day', children }: { city?: CityId; light?: Light; children?: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const shape = useShape(frame);
  return (
    <div className="stage stage-home" ref={frame}>
      {shape !== UNMEASURED && (
        <CityMap city={city} view={VIEW} shape={shape} light={light} conditions={[]}>
          <Traffic city={city} />
        </CityMap>
      )}
      {children}
    </div>
  );
}
