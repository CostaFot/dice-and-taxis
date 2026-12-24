import type { ReactNode, Ref, ToggleEventHandler } from 'react';

interface CardProps {
  id: string;
  name: string;
  /** At the end of the line with its name on. */
  aside?: ReactNode;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
  onBeforeToggle?: ToggleEventHandler<HTMLDivElement>;
}

/** A card that explains how something works. Whatever opens it has its id as a `popoverTarget`. See cards.ts for the clock. */
export const Card = ({ id, name, aside, children, ref, onBeforeToggle }: CardProps) => (
  <div id={id} ref={ref} className="about" popover="auto" role="dialog" aria-label={name} tabIndex={-1} onBeforeToggle={onBeforeToggle}>
    <article className="rules-card">
      <h3>
        {name}
        {aside && <small>{aside}</small>}
      </h3>
      {children}
      <footer>
        <small>The clock’s stopped.</small>
        <button type="button" className="button button-quiet" popoverTarget={id} popoverTargetAction="hide">
          Close
        </button>
      </footer>
    </article>
  </div>
);
