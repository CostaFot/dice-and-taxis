import { useEffect, useRef } from 'react';
import { CabBack, CabFront } from '../art/Cab.tsx';
import { Icon, Picture } from '../art/icons.tsx';
import { Taxi } from '../art/taxis.tsx';
import { About } from './Card.tsx';
import { useReading } from './cards.ts';
import { useSideways } from './hooks.ts';
import { game, useStore } from './store.ts';

const ID = 'about-welcome';
/** Seconds before it opens, so a second tap meant for the last screen doesn't close it unread. */
const NOTICE = 0.7;

/** What somebody new is here to do. It opens by itself on their first day, the first time they're picking a driver. */
export function Welcome({ first }: { first: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { save, dossier } = useStore();
  const [onItsSide, elsewhere] = [useSideways(), useReading()];
  const due = first && !save.explained.includes('welcome') && dossier === null && !onItsSide && !elsewhere;
  useEffect(() => {
    if (!due) return;
    const wait = setTimeout(() => {
      ref.current?.showPopover();
      ref.current?.focus({ preventScroll: true });
    }, NOTICE * 1000);
    return () => clearTimeout(wait);
  }, [due]);

  return (
    <About
      ref={ref}
      id={ID}
      label="Get there on time"
      // Not until it's closed. If the phone rings before that, they haven't read it.
      onBeforeToggle={({ newState }) => newState === 'closed' && game.explain('welcome')}
    >
      <article className="welcome">
        <div className="welcome-cab">
          <div>
            <CabBack color="var(--pink)" />
            <CabFront color="var(--pink)" plate="ON TIME?" />
          </div>
        </div>
        <h3>Get there on time</h3>
        <ul>
          <li>
            <Picture name="watch" size={34} />
            You’ve got an appointment. Try to be on time.
          </li>
          <li>
            <svg width={34} height={34} viewBox="-18 -18 36 36" aria-hidden="true">
              <Taxi city="normal" color="var(--pink)" />
            </svg>
            Pick a driver who might get you there.
          </li>
          <li>
            <span className="welcome-cancel">
              <Icon name="cross" size={20} />
            </span>
            Be aware that they may cancel on you.
          </li>
        </ul>
        <p>Good luck.</p>
        <button type="button" className="button" popoverTarget={ID} popoverTargetAction="hide">
          Choose a driver
        </button>
      </article>
    </About>
  );
}
