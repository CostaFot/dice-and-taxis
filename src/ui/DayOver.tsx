import { type CSSProperties, type ReactNode, type RefObject, useEffect, useRef, useState } from 'react';
import { Burst, Salute, setOff } from '../fx/Burst.tsx';
import { useRise } from '../fx/rise.ts';
import { cityOf, type Level, levelFor, milestoneOf, perksOwed, type Save, scoreRun } from '../game/progress.ts';
import { JOURNEYS } from '../game/tuning.ts';
import type { Run } from '../game/types.ts';
import { SOMEBODY } from '../game/you.ts';
import { BAR, levelCues } from '../sound/cues.ts';
import { play } from '../sound/desk.ts';
import { Boot } from './Boot.tsx';
import { count } from './format.ts';
import { FrontPage } from './FrontPage.tsx';
import { MapStage } from './MapStage.tsx';
import { Pips, Sheet, SoundButton, YourPhoto } from './parts.tsx';
import { useRivals } from './rivals.ts';
import { game } from './store.ts';

const WORDS = {
  perfect: { title: `${JOURNEYS} out of ${JOURNEYS}`, text: 'Nobody’s ever done that. They’re checking the tapes.' },
  complete: { title: 'You got through it', text: 'Most people only noticed the one you missed.' },
  late: { title: 'That’s the day over', text: 'Word’s got round. Nobody’s expecting you now, which is a weight off.' },
  broke: { title: 'You’re out of money', text: 'You walk home. You’re the best driver you’ve had all day.' },
};

/** When the points go up. The band's already been, for the paper. */
const RISE = { wait: BAR.waits, takes: BAR.fills };

/** Seconds for the paper to get here. It's in paper.css and edition.css as well. */
const LANDS = 0.9;

/** Fills the bar from where it was, one level at a time. */
function LevelBar({ from, to }: { from: number; to: number }) {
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
    <LevelCard level={level} bar={bar}>
      {level.number > levelFor(from).number && <Burst key={level.number} of="level" />}
    </LevelCard>
  );
}

/** Points, counting up. */
const Counted = ({ from, to }: { from: number; to: number }) => useRise(from, to, RISE);

export function LevelCard({ level, bar, children }: { level: Level; bar?: RefObject<HTMLDivElement | null>; children?: ReactNode }) {
  return (
    <div className="level">
      <p>
        <strong>Level {level.number}</strong> {level.name}
      </p>
      <p className="small">
        {level.cost - level.into} points to level {level.number + 1}
      </p>
      <div ref={bar} className="level-bar" style={{ '--share': level.into / level.cost } as CSSProperties} />
      {children}
    </div>
  );
}

export function DayOver({ run, before, save }: { run: Run; before: Save; save: Save }) {
  const score = scoreRun(run);
  const kept = run.results.filter((result) => result.onTime).length;
  const words = WORDS[run.ending === 'complete' ? (kept === JOURNEYS ? 'perfect' : 'complete') : (run.ending ?? 'late')];
  const owed = perksOwed(save);
  // On a day worth remembering both the city's papers come out. On all the others there's the Detour, and if they don't turn up.
  const rivals = useRivals(milestoneOf(run, before) && cityOf(run));
  const [read, setRead] = useState(false);
  const [picking, setPicking] = useState(false);
  if (picking && owed > 0) return <Boot save={save} who={run.results.flatMap((result) => result.drivers).at(-1)} />;
  const strip = (
    <header className="top results-top">
      <Pips run={run} />
      <strong>{count(kept, 'appointment')} kept</strong>
      <SoundButton />
    </header>
  );
  if (!read) {
    const turn = () => {
      play([{ play: 'shuffle' }, ...levelCues(before.points, save.points)]);
      setRead(true);
    };
    const party = (
      <>
        {run.ending === 'complete' && <Salute of={kept === JOURNEYS ? 'perfect' : 'done'} wait={LANDS} once={`${run.seed} over`} />}
        {run.ending === 'broke' && <Burst of="moth" wait={LANDS} once={`${run.seed} over`} />}
      </>
    );
    const paper = (name: string, page: ReactNode) => (
      <>
        {strip}
        <Sheet name={name} className="sheet-page">
          {page}
          <footer className="actions">
            <button type="button" className="button" onClick={turn}>
              Turn the page
            </button>
          </footer>
        </Sheet>
      </>
    );
    if (rivals === 'coming') return paper('edition', <div style={{ flex: 1 }} />);
    if (rivals) {
      const { Edition, press } = rivals;
      return paper(
        'edition',
        <Edition run={run} before={before} city={cityOf(run)} press={press} number={save.days}>
          {party}
        </Edition>,
      );
    }
    return paper(
      'paper',
      <div className="paper-lands">
        <FrontPage run={run} you={save.you ?? SOMEBODY} number={save.days} />
        {party}
      </div>,
    );
  }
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
                <dt>{score.total > before.best && before.days > 0 ? 'Your best day yet' : 'Points'}</dt>
                <dd>
                  <Counted from={picking ? score.total : 0} to={score.total} />
                </dd>
              </div>
            </dl>
          </section>
          <LevelBar from={picking ? save.points : before.points} to={save.points} />
        </div>
        <footer className="actions">
          <button type="button" className="button" onClick={owed > 0 ? () => setPicking(true) : game.start}>
            {owed > 0 ? 'Pick a perk' : 'Another day'}
          </button>
          <button type="button" className="link center" onClick={game.home}>
            Home screen
          </button>
        </footer>
      </Sheet>
    </>
  );
}
