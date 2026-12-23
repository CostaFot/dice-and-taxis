import { type CSSProperties, memo, type ReactNode } from 'react';
import { CONDITIONS } from '../content/conditions.ts';
import { DISTRICTS } from '../content/districts.ts';
import {
  AIRPORT,
  CITY_BOUNDS,
  DISTRICT_CENTRES,
  districtShape,
  nodeAt,
  PARKS,
  type Point,
  RIVER,
  RIVER_WIDTH,
  ROADS,
  SEA,
  STADIUM,
  STUBS,
} from '../game/city.ts';
import type { ActiveCondition, DistrictId, NodeId } from '../game/types.ts';
import type { Light } from './backdrops.tsx';
import { INK, Ink } from './kit.tsx';

const at = (p: Point) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
const line = (points: readonly Point[]) => `M${points.map(at).join('L')}`;

/** Rounds the corners of the river so it doesn't look like a road. */
function flow(points: readonly Point[]): string {
  const [first] = points as [Point];
  let d = `M${at(first)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const here = points[i] as Point;
    const next = points[i + 1] as Point;
    d += `Q${at(here)} ${at({ x: (here.x + next.x) / 2, y: (here.y + next.y) / 2 })}`;
  }
  return `${d}L${at(points[points.length - 1] as Point)}`;
}

const roads = (major: boolean) =>
  [
    ...ROADS.filter((road) => road.major === major).map((road) => line([nodeAt(road.a), nodeAt(road.b)])),
    ...STUBS.filter((stub) => stub.major === major).map((stub) => line([stub.from, stub.to])),
  ].join('');

/** A district's name on one line, or two if it's a long one. */
function nameOf(id: DistrictId): string[] {
  const words = DISTRICTS[id].name.toUpperCase().split(' ');
  return words.length > 2 ? [words.slice(0, -1).join(' '), words[words.length - 1] as string] : [words.join(' ')];
}

const SHAPES = DISTRICT_CENTRES.map(({ id, x, y }) => ({ id, x, y, rows: nameOf(id), d: `${line(districtShape(id))}z` }));
const MINOR = roads(false);
const MAJOR = roads(true);
const WATER = flow(RIVER);
const COAST = `${line(SEA)}z`;

export const routeLine = (route: readonly NodeId[]) => line(route.map(nodeAt));

/** How big a district's name is on screen. It stays readable as the map shrinks. */
const nameSize = (scale: number) => Math.max(10.5, Math.min(16, 20 * scale));

/** Somewhere with a pin in it and its name above. */
export interface Place extends Point {
  name: string;
}

/** Half the width of a place's name, in CSS pixels, and how far above the spot the top of it is. */
export const tagSize = ({ name }: Place) => (name ? { half: name.length * 3.8, above: 60 } : { half: 16, above: 40 });

/** Districts whose names would sit underneath the pin or the name above it. */
function covered(place: Place, scale: number): string {
  const size = nameSize(scale);
  const tag = tagSize(place);
  return SHAPES.filter(({ x, y, rows }) => {
    const across = Math.abs(x - place.x) * scale - Math.max(...rows.map((row) => row.length)) * size * 0.38;
    const top = (y - place.y) * scale - size;
    const bottom = top + size * (1.15 * rows.length);
    const meets = (half: number, from: number, to: number) => across < half && bottom > from && top < to;
    return meets(tag.half, -tag.above, -42) || meets(16, -42, 4);
  })
    .map(({ id }) => id)
    .join();
}

/** The city itself. Hardly anything in here changes during a journey. */
const City = memo(function City({ conditions, unnamed }: { conditions: string; unnamed: string }) {
  const { left, top, right, bottom } = CITY_BOUNDS;
  const active = conditions ? conditions.split(',') : [];
  const busy = new Map<DistrictId, string>();
  for (const id of active) {
    for (const district of CONDITIONS[id as keyof typeof CONDITIONS].districts ?? []) busy.set(district, id);
  }
  return (
    <>
      <rect x={left} y={top} width={right - left} height={bottom - top} className="map-land" />
      {SHAPES.map(({ id, d }) => (
        <path key={id} d={d} className={`map-district map-${id}`} />
      ))}
      {PARKS.map((park) => (
        <ellipse key={park.name} cx={park.x} cy={park.y} rx={park.rx} ry={park.ry} className="map-park" />
      ))}
      <path d={WATER} className="map-water-line" strokeWidth={RIVER_WIDTH} />
      <path d={COAST} className="map-water" />
      <path d={MINOR} className="map-road-edge" strokeWidth={19} />
      <path d={MAJOR} className="map-road-edge" strokeWidth={29} />
      <path d={MINOR} className="map-road" strokeWidth={13} />
      <path d={MAJOR} className="map-road-major" strokeWidth={22} />
      {SHAPES.filter(({ id }) => busy.has(id)).map(({ id, d }) => (
        <path key={id} d={d} className={`map-busy map-busy-${busy.get(id)}`} />
      ))}
      <Landmarks />
      {SHAPES.map(({ id, x, y, rows }) => (
        <text key={id} x={x} y={y} className={unnamed.split(',').includes(id) ? 'map-label map-label-off' : 'map-label'}>
          {rows.map((row, i) => (
            <tspan key={row} x={x} dy={i === 0 ? 0 : '1.15em'}>
              {row}
            </tspan>
          ))}
        </text>
      ))}
    </>
  );
});

const Landmarks = () => (
  <Ink width={5}>
    <g transform={`translate(${STADIUM.x} ${STADIUM.y - 4})`}>
      <ellipse cx={0} cy={0} rx={46} ry={32} fill="#fff" />
      <ellipse cx={0} cy={0} rx={29} ry={18} fill="#4CC94A" />
      <path d="M0-18v36" stroke="#fff" strokeWidth={3} />
      <circle r={6} stroke="#fff" strokeWidth={3} />
    </g>
    <g transform={`translate(${AIRPORT.x} ${AIRPORT.y}) rotate(-24)`}>
      <path d="M-52-9h104v18H-52z" fill="var(--steel)" />
      <path d="M-40 0h80" stroke="#fff" strokeWidth={3} strokeDasharray="10 8" />
      <path d="M-22-34c-3-3-2-7 2-7l12 7h22l-14-18h10l20 18h10c8 0 8 9 0 9H-6z" fill="#fff" strokeWidth={4} />
    </g>
  </Ink>
);

/** Pixels per map unit when there's hardly anything to fit in. */
const CLOSEST = 0.95;
/** And as far out as it goes, so the edge of the world never shows. */
const FARTHEST = 0.14;

export interface View {
  x: number;
  y: number;
  /** Map units across the picture. */
  width: number;
}

/** Somewhere that has to be in view, with the CSS pixels its marker needs above and beside it. */
export interface Spot extends Point {
  above?: number;
  beside?: number;
}

/** The view that fits all of these, leaving room for what's drawn over the map. */
export function viewOf(spots: readonly Spot[], shape: { width: number; height: number }, inset = { top: 0, bottom: 0, sides: 40 }): View {
  const open = { width: Math.max(60, shape.width - inset.sides * 2), height: Math.max(60, shape.height - inset.top - inset.bottom) };
  let scale = CLOSEST;
  let middle = { x: 0, y: 0 };
  // Markers don't shrink with the map, so how much of it they cover depends on the answer.
  for (let i = 0; i < 12; i++) {
    const left = Math.min(...spots.map((p) => p.x - (p.beside ?? 0) / scale));
    const right = Math.max(...spots.map((p) => p.x + (p.beside ?? 0) / scale));
    const top = Math.min(...spots.map((p) => p.y - (p.above ?? 0) / scale));
    const bottom = Math.max(...spots.map((p) => p.y));
    middle = { x: (left + right) / 2, y: (top + bottom) / 2 };
    scale = Math.max(FARTHEST, Math.min(open.width / (right - left || 1), open.height / (bottom - top || 1), CLOSEST));
  }
  return { x: middle.x, y: middle.y + (inset.bottom - inset.top) / 2 / scale, width: shape.width / scale };
}

export function CityMap({
  view,
  shape,
  light,
  conditions,
  place,
  smooth = true,
  children,
}: {
  view: View;
  /** Size on screen, in CSS pixels. */
  shape: { width: number; height: number };
  light: Light;
  conditions: readonly ActiveCondition[];
  /** Where you're going. Its pin and its name are drawn here. */
  place?: Place;
  /** Glide to a new view. Off while following a car, which already moves smoothly. */
  smooth?: boolean;
  children?: ReactNode;
}) {
  const key = conditions.map((item) => item.id).join();
  const scale = shape.width / view.width;
  const transform = `translate(${shape.width / 2}px, ${shape.height / 2}px) scale(${scale}) translate(${-view.x}px, ${-view.y}px)`;
  // District names go altogether when there'd be no room for them.
  const camera = {
    className: `map-camera ${smooth ? 'map-camera-smooth' : ''} ${scale < 0.36 ? 'map-camera-far' : ''}`,
    style: { transform, '--name': `${nameSize(scale) / scale}px` } as CSSProperties,
  };
  return (
    <svg className={`map map-${light}`} width="100%" height="100%" viewBox={`0 0 ${shape.width} ${shape.height}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g {...camera}>
        <City conditions={key} unnamed={place ? covered(place, scale) : ''} />
      </g>
      {key.includes('fog') && <rect width={shape.width} height={shape.height} className="map-fog" />}
      {key.includes('zombies') && <rect width={shape.width} height={shape.height} fill="var(--lime)" opacity={0.16} />}
      {key.includes('rain') && (
        <g className="rain" stroke="var(--blue)" strokeWidth={1.6} strokeLinecap="round" opacity={0.45}>
          {Array.from({ length: 60 }, (_, i) => {
            const x = (i * 83) % 460;
            const y = (i * 137) % 640;
            return <path key={i} d={`M${x} ${y - 200}l-4 14`} />;
          })}
        </g>
      )}
      <g {...camera}>
        {children}
        {place && <PinMarker place={place} k={1 / scale} />}
      </g>
    </svg>
  );
}

