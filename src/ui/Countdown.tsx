import { type CSSProperties, type ReactNode, useEffect, useState } from 'react';
import { LAST, timeLeft } from '../game/time.ts';
import type { Run } from '../game/types.ts';
import { minutesOff, seconds } from './format.ts';

/** What the bar showed last. It's out here because the bar goes away while something's happening in the car. */
let before: { day: string; spare: number } | null = null;

/** Where the bar went from and to while it was away. Less than half a minute is just time passing. */
function useNews(run: Run, spare: number): { from: number; to: number } | null {
  const day = `${run.seed}/${run.index}`;
  const [news] = useState(() =>
    before?.day === day && Math.abs(spare - before.spare) >= 0.5 ? { from: before.spare, to: spare } : null,
  );
  useEffect(() => {
    before = { day, spare };
  });
  return news;
}

interface CountdownProps {
  run: Run;
  /** What the minutes are, while there are any and once there aren't. */
  spare: string;
  late: string;
  /** There's somebody to go by, so the minutes are how early you'd be, or how late. */
  sure?: boolean;
  /** What it's for, in two lines: a big one and a small one. */
  children: [ReactNode, ReactNode];
}

/** The minutes you can still waste: a bar with a block for each one, and a number that gets nervous. */
export function Countdown({ run, children, sure, ...notes }: CountdownProps) {
  const { spare, full, hurry } = timeLeft(run);
  const news = useNews(run, spare);
  const onBar = (minutes: number) => Math.max(0, Math.min(full, minutes));
  const share = (minutes: number) => `${(onBar(minutes) / full) * 100}%`;

  const last = hurry === 'last';
  const minutes = minutesOff(spare);
  const unit = [!last && 'min', sure && (hurry === 'late' ? 'late' : 'early')].filter(Boolean).join(' ');

  return (
    <div className={`trip meter trip-${run.paused > 0 ? 'paused' : hurry}`}>
      <div className="trip-what">{children}</div>
      <p className="trip-spare" role="timer" style={{ '--fear': 1 - (0.6 * spare) / LAST } as CSSProperties}>
        {/* A new key plays the tick again, so there's one for every minute. Shaking only starts once. */}
        <strong key={last || hurry === 'late' ? hurry : minutes}>
          {last ? seconds(spare) : minutes}
          {unit && <small> {unit}</small>}
        </strong>
        <span>{hurry === 'late' ? notes.late : notes.spare}</span>
      </p>
      <div className="bar" aria-hidden="true" style={{ '--minute': share(1) } as CSSProperties}>
        <div>
          <span className={hurry === 'late' ? 'bar-late' : 'bar-spare'} style={{ width: share(Math.abs(spare)) }} />
        </div>
        {news && <Blocks from={onBar(news.from)} to={onBar(news.to)} share={share} />}
      </div>
    </div>
  );
}

/** Minutes that went all at once drop off the bar. Ones you got back land on it. */
function Blocks({ from, to, share }: { from: number; to: number; share: (minutes: number) => string }) {
  const [low, high] = [Math.min(from, to), Math.max(from, to)];
  const first = Math.floor(low);
  return Array.from({ length: Math.ceil(high) - first }, (_, i) => {
    const start = Math.max(low, first + i);
    return (
      <i
        key={i}
        className={to < from ? 'bar-lost' : 'bar-saved'}
        style={{ left: share(start), width: share(Math.min(high, first + i + 1) - start), '--n': i } as CSSProperties}
      />
    );
  });
}
