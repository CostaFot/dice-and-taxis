import { type CSSProperties, memo, type ReactNode, useRef, useState } from 'react';
import { CONDITIONS } from '../content/conditions.ts';
import { DISTRICTS } from '../content/districts.ts';
import { Layer } from '../fx/Layer.tsx';
import { useOutside } from '../fx/outside.ts';
import { alongRoute, CITY_BOUNDS, type City as CityPlan, cityOf, driven, nodeAt, offLine, type Point, type Road, roadId, type RoadKind, stretches } from '../game/city.ts';
import { keyOf, type Trouble, troubleOf, unkey } from '../game/trouble.ts';
import type { ActiveCondition, CityId, ConditionId, DistrictId, LandmarkId, NodeId } from '../game/types.ts';
import type { Light } from './backdrops.tsx';
import { buildingsOf, crosses, touches, WIDTHS, type Box } from './buildings.ts';
import { Drawing as Picture } from './icons.tsx';
import { INK, Ink } from './kit.tsx';
import { LANDMARKS } from './landmarks.tsx';
import { Taxi } from './taxis.tsx';

const at = (p: Point) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
const line = (points: readonly Point[]) => `M${points.map(at).join('L')}`;

/** Rounds the corners of a river so it doesn't look like a road. */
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

/** Under the buildings, between them, or over the top. */
type Deck = 'under' | 'ground' | 'over';

const deckOf = ({ ramp, tunnel, level }: Pick<Road, 'ramp' | 'tunnel' | 'level'>): Deck =>
  ramp ? (level > 0 ? 'over' : 'under') : tunnel || level < 0 ? 'under' : level > 0 ? 'over' : 'ground';

/** A district's name on one line, or two if it's a long one. */
function nameOf(id: DistrictId): string[] {
  const words = DISTRICTS[id].name.toUpperCase().split(' ');
  return words.length > 2 ? [words.slice(0, -1).join(' '), words[words.length - 1] as string] : [words.join(' ')];
}

/** A landmark's name in rows that aren't much wider than it is. */
function rowsOf(name: string): string[] {
  const rows: string[] = [];
  for (const word of name.split(' ')) {
    const last = rows[rows.length - 1];
    if (last !== undefined && last.length + word.length < 13) rows[rows.length - 1] = `${last} ${word}`;
    else rows.push(word);
  }
  return rows;
}

/** More than half the width of any road, with its kerb, and with its shadow if it's up in the air. */
const VERGE = 36;
/** A landmark's drawn upwards from its front step, and some of them stick out. */
const landmarkBox = ({ x, y }: Point): Box => ({ left: x - 72, right: x + 72, top: y - 108, bottom: y + 40 });
/** Half of the longest name there is, at the biggest it gets while there's only part of a city. */
const NAME_ROOM = 180;
const stadiumBox = ([x, y]: readonly [x: number, y: number]): Box => ({ left: x - 52, right: x + 52, top: y - 38, bottom: y + 38 });

