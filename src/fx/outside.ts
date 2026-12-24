import { type RefObject, useEffect, useRef } from 'react';
import type { Light } from '../art/backdrops.tsx';
import { type City, cityOf, type Point } from '../game/city.ts';
import { type Trouble, troubleOf, unkey } from '../game/trouble.ts';
import type { CityId, ConditionId } from '../game/types.ts';
import { type Bit, drift, toss } from './air.ts';
import { still } from './Burst.tsx';
import { type Camera, fit, paintAir } from './canvas.ts';
import { derby, festival, strike, zombies } from './crowds.ts';
import { bookCollection, greenSun, highTide, longThing, refolded, regatta, returnsDay, risingRain, roofCount, secondMoon, starsRight, visitingFog, wrongDoors } from './eldritch.ts';
import { broomInspection, broomJam, deadQuestions, dragon, frogfall, glitterhail, guildsProcession, portal, spellstorm, tailwind, trollStrike, wishes, wizardsWar } from './fantasy.ts';
import { acidRain, aurora, buildingMoved, calibration, climateWorks, drones, liftFailure, merger, paidRain, parkingRevolt, rationing, sandstorm, surgeStorm } from './future.ts';
import type { Happening, Scene } from './ground.ts';
import { flood, marathon, market, motorcade, pigeons, pothole, roadworks, schoolRun } from './normal.ts';
import { paints } from './paint.ts';
import { barriers } from './streetlife.ts';
import { aliens, deepOne } from './visitors.ts';
import { fog, golden, leaves, rain, snow } from './weather.ts';

/** In the order they're drawn. The ones that are somewhere in particular are told where. */
export const OUTSIDE: Record<ConditionId, (city: City, trouble: Trouble) => Happening> = {
  deepOne, zombies, strike, derby, festival, aliens,
  flood, pothole, roadworks, market, schoolRun, motorcade, marathon, pigeons,
  buildingMoved, rationing, merger, parkingRevolt, drones, calibration, liftFailure, climateWorks,
  portal, trollStrike, deadQuestions, guildsProcession, wizardsWar, broomInspection, broomJam, dragon,
  highTide, refolded, returnsDay, longThing, regatta, bookCollection, wrongDoors, roofCount,
  golden, leaves, snow, rain, fog,
  aurora, sandstorm, acidRain, paidRain, surgeStorm,
  wishes, tailwind, glitterhail, frogfall, spellstorm,
  greenSun, secondMoon, starsRight, risingRain, visitingFog,
};

/** Map units a second. Slower than this isn't going anywhere, and faster than that is a different car. */
const DRIVING = [3, 900] as const;
/** Seconds without moving before it's stopped. */
const STOPPED = 0.12;

/** What a car leaves behind it. */
function exhaust(): Happening {
  const air: Bit[] = [];
  let due = 0;
  return {
    quiet: () => air.length === 0,
    under({ context, sharp, color, camera, since, focus, heading }) {
      if (heading !== null) {
        const back = ((heading + 180) * Math.PI) / 180;
        const pipe = { x: focus.x + Math.sin(back) * 24, y: focus.y - Math.cos(back) * 24, width: 0, height: 0 };
        for (due += since * 9; due > 1; due--) toss(air, { bit: 'puff', n: 1, colors: ['cream'], size: [7, 12], life: [0.5, 0.9], speed: [8, 24], aim: heading + 180, arc: 50, drag: 1.5, grow: 1.9, ends: 'faint' }, pipe);
      }
      drift(air, since);
      paintAir(context, air, sharp, color, camera);
      context.setTransform(sharp, 0, 0, sharp, 0, 0);
    },
  };
}

interface Going {
  where: CityId;
  ids: string;
  list: Happening[];
  now: number;
}

/** Left here by the last map for the next one, so that nothing jumps when the screen changes. */
let left: Going | null = null;

