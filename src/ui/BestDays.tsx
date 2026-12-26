import { type CSSProperties, useState } from 'react';
import { Icon } from '../art/icons.tsx';
import { still } from '../fx/Burst.tsx';
import { canBeQuick, isQuick, nextGoal, perksLeft, type Save, scoresOf } from '../game/progress.ts';
import { GOALS, RECENT } from '../game/tuning.ts';
import { Lengths } from './Lengths.tsx';

/** How far up the chart something comes. */
const up = (points: number, top: number) => ({ '--up': points / top }) as CSSProperties;

const ID = 'last-days';

/** At the end of the day's row. The chart's at the bottom of the list, and this is the quick way there. */
export const BestDaysButton = () => (
  <button
    type="button"
    className="chart-open"
    aria-label="Your last days"
    onClick={() => {
      // All the way to the end of the list, so that none of it's left under the fade.
      const list = document.getElementById(ID)?.parentElement;
      list?.scrollTo({ top: list.scrollHeight, behavior: still() ? 'auto' : 'smooth' });
    }}
  >
    <span>
      <Icon name="chart" size={18} />
    </span>
  </button>
);

/** What their last few days scored, and the next score to beat. */
export function BestDays({ save }: { save: Save }) {
  // It opens on whichever length they play.
  const [quick, setQuick] = useState(isQuick(save));
  const { recent, best } = scoresOf(save, quick);
  // Goals are for full days, and with every perk taken there's nothing to beat one for.
  const goals = !quick && perksLeft(save);
  const goal = goals ? nextGoal(best) : undefined;
  const top = Math.max(best, goal ?? 0, ...recent.map(({ points }) => points), 1);
  // Only the best one and the latest say their number, or they'd all run into each other.
  const highest = recent.findLastIndex(({ points }) => points === best);
  return (
    <section id={ID} className="bests">
      <h2>Your last days</h2>
      <div className="bests-card">
        {canBeQuick(save) && <Lengths quick={quick} onPick={setQuick} />}
        <div className="bests-plot">
          {goal !== undefined && (
            <span className="bests-goal" style={up(goal, top)}>
              <span>Goal {goal}</span>
            </span>
          )}
          <ol>
            {recent.map(({ day, points }, i) => (
              <li key={day} className={i === highest ? 'bests-best' : undefined} aria-label={`Day ${day}: ${points} points`}>
                <span className="bests-bar" style={up(points, top)}>
                  {(i === highest || i === recent.length - 1) && <span aria-hidden="true">{points}</span>}
                </span>
                <span className="bests-day" aria-hidden="true">
                  {day}
                </span>
              </li>
            ))}
            {/* The room that's left, so the bars are the same width from the first one. */}
            {Array.from({ length: RECENT - recent.length }, (_, i) => (
              <li key={i} aria-hidden="true">
                <span className="bests-none" />
              </li>
            ))}
          </ol>
        </div>
        <p>
          Your best {quick ? 'short day' : 'day'} got <b>{best}</b> points.{recent.length === 0 && ' The chart starts with your next one.'}
        </p>
        {goals && (
          <>
            <p>{goal === undefined ? 'You’ve beaten every goal.' : `Get ${goal} in one day for an extra perk.`}</p>
            <ul className="bests-goals">
              {GOALS.map((score) => (
                <li key={score} className={best >= score ? 'bests-passed' : undefined} aria-label={`${score}, ${best >= score ? 'beaten' : 'not yet'}`}>
                  {best >= score && <Icon name="check" size={14} />}
                  {score}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