/** Everything about a city that only has to be worked out once. */
function draw(city: CityPlan) {
  const street = (deck: Deck, kind: RoadKind, a: Point, b: Point, road: Road | null) => ({
    deck,
    kind,
    d: line([a, b]),
    road,
    box: { left: Math.min(a.x, b.x) - VERGE, right: Math.max(a.x, b.x) + VERGE, top: Math.min(a.y, b.y) - VERGE, bottom: Math.max(a.y, b.y) + VERGE },
  });
  const streets = [
    ...city.roads.map((road) => street(deckOf(road), road.kind, city.node(road.a), city.node(road.b), road)),
    ...city.stubs.map((stub) => street(stub.level > 0 ? 'over' : 'ground', stub.kind, stub.from, stub.to, null)),
  ];
  const paths = (deck: Deck, box?: Box) =>
    (['lane', 'side', 'main'] as const)
      .map((kind) => ({ kind, d: streets.filter((street) => street.deck === deck && street.kind === kind && (!box || touches(street.box, box))).map(({ d }) => d).join('') }))
      .filter(({ d }) => d !== '');
  const decks = (box?: Box) => ({ under: paths('under', box), ground: paths('ground', box), over: paths('over', box) });
  const wet = (p: Point) => city.river.some((to, i) => i > 0 && offLine(p, city.river[i - 1] as Point, to) < city.plan.riverWidth / 2 + 2);
  // The parts of a road with a river under them.
  const bridges: Record<string, string> = {};
  for (const { a, b, kind, level, tunnel } of city.roads) {
    if (kind === 'ferry' || tunnel || level < 0) continue;
    const [from, to] = [city.node(a), city.node(b)];
    const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / 6));
    const spots = Array.from({ length: steps + 1 }, (_, i) => ({ x: from.x + ((to.x - from.x) * i) / steps, y: from.y + ((to.y - from.y) * i) / steps })).filter(wet);
    if (spots.length > 1) bridges[kind] = (bridges[kind] ?? '') + line([spots[0] as Point, spots[spots.length - 1] as Point]);
  }
  return {
    districts: city.plan.centres.map(({ id, x, y, label = [x, y] }) => ({ id, x: label[0], y: label[1], rows: nameOf(id), d: `${line(city.districtShape(id))}z` })),
    all: decks(),
    decks,
    ferry: streets.filter(({ kind }) => kind === 'ferry').map(({ d }) => d).join(''),
    bridges: Object.entries(bridges) as [RoadKind, string][],
    enchanted: streets.filter(({ road }) => road && city.plan.enchanted?.includes(road.street)).map(({ d }) => d).join(''),
    boats: city.roads.filter(({ kind }) => kind === 'ferry').map(({ a, b }) => ({ x: (city.node(a).x + city.node(b).x) / 2, y: (city.node(a).y + city.node(b).y) / 2 })),
    river: city.plan.canal ? line(city.river) : flow(city.river),
    sea: city.sea.length > 0 ? `${line(city.sea)}z` : '',
    landmarks: city.plan.landmarks.map(({ id, short, at: [x, y] }) => ({ id, x, y, rows: rowsOf(short) })),
  };
}

const drawings = new Map<CityId, ReturnType<typeof draw>>();

export function drawn(id: CityId) {
  const drawing = drawings.get(id) ?? draw(cityOf(id));
  drawings.set(id, drawing);
  return drawing;
}

/** The roads something's been done to. What's over the top of everything stays that way. */
function marked(city: CityPlan, { shut, slow }: Trouble) {
  const roads = [];
  for (const over of [false, true]) {
    for (const [how, ids] of [['slow', slow], ['shut', shut]] as const) {
      for (const kind of ['lane', 'side', 'main', 'ferry'] as const) {
        const d = city.roads
          .filter((road) => road.kind === kind && ids.has(roadId(road.a, road.b)) && (deckOf(road) === 'over') === over)
          .map(({ a, b }) => line([city.node(a), city.node(b)]))
          .join('');
        if (d) roads.push({ over, how, kind, d });
      }
    }
  }
  return roads;
}

const Marks = ({ marks, widths }: { marks: ReturnType<typeof marked>; widths: Record<RoadKind, number> }) =>
  marks.map(({ how, kind, d }, i) => (
    // Two things at once can both slow down the same kind of road.
    <g key={`${how}-${kind}-${i}`} className={`map-${how}`} fill="none">
      <path d={d} strokeWidth={widths[kind] + 1} />
      <path d={d} strokeWidth={widths[kind] - 4} />
      <path d={d} strokeWidth={widths[kind] - 4} />
    </g>
  ));

export const routeLine = (route: readonly NodeId[]) => line(route.map(nodeAt));

/** How big a district's name is on screen. It stays readable as the map shrinks. */
const nameSize = (scale: number) => Math.max(10.5, Math.min(16, 20 * scale));
/** And a landmark's, which is there to be found and not to shout. */
const LANDMARK_NAME = 11;
/** Further out than this the landmarks do without their names, and the buildings without their windows. */
const NAMED = 0.5;
/** Further out than this so do the districts. */
const FAR = 0.36;

/** Somewhere with a pin in it and its name above. */
export interface Place extends Point {
  name: string;
}

