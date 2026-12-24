import { useMemo, useRef } from 'react';
import { Logo } from '../art/Logo.tsx';
import { Missed } from '../art/press.tsx';
import { SCENES } from '../art/scenes.tsx';
import { Outside } from '../art/Windscreen.tsx';
import { YourFace } from '../art/You.tsx';
import { FINAL_SCORE, MOTTO, PAPER } from '../content/paper.ts';
import { frontPage, type Photo } from '../game/paper.ts';
import { scoreRun } from '../game/progress.ts';
import { cityFor } from '../game/run.ts';
import type { CityId, Run, You } from '../game/types.ts';
import { lightAt } from './format.ts';
import { GAP, setHeadline } from './headline.ts';
import { useShape } from './hooks.ts';

/**
 * The local paper. It's all in one piece and says who, what and how many points without the app
 * round it, so that it can be a picture as well as a page.
 */

/** Share of the paper's height that the headline can have, and the most it can be of the width. */
const SHOUT = { height: 0.2, width: 0.42 };

/** The headline goes right to the edges, less this much on each side. `--gutter` in paper.css. */
const GUTTER = 10;

function Picture({ photo: { of, conditions, journey, feeling }, city, you }: { photo: Photo; city: CityId; you: You }) {
  const light = lightAt(journey);
  const missed = of !== null && 'missed' in of;
  return (
    <div className="press">
      <svg viewBox="0 0 360 236" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {missed ? <Missed id={of.missed} light={light} /> : <Outside scene={of?.scene ?? null} city={city} light={light} conditions={conditions} you={you} />}
        {!missed && of && SCENES[of.scene].inside?.({ light })}
      </svg>
      <span className={missed ? 'press-you press-inset' : 'press-you'}>
        <YourFace you={you} {...feeling} />
      </span>
    </div>
  );
}

interface FrontPageProps {
  run: Run;
  you: You;
  /** How many days there have been, which is how many papers. */
  number: number;
}

export function FrontPage({ run, you, number }: FrontPageProps) {
  const { lead, stories, ad } = useMemo(() => frontPage(run), [run]);
  const ref = useRef<HTMLElement>(null);
  const { width, height } = useShape(ref);
  const across = width - GUTTER * 2;
  const lines = setHeadline(lead.news, across, Math.min(across * SHOUT.width, height * SHOUT.height));
  const kept = run.results.filter((result) => result.onTime).length;
  const says = lead.by && !lead.did && !lead.says.startsWith('“') ? `“${lead.says}”` : lead.says;
  return (
    <article ref={ref} className="paper">
      <header className="paper-top">
        <p className="paper-name">{PAPER}</p>
        <p className="paper-date">
          <span>No. {number}, late edition</span>
          <span>{MOTTO}</span>
          <span>ƒ5</span>
        </p>
      </header>
      <h1 style={{ gap: across * GAP }}>
        {lines.map(({ text, size }) => (
          <span key={text} style={{ fontSize: size }}>
            {text}{' '}
          </span>
        ))}
      </h1>
      <Picture photo={lead.photo} city={cityFor(run).id} you={you} />
      <p className="paper-caption">{lead.photo.caption}</p>
      <p className="paper-says">
        {lead.did ? <i>{says}</i> : says} {lead.by && <em>{lead.by}</em>}
      </p>
      <div className="paper-result meter">
        <p>
          <em>{FINAL_SCORE[run.ending ?? 'late']}</em> Passenger {kept}, City {run.results.length - kept}
        </p>
        <strong>{scoreRun(run).total} points</strong>
      </div>
      <ul className="paper-stories">
        {stories.map(({ section, news }) => (
          <li key={news}>
            <em>{section}</em> {news}
          </li>
        ))}
      </ul>
      <footer className="paper-ad">
        <Logo />
        <p>{ad}</p>
      </footer>
    </article>
  );
}
