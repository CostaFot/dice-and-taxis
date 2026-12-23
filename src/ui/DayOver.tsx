import { type CSSProperties, type ReactNode, type RefObject, useEffect, useRef, useState } from 'react';
import { Burst, Salute, setOff } from '../fx/Burst.tsx';
import { useRise } from '../fx/rise.ts';
import { type Level, levelFor, perksOwed, type Save, scoreRun } from '../game/progress.ts';
import { JOURNEYS } from '../game/tuning.ts';
import type { Run } from '../game/types.ts';
import { BAR } from '../sound/cues.ts';
import { Boot } from './Boot.tsx';
import { count } from './format.ts';
import { MapStage } from './MapStage.tsx';
import { Pips, Sheet, SoundButton, YourPhoto } from './parts.tsx';
import { game, now } from './store.ts';

const WORDS = {
  perfect: { title: `${JOURNEYS} out of ${JOURNEYS}`, text: 'Nobody’s ever done that. They’re checking the tapes.' },
  complete: { title: 'You got through it', text: 'Most people only noticed the one you missed.' },
  late: { title: 'That’s the day over', text: 'Word’s got round. Nobody’s expecting you now, which is a weight off.' },
  broke: { title: 'You’re out of money', text: 'You walk home. You’re the best driver you’ve had all day.' },
};

/** The points go up once the confetti's out of the way, or once the band's done if there's one playing. */
const rise = () => ({ wait: now().sound.on ? BAR.loud : BAR.quiet, takes: BAR.fills });

/** Fills the bar from where it was, one level at a time. */
function LevelBar({ from, to }: { from: number; to: number }) {
  const points = useRise(from, to, rise());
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
const Counted = ({ from, to }: { from: number; to: number }) => useRise(from, to, rise());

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
  const [picking, setPicking] = useState(false);
  if (picking && owed > 0) return <Boot save={save} who={run.results.flatMap((result) => result.drivers).at(-1)} />;
  return (
    <>
      <MapStage run={run}>
        <header className="top results-top">
          <Pips run={run} />
          <strong>{count(kept, 'appointment')} kept</strong>
          <SoundButton />
        </header>
      </MapStage>
      <Sheet name="over" className="sheet-tall">
        <div className="scroll">
          <div className="over-top">
            <YourPhoto run={run} />
            <div>
              <h1>{words.title}</h1>
              {run.ending === 'complete' && <Salute of={kept === JOURNEYS ? 'perfect' : 'done'} wait={0.3} once={`${run.seed} over`} />}
              {run.ending === 'broke' && <Burst of="moth" beside wait={0.6} once={`${run.seed} over`} />}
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