function take(where: CityId, ids: string): Going {
  const same = left?.ids === ids && left.where === where;
  const active = new Map((ids ? ids.split(',') : []).map(unkey).map((item) => [item.id, item]));
  const list = () =>
    (Object.keys(OUTSIDE) as ConditionId[]).flatMap((id) => {
      const item = active.get(id);
      if (!item) return [];
      const trouble = troubleOf(item) as Trouble;
      const happening = OUTSIDE[id](cityOf(where), trouble);
      if (!trouble || trouble.barriers.length === 0) return [happening];
      return happening.tall ? [barriers(trouble), happening] : [happening, barriers(trouble)];
    });
  const going = left && same ? left : { where, ids, list: [...list(), exhaust()], now: 0 };
  left = null;
  return going;
}

/** Where the city is on the screen right now, which might be halfway to somewhere else. */
function cameraOf(city: Element): Camera {
  const { a, e, f } = new DOMMatrixReadOnly(getComputedStyle(city).transform);
  return { x: e, y: f, scale: a };
}

/** Slower than this and the phone's struggling, so it only gets every other picture. */
const STRUGGLING = 1 / 42;
/** With no more map than this, there isn't one. See `.stage` in app.css. */
const SLIVER = 86;

/**
 * Shows what's going on in the city: one canvas for what's on the ground and one for what's over
 * your head. `ids` are the conditions as `keyOf` has them, and `streets` is the part of the map that moves.
 */
export function useOutside(city: CityId, ids: string, light: Light, focus: Point, pin: Point | undefined, streets: RefObject<SVGGElement | null>) {
  const under = useRef<HTMLCanvasElement>(null);
  const over = useRef<HTMLCanvasElement>(null);
  const at = useRef({ focus, pin });
  at.current = { focus, pin };

  useEffect(() => {
    const [ground, sky, map] = [under.current, over.current, streets.current];
    if (!ground || !sky || !map) return;
    const going = take(city, ids);
    const color = paints(ground);
    sky.hidden = !going.list.some((each) => each.over);
    let last = performance.now();
    let pace = 1 / 60;
    let odd = false;
    let owed = 0;
    let was = at.current.focus;
    let heading: number | null = null;
    let waited = 0;
    let blank = false;
    let shown = '';
    let raf = requestAnimationFrame(function frame(time) {
      raf = requestAnimationFrame(frame);
      const since = Math.max(0, (time - last) / 1000);
      last = time;
      pace += (Math.min(since, 0.1) - pace) * 0.06;
      // However long it's been, it carries on from where it was.
      owed = Math.min(0.1, owed + Math.min(since, 0.05));
      odd = !odd;
      const { clientWidth: width, clientHeight: height } = ground;
      if (height <= SLIVER || (pace > STRUGGLING && odd)) return;

      const camera = cameraOf(map);
      const { focus: here, pin: there } = at.current;
      if (still()) {
        // One picture for each place you look at, and nothing in it moves.
        const now = `${width} ${height} ${camera.x} ${camera.y} ${here.x} ${here.y}`;
        if (now === shown) return;
        shown = now;
        owed = 0;
      }
      if (owed > 0) {
        const [dx, dy] = [here.x - was.x, here.y - was.y];
        const quick = Math.hypot(dx, dy) / owed;
        const driving = quick > DRIVING[0] && quick < DRIVING[1];
        waited = driving ? 0 : waited + owed;
        if (driving) heading = (Math.atan2(dx, -dy) * 180) / Math.PI;
        else if (waited > STOPPED || quick >= DRIVING[1]) heading = null;
      }
      was = here;
      const quiet = heading === null && going.list.every((each) => each.quiet?.());
      if (quiet && blank) return;
      blank = quiet;
      going.now += owed;
      const scene = { width, height, camera, color, since: owed, now: going.now, focus: here, pin: there, heading };
      owed = 0;
      for (const canvas of [ground, sky]) {
        if (canvas.hidden) continue;
        const context = canvas.getContext('2d') as CanvasRenderingContext2D;
        const sharp = fit(canvas);
        context.setTransform(sharp, 0, 0, sharp, 0, 0);
        context.clearRect(0, 0, width, height);
        const all: Scene = { ...scene, context, sharp };
        for (const each of going.list) (canvas === ground ? each.under : each.over)?.(all);
      }
    });
    return () => {
      cancelAnimationFrame(raf);
      left = going;
    };
  }, [ids, light]);

  return { under, over };
}
