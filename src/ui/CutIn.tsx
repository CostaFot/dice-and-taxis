import { Die } from '../art/Dice.tsx';
import type { CutIn } from '../game/types.ts';
import { Portrait } from '../art/portraits.tsx';
import { useCutIn } from './cutin.ts';

const HEADINGS: Record<CutIn['kind'], string> = { dodged: 'Dodged!', missed: 'No luck', stopped: 'It stops', saved: 'Saved!' };

/** What the die had to do. It went past an encounter, or it stopped a bad result. */
const goal = ({ kind, die }: CutIn, stops: boolean): string | null =>
  die === undefined ? null : kind === 'stopped' || stops ? 'stops it' : 'gets past';

export function CutInCard({ resolving }: { resolving: boolean }) {
  const card = useCutIn();
  if (!card) return null;
  // A miss on a result was a go at stopping it, and one on the road was a go at getting past.
  const aim = goal(card, card.kind === 'missed' && resolving);
  return (
    <div className={`cutin cutin-${card.kind}`} role="status" key={card.n}>
      <div className="cutin-band">
        <Portrait id={card.driver} className="cutin-face" />
        <div className="cutin-words">
          <strong>{HEADINGS[card.kind]}</strong>
          {card.die !== undefined && (
            <span className="cutin-throw">
              <span>
                {card.need} or more {aim}
              </span>
              <svg viewBox="-20 -20 40 40" role="img" aria-label={`Rolled ${card.die}`}>
                <Die value={card.die} color="#fff3d8" />
              </svg>
            </span>
          )}
        </div>
      </div>
      <p className="cutin-caption">{card.text}</p>
    </div>
  );
}