/* Things on the map. Sizes are in map units, so `k` undoes the zoom. */

export function CarMarker({ x, y, angle = 0, color, k, chosen }: Point & { angle?: number; color: string; k: number; chosen?: boolean }) {
  return (
    <g style={{ transform: `translate(${x}px, ${y}px) rotate(${angle}deg) scale(${k * (chosen ? 1.35 : 1)})` }} className="car-marker">
      <g fill="none" stroke={INK} strokeWidth={2.2} strokeLinejoin="round">
        <rect x={-14} y={-8} width={28} height={16} rx={5.5} fill={color} />
        <path d="M4-6.5c4 2 4 11 0 13zM-8-6c-2 3-2 9 0 12z" fill="#fff" strokeWidth={1.6} />
        <rect x={-5} y={-2.5} width={5} height={5} rx={1} fill="var(--cab)" strokeWidth={1.4} />
      </g>
    </g>
  );
}

function PinMarker({ place: { x, y, name }, k }: { place: Place; k: number }) {
  return (
    <g style={{ transform: `translate(${x}px, ${y}px) scale(${k})` }}>
      <ellipse cx={0} cy={1} rx={8} ry={3.5} fill={INK} opacity={0.25} />
      <path d="M0 0c-9-11-14-17-14-24a14 14 0 0 1 28 0c0 7-5 13-14 24z" fill="var(--pin)" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <circle cx={0} cy={-24} r={5} fill="#fff" stroke={INK} strokeWidth={2.2} />
      <text className="map-tag" y={-46}>
        {name}
      </text>
    </g>
  );
}

export function YouMarker({ x, y, k }: Point & { k: number }) {
  return (
    <g style={{ transform: `translate(${x}px, ${y}px) scale(${k})` }}>
      <circle className="you-pulse" r={18} fill="var(--blue)" />
      <circle r={8} fill="var(--blue)" stroke="#fff" strokeWidth={3.2} />
    </g>
  );
}

export function Route({ route, k, kind, done }: { route: readonly NodeId[]; k: number; kind: 'main' | 'other' | 'pickup'; /** Share already driven. */ done?: number }) {
  const d = routeLine(route);
  return (
    <g className={`route route-${kind}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} className="route-edge" strokeWidth={9 * k} />
      <path d={d} className="route-line" strokeWidth={5 * k} />
      {done !== undefined && <path d={d} className="route-done" strokeWidth={5 * k} pathLength={1} strokeDasharray={`${done} 2`} />}
    </g>
  );
}
