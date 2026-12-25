import { useRef } from 'react';
import { Emblem } from '../art/icons.tsx';
import { CITIES } from '../content/cities.ts';
import type { CityId } from '../game/types.ts';

/** Pixels from an emblem to its name, and from its name to the side of the phone. */
const GAP = 8;
const EDGE = 8;

/** Puts the name over the emblem, where it isn't on top of anything about whoever that's next to, or under it if there's no room. */
function place(name: HTMLElement, emblem: HTMLElement): void {
  const phone = (emblem.closest('.phone') ?? document.body).getBoundingClientRect();
  const at = emblem.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = name;
  const middle = at.left + at.width / 2;
  const left = Math.max(phone.left + EDGE, Math.min(phone.right - EDGE - width, middle - width / 2));
  const over = at.top - GAP - height;
  const under = over < phone.top + EDGE;
  name.classList.toggle('city-name-under', under);
  name.style.left = `${left}px`;
  name.style.top = `${under ? at.bottom + GAP : over}px`;
  name.style.setProperty('--at', `${middle - left}px`);
}

interface CityEmblemProps {
  id: CityId;
  size?: number;
  /** What it comes to, for anybody who can't see it. */
  says: string;
}

/**
 * A city's emblem, for wherever its name isn't written next to it. Tapping it says the name, and so does pointing at it
 * with a mouse. The first of those is a card like any other (`cards.ts`), so the clock waits, and a tap anywhere puts it
 * away. The second isn't, or the clock would stop every time a mouse went past.
 */
export function CityEmblem({ id, size, says }: CityEmblemProps) {
  const emblem = useRef<HTMLButtonElement>(null);
  const name = useRef<HTMLSpanElement>(null);

  const hide = () => {
    if (name.current?.matches(':popover-open')) name.current.hidePopover();
  };
  const show = (kind: 'auto' | 'manual') => {
    if (!name.current || !emblem.current || name.current.matches(':popover-open')) return;
    name.current.popover = kind;
    name.current.showPopover();
    place(name.current, emblem.current);
    // It stays where it is when what's under it moves.
    window.addEventListener('scroll', hide, { capture: true, once: true });
  };
  // With a finger the first tap has closed it before there's a second. With a mouse it's there until the mouse goes.
  const press = () => (name.current?.matches(':popover-open') && name.current.popover === 'auto' ? hide() : show('auto'));

  return (
    <>
      <button
        ref={emblem}
        type="button"
        className="city-emblem"
        aria-label={says}
        onClick={press}
        onPointerEnter={({ pointerType }) => pointerType === 'mouse' && show('manual')}
        onPointerLeave={({ pointerType }) => pointerType === 'mouse' && hide()}
      >
        <Emblem id={id} size={size} />
      </button>
      <span ref={name} className="city-name" popover="auto" onClick={hide}>
        {CITIES[id].name}
      </span>
    </>
  );
}