/** Half the width of a place's name, in CSS pixels, and how far above the spot the top of it is. */
export const tagSize = ({ name }: Place) => (name ? { half: name.length * 3.8, above: 60 } : { half: 16, above: 40 });

/** Every name that could be on the map this far out, and the room it takes up in CSS pixels. Whatever's first gets in first. */
function namesOf(id: CityId, scale: number) {
  const { districts, landmarks } = drawn(id);
  const name = (id: string, className: string, { x, y }: Point, rows: readonly string[], size: number, top: number) => {
    const half = Math.max(...rows.map((row) => row.length)) * size * 0.36;
    return { id, className, x, y, rows, room: { left: x * scale - half, right: x * scale + half, top, bottom: top + size * 1.12 * rows.length } };
  };
  const size = nameSize(scale);
  return [
    ...(scale < FAR ? [] : districts.map(({ id, x, y, rows }) => name(id, 'map-label', { x, y }, rows, size, y * scale - size))),
    ...(scale < NAMED ? [] : landmarks.map(({ id, x, y, rows }) => name(id, 'map-name', { x, y: y + 3 }, rows, LANDMARK_NAME, (y + 2) * scale))),
    ...(scale < NAMED ? [] : cityOf(id).plan.signs.map(({ says, at: [x, y] }) => name(says, 'map-sign', { x, y }, [says], LANDMARK_NAME * 1.3, y * scale - LANDMARK_NAME * 0.8))),
  ];
}

/** Which names there's room for. The pin's is always there, then districts, then landmarks. */
function named(city: CityId, scale: number, place: Place | undefined): string {
  const full: Box[] = [];
  if (place) {
    const [x, y, tag] = [place.x * scale, place.y * scale, tagSize(place)];
    full.push({ left: x - tag.half, right: x + tag.half, top: y - tag.above, bottom: y - 42 }, { left: x - 16, right: x + 16, top: y - 42, bottom: y + 4 });
  }
  // Nothing goes over a drawing except its own name.
  const drawings: Box[] = drawn(city).landmarks.map(({ x, y }) => ({ left: (x - 38) * scale, right: (x + 38) * scale, top: (y - 74) * scale, bottom: y * scale }));
  const out: string[] = [];
  for (const { id, room } of namesOf(city, scale)) {
    if ([...full, ...drawings].some((other) => touches(room, other))) continue;
    full.push(room);
    out.push(id);
  }
  return out.join();
}

/** The names a route goes through, again, on top of it. A landmark's is at its front step, and that's where the road is. */
function NamesOver({ city, scale, names, routes }: { city: CityId; scale: number; names: string; routes: readonly (readonly NodeId[])[] }) {
  const shown = new Set(names.split(','));
  const corners = routes.map((route) => route.map((id) => ({ x: nodeAt(id).x * scale, y: nodeAt(id).y * scale })));
  const covered = namesOf(city, scale).filter(({ id, room }) => shown.has(id) && corners.some((points) => points.some((point, i) => i > 0 && crosses(points[i - 1] as Point, point, room))));
  return covered.map(({ id, className, ...name }) => <Name key={id} {...name} className={className} />);
}

const Streets = ({ roads, widths, className }: { roads: readonly { kind: RoadKind; d: string }[]; widths: Record<RoadKind, number>; className: string }) => (
  <g className={className}>
    {roads.map(({ kind, d }) => (
      <path key={`edge-${kind}`} d={d} className="map-road-edge" strokeWidth={widths[kind]} />
    ))}
    {roads.map(({ kind, d }) => (
      <path key={kind} d={d} className={`map-road map-road-${kind}`} strokeWidth={widths[kind] - 5} />
    ))}
    {roads.filter(({ kind }) => kind === 'main').map(({ d }) => (
      <path key="line" d={d} className="map-line" />
    ))}
  </g>
);

interface CityProps {
  city: CityId;
  conditions: string;
  names: string;
  /** Only what's in here gets drawn, or near enough. Left out, it's the lot. */
  box?: Box;
}

