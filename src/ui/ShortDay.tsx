import { useEffect, useRef } from 'react';
import { CabBack, CabFront } from '../art/Cab.tsx';
import { Icon } from '../art/icons.tsx';
import { useReading } from './cards.ts';
import { useSideways } from './hooks.ts';
import { game, useStore } from './store.ts';

const ID = 'about-short';

/**
 * What's different about a short day. It opens by itself the first time they pick one. Nobody's on a clock yet, so it
 * hasn't got one in the corner.
 */
export function ShortDay() {
  const ref = useRef<HTMLDivElement>(null);
  const { save, dossier } = useStore();
  const [onItsSide, elsewhere] = [useSideways(), useReading()];
  const due = !save.explained.includes('short') && dossier === null && !onItsSide && !elsewhere;
  useEffect(() => {
    if (!due) return;
    ref.current?.showPopover();
    ref.current?.focus({ preventScroll: true });
  }, [due]);

  return (
    <div
      id={ID}
      ref={ref}
      className="about"
      popover="auto"
      role="dialog"
      aria-label="The short day"
      tabIndex={-1}
      // Not until it's closed. If the phone rings before that, they haven't read it.
      onBeforeToggle={({ newState }) => newState === 'closed' && game.explain('short')}
    >
      <article className="welcome welcome-short">
        {/* Half morning and half night, which is the whole idea. */}
        <div className="welcome-cab">
          <div>
            <CabBack color="var(--pink)" />
            <CabFront color="var(--pink)" plate="IN A RUSH" />
          </div>
        </div>
        <h3>The short day</h3>
        <ul>
          <li>
            <span className="welcome-stamp">1</span>
            One appointment in the morning.
          </li>
          <li>
            <span className="welcome-stamp welcome-stamp-night">2</span>
            Then straight to one at night.
          </li>
          <li>
            <span className="welcome-stamp">
              <Icon name="chart" size={18} />
            </span>
            Fewer points, and its own best scores.
          </li>
          <li>
            <span className="welcome-cancel">
              <Icon name="cross" size={20} />
            </span>
            No score goals, and the taxi companies don’t count it.
          </li>
        </ul>
        <p>Quick, then.</p>
        <button type="button" className="button" popoverTarget={ID} popoverTargetAction="hide">
          Got it
        </button>
      </article>
    </div>
  );
}
