import { useEffect, useRef } from 'react';
import { Card } from './Card.tsx';
import { useSideways } from './hooks.ts';
import { useReading } from './cards.ts';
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
    <Card
      ref={ref}
      id={ID}
      name="Getting there on time"
      close="Choose a driver"
      // Not until it's closed. If the phone rings before that, they haven't read it.
      onBeforeToggle={({ newState }) => newState === 'closed' && game.explain('welcome')}
    >
      <p>You’ve got an appointment, and you’re trying to get there on time.</p>
      <p>Pick a driver who might get you there in time. Be aware that they may cancel on you.</p>
      <p>Good luck.</p>
    </Card>
  );
}
