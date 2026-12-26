import { type CSSProperties, type ReactNode, type RefObject, useEffect, useRef, useState } from 'react';
import { Icon } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { nearestTo } from '../content/districts.ts';
import { driver } from '../content/drivers.ts';
import { FORMS } from '../content/powers.ts';
import { TRAITS } from '../content/traits.ts';
import { Burst } from '../fx/Burst.tsx';
import type { Car } from '../fx/paint.ts';
import { slipIn } from '../game/familiar.ts';
import { partedFrom } from '../game/powers.ts';
import { cityOf } from '../game/progress.ts';
import { partingFrom } from '../game/singing.ts';
import { REVIEW } from '../game/tuning.ts';
import type { DriverId, FormId, JourneyResult, Run } from '../game/types.ts';
import { FACE, RATES, ratedIn, tinkFor } from '../sound/cues.ts';
import { play } from '../sound/desk.ts';
import { CompanyLine } from './Companies.tsx';
import { Opens } from './Dossier.tsx';
import { signed } from './format.ts';
import { Speech, Stars } from './parts.tsx';

/**
 * Whoever got you there, once: what they made of you and why, what they said, and whatever's new about them. There's
 * one picture of them on the screen, and it's this one.
 *
 * Until somebody's looking at it there's only their shadow, and a grey bar for every line that's coming. Then their face
 * pops up, their stars fill in one at a time, and after that comes anything new.
 */

/** Seconds to leave it, for somebody who's scrolled down to it later on. */
const SCROLLED = 0.15;
/** Seconds that anything new takes to come up, after the last star. */
const NEWS = 0.5;

/**
 * Whether it's started, which it has as soon as it's this many seconds in and somebody can see the picture. It makes its
 * own noise, because nothing else knows when that is.
 */
function useShowing(wait: number | null, stars: number, busy: RefObject<{ report: boolean }>): [on: boolean, card: RefObject<HTMLElement | null>] {
  const card = useRef<HTMLElement>(null);
  const [on, setOn] = useState(wait === null);
  useEffect(() => {
    const face = card.current?.querySelector('.portrait');
    if (!face || wait === null) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (seconds: number, act: () => void) => timers.push(setTimeout(act, seconds * 1000));
    const since = performance.now();
    const eyes = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        eyes.disconnect();
        busy.current.report = true;
        const left = Math.max(SCROLLED, wait - (performance.now() - since) / 1000);
        later(left, () => {
          setOn(true);
          play([FACE]);
        });
        for (let n = 0; n < stars; n++) later(left + RATES.first + RATES.gap * n, () => play([tinkFor(n)]));
        // Anything new about them has finished coming up by then.
        later(left + ratedIn(stars) + NEWS, () => (busy.current.report = false));
      },
      { threshold: 0.5 },
    );
    eyes.observe(face);
    return () => {
      eyes.disconnect();
      timers.forEach(clearTimeout);
      busy.current.report = false;
    };
  }, [wait === null]);
  return [wait === null || on, card];
}

/** Something that's come out about them, and is in their dossier from now on. Tapping it goes there. */
function News({ id, title, lit = false, children }: { id: DriverId; title: string; lit?: boolean; children: ReactNode }) {
  return (
    <section className={lit ? 'report-news report-lit meter' : 'report-news'}>
      <p className="over">
        <Icon name="folder" size={17} /> New in {driver(id).short}’s dossier
      </p>
      <h3>{title}</h3>
      {children}
      <Opens id={id} />
    </section>
  );
}

/** What they'd been hiding, or something they let slip. It's one or the other, and mostly it's neither. */
function Found({ run, result: { learned }, once, out }: { run: Run; result: JourneyResult; once: string; /** Seconds until it comes out, if that's still to come. */ out: number | null }) {
  if (learned) {
    const { name, blurb } = TRAITS[learned.trait];
    return (
      <News id={learned.driver} title={name}>
        <p>{nearestTo(blurb, cityOf(run))}</p>
        {out !== null && <Burst of="secret" wait={out} once={`${once} secret`} />}
      </News>
    );
  }
  const slip = slipIn(run);
  if (!slip) return null;
  const { id, title, text, says, talent } = slip;
  return (
    <News id={id} title={title} lit={talent !== null}>
      <p>
        <span className={talent ? undefined : 'uncovered'}>{text}</span>
      </p>
      <Speech by={id} says={says} className="speech-plain" />
      {talent && <p className="talent-does">{TRAITS[talent].blurb}</p>}
    </News>
  );
}

/** What they turned into, and whether they still are. */
export function TurnLine({ form, still = false }: { form: FormId; still?: boolean }) {
  const { name, report } = FORMS[form];
  return (
    <p>
      <strong>{name}.</strong> {still ? report?.still : report?.was}
    </p>
  );
}

interface ReportProps {
  run: Run;
  result: JourneyResult;
  once: string;
  /** Seconds before it starts. If there aren't any, it's all there already. */
  wait: number | null;
  /** It says here while it's coming up. */
  busy: RefObject<{ report: boolean }>;
}

export function DriverReport({ run, result, once, wait, busy }: ReportProps) {
  const { review } = result;
  const [on, card] = useShowing(review ? wait : null, review?.stars ?? 0, busy);
  if (!review) return null;
  const { id, short, car } = driver(review.driver);
  const parting = partingFrom(run);
  const { stars, text, why = [] } = review;
  const { forms = [], turned } = partedFrom(result, id) ?? {};
  const lands = wait !== null && on;
  const out = ratedIn(stars);
  return (
    <section ref={card} className={`report ${on ? '' : 'report-waits'} ${lands ? 'report-lands' : ''}`} style={{ '--car': car, '--wait': `${out}s` } as CSSProperties}>
      <Portrait id={id} mood={stars >= REVIEW.happy ? 'good' : 'bad'} forms={forms} />
      {lands && <Burst of="face" car={car as Car} beside wait={0.08} />}
      <Opens id={id} />
      <div className="report-rating">
        <p className="over">Driver report</p>
        <h2>{short} rated you</h2>
        <Stars n={stars} of={5} size={20} fill={wait === null ? undefined : on ? RATES.first : null} />
        {why.length > 0 && (
          <ul className="report-why">
            {why.map((item, i) => (
              <li key={i}>
                {item.label} {signed(item.stars)}
              </li>
            ))}
          </ul>
        )}
        <div className="report-words">
          <Speech by={id} says={text} className="speech-plain" />
        </div>
      </div>
      <CompanyLine run={run} />
      {turned && (
        <div className="report-turned meter">
          <TurnLine form={turned} still={forms.includes(turned)} />
        </div>
      )}
      {parting && (
        <div className="report-said">
          <p className="over">{short}, as you got out</p>
          <Speech by={id} says={parting.says} className="speech-plain" />
        </div>
      )}
      <Found run={run} result={result} once={once} out={lands ? out : null} />
    </section>
  );
}
