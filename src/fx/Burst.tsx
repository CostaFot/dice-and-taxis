import { type RefObject, useEffect, useRef } from 'react';
import { stamp } from '../art/bits.ts';
import { type Bit, type Box, drift, toss } from './air.ts';
import { type BurstId, BURSTS } from './bursts.ts';
import { fit, paintAir, sharpness } from './canvas.ts';
import { hold } from './hold.ts';
import { type Paint, paints } from './paint.ts';

/** Anyone who's asked their phone for less movement gets none of this. */
let calm: MediaQueryList | undefined;
export const still = (): boolean => (calm ??= window.matchMedia('(prefers-reduced-motion: reduce)')).matches;

const air: Bit[] = [];
let canvas: HTMLCanvasElement | null = null;
let running = false;
let last = 0;
/** Seconds a frame has been taking. */
let pace = 1 / 60;
/** Slower than this and the phone's struggling, so it gets half as much. */
const STRUGGLING = 1 / 42;

function begin(): void {
  if (running || !canvas) return;
  running = true;
  canvas.hidden = false;
  const context = canvas.getContext('2d') as CanvasRenderingContext2D;
  const sharp = fit(canvas);
  const color = paints(canvas);
  last = performance.now();
  requestAnimationFrame(function frame(now) {
    const since = Math.max(0, (now - last) / 1000);
    last = now;
    pace += (Math.min(since, 0.1) - pace) * 0.06;
    drift(air, Math.min(since, 0.05));
    if (canvas) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      paintAir(context, air, sharp, color);
      if (air.length > 0) {
        requestAnimationFrame(frame);
        return;
      }
      canvas.hidden = true;
    }
    running = false;
  });
}

/** Draws what these are going to need, so the phone isn't doing it in the middle of the show. */
export function getReady(ids: readonly BurstId[], cars: readonly Paint[] = ['cab']): void {
  if (!canvas || still()) return;
  const color = paints(canvas);
  const sharp = sharpness();
  for (const { bit, colors, size: [smallest, largest], grow = 1 } of ids.flatMap((id) => BURSTS[id])) {
    for (const look of [bit].flat()) {
      if (look === 'ring') continue;
      for (const paint of colors.flatMap((each) => (each === 'car' ? cars : each))) for (const size of [smallest, (smallest + largest) / 2, largest]) stamp(look, paint, color, size * Math.max(1, grow) * sharp);
    }
  }
}

/** Sets something off around this. `aim` turns the whole thing, in degrees clockwise. Some of them are the colour of a car. */
export function setOff(id: BurstId, from: Element | Box, aim = 0, car: Paint = 'cab'): void {
  if (!canvas || still()) return;
  const phone = (canvas.parentElement as HTMLElement).getBoundingClientRect();
  const { x, y, width, height } = from instanceof Element ? from.getBoundingClientRect() : from;
  const box = { x: x - phone.x, y: y - phone.y, width, height };
  for (const { colors, ...thrown } of BURSTS[id]) {
    toss(air, { ...thrown, colors: colors.map((paint) => (paint === 'car' ? car : paint)), aim: (thrown.aim ?? 0) + aim }, box, pace > STRUGGLING ? 0.5 : 1);
  }
  begin();
}

// Always the same function, or React would take the canvas away and give it back every time the clock moves.
const hang = (node: HTMLCanvasElement | null) => {
  canvas = node;
  if (!node) air.length = 0;
};

/** The screen's own air: one canvas in front of everything, and nothing at all when it's empty. */
export const Air = () => <canvas className="air" aria-hidden="true" hidden ref={hang} />;

/** What's gone off already, so that pausing and coming back doesn't set it off again. */
const had = new Set<string>();

interface Moment {
  /** Seconds to wait first. */
  wait?: number;
  /** Something only this moment is called, if it should never happen twice. */
  once?: string;
  /** Goes by what's in front of it, instead of what it's inside. */
  beside?: boolean;
}

/** Does something with whatever this is put in, as soon as somebody can see it. */
function useMoment({ wait = 0, once, beside }: Moment, act: (around: Element) => void): RefObject<HTMLSpanElement | null> {
  const here = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const around = beside ? here.current?.previousElementSibling : here.current?.parentElement;
    if (!around || (once && had.has(once))) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const eyes = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        eyes.disconnect();
        timer = setTimeout(() => {
          if (once) had.add(once);
          act(around);
        }, wait * 1000);
      },
      { threshold: 0.5 },
    );
    eyes.observe(around);
    return () => {
      eyes.disconnect();
      clearTimeout(timer);
    };
  }, []);
  return here;
}

/** Sets something off from whatever it's put in. */
export const Burst = ({ of, car, ...moment }: Moment & { of: BurstId; car?: Paint }) => <span ref={useMoment(moment, (around) => setOff(of, around, 0, car))} hidden />;

/** The same, from both bottom corners of the phone. */
export const Salute = ({ of, ...moment }: Moment & { of: BurstId }) => {
  const here = useMoment(moment, () => {
    const phone = canvas?.parentElement?.getBoundingClientRect();
    if (!phone) return;
    const corner = { y: phone.bottom + 10, width: 0, height: 0 };
    setOff(of, { ...corner, x: phone.left - 6 }, 17);
    setOff(of, { ...corner, x: phone.right + 6 }, -17);
  });
  return <span ref={here} hidden />;
};

const SHAKE = [
  [0, 0, 0],
  [-7, 4, -0.9],
  [6, -5, 0.8],
  [-5, -3, -0.6],
  [4, 3, 0.4],
  [-2, 1, -0.2],
  [0, 0, 0],
] as const;

/** Shakes whatever it's put in, this many times as hard, once it's been stopped dead for so many seconds. */
export const Jolt = ({ weight = 1, after = 0, ...moment }: Moment & { weight?: number; after?: number }) => {
  const here = useMoment(moment, (around) => {
    if (still()) return;
    if (after > 0 && around instanceof HTMLElement) hold(around, after);
    const shake = SHAKE.map(([x, y, turn]) => ({ transform: `translate(${x * weight}px, ${y * weight}px) rotate(${turn * weight}deg) scale(${1 + 0.03 * weight})` }));
    around.animate(shake, { duration: 420, delay: after * 1000 });
  });
  return <span ref={here} hidden />;
};
