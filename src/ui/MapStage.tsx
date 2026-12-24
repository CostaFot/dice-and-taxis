import { type MouseEvent, type PointerEvent, type ReactNode, useRef, useState } from 'react';
import { CarMarker, CityMap, type Place, Route, type Spot, tagSize, type View, viewOf, YouMarker } from '../art/CityMap.tsx';
import { FromAbove } from '../art/inspector.tsx';
import { appointment } from '../content/appointments.ts';
import { driver } from '../content/drivers.ts';
import { setOff, still } from '../fx/Burst.tsx';
import type { BurstId } from '../fx/bursts.ts';
import { answersAt } from '../fx/nearby.ts';
import { routeToYou } from '../game/booking.ts';
import { behindBy } from '../game/chase.ts';
import { alongRoute, cityOf, nodeAt, type Point, routeLength } from '../game/city.ts';
import { troubleOf } from '../game/trouble.ts';
import type { FormId, LandmarkId, Offer, Run } from '../game/types.ts';
import { play } from '../sound/desk.ts';
import { lightFor } from './format.ts';
import { UNMEASURED, useShape } from './hooks.ts';
import { CutIn, RedLight } from './RedLight.tsx';
import { Sight, useSight } from './Sights.tsx';

/** What the top bar and the checker strip cover, plus a little air. */
const INSET = { top: 52, bottom: 24, sides: 20 };
/** The same with your face hanging off the top bar, which it does until you get there. */
const FACED = { ...INSET, top: 90 };
/** The same when there's hardly any map left, on a short phone or over a long receipt. */
const TIGHT = { top: 47, bottom: 14, sides: 20 };
/** How far your face reaches down from the top, and either side of the middle with room for a pin. */
const BESIDE = { bottom: 80, half: 58 };
/** Map units across the screen while following a car. */
const CLOSE_UP = 470;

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
  const gap = riding ? behindBy(run, ride) : null;
  const him = riding && gap !== null ? alongRoute(ride.route, ride.done - gap / routeLength(ride.route)) : null;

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
    if (!tight && top < BESIDE.bottom) {
      // A long way on a short map ends up under your face. Then it goes to one side of it, and the pin does without its name.
      there.name = '';
      target = viewOf(spots(), shape, TIGHT);
      target.x = Math.max(...ways.map((spot) => spot.x)) + BESIDE.half * (target.width / shape.width);
    }
  }
  const measured = shape !== UNMEASURED;
  const view = useCamera(target, riding, measured);
  const k = view.width / shape.width;
  const pickup = phase === 'pickup' && ride ? alongRoute(ride.pickup.route, 1 - ride.pickup.left / ride.pickup.total) : null;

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
            <g className="inspector-marker" style={{ transform: `translate(${him.x}px, ${him.y}px) rotate(${him.angle}deg) scale(${k * 1.5})` }}>
              <FromAbove city={city} />
            </g>
          )}
          {car && ride && <CarMarker city={city} {...car} k={k * 1.5} color={driver(ride.driver).car} hops={hops} />}
        </CityMap>
      )}
      {rages && ride && <CutIn id={ride.driver} form={raging} />}
      {tap && <span key={tap.n} className="tapped" style={{ left: tap.x, top: tap.y }} />}
      {children}
      {sight && !tight && <Sight of={sight} />}
    </div>
  );
}
