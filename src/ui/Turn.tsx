import { type CSSProperties, useEffect, useMemo } from 'react';
import type { Mood } from '../art/kit.tsx';
import { Portrait } from '../art/portraits.tsx';
import { FORMS } from '../content/powers.ts';
import { Burst, Jolt } from '../fx/Burst.tsx';
import { formsOf, isTurn } from '../game/powers.ts';
import type { DriverId, Form, FormId, Phase, Ride, Run } from '../game/types.ts';
import { turnsAfter } from '../sound/cues.ts';

/** The moment a driver turns into something you couldn't miss. It's only for looking at: by the time it's on, it's happened. */
export interface Turn {
  into: Form;
  /** What they were until then. */
  from: readonly FormId[];
  /** Seconds before it happens. After something on the road, the minutes and the money go first. */
  wait: number;
}

/** How they looked the last time anybody saw them, wherever that was, and on which ride. */
let seen: { on: string; forms: readonly FormId[]; phase: Phase | null } = { on: '', forms: [], phase: null };

/** What they've just turned into, if they have. Coming back to it later doesn't set it off again. */
export function useTurn(run: Run, ride: Ride): Turn | null {
  const forms = formsOf(run, ride).map(({ id }) => id);
  const on = `${run.seed} ${run.index} ${run.rode.length} ${ride.driver}`;
  const now = forms.join();
  const turn = useMemo(() => {
    const into = seen.on === on && forms.findLast((id) => isTurn(FORMS[id]) && !seen.forms.includes(id));
    return into ? { into: FORMS[into], from: seen.forms, wait: seen.phase === 'encounter' && run.phase === 'ride' ? turnsAfter(FORMS[into]) : 0 } : null;
  }, [on, now]);
  useEffect(() => {
    seen = { on, forms, phase: run.phase };
  }, [on, now, run.phase]);
  return turn;
}

/** The name of it, slapped on whatever it's put in, which gets a shake. */
export const TurnName = ({ turn: { into, wait } }: { turn: Turn }) => (
  <>
    <strong key={into.id} className="turn-name meter" role="status" style={{ '--turn': `${wait}s` } as CSSProperties}>
      {into.name}
      <Burst of="turn" wait={wait} />
    </strong>
    <Jolt key={`${into.id} shakes`} wait={wait} />
  </>
);

/** A driver's picture on the way somewhere. The old one's in front until it can't hold on any longer. */
export function Turning({ id, mood, forms, turn }: { id: DriverId; mood: Mood; forms: readonly FormId[]; turn: Turn | null }) {
  return (
    <>
      <Portrait id={id} mood={mood} forms={forms} className="portrait-big" />
      {turn && turn.wait > 0 && (
        <div key={turn.into.id} className="turn-was" aria-hidden="true" style={{ '--turn': `${turn.wait}s` } as CSSProperties}>
          <Portrait id={id} mood={mood} forms={turn.from} className="portrait-big" />
        </div>
      )}
      {turn && <TurnName turn={turn} />}
    </>
  );
}
