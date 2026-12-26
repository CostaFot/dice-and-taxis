import { type CSSProperties, type ReactNode, type RefObject, useEffect, useRef, useState } from 'react';
import { Emblem, Icon } from '../art/icons.tsx';
import { CITIES } from '../content/cities.ts';
import { Burst, Salute, setOff } from '../fx/Burst.tsx';
import { useRise } from '../fx/rise.ts';
import { cityOf, goalsPassed, scoresOf, levelFor, milestoneOf, type Opening, opensNext, perksLeft, perksOwed, type Save, scoreRun } from '../game/progress.ts';
import { journeysIn } from '../game/run.ts';
import { GOALS, JOURNEYS } from '../game/tuning.ts';
import type { Run } from '../game/types.ts';
import { unlockedBy } from '../game/unlocked.ts';
import { SOMEBODY } from '../game/you.ts';
import { BAR, levelCues } from '../sound/cues.ts';
import { play } from '../sound/desk.ts';
import { Boot } from './Boot.tsx';
import { count, lightFor } from './format.ts';
import { FrontPage } from './FrontPage.tsx';
import { MapStage } from './MapStage.tsx';
import { Pips, Sheet, SoundButton, YourPhoto } from './parts.tsx';
import { useRivals } from './rivals.ts';
import { game } from './store.ts';
import { Unlocks } from './Unlocks.tsx';

const WORDS = {
  perfect: { title: `${JOURNEYS} out of ${JOURNEYS}`, text: 'Nobody’s ever done that. They’re checking the tapes.' },
  short: { title: 'All done already', text: 'That was a short day. They get longer.' },
  quick: { title: 'All done already', text: 'A morning, a night and nothing in between. Very efficient.' },
  complete: { title: 'You got through it', text: 'Most people only noticed the one you missed.' },
  late: { title: 'That’s the day over', text: 'Word’s got round. Nobody’s expecting you now, which is a weight off.' },
  broke: { title: 'You’re out of money', text: 'You walk home. You’re the best driver you’ve had all day.' },
};

/** When the points go up. The band's already been, for the paper. */
const RISE = { wait: BAR.waits, takes: BAR.fills };

/** Seconds for the paper to get here. It's in paper.css as well. */
const LANDS = 0.9;

/** Fills the bar from where it was, one level at a time. */
function LevelBar({ from, save }: { from: number; save: Save }) {
  const to = save.points;
  const points = useRise(from, to, RISE);
  const level = levelFor(points);
  const bar = useRef<HTMLDivElement>(null);
  // Sparks come off the end of it while it's moving.
  const step = Math.floor(points / Math.max(1, (to - from) / 18));
  useEffect(() => {
    if (!bar.current || points === from || points === to) return;
    const { x, y, width, height } = bar.current.getBoundingClientRect();
    setOff('grind', { x: x + (width * level.into) / level.cost, y, width: 0, height });
  }, [step]);
  return (
    <LevelCard save={{ ...save, points }} was={from} bar={bar}>
      {level.number > levelFor(from).number && <Burst key={level.number} of="level" />}
    </LevelCard>
  );
}

/** Points, counting up. */
const Counted = ({ from, to }: { from: number; to: number }) => useRise(from, to, RISE);

/** What there is to look forward to. */
const Next = ({ opening }: { opening: Opening }) => (
  <>
    Next:{' '}
    {'city' in opening ? (
      <>
        <Emblem id={opening.city} size={18} /> <b>{CITIES[opening.city].name}</b>
      </>
    ) : (
      <b>{opening.drivers.length} more drivers</b>
    )}
    , at level {opening.level}
  </>
);

interface LevelCardProps {
  save: Save;
  /** How many points there were before, if they're going up. */
  was?: number;
  bar?: RefObject<HTMLDivElement | null>;
  children?: ReactNode;
}

export function LevelCard({ save, was = save.points, bar, children }: LevelCardProps) {
  const level = levelFor(save.points);
  const next = opensNext(save);
  // On the day the last of it opens the line stays there with nothing on it, or everything would move.
  const room = opensNext({ ...save, points: was });
  return (
    <div className="level">
      <p>
        <strong>Level {level.number}</strong> {level.name}
      </p>
      <p className="small">
        {level.cost - level.into} points to level {level.number + 1}
      </p>
      <div ref={bar} className="level-bar" style={{ '--share': level.into / level.cost } as CSSProperties} />
      {room && <p className="level-next">{next && <Next opening={next} />}</p>}
      {children}
    </div>
  );
}

