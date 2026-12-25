import type { CSSProperties, ReactNode } from 'react';
import { Icon } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { nearestTo } from '../content/districts.ts';
import { driver } from '../content/drivers.ts';
import { FORMS } from '../content/powers.ts';
import { TRAITS } from '../content/traits.ts';
import { Burst } from '../fx/Burst.tsx';
import { slipIn } from '../game/familiar.ts';
import { partedFrom } from '../game/powers.ts';
import { cityOf } from '../game/progress.ts';
import { partingFrom } from '../game/singing.ts';
import { REVIEW } from '../game/tuning.ts';
import type { DriverId, FormId, JourneyResult, Run } from '../game/types.ts';
import { CompanyLine } from './Companies.tsx';
import { Opens } from './Dossier.tsx';
import { signed } from './format.ts';
import { Speech, Stars } from './parts.tsx';

/**
 * Whoever got you there, once: what they made of you and why, what they said, and whatever's new about them. There's
 * one picture of them on the screen, and it's this one.
 */

/** Seconds before anything new comes out. The sound for it is in `cues.ts`. */
const OUT = 1.6;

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
function Found({ run, result: { learned }, once }: { run: Run; result: JourneyResult; once: string }) {
  if (learned) {
    const { name, blurb } = TRAITS[learned.trait];
    return (
      <News id={learned.driver} title={name}>
        <p>{nearestTo(blurb, cityOf(run))}</p>
        <Burst of="secret" wait={OUT} once={`${once} secret`} />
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

export function DriverReport({ run, result, once }: { run: Run; result: JourneyResult; once: string }) {
  const { review } = result;
  if (!review) return null;
  const { id, short, car } = driver(review.driver);
  const parting = partingFrom(run);
  const { stars, text, why = [] } = review;
  const { forms = [], turned } = partedFrom(result, id) ?? {};
  return (
    <section className="report" style={{ '--car': car, '--wait': `${OUT}s` } as CSSProperties}>
      <Portrait id={id} mood={stars >= REVIEW.happy ? 'good' : 'bad'} forms={forms} />
      <Opens id={id} />
      <div className="report-rating">
        <p className="over">Driver report</p>
        <h2>{short} rated you</h2>
        <Stars n={stars} of={5} size={20} />
        {why.length > 0 && (
          <ul className="report-why">
            {why.map((item, i) => (
              <li key={i}>
                {item.label} {signed(item.stars)}
              </li>
            ))}
          </ul>
        )}
        <Speech by={id} says={text} className="speech-plain" />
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
      <Found run={run} result={result} once={once} />
    </section>
  );
}
