import { Picture } from '../art/icons.tsx';

/** Short or full. It's the same pair wherever there's anything that differs between them. */
export function Lengths({ quick, onPick }: { quick: boolean; onPick: (quick: boolean) => void }) {
  return (
    <div className="lengths" role="group" aria-label="How long a day">
      {[true, false].map((short) => (
        <button key={`${short}`} type="button" className={short === quick ? 'picked' : undefined} aria-pressed={short === quick} onClick={() => onPick(short)}>
          {short && <Picture name="watch" size={20} />}
          {short ? 'Short day' : 'Full day'}
          <small>{short ? '2 rides' : '5 rides'}</small>
        </button>
      ))}
    </div>
  );
}
