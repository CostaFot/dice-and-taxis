import { type CSSProperties, useEffect, useState } from 'react';
import type { Light } from '../art/backdrops.tsx';
import { Picture } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { type Level, levelFor, perkChoices, perksOwed, type Save, scoreRun } from '../game/progress.ts';
import { JOURNEYS } from '../game/tuning.ts';
import type { Run } from '../game/types.ts';
import { BAR, barAt } from '../sound/cues.ts';
import { hush } from '../sound/desk.ts';
import { CityStage } from './CityStage.tsx';
import { count, lightFor } from './format.ts';
import { MapStage } from './MapStage.tsx';
import { Corner, Pips, Sheet, SoundButton } from './parts.tsx';
import { game, now } from './store.ts';

const WORDS = {
  perfect: { title: `${JOURNEYS} out of ${JOURNEYS}`, text: 'Nobody’s ever done that. They’re checking the tapes.' },
  complete: { title: 'You got through it', text: 'Most people only noticed the one you missed.' },
  late: { title: 'That’s the day over', text: 'Word’s got round. Nobody’s expecting you now, which is a weight off.' },
  broke: { title: 'You’re out of money', text: 'You walk home. You’re the best driver you’ve had all day.' },
};

/** Fills the bar from where it was, one level at a time. */
function LevelBar({ from, to }: { from: number; to: number }) {
  const [points, setPoints] = useState(from);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPoints(to);
      return;
    }
    const start = performance.now() + (now().sound.on ? BAR.loud : BAR.quiet) * 1000;
    let raf = requestAnimationFrame(function step(time) {
      const share = (time - start) / (BAR.fills * 1000);
      setPoints(barAt(from, to, share));
      if (share < 1) raf = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(raf);
  }, [from, to]);
  return <LevelCard level={levelFor(points)} />;
}

export function LevelCard({ level }: { level: Level }) {
  return (
    <div className="level">
      <p>
        <strong>Level {level.number}</strong> {level.name}
      </p>
      <p className="small">
        {level.cost - level.into} points to level {level.number + 1}
      </p>
      <div className="level-bar" style={{ '--share': level.into / level.cost } as CSSProperties} />
    </div>
  );
}

/** Three to choose from, once for every level gained. */
export function PerkPicker({ save, light }: { save: Save; light?: Light }) {
  const owed = perksOwed(save);
  const level = levelFor(save.points);
  return (
    <>
      <CityStage light={light}>
        <Corner />
      </CityStage>
      <Sheet name={`perks-${owed}`} className="sheet-perks">
        <div className="scroll">
          <p className="over">
            Level {level.number}, {level.name}
          </p>
          <h1>Pick a perk</h1>
          <p className="lead">You keep it for good.{owed > 1 && ` You’ve got ${owed} to pick.`}</p>
          {perkChoices(save).map((perk) => {
            const rank = (save.perks[perk.id] ?? 0) + 1;
            return (
              <button key={perk.id} type="button" className="perk" onClick={() => game.perk(perk.id)}>
                <Picture name={perk.id} size={48} />
                <span>
                  <strong>
                    {perk.name}
                    {perk.ranks > 1 && <small>{`${rank} of ${perk.ranks}`}</small>}
                  </strong>
                  {perk.blurb}
                </span>
              </button>
            );
          })}
        </div>
      </Sheet>
    </>
  );
}

export function DayOver({ run, before, save }: { run: Run; before: Save; save: Save }) {
  const score = scoreRun(run);
  const kept = run.results.filter((result) => result.onTime).length;
  const words = WORDS[run.ending === 'complete' ? (kept === JOURNEYS ? 'perfect' : 'complete') : (run.ending ?? 'late')];
  const last = run.results.flatMap((result) => result.drivers).at(-1);
  const owed = perksOwed(save);
  const [picking, setPicking] = useState(false);
  if (picking && owed > 0) return <PerkPicker save={save} light={lightFor(run)} />;
  const pick = () => {
    hush();
    setPicking(true);
  };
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
            {last && <Portrait id={last} mood={run.ending === 'complete' ? 'good' : 'bad'} className="portrait-big" />}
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
                <dd>{score.total}</dd>
              </div>
            </dl>
          </section>
          <LevelBar from={picking ? save.points : before.points} to={save.points} />
        </div>
        <footer className="actions">
          <button type="button" className="button" onClick={owed > 0 ? pick : game.start}>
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
