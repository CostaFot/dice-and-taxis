import { type ReactNode, useMemo, useRef } from 'react';
import type { Light } from '../art/backdrops.tsx';
import { CityMap, routeLine } from '../art/CityMap.tsx';
import { INK } from '../art/kit.tsx';
import { driver } from '../content/drivers.ts';
import { findRoute, nodeNear } from '../game/city.ts';
import type { DriverId } from '../game/types.ts';
import { useShape } from './hooks.ts';

const VIEW = { x: 560, y: 540, width: 620 };

/** Loops for the cars on the home screen. They aren't going anywhere either. */
const LOOPS: readonly { driver: DriverId; seconds: number; via: readonly (readonly [number, number])[] }[] = [
  { driver: 'kev', seconds: 15, via: [[300, 300], [740, 330], [700, 800], [300, 760]] },
  { driver: 'doris', seconds: 62, via: [[420, 420], [620, 180], [820, 520], [560, 700]] },
  { driver: 'gloria', seconds: 34, via: [[800, 700], [400, 690], [250, 420], [690, 480]] },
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
          <rect x={-8} y={-4} width={8} height={8} rx={1.5} fill="var(--cab)" strokeWidth={2} />
        </g>
      ))}
    </g>
  );
}

/** The city going about its business, for when there's no journey to show. */
export function CityStage({ light = 'day', children }: { light?: Light; children?: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const shape = useShape(frame);
  return (
    <div className="stage stage-home" ref={frame}>
      <CityMap view={VIEW} shape={shape} light={light} conditions={[]}>
        <Traffic />
      </CityMap>
      {children}
    </div>
  );
}
