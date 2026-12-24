import { type AnimationEvent, type CSSProperties, memo, type RefObject, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { BootGoose, BootLeak, CabBack, CabFront, Lamp, MOUTH } from '../art/Cab.tsx';
import { Picture } from '../art/icons.tsx';
import { driver } from '../content/drivers.ts';
import { PERK_LIST, perkAt } from '../content/perks.ts';
import { getReady, setOff, still } from '../fx/Burst.tsx';
import { fit } from '../fx/canvas.ts';
import { Layer } from '../fx/Layer.tsx';
import { paintBeams, paintRays } from '../fx/light.ts';
import { paints } from '../fx/paint.ts';
import { levelFor, perkChoices, perksOwed, type Save } from '../game/progress.ts';
import type { DriverId, Perk, PerkId } from '../game/types.ts';
import type { Turns } from '../sound/boot.ts';
import { play } from '../sound/desk.ts';
import { FIELD, STRIP, useStatusBar } from './hooks.ts';
import { Corner, Sheet } from './parts.tsx';
import { game } from './store.ts';

/**
 * Picking a perk. They're in the boot of the last taxi you were in: you open it, light and most of
 * what's in there come out, three pictures go round and stop, and you keep one.
 */

/**
 * When each reel starts going round and when it stops, in seconds after the lid goes up. Left, then
 * right, then the middle one, which makes you wait. Only one goes round at a time: three at once
 * is more flashing than anybody should have to look at.
 */
type Turn = readonly [starts: number, stops: number];
const TURNS: readonly Turn[] = [[0.12, 1.05], [1.75, 2.95], [0.95, 1.85]];
/** The same when it's the second perk in a row, because you've seen it. */
const TURNS_AGAIN: readonly Turn[] = [[0.1, 0.7], [1.15, 1.95], [0.6, 1.25]];
/** Seconds from the tap to the lid, and from the last picture stopping to choosing. */
const CROUCH = 0.13;
const ADMIRE = 0.55;
/** Seconds before another tap counts, so that tapping twice doesn't skip it or pick one. */
const STEADY = 0.45;
/** Seconds into a rattle that the lid jumps. The rattle is in `fx.css`. */
const KNOCK = 1.3;
/** Seconds from choosing to when the goose comes up properly. That's in there as well. */
const GOOSE = 2.9;
/** How far the beams lean, in degrees, and how far apart they start, in pixels. */
const LEAN = [-12, 0, 12];
const APART = 46;
/** How strong the rays are while you choose. */
const DIM = 0.45;
/** Bands of colour up a beam a second. Any faster and it flickers. */
const RUN = 3;

type Stage = 'shut' | 'opening' | 'open';

/** Everything that goes past before the one you get. */
const goingPast = (perk: Perk, [starts, stops]: Turn): PerkId[] => {
  const others = PERK_LIST.filter((other) => other.id !== perk.id).map((other) => other.id);
  const from = Math.floor(Math.random() * others.length);
  return [...Array.from({ length: Math.round(1 + (stops - starts) * 5) }, (_, i) => others[(from + i * 3) % others.length] as PerkId), perk.id];
};

const mouthOf = (cab: Element) => {
  const { x, y, width, height } = cab.getBoundingClientRect();
  return { x: x + MOUTH.x * width, y: y + MOUTH.y * height, width: MOUTH.width * width, height: MOUTH.height * height };
};

/** Moves something from where it was to where it is now. */
function glide(element: Element | null | undefined, from: DOMRect | undefined, duration: number, delay = 0): void {
  if (!element || !from || still()) return;
  const now = element.getBoundingClientRect();
  if (now.width === 0) return;
  const scale = from.width / now.width;
  const [x, y] = [from.x + from.width / 2 - now.x - now.width / 2, from.y + from.height / 2 - now.y - now.height / 2];
  element.animate([{ transform: `translate(${x}px, ${y}px) scale(${scale})` }, { transform: 'none' }], {
    duration: duration * 1000,
    delay: delay * 1000,
    easing: 'cubic-bezier(0.3, 1.25, 0.4, 1)',
    fill: 'backwards',
  });
}

const kick = (element: Element | null) =>
  element?.animate([{ transform: 'none' }, { transform: 'translateY(7px) scale(1.025, 0.96)' }, { transform: 'translateY(-4px)' }, { transform: 'none' }], 220);

/** The light behind the taxi and the beams out of it. Runs for as long as there's any. */
function useLight(stage: Stage, rays: RefObject<HTMLCanvasElement | null>, beams: RefObject<HTMLCanvasElement | null>, cab: RefObject<HTMLElement | null>): void {
  const lit = useRef({ since: 0, beams: 0 });
  useEffect(() => {
    const [back, front, car] = [rays.current, beams.current, cab.current];
    if (stage === 'shut' || !back || !front || !car) return;
    const [behind, before] = [back.getContext('2d'), front.getContext('2d')] as CanvasRenderingContext2D[];
    if (!behind || !before) return;
    const color = paints(back);
    const began = performance.now();
    if (!lit.current.since) lit.current.since = began;
    const had = lit.current.beams;
    let raf = 0;
    const draw = (now: number) => {
      const on = (now - lit.current.since) / 1000 - CROUCH;
      // A frame is timed from when it started, which can be before this did.
      const here = Math.max(0, now - began) / 1000;
      const sharp = fit(back, 1.5);
      const page = back.getBoundingClientRect();
      const mouth = mouthOf(car);
      behind.setTransform(sharp, 0, 0, sharp, 0, 0);
      const spread = still() ? 1 : Math.max(0, Math.min(1, on / 0.3));
      const from = { x: mouth.x + mouth.width / 2 - page.x, y: mouth.y - page.y };
      // Dimmer behind the reading.
      const strong = stage === 'opening' ? 1 : still() ? DIM : Math.max(DIM, 1 - here);
      paintRays(behind, back.clientWidth, back.clientHeight, from, on * 0.14, 1 - (1 - spread) ** 3, strong, color);
      // They shoot out, and go back in once there's something to read.
      const share = stage === 'opening' ? Math.max(had, Math.min(1, (here - CROUCH) / 0.24)) : Math.max(0, had - here / 0.22);
      if (stage === 'opening' ? share > 0 : share > 0 || lit.current.beams > 0) {
        const crisp = fit(front, 1.5);
        before.setTransform(crisp, 0, 0, crisp, 0, 0);
        before.clearRect(0, 0, front.clientWidth, front.clientHeight);
        const at = { x: front.clientWidth / 2, y: front.clientHeight };
        // The sides first, so the middle one is in front.
        for (const i of [0, 2, 1]) {
          paintBeams(before, { x: at.x + (i - 1) * APART, y: at.y }, front.clientHeight * 1.05, [54, 128], [{ lean: LEAN[i] as number, share }], on * RUN + i * 3, color);
        }
      }
      lit.current.beams = share;
      if (!still()) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [stage, rays, beams, cab]);
}

interface ReelProps {
  i: number;
  pictures: readonly PerkId[];
  turn: Turn;
  stopped: boolean;
  /** The last picture in each reel, which is the one you get. */
  winners: RefObject<(HTMLDivElement | null)[]>;
}

const Reel = memo(function Reel({ i, pictures, turn: [starts, stops], stopped, winners }: ReelProps) {
  const winner = (node: HTMLDivElement | null) => {
    winners.current[i] = node;
  };
  const style = { '--lean': `${LEAN[i]}deg`, '--from': `${(i - 1) * APART}px`, '--starts': `${CROUCH + starts}s`, '--turns': `${stops - starts}s`, '--n': pictures.length };
  return (
    <div className="reel" style={style as CSSProperties}>
      <div className={stopped ? 'reel-strip reel-stopped' : 'reel-strip'}>
        {pictures.map((id, n) => (
          <div key={n} className="reel-tile" ref={n === pictures.length - 1 ? winner : undefined}>
            <Picture name={id} size={48} />
          </div>
        ))}
      </div>
    </div>
  );
});

export function Boot({ save, who }: { save: Save; /** Whose taxi it is. */ who?: DriverId | undefined }) {
  const owed = perksOwed(save);
  const level = levelFor(save.points);
  const choices = perkChoices(save);
  const [stage, setStage] = useState<Stage>(() => (still() ? 'open' : 'shut'));
  const [stopped, setStopped] = useState<readonly number[]>([]);
  const [taken, setTaken] = useState<PerkId | null>(null);
  const first = useRef(owed);
  const turns = owed === first.current ? TURNS : TURNS_AGAIN;
  const reels = useMemo(() => choices.map((perk, i) => ({ pictures: goingPast(perk, turns[i] as Turn), turn: turns[i] as Turn })), [owed]);

  const cab = useRef<HTMLDivElement>(null);
  const rays = useRef<HTMLCanvasElement>(null);
  const beams = useRef<HTMLCanvasElement>(null);
  const icons = useRef<(HTMLSpanElement | null)[]>([]);
  const winners = useRef<(HTMLDivElement | null)[]>([]);
  /** Where everything was just before the last change, so it can be moved from there. */
  const was = useRef<{ cab?: DOMRect; winners: (DOMRect | undefined)[] }>({ winners: [] });
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const steady = useRef(0);
  const knocks = useRef(0);
  useLight(stage, rays, beams, cab);

  const after = (seconds: number, act: () => void) => timers.current.push(setTimeout(act, seconds * 1000));
  const settled = () => performance.now() > steady.current;
  const hold = () => {
    steady.current = performance.now() + STEADY * 1000;
  };
  const cancel = () => {
    for (const timer of timers.current) clearTimeout(timer);
    timers.current = [];
  };
  useEffect(() => {
    play(still() ? [{ play: 'star', n: 2 }] : [{ boot: 'parks' }]);
    // Once it's parked.
    after(0.6, () => getReady(['boot', 'lands', 'last']));
    return cancel;
  }, []);

  const settle = () => {
    cancel();
    hold();
    was.current = { cab: cab.current?.getBoundingClientRect(), winners: winners.current.map((tile) => tile?.getBoundingClientRect()) } as typeof was.current;
    setStage('open');
    after(GOOSE, () => play([{ boot: 'honk', over: true }]));
  };

  const skip = () => {
    if (!settled()) return;
    settle();
    // Straight to the last ding.
    play([{ play: 'star', n: 2 }]);
  };

  const open = () => {
    if (stage === 'opening') return;
    cancel();
    hold();
    was.current = { cab: cab.current?.getBoundingClientRect() as DOMRect, winners: [] };
    setStopped([]);
    setTaken(null);
    setStage('opening');
    after(CROUCH, () => cab.current && setOff(owed === first.current ? 'boot' : 'again', mouthOf(cab.current)));
    const last = Math.max(...reels.map(({ turn }) => turn[1]));
    const heard: Turns = reels.map(({ turn: [starts, stops] }) => [CROUCH + starts, CROUCH + stops]);
    play([{ opens: heard }, ...[CROUCH, ...heard.map(([, stops]) => stops)].map((at) => ({ at, buzz: 30 }))]);
    reels.forEach(({ turn: [, stops] }, i) =>
      after(CROUCH + stops, () => {
        setStopped((all) => [...all, i]);
        const tile = winners.current[i];
        if (tile) setOff('lands', tile);
        if (stops === last && cab.current) setOff('last', mouthOf(cab.current));
        kick(cab.current);
      }),
    );
    after(CROUCH + last + ADMIRE, settle);
  };

  // There's another one in there.
  useEffect(() => {
    if (owed !== first.current && !still()) open();
    else setTaken(null);
  }, [owed]);

  useLayoutEffect(() => {
    glide(cab.current, was.current.cab, 0.5);
    if (stage === 'open') choices.forEach((_, i) => glide(icons.current[i], was.current.winners[i], 0.45, i * 0.05));
    was.current = { winners: [] };
  }, [stage]);

  // Dark with the rest of it, until the light comes on.
  useStatusBar(stage === 'shut' ? STRIP : FIELD.day);

  const pick = (perk: Perk, button: Element) => {
    if (taken || !settled()) return;
    setTaken(perk.id);
    setOff('pick', button);
    play([{ play: 'power' }]);
    after(still() ? 0 : 0.5, () => game.perk(perk.id));
  };

  const color = who ? driver(who).car : 'var(--cab)';
  const rattled = (event: AnimationEvent) => {
    if (event.animationName !== 'boot-rattle') return;
    after(KNOCK, () => {
      if (cab.current) setOff('peek', mouthOf(cab.current));
      play([{ boot: 'knocking', n: knocks.current++ }]);
    });
  };

  return (
    <Sheet name={stage === 'open' ? `perks-${owed}` : `boot-${owed}`} className={`sheet-page boot boot-${stage} ${stage === 'shut' ? 'meter' : 'boot-up app-day'}`}>
      <Layer ref={rays} className="boot-rays" aria-hidden="true" />
      <Corner />
      {stage === 'opening' && <div className="boot-skip" onClick={skip} />}
      <header className="boot-words">
        <p className="over">
          Level {level.number}, {level.name}
        </p>
        {stage === 'open' ? (
          <>
            <h1>Pick a perk</h1>
            <p className="lead">You keep it for good.{owed > 1 && ` You’ve got ${owed} to pick.`}</p>
          </>
        ) : (
          <>
            <h1>There’s something in the boot</h1>
            <p className="lead">{who ? `According to ${driver(who).short}, it was already in there.` : 'Nobody’s claimed it.'}</p>
          </>
        )}
      </header>
      {stage === 'open' && (
        <div className="scroll perks">
          {choices.map((perk, i) => {
            const rank = (save.perks[perk.id] ?? 0) + 1;
            const { title, blurb } = perkAt(perk, rank);
            return (
              <button
                key={perk.id}
                type="button"
                className={`perk ${taken ? (taken === perk.id ? 'perk-taken' : 'perk-left') : ''}`}
                onClick={(event) => pick(perk, event.currentTarget)}
              >
                <span
                  className="perk-icon"
                  ref={(node) => {
                    icons.current[i] = node;
                  }}
                >
                  <Picture name={perk.id} size={48} />
                </span>
                <span>
                  <strong>
                    {perk.name}
                    {perk.ranks > 1 && <small>{`${rank} of ${perk.ranks}`}</small>}
                  </strong>
                  {title && <em>{title}</em>}
                  {perk.unlocks && 'New ability. '}
                  {blurb}
                </span>
              </button>
            );
          })}
        </div>
      )}
      <div className="boot-yard">
        {stage === 'shut' && <Lamp />}
        <div className="boot-cab" ref={cab} onClick={stage === 'shut' ? open : undefined} onAnimationStart={rattled} onAnimationIteration={rattled}>
          <CabBack color={color} />
          <Layer ref={beams} className="boot-beams" aria-hidden="true" />
          {/* There from the start and out of sight, so there's less to do when the lid goes up. */}
          {stage !== 'open' && reels.map((reel, i) => <Reel key={`${owed}-${i}`} i={i} {...reel} stopped={stopped.includes(i)} winners={winners} />)}
          {stage === 'shut' && <BootLeak />}
          {stage === 'open' && <BootGoose />}
          <CabFront color={color} plate={`LE${String(level.number).padStart(2, '0')} VEL`} />
        </div>
      </div>
      {stage !== 'open' && (
        <footer className="actions">
          <button type="button" className="button" onClick={open}>
            Open the boot
          </button>
        </footer>
      )}
    </Sheet>
  );
}
