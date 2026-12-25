import { useEffect } from 'react';
import { type FeelId, SWITCHES } from '../feel.ts';
import { still } from '../fx/Burst.tsx';
import { game, useStore } from './store.ts';

const ABOUT = 'about-feel';

const asked = new URLSearchParams(location.search).has('feel');

/**
 * The changes to how the game feels, with a switch for each. It's for whoever wants to play without one, so it's only there
 * at `/?feel`. It opens by itself to start with, and after that there's a tab on the edge of the screen.
 */
export function FeelCard() {
  const { feel } = useStore();
  useEffect(() => {
    const card = document.getElementById(ABOUT);
    if (card && !card.matches(':popover-open')) card.showPopover();
  }, []);
  if (!asked) return null;
  return (
    <>
      <button type="button" className="feel-tab" popoverTarget={ABOUT}>
        Feel
      </button>
      <div id={ABOUT} className="about" popover="auto" role="dialog" aria-label="Trying things out">
        <article className="rules-card feel-card">
          <h3>Trying things out</h3>
          <p>They’re all on, unless you turn them off here. That’s only for this phone, and it remembers.</p>
          {still() && <p>Your phone’s asking for less movement, so you won’t see all of it.</p>}
          {(Object.keys(SWITCHES) as FeelId[]).map((id) => {
            const { name, says, look } = SWITCHES[id];
            const on = feel[id] === true;
            return (
              <section key={id}>
                <button type="button" className="switch" role="switch" aria-checked={on} onClick={() => game.feel(id, !on)}>
                  <i />
                  {name}
                </button>
                <p>{says}</p>
                <p className="small">{look}</p>
              </section>
            );
          })}
          <footer>
            <button type="button" className="button button-quiet" popoverTarget={ABOUT} popoverTargetAction="hide">
              Close
            </button>
          </footer>
        </article>
      </div>
    </>
  );
}
