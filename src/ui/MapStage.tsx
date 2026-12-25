import { type MouseEvent, type PointerEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { CarMarker, CityMap, lengthOf, type Place, RideLength, Route, type Spot, tagSize, type View, viewOf, WarningMarker, YouMarker } from '../art/CityMap.tsx';
import { FromAbove, StoppedFor } from '../art/inspector.tsx';
import { appointment } from '../content/appointments.ts';
import { driver } from '../content/drivers.ts';
import { setOff, still } from '../fx/Burst.tsx';
import type { BurstId } from '../fx/bursts.ts';
import { answersAt } from '../fx/nearby.ts';
import { legsBy, routeToYou } from '../game/booking.ts';
import { whereHeIs } from '../game/chase.ts';
import { alongRoute, cityOf, nodeAt, type Point } from '../game/city.ts';
import { shareAt } from '../game/pace.ts';
import { atWork } from '../game/powers.ts';
import { troubleOf } from '../game/trouble.ts';
import type { FormId, LandmarkId, Offer, Run, Way } from '../game/types.ts';
import { play } from '../sound/desk.ts';
import { isWarned } from './driving.ts';
import { lightFor } from './format.ts';
import { UNMEASURED, useShape } from './hooks.ts';
import { CutIn, RedLight } from './RedLight.tsx';
import { Sight, useSight } from './Sights.tsx';
import { useStore } from './store.ts';

/** What the top bar and the checker strip cover, plus a little air. */
const INSET = { top: 52, bottom: 24, sides: 20 };
/** The same with your face hanging off the top bar, which it does until you get there. */
const FACED = { ...INSET, top: 96 };
/** The same when there's hardly any map left, on a short phone or over a long receipt. */
const TIGHT = { top: 47, bottom: 14, sides: 20 };
/** How far your face reaches down from the top, and either side of the middle with room for a pin. */
const BESIDE = { bottom: 86, half: 58 };
/** How much closer up it has to be over there to be worth moving for. */
const CLOSER = 1.35;
/** Map units across the screen while following a car. */
const CLOSE_UP = 470;

/** How far it is from the middle of the car you're in to the back of it, in CSS pixels. */
const BUMPER = 25;

/** Near enough to the right zoom that nobody would see the rest, which would otherwise take it another ten seconds. */
const THERE = 0.005;
const nearly = (view: View, width: number) => Math.abs(width - view.width) < width * THERE;

/** Further than this between down and up, in CSS pixels, and it was a drag. */
const DRAGGED = 10;
/** Milliseconds the city needs before it does something else about being tapped, and how often it bothers. */
const NOTICES = 700;
const BOTHERS = 0.75;
/** And between one toot and the next. */
const TOOTS = 1200;

/** How far along a road to try writing how long it is, the best places first. */
const PLACES = [0.5, 0.45, 0.55, 0.4, 0.6, 0.35, 0.65, 0.3, 0.7, 0.25, 0.75, 0.2, 0.8, 0.15, 0.85];

/** Part of the map in CSS pixels, from its top left corner. */
interface Patch {
  left: number;
  right: number;
  top: number;
  bottom: number;
}
const apart = (a: Patch, b: Patch) => a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom;

/**
 * Where to write how long each way takes: on the road itself, and clear of everything that's `taken`. It keeps off what's
 * `nice` to see as well, if there's anywhere left. When there isn't enough road, it goes next to it. If they don't all fit
 * there either, there aren't any.
 */
function lengthsOn(ways: readonly Way[], taken: readonly Patch[], nice: readonly Patch[], shape: { width: number; height: number }, onScreen: (at: Point) => Point) {
  const full = [...taken];
  const roads = ways.map(({ route }) => Array.from({ length: 41 }, (_, i) => onScreen(alongRoute(route, i / 40))));
  const lengths = ways.flatMap(({ route, minutes }, i) => {
    const { half } = lengthOf(minutes);
    const beside = [[0, half.y + 9], [half.x + 9, 0], [-half.x - 9, 0], [0, -half.y - 9]] as const;
    const tries = [
      ...[nice, []].flatMap((clear) => PLACES.map((share) => ({ share, clear, across: 0, down: 0 }))),
      ...beside.flatMap(([across, down]) => PLACES.map((share) => ({ share, clear: [], across, down }))),
      // Or next to the pin, where there's nearly always room.
      ...([[half.x + 21, -20], [-half.x - 21, -20], [0, half.y + 9]] as const).map(([across, down]) => ({ share: 1, clear: [], across, down })),
    ];
    for (const { share, clear, across, down } of tries) {
      const at = alongRoute(route, share);
      const on = onScreen(at);
      const [x, y] = [on.x + across, on.y + down];
      const patch = { left: x - half.x - 3, right: x + half.x + 3, top: y - half.y - 3, bottom: y + half.y + 3 };
      const inside = patch.left > 2 && patch.right < shape.width - 2 && patch.top > INSET.top - 4 && patch.bottom < shape.height - 12;
      const crossed = roads.some((road, other) => other !== i && road.some((p) => !apart(patch, { left: p.x, right: p.x, top: p.y, bottom: p.y })));
      if (!inside || crossed || [...full, ...clear].some((it) => !apart(patch, it))) continue;
      full.push(patch);
      return [{ x: at.x, y: at.y, across, down, minutes }];
    }
    return [];
  });
  return lengths.length === ways.length ? lengths : [];
}

/** The last place that was tapped, and what was there. */
interface Tap {
  n: number;
  x: number;
  y: number;
  /** The taxi, if it was one: whose, by its key, or the one you're in. */
  taxi?: number | 'yours';
  landmark?: LandmarkId;
}

/** Follows a moving target smoothly, from wherever it is once the map's been `measured`. Still views are left to CSS. */
function useCamera(target: View, following: boolean, measured: boolean): View {
  const camera = useRef<View>(null);
  const then = useRef(0);
  const now = performance.now();
  if (!measured) return target;
  if (!following || !camera.current) {
    camera.current = target;
  } else {
    const ease = 1 - Math.exp((-Math.min(100, now - then.current) / 1000) * 3.2);
    const from = camera.current;
    camera.current = {
      x: from.x + (target.x - from.x) * ease,
      y: from.y + (target.y - from.y) * ease,
      width: nearly(from, target.width) ? target.width : from.width + (target.width - from.width) * ease,
    };
  }
  then.current = now;
  return camera.current;
}

interface MapStageProps {
  run: Run;
  selected?: Offer | null;
  /** Somebody's just turned into something that the whole city has to stop for. */
  raging?: FormId | null;
  children?: ReactNode;
}

export function MapStage({ run, selected, raging, children }: MapStageProps) {
  const frame = useRef<HTMLDivElement>(null);
  const shape = useShape(frame);
  const tight = shape.height < 170;
  const { journey, ride, phase, market, city = 'normal' } = run;
  const arrived = phase === 'results' || run.ending !== null;
  const inset = tight ? TIGHT : arrived ? INSET : FACED;
  const here = nodeAt(journey.from);
  const { x, y } = nodeAt(journey.to);
  // The sheet says where it is too, so the name's the first thing to go.
  const there: Place = { x, y, name: tight ? '' : appointment(journey.appointment).place };
  const route = ride?.route ?? (journey.ways[journey.way] ?? journey.ways[0])?.route ?? [];
  const riding = (phase === 'ride' || phase === 'encounter') && ride !== null;
  const car = riding ? alongRoute(ride.route, ride.done) : null;
  const behind = riding ? whereHeIs(run, ride) : null;
  const him = riding && behind !== null ? alongRoute(ride.route, behind) : null;

  // In the middle of what the top bar leaves.
  const closeUp = ({ x, y }: { x: number; y: number }): View => ({ x, y: y - (CLOSE_UP / shape.width) * (inset.top / 2), width: CLOSE_UP });
  let target: View;
  if (car) {
    target = closeUp(car);
  } else if (phase === 'pickup' && ride) {
    // As close up as the ride's going to be, if they're near enough. Then there's nothing to zoom when it starts, which is slow.
    target = viewOf([...ride.pickup.route.map(nodeAt), here].map((p) => ({ ...p, above: 16, beside: 16 })), shape, inset, shape.width / CLOSE_UP);
    if (nearly(target, CLOSE_UP)) target.width = CLOSE_UP;
  } else if (phase === 'booking' && tight) {
    // Getting everybody in would park them on top of each other.
    const scale = 0.32;
    target = { x: here.x, y: here.y + (inset.bottom - inset.top) / 2 / scale, width: shape.width / scale };
  } else if (phase === 'booking') {
    // Who's near, not where you're going. The street is what matters until you're in a car.
    const spots: Spot[] = [{ x: here.x - 165, y: here.y - 165 }, { x: here.x + 165, y: here.y + 165 }];
    if (selected) spots.push({ ...nodeAt(selected.node), above: 14, beside: 20 });
    target = viewOf(spots, shape, inset);
  } else if (arrived) {
    target = viewOf([{ ...there, above: tagSize(there).above, beside: 170 }], shape, inset);
  } else {
    const ways: Spot[] = journey.ways.flatMap((way) => way.route.map(nodeAt));
    const spots = () => {
      const tag = tagSize(there);
      return [...ways, { ...there, above: tag.above, beside: tag.half }, { ...here, above: 16, beside: 16 }];
    };
    target = viewOf(spots(), shape, inset);
    const top = Math.min(...spots().map(({ y, above = 0 }) => shape.height / 2 + (y - target.y) * (shape.width / target.width) - above));
    // A long way on a short map ends up under your face, or so small that it could be anywhere. Then it all goes to one
    // side of it, and the pin does without its name.
    const room = shape.width / 2 - BESIDE.half + TIGHT.sides;
    const { name } = there;
    there.name = '';
    const side = viewOf(spots(), { ...shape, width: room }, TIGHT);
    const scale = room / side.width;
    if (top < BESIDE.bottom || scale > CLOSER * (shape.width / target.width)) target = { x: side.x + (shape.width - room) / 2 / scale, y: side.y, width: shape.width / scale };
    else there.name = name;
  }
  const measured = shape !== UNMEASURED;
  const view = useCamera(target, riding, measured);
  const k = view.width / shape.width;
  const pickup = phase === 'pickup' && ride ? alongRoute(ride.pickup.route, shareAt(legsBy(run, atWork(run, ride), ride.pickup.route), 1 - ride.pickup.left / ride.pickup.total)) : null;

  /** What's drawn over the road before you've set off, which is as good as it gets for reading how long it is. */
  const lengths = () => {
    const onScreen = ({ x, y }: Point): Point => ({ x: shape.width / 2 + (x - view.x) / k, y: shape.height / 2 + (y - view.y) / k });
    const round = (at: Point, half: number, above: number, below: number): Patch => {
      const { x, y } = onScreen(at);
      return { left: x - half, right: x + half, top: y - above, bottom: y + below };
    };
    const tag = tagSize(there);
    const signs = run.conditions.flatMap((item) => {
      const site = troubleOf(item)?.site;
      return site ? [site.at, ...(site.out ? [site.out] : [])] : [];
    });
    const taken = [
      round(there, 16, 40, 4),
      round(there, tag.half, tag.above, -40),
      round(here, 14, 14, 14),
      ...signs.map(([x, y]) => round({ x, y }, 17, 53, 3)),
      { left: shape.width / 2 - 40, right: shape.width / 2 + 40, top: 0, bottom: BESIDE.bottom },
    ];
    const way = journey.ways[journey.way] ?? journey.ways[0];
    // A landmark's drawn at the size of the map, and its name's under it and isn't.
    const landmarks = cityOf(city).plan.landmarks.map(({ at: [x, y] }) => round({ x, y }, 30 / k, 70 / k, 24));
    return lengthsOn(journey.event ? journey.ways : way ? [way] : [], taken, landmarks, shape, onScreen);
  };

  const light = lightFor(run);
  const [sight, show] = useSight(city, phase === 'ride' ? car : null, run.notice);
  const [tap, setTap] = useState<Tap | null>(null);
  const finger = useRef<readonly [x: number, y: number]>(null);
  const noticed = useRef<{ at: number; what?: BurstId; toot: number }>({ at: -Infinity, toot: -Infinity });
  const press = ({ clientX, clientY }: PointerEvent) => {
    finger.current = [clientX, clientY];
  };
  /**
   * Whatever's under a finger: a sign says what's going on there, and a landmark says what it is. Everywhere else the
   * city only shows it's noticed. None of it does anything to the day.
   */
  const ask = ({ clientX, clientY, target: hit, currentTarget }: MouseEvent) => {
    if (!(hit as Element).closest('.map')) return;
    const [downX, downY] = finger.current ?? [clientX, clientY];
    if (Math.hypot(clientX - downX, clientY - downY) > DRAGGED) return;
    const box = currentTarget.getBoundingClientRect();
    const touched: Tap = { n: (tap?.n ?? 0) + 1, x: clientX - box.left, y: clientY - box.top };
    setTap(touched);
    if (tight) return;
    // How far away it is on screen, from halfway up the drawing.
    const away = ([x, y]: readonly [x: number, y: number], up: number) => Math.hypot(shape.width / 2 + (x - view.x) / k - (clientX - box.left), shape.height / 2 + (y - view.y) / k - up - (clientY - box.top));
    const sign = run.conditions.find((item) => away(troubleOf(item)?.site.at ?? [Infinity, 0], 32) < 26);
    if (sign) {
      document.getElementById(`about-${sign.id}`)?.showPopover();
      return;
    }
    const now = performance.now();
    const taxis: { key: number | 'yours'; at: Point }[] = car ? [{ key: 'yours', at: car }] : pickup ? [{ key: 'yours', at: pickup }] : phase === 'booking' ? market.slots.flatMap((offer) => (offer ? [{ key: offer.key, at: nodeAt(offer.node) }] : [])) : [];
    const taxi = taxis.find(({ at }) => away([at.x, at.y], 0) < 24);
    if (taxi) {
      setTap({ ...touched, taxi: taxi.key });
      if (now - noticed.current.toot > TOOTS) {
        noticed.current.toot = now;
        play([{ play: 'toot' }]);
      }
      return;
    }
    const [near] = cityOf(city).plan.landmarks.map((landmark) => ({ landmark, far: away(landmark.at, 40 / k) })).sort((a, b) => a.far - b.far);
    if (near && near.far < Math.max(24, 44 / k)) {
      setTap({ ...touched, landmark: near.landmark.id });
      show(near.landmark);
      return;
    }
    if (now - noticed.current.at < NOTICES || Math.random() > BOTHERS) return;
    const answers = answersAt(cityOf(city), { x: view.x + (touched.x - shape.width / 2) * k, y: view.y + (touched.y - shape.height / 2) * k }).filter((it) => it !== noticed.current.what);
    const what = answers[Math.floor(Math.random() * answers.length)] as BurstId;
    noticed.current = { ...noticed.current, at: now, what };
    setOff(what, { x: clientX - 14, y: clientY - 10, width: 28, height: 20 });
  };

  const hops = tap?.taxi === 'yours' ? tap.n : 0;

  // Before you've picked a way they both look the same, so neither looks picked.
  const others = phase === 'brief' && journey.event ? journey.ways.slice(1).map((way) => way.route) : [];
  const theirs = phase === 'booking' && selected ? routeToYou(run, selected.node) : phase === 'pickup' && ride ? ride.pickup.route : null;
  const routes = (
    <>
      {others.map((other, i) => <Route key={i} route={other} k={k} kind="main" />)}
      <Route route={route} k={k} kind="main" done={riding ? ride.done : undefined} />
      {theirs && <Route route={theirs} k={k} kind="pickup" />}
    </>
  );

  const rages = raging && measured && !tight && !still();

  const { feel } = useStore();
  const warned = feel.brakes === true && measured && isWarned(run);
  useEffect(() => {
    const box = frame.current?.getBoundingClientRect();
    if (!warned || !car || !box) return;
    // Off the back wheels.
    const turn = (car.angle * Math.PI) / 180;
    const x = box.left + shape.width / 2 + (car.x - view.x) / k - Math.cos(turn) * BUMPER;
    const y = box.top + shape.height / 2 + (car.y - view.y) / k - Math.sin(turn) * BUMPER;
    setOff('skid', { x: x - 5, y: y - 5, width: 10, height: 10 }, car.angle - 90);
  }, [warned]);

  return (
    <div className="stage" ref={frame} onPointerDown={press} onClick={ask}>
      {measured && (
        <CityMap
          city={city}
          view={view}
          shape={shape}
          light={light}
          conditions={run.conditions}
          place={there}
          focus={car ?? pickup ?? (arrived ? there : here)}
          smooth={!riding}
          close={riding || (phase === 'pickup' && view.width === CLOSE_UP) ? { ...view, width: CLOSE_UP } : phase === 'pickup' ? closeUp(here) : undefined}
          routes={routes}
          shade={rages && <RedLight shape={shape} />}
          along={[...others, route, ...(theirs ? [theirs] : [])]}
          nudged={tap?.landmark && { id: tap.landmark, n: tap.n }}
          above={phase === 'brief' && lengths().map((it, i) => <RideLength key={i} {...it} k={k} />)}
        >
          {!riding && !arrived && <YouMarker x={here.x} y={here.y} k={k} />}
          {phase === 'booking' &&
            market.slots.map((offer) => {
              if (!offer) return null;
              const spot = nodeAt(offer.node);
              const next = routeToYou(run, offer.node)[1];
              const facing = next === undefined ? here : nodeAt(next);
              const angle = (Math.atan2(facing.y - spot.y, facing.x - spot.x) * 180) / Math.PI;
              return (
                <CarMarker
                  key={offer.key}
                  city={city}
                  x={spot.x}
                  y={spot.y}
                  angle={angle}
                  k={k}
                  color={driver(offer.driver).car}
                  chosen={offer.key === selected?.key}
                  hops={tap?.taxi === offer.key ? tap.n : 0}
                />
              );
            })}
          {pickup && ride && <CarMarker city={city} {...pickup} k={k * 1.25} color={driver(ride.driver).car} hops={hops} />}
          {him && (
            <g className="inspector-marker" style={{ transform: `translate(${him.x}px, ${him.y}px) scale(${k * 1.5})` }}>
              <g style={{ transform: `rotate(${him.angle}deg)` }}>
                <FromAbove city={city} />
              </g>
              {ride?.lost !== undefined && <StoppedFor city={city} angle={him.angle} />}
            </g>
          )}
          {car && ride && <CarMarker city={city} {...car} k={k * 1.5} color={driver(ride.driver).car} hops={hops} />}
          {warned && car && <WarningMarker x={car.x} y={car.y} k={k} />}
        </CityMap>
      )}
      {rages && ride && <CutIn id={ride.driver} form={raging} />}
      {tap && <span key={tap.n} className="tapped" style={{ left: tap.x, top: tap.y }} />}
      {children}
      {sight && !tight && <Sight of={sight} />}
    </div>
  );
}