/** The city itself. Hardly anything in here changes during a journey. */
const City = memo(function City({ city: id, conditions, names, box }: CityProps) {
  const { left, top, right, bottom } = CITY_BOUNDS;
  const city = cityOf(id);
  const { districts, all, decks, ferry, boats, bridges, enchanted, river, sea, landmarks } = drawn(id);
  const { under, ground, over } = box ? decks(box) : all;
  const near = (other: Box) => !box || touches(other, box);
  // The rest of the names are there to fade in, which nothing does in only part of a city.
  const legible = (name: string, x: number, y: number) => !box || (shown.has(name) && touches({ left: x - NAME_ROOM, right: x + NAME_ROOM, top: y - NAME_ROOM / 3, bottom: y + NAME_ROOM / 2 }, box));
  const widths = WIDTHS[id];
  const shown = new Set(names.split(','));
  const busy = new Map<DistrictId, string>();
  const active = conditions ? conditions.split(',').map(unkey) : [];
  for (const { id: on } of active) for (const district of CONDITIONS[on].districts ?? []) busy.set(district, on);
  const marks = active.flatMap((item) => {
    const trouble = troubleOf(item);
    return trouble ? marked(city, trouble) : [];
  });
  return (
    <>
      <rect x={left} y={top} width={right - left} height={bottom - top} className="map-land" />
      {districts.map(({ id: district, d }) => (
        <path key={district} d={d} className={`map-district map-${district}`} />
      ))}
      {city.plan.parks.map((park) => (
        <ellipse key={park.name} cx={park.x} cy={park.y} rx={park.rx} ry={park.ry} className="map-park" />
      ))}
      <path d={river} className="map-bank" strokeWidth={city.plan.riverWidth + 14} />
      <path d={river} className="map-water-line" strokeWidth={city.plan.riverWidth} />
      <path d={sea} className="map-water" strokeWidth={14} />
      {bridges.map(([kind, d]) => (
        <path key={kind} d={d} className="map-bridge" strokeWidth={widths[kind] + 9} />
      ))}
      {enchanted && <path d={enchanted} className="map-enchanted" strokeWidth={widths.side + 9} />}
      <Streets roads={ground} widths={widths} className="map-ground" />
      <path d={ferry} className="map-ferry" />
      {boats.map(({ x, y }) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Ink width={2.6}>
            <path d="M-17-3h34l-6 11h-22z" fill="var(--pot-roof2)" />
            <path d="M-6-4v-9H7v9z" fill="var(--pot-wall)" />
            <path d="M0-13v-12l11 9H0" fill="var(--pot-wall)" />
          </Ink>
        </g>
      ))}
      {city.plan.islands.map(({ name, x, y, r, level }) => level !== 1 && <circle key={name} cx={x} cy={y} r={r - widths.main / 2 - 1} className="map-island" />)}
      {buildingsOf(city).filter((block) => near(block.box)).map(({ key, shapes }) => (
        <g key={key}>
          {shapes.map(({ pot, d, fine }) => (
            <path key={pot} d={d} className={fine ? `pot-${pot} map-fine` : `pot-${pot}`} />
          ))}
        </g>
      ))}
      {city.plan.stadium && near(stadiumBox(city.plan.stadium)) && <Stadium at={city.plan.stadium} />}
      {landmarks.filter((landmark) => near(landmarkBox(landmark))).map(({ id: landmark, x, y }) => {
        const Drawing = LANDMARKS[landmark];
        return (
          <g key={landmark} transform={`translate(${x} ${y})`}>
            <Drawing />
          </g>
        );
      })}
      <Streets roads={under} widths={widths} className="map-under" />
      <Marks marks={marks.filter((mark) => !mark.over)} widths={widths} />
      {over.map(({ kind, d }) => (
        <path key={kind} d={d} className="map-deck-shadow" strokeWidth={widths[kind] - 4} transform="translate(9 14)" />
      ))}
      <Streets roads={over} widths={widths} className="map-over" />
      <Marks marks={marks.filter((mark) => mark.over)} widths={widths} />
      {districts.filter((district) => busy.has(district.id)).map(({ id: district, d }) => (
        <path key={district} d={d} className={`map-busy map-busy-${busy.get(district)}`} />
      ))}
      {districts.filter(({ id, x, y }) => legible(id, x, y)).map(({ id: district, x, y, rows }) => (
        <Name key={district} x={x} y={y} rows={rows} className={shown.has(district) ? 'map-label' : 'map-label map-label-off'} />
      ))}
      {landmarks.filter(({ id, x, y }) => legible(id, x, y)).map(({ id: landmark, x, y, rows }) => (
        <Name key={landmark} x={x} y={y + 3} rows={rows} className={shown.has(landmark) ? 'map-name' : 'map-name map-label-off'} />
      ))}
      {city.plan.signs.filter(({ says, at: [x, y] }) => legible(says, x, y)).map(({ says, at: [x, y] }) => (
        <Name key={says} x={x} y={y} rows={[says]} className={shown.has(says) ? 'map-sign' : 'map-sign map-label-off'} />
      ))}
    </>
  );
});