/** First the paper, then what the day came to, then a perk if there's one to pick, and then whatever's new. */
type Page = 'paper' | 'points' | 'perks' | 'unlocks';

export function DayOver({ run, before, save }: { run: Run; before: Save; save: Save }) {
  const score = scoreRun(run);
  const kept = run.results.filter((result) => result.onTime).length;
  const went = kept === JOURNEYS ? 'perfect' : kept === journeysIn(run) ? (run.quick ? 'quick' : 'short') : 'complete';
  const had = scoresOf(before, run.quick === true).best;
  const words = WORDS[run.ending === 'complete' ? went : (run.ending ?? 'late')];
  const owed = perksOwed(save);
  // On a day worth remembering the city's two papers get to comment. If they don't turn up it's an ordinary Detour.
  const rivals = useRivals(milestoneOf(run, before) && cityOf(run));
  const unlocks = unlockedBy(before, save);
  const passed = GOALS.slice(goalsPassed(before.best), goalsPassed(save.best));
  const [page, setPage] = useState<Page>('paper');
  if (page === 'perks' && owed > 0) return <Boot save={save} who={run.results.flatMap((result) => result.drivers).at(-1)} />;
  if (page === 'perks' || page === 'unlocks') return <Unlocks unlocks={unlocks} light={lightFor(run)} />;
  const strip = (
    <header className="top results-top">
      <Pips run={run} />
      <strong>{count(kept, 'appointment')} kept</strong>
      <SoundButton />
    </header>
  );
  if (page === 'paper') {
    const turn = () => {
      play([{ play: 'shuffle' }, ...levelCues(before.points, save.points)]);
      setPage('points');
    };
    return (
      <>
        {strip}
        <Sheet name="paper" className="sheet-page">
          {rivals === 'coming' ? (
            <div style={{ flex: 1 }} />
          ) : (
            <div className="paper-lands">
              <FrontPage run={run} you={save.you ?? SOMEBODY} number={save.days} rivals={rivals} />
              {run.ending === 'complete' && <Salute of={kept === JOURNEYS ? 'perfect' : 'done'} wait={LANDS} once={`${run.seed} over`} />}
              {run.ending === 'broke' && <Burst of="moth" wait={LANDS} once={`${run.seed} over`} />}
            </div>
          )}
          <footer className="actions">
            <button type="button" className="button" onClick={turn}>
              Turn the page
            </button>
          </footer>
        </Sheet>
      </>
    );
  }
  const [next, onwards] = owed > 0 ? ['Pick a perk', () => setPage('perks')] : unlocks.length > 0 ? ['See what’s new', () => setPage('unlocks')] : ['Another day', game.start];
  return (
    <>
      <MapStage run={run}>{strip}</MapStage>
      <Sheet name="over" className="sheet-tall">
        <div className="scroll">
          <div className="over-top">
            <YourPhoto run={run} />
            <div>
              <h1>{words.title}</h1>
              <p>{words.text}</p>
            </div>
          </div>
          <section className="receipt">
            <dl>
              {score.lines.map((line) => (
                <div key={line.label}>
                  <dt>
                    {line.label} {line.count && <em>{line.count}</em>}
                  </dt>
                  <dd>{line.points}</dd>
                </div>
              ))}
              <div className="receipt-total">
                <dt>{score.total > had && before.days > 0 ? (!run.quick ? 'Your best day yet' : had > 0 ? 'Your best short day yet' : 'Points') : 'Points'}</dt>
                <dd>
                  <Counted from={0} to={score.total} />
                </dd>
              </div>
            </dl>
          </section>
          {passed.length > 0 && perksLeft(before) && (
            <p className="goal-passed">
              <Icon name="check" size={18} />
              <span>
                <b>You beat {passed.at(-1)} in a day.</b> {passed.length > 1 ? `That’s ${passed.length} extra perks.` : 'That’s an extra perk.'}
              </span>
            </p>
          )}
          <LevelBar from={before.points} save={save} />
        </div>
        <footer className="actions">
          <button type="button" className="button" onClick={onwards}>
            {next}
          </button>
          <button type="button" className="link center" onClick={game.home}>
            Home screen
          </button>
        </footer>
      </Sheet>
    </>
  );
}
