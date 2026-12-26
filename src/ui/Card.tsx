import type { ReactNode, Ref, ToggleEventHandler } from 'react';
import { StoppedClock } from '../art/icons.tsx';
import { game, useStore } from './store.ts';

/** Whether they've read what the stopped clock means. Until then the words go next to it, and after that it does without. */
export const useToldOfClock = (): boolean => useStore().save.explained.includes('clock');

interface AboutProps {
  id: string;
  /** What to call it when it's read out, for one that hasn't got a heading to do that. */
  label?: string;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
  onBeforeToggle?: ToggleEventHandler<HTMLDivElement>;
}

/**
 * Anything that opens over the day. Whatever opens it has its id as a `popoverTarget`, and the clock waits for it (see
 * cards.ts), which is what's in the corner of every one of them.
 */
export function About({ id, label, children, ref, onBeforeToggle }: AboutProps) {
  const told = useToldOfClock();
  return (
    <div
      id={id}
      ref={ref}
      className={told ? 'about about-timed' : 'about about-timed about-first'}
      popover="auto"
      {...(label && { role: 'dialog', 'aria-label': label, tabIndex: -1 })}
      // Not until it's closed, or they'd go while they were being read.
      onBeforeToggle={(event) => {
        if (event.newState === 'closed') game.explain('clock');
        onBeforeToggle?.(event);
      }}
    >
      <p className="about-clock">
        {!told && 'The clock’s stopped'} <StoppedClock />
      </p>
      {children}
    </div>
  );
}

interface CardProps extends Omit<AboutProps, 'label'> {
  name: string;
  /** Who it's about, when that isn't the name of it. */
  aside?: ReactNode;
  /** The last thing there is to know, next to the button. */
  small?: ReactNode;
  /** What the button says. */
  close?: string;
}

/** A card that explains how something works: what it is now, then what it does, then what changes it, a line for each. */
export const Card = ({ name, aside, small, close = 'Close', children, ...about }: CardProps) => (
  <About {...about} label={name}>
    <article className="rules-card">
      <h3>
        {name} {aside && <small>{aside}</small>}
      </h3>
      {children}
      <footer>
        {small && <small>{small}</small>}
        <button type="button" className="button button-quiet" popoverTarget={about.id} popoverTargetAction="hide">
          {close}
        </button>
      </footer>
    </article>
  </About>
);