const Stadium = ({ at: [x, y] }: { at: readonly [x: number, y: number] }) => (
  <g transform={`translate(${x} ${y})`}>
    <Ink width={3}>
      <ellipse rx={45} ry={31} fill="var(--pot-wall)" />
      <ellipse rx={36} ry={24} fill="var(--pot-roof2)" />
      <ellipse rx={27} ry={16} fill="var(--park)" />
      <path d="M0-16v32M-27 0h54" stroke="#fff" strokeWidth={2} />
      <circle r={5} stroke="#fff" strokeWidth={2} />
    </Ink>
  </g>
);

const Name = ({ x, y, rows, className }: Point & { rows: readonly string[]; className: string }) => (
  <text x={x} y={y} className={className}>
    {rows.map((row, i) => (
      <tspan key={i} x={x} dy={i === 0 ? 0 : '1.08em'}>
        {row}
      </tspan>
    ))}
  </text>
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

/** The view that fits all of these, leaving room for what's drawn over the map, and no closer up than `closest`. */
export function viewOf(spots: readonly Spot[], shape: { width: number; height: number }, inset = { top: 0, bottom: 0, sides: 40 }, closest = CLOSEST): View {
  const open = { width: Math.max(60, shape.width - inset.sides * 2), height: Math.max(60, shape.height - inset.top - inset.bottom) };
  let scale = closest;
  let middle = { x: 0, y: 0 };
  // Markers don't shrink with the map, so how much of it they cover depends on the answer.
  for (let i = 0; i < 12; i++) {
    const left = Math.min(...spots.map((p) => p.x - (p.beside ?? 0) / scale));
    const right = Math.max(...spots.map((p) => p.x + (p.beside ?? 0) / scale));
    const top = Math.min(...spots.map((p) => p.y - (p.above ?? 0) / scale));
    const bottom = Math.max(...spots.map((p) => p.y));
    middle = { x: (left + right) / 2, y: (top + bottom) / 2 };
    scale = Math.max(FARTHEST, Math.min(open.width / (right - left || 1), open.height / (bottom - top || 1), closest));
  }
  return { x: middle.x, y: middle.y + (inset.bottom - inset.top) / 2 / scale, width: shape.width / scale };
}

/** The phone's own pixels are smaller than CSS ones, and anything that starts halfway through one comes out smudged. */
const whole = (n: number) => {
  const sharp = window.devicePixelRatio || 1;
  return Math.round(n * sharp) / sharp;
};
/** CSS pixels along the side of one square of the city. */
const square = () => whole(256);
/** How far each one goes past its own edges, so there's never a gap between two of them. */
const LAP = 2;
/** How far off the screen a square is when it's got ready, and when it's let go. */
const READY = 90;
const GONE = 130;
/** Milliseconds between getting one ready and the next. */
const APART = 50;

type Corner = readonly [x: number, y: number];

/** Every square with some of itself on the screen, or this near to it. */
function squaresNear([x, y]: Corner, { width, height }: { width: number; height: number }, room: number): string[] {
  const out: string[] = [];
  const side = square();
  for (let row = Math.floor((-y - room) / side); row * side < -y + height + room; row++) {
    for (let col = Math.floor((-x - room) / side); col * side < -x + width + room; col++) out.push(`${col} ${row}`);
  }
  return out;
}

/** The drawing's cut off by the box it's in and not by its own edges, which would leave a line where two squares meet. */
const Square = memo(function Square({ at, scale, ...city }: { at: string; scale: number } & Omit<CityProps, 'box'>) {
  const side = square();
  const lap = whole(LAP);
  const [col, row] = at.split(' ').map(Number) as [number, number];
  const size = side + lap * 4;
  const box = { left: (col * side - lap * 2) / scale, top: (row * side - lap * 2) / scale, right: (col * side + side + lap * 2) / scale, bottom: (row * side + side + lap * 2) / scale };
  return (
    <div className="map-square" style={{ left: col * side - lap, top: row * side - lap, width: side + lap * 2, height: side + lap * 2 }}>
      <svg style={{ left: -lap, top: -lap }} width={size} height={size} viewBox={`${box.left} ${box.top} ${size / scale} ${size / scale}`}>
        <City {...city} box={box} />
      </svg>
    </div>
  );
});

/**
 * The city going past under a car. Drawing it is a lot of work and some browsers do all of it again
 * whenever it moves, so it's cut into squares that are drawn once each and slid along. There are only
 * ever the ones round the car, and the next ones are got ready one at a time. So are all of them while
 * they're `hidden` behind the whole city.
 */
function Squares({ corner, shape, scale, hidden, ...city }: { corner: Corner; shape: { width: number; height: number }; scale: number; hidden: boolean } & Omit<CityProps, 'box'>) {
  const have = useRef<readonly string[]>([]);
  const last = useRef(0);
  const now = performance.now();
  const close = new Set(squaresNear(corner, shape, GONE));
  const kept = have.current.filter((at) => close.has(at));
  const missing = (room: number) => squaresNear(corner, shape, room).filter((at) => !kept.includes(at));
  let next = hidden ? [] : missing(0);
  if (next.length === 0 && now - last.current > APART) next = [...missing(0), ...missing(READY)].slice(0, 1);
  if (next.length > 0) last.current = now;
  have.current = [...kept, ...next];
  return have.current.map((at) => <Square key={at} at={at} scale={scale} {...city} />);
}

export function CityMap({
  city,
  view,
  shape,
  light,
  conditions,
  place,
  focus,
  smooth = true,
  close,
  shade,
  routes,
  along = [],
  nudged,
  above,
  children,
}: {
  city: CityId;
  view: View;
  /** Size on screen, in CSS pixels. */
  shape: { width: number; height: number };
  light: Light;
  conditions: readonly ActiveCondition[];
  /** Where you're going. Its pin and its name are drawn here. */
  place?: Place;
  /** You, or the car you're watching. Whatever's going on out there goes by this. */
  focus?: Point;
  /** Glide to a new view. Off while following a car, which already moves smoothly. */
  smooth?: boolean;
  /** Where the map's about to be following a car, and how close up. From there on it's done with `Squares`. */
  close?: View;
  /** Between the streets and everything that's on them. */
  shade?: ReactNode;
  /** They go under the signs, and everything else goes on top. */
  routes?: ReactNode;
  /** The junctions those go through, so that they don't cover up anybody's name. */
  along?: readonly (readonly NodeId[])[];
  /** A landmark that somebody's just tapped. `n` is different each time. */
  nudged?: { id: LandmarkId; n: number };
  /** What's got to be read whatever the weather. */
  above?: ReactNode;
  children?: ReactNode;
}) {
  const key = conditions.map(keyOf).join();
  const scale = shape.width / view.width;
  // They only come in one size, so until the zoom's over it's the whole city, with them behind it.
  const sliding = close !== undefined && view.width === close.width;
  const cornerOf = (at: View, scale: number): Corner => [whole(shape.width / 2 - at.x * scale), whole(shape.height / 2 - at.y * scale)];
  const slideTo = ([x, y]: Corner) => `translate(${x}px, ${y}px)`;
  const transform = sliding
    ? `${slideTo(cornerOf(view, scale))} scale(${scale})`
    : `translate(${shape.width / 2}px, ${shape.height / 2}px) scale(${scale}) translate(${-view.x}px, ${-view.y}px)`;
  const sizesAt = (scale: number) => ({ '--name': `${nameSize(scale) / scale}px`, '--landmark': `${LANDMARK_NAME / scale}px` }) as CSSProperties;
  const moves = { className: `map-camera ${smooth ? 'map-camera-smooth' : ''} ${scale < NAMED ? 'map-camera-wide' : ''}`, style: { ...sizesAt(scale), transform } };
  const moving = useRef<SVGGElement>(null);
  const { under, over } = useOutside(city, key, light, focus ?? place ?? view, place, moving);
  const paper = { width: '100%', height: '100%', viewBox: `0 0 ${shape.width} ${shape.height}`, preserveAspectRatio: 'xMidYMid slice' };
  const streets = { city, conditions: key };
  const names = named(city, scale, place);
  const near = close && { scale: shape.width / close.width, corner: cornerOf(close, shape.width / close.width) };
  return (
    <div className={`map map-${city} map-${light}`} aria-hidden="true">
      {near && (
        <div className={`map-camera map-squares ${smooth ? 'map-camera-smooth' : ''}`} style={{ ...sizesAt(near.scale), transform: slideTo(near.corner) }}>
          <Squares {...near} {...streets} shape={shape} hidden={!sliding} names={named(city, near.scale, place)} />
        </div>
      )}
      {!sliding && (
        <svg {...paper}>
          <g {...moves}>
            <City {...streets} names={names} />
          </g>
        </svg>
      )}
      <Layer ref={under} />
      {shade}
      <svg {...paper}>
        <g {...moves} ref={moving}>
          {nudged && <Nudged key={nudged.n} city={city} id={nudged.id} named={names.split(',').includes(nudged.id)} />}
          {routes}
          {along.length > 0 && <NamesOver city={city} scale={scale} names={names} routes={along} />}
          {conditions.flatMap((item) => signsOf(item).map((sign, i) => <Sign key={`${item.id}${i}`} {...sign} k={1 / scale} />))}
          {children}
          {place && <PinMarker place={place} k={1 / scale} />}
        </g>
      </svg>
      <Layer ref={over} hidden />
      {above && (
        <svg {...paper}>
          <g {...moves}>{above}</g>
        </svg>
      )}
    </div>
  );
}

/**
 * A landmark with its name, jumping up and down on top of itself. The one that's part of the city can't,
 * because then all of it would have to be drawn again. It never gets smaller than that one, which would show.
 */
function Nudged({ city, id, named }: { city: CityId; id: LandmarkId; named: boolean }) {
  const [over, setOver] = useState(false);
  const it = drawn(city).landmarks.find((landmark) => landmark.id === id);
  if (over || !it) return null;
  const Drawing = LANDMARKS[id];
  return (
    <g transform={`translate(${it.x} ${it.y})`}>
      <g className="map-nudged" onAnimationEnd={() => setOver(true)}>
        <Drawing />
        {named && <Name x={0} y={3} rows={it.rows} className="map-name" />}
      </g>
    </g>
  );
}

/* Things on the map. Sizes are in map units, so `k` undoes the zoom. */

/** Where to put the sign that says what's going on, and which colour. A portal's got two ends. */
function signsOf(item: ActiveCondition) {
  const trouble = troubleOf(item);
  if (!trouble) return [];
  const { site, shut, portals } = trouble;
  const how = portals.size > 0 ? 'portal' : shut.size > 0 ? 'shut' : 'slow';
  return [site.at, ...(site.out ? [site.out] : [])].map(([x, y]) => ({ x, y, id: item.id, how }));
}

function Sign({ x, y, id, how, k }: Point & { id: ConditionId; how: string; k: number }) {
  return (
    <g style={{ transform: `translate(${x}px, ${y}px) scale(${k})` }} className={`sign sign-${how}`}>
      <ellipse cx={0} cy={1} rx={6} ry={2.6} fill={INK} opacity={0.25} />
      <path d="M0 0v-26" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M0 0v-26" stroke="#fff" strokeWidth={1.6} />
      <circle cx={0} cy={-36} r={15} className="sign-ring" stroke={INK} strokeWidth={2.4} />
      <circle cx={0} cy={-36} r={11.5} fill="#fff" />
      <g transform="translate(-9.6 -45.6) scale(.6)">
        <Picture name={id} />
      </g>
    </g>
  );
}

export function CarMarker({ city, x, y, angle = 0, color, k, chosen, hops = 0 }: Point & { city: CityId; angle?: number; color: string; k: number; chosen?: boolean; /** Goes up each time it's tapped. */ hops?: number }) {
  return (
    <g style={{ transform: `translate(${x}px, ${y}px) rotate(${angle}deg) scale(${k * (chosen ? 1.35 : 1)})` }} className="car-marker">
      <g key={hops} className={hops ? 'car-hop' : undefined}>
        <Taxi city={city} color={color} />
      </g>
    </g>
  );
}

/** Something's about to happen. It doesn't say what. */
export const WarningMarker = ({ x, y, k }: Point & { k: number }) => (
  <g style={{ transform: `translate(${x}px, ${y}px) scale(${k})` }}>
    <g className="warning-marker" stroke={INK} strokeWidth={5} strokeLinejoin="round" paintOrder="stroke">
      <path d="M-7.5-64h15l-3.6 26h-7.8z" />
      <circle cy={-28} r={5.2} />
    </g>
  </g>
);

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

/** How long a way there takes, and half the room it needs on screen. */
export const lengthOf = (minutes: number) => {
  const says = `${Math.round(minutes)} min`;
  return { says, half: { x: says.length * 3.7 + 8, y: 12 } };
};

/** That, on the road it's about, or this many CSS pixels away from it. */
export function RideLength({ x, y, across, down, k, minutes }: Point & { across: number; down: number; k: number; minutes: number }) {
  const { says, half } = lengthOf(minutes);
  return (
    <g style={{ transform: `translate(${x}px, ${y}px) scale(${k}) translate(${across}px, ${down}px)` }} className="ride-length">
      <rect x={-half.x} y={-half.y} width={half.x * 2} height={half.y * 2} rx={6} strokeWidth={2} />
      <text y={5.4}>{says}</text>
    </g>
  );
}

/** Where a route goes up onto another level, or down to one. It's the middle of the ramp, however many corners that's got. */
function climbsOf(route: readonly NodeId[]) {
  const ramps: NodeId[][] = [];
  let climbing = false;
  for (const { from, to, road } of stretches(route)) {
    if (road.ramp && !climbing) ramps.push([from.id]);
    if (road.ramp) ramps[ramps.length - 1]?.push(to.id);
    climbing = road.ramp;
  }
  return ramps.flatMap((ramp) => {
    const [first, last] = [ramp[0], ramp[ramp.length - 1]].map((id) => nodeAt(id as NodeId).level) as [number, number];
    return first === last ? [] : [{ ...alongRoute(ramp, 0.5), up: last > first }];
  });
}

export function Route({ route, k, kind, done }: { route: readonly NodeId[]; k: number; kind: 'main' | 'pickup'; /** Share already driven. */ done?: number }) {
  // All one piece, unless there's a portal in it. Then it stops at one end and carries on from the other.
  const drawn = (share: number) => driven(route, share).map(line).join('');
  const d = drawn(1);
  return (
    <g className={`route route-${kind}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} className="route-edge" strokeWidth={9 * k} />
      <path d={d} className="route-line" strokeWidth={5 * k} />
      {done !== undefined && <path d={drawn(done)} className="route-done" strokeWidth={5 * k} />}
      {kind === 'main' &&
        climbsOf(route).map(({ x, y, up }) => (
          <g key={`${x} ${y}`} style={{ transform: `translate(${x}px, ${y}px) scale(${up ? k : `${k}, ${-k}`})` }} className="climb">
            <circle r={8.5} strokeWidth={2.2} />
            <path d="M-3.8 1.9 0-2.2l3.8 4.1" strokeWidth={2.8} />
          </g>
        ))}
    </g>
  );
}
