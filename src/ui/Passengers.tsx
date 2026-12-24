import type { ReactNode } from 'react';
import { Icon } from '../art/icons.tsx';
import { YourFace } from '../art/You.tsx';
import { feelingOf } from '../game/feeling.ts';
import { levelFor } from '../game/progress.ts';
import { STRIP, useStatusBar } from './hooks.ts';
import { Sheet } from './parts.tsx';
import { isGone, isTaken, type Passenger, passengerIn, SLOTS } from './slots.ts';
import { game, useStore } from './store.ts';

/** How far they've got, in as few words as it takes. */
function soFar({ save: { days }, run }: Passenger): string {
  const had = days === 0 ? '' : days === 1 ? '1 day' : `${days} days`;
  const going = run ? `Day ${days + 1} isn’t over yet.` : '';
  return [had && `${had}${going && '.'}`, going].filter(Boolean).join(' ') || 'No days yet';
}

const Face = ({ passenger: { save, run } }: { passenger: Passenger }) => (
  <span className="photo">{save.you ? <YourFace you={save.you} crop="face" wear={run ? feelingOf(run).wear : 0} /> : <span className="stranger">?</span>}</span>
);

function Somebody({ slot, passenger, here, onPick }: { slot: number; passenger: Passenger; here: boolean; onPick: () => void }) {
  const { number, name } = levelFor(passenger.save.points);
  return (
    <li className={here ? 'passenger picked' : 'passenger'}>
      <Face passenger={passenger} />
      <div>
        <h2>
          Level {number} <small>{name}</small>
        </h2>
        <p>{soFar(passenger)}</p>
        {here && <p className="passenger-here">This is you</p>}
      </div>
      <button type="button" className="row-pick" aria-label={`Level ${number}, ${soFar(passenger)}`} aria-current={here || undefined} onClick={onPick} />
      <button type="button" className="link" onClick={() => game.remove(slot)}>
        Delete
      </button>
    </li>
  );
}

/** Deleted, and there's still time to change your mind. */
function Gone({ slot, passenger, onPick }: { slot: number; passenger: Passenger; onPick: () => void }) {
  return (
    <li className="passenger passenger-gone">
      <Face passenger={passenger} />
      <div>
        <h2>Deleted</h2>
        <p>Level {levelFor(passenger.save.points).number}. You can undo this until somebody new starts here.</p>
      </div>
      <div className="passenger-asks">
        <button type="button" className="button button-quiet" onClick={() => game.bringBack(slot)}>
          Undo
        </button>
        <button type="button" className="button button-quiet" onClick={onPick}>
          New passenger
        </button>
      </div>
    </li>
  );
}

const Nobody = ({ onPick }: { onPick: () => void }) => (
  <li className="passenger passenger-new">
    <span className="photo">
      <Icon name="plus" size={26} />
    </span>
    <div>
      <h2>New passenger</h2>
      <p>Starts from day 1. The others keep everything.</p>
    </div>
    <button type="button" className="row-pick" aria-label="New passenger" onClick={onPick} />
  </li>
);

/** Everybody who plays on this phone. There's room for three. */
export function Passengers({ onBack }: { onBack: () => void }) {
  useStatusBar(STRIP);
  const { who } = useStore();
  const rows = SLOTS.map((slot): ReactNode => {
    const pick = () => (slot === who ? onBack() : game.switchTo(slot));
    if (!isTaken(slot)) return <Nobody key={slot} onPick={pick} />;
    const Row = isGone(slot) ? Gone : Somebody;
    return <Row key={slot} slot={slot} passenger={passengerIn(slot)} here={slot === who} onPick={pick} />;
  });
  return (
    <>
      <header className="top photo-top">
        <button type="button" onClick={onBack} aria-label="Back to the home screen">
          <Icon name="back" size={22} />
        </button>
        <strong>Who’s travelling?</strong>
      </header>
      <Sheet name="passengers" className="sheet-page">
        <div className="scroll">
          <ul className="passengers">{rows}</ul>
          <p className="small center">Passengers are kept in this browser. If you clear its data, they’re gone.</p>
        </div>
      </Sheet>
    </>
  );
}
