import { type CSSProperties, useState } from 'react';
import { Die } from '../art/Dice.tsx';
import { Icon } from '../art/icons.tsx';
import { HAIR_PAINT, YourFace } from '../art/You.tsx';
import { LOOKS, type Look } from '../content/looks.ts';
import type { ColourId, Feeling, You } from '../game/types.ts';
import { anybody } from '../game/you.ts';
import { time } from './format.ts';
import { STRIP, useStatusBar } from './hooks.ts';
import { Sheet, SoundButton } from './parts.tsx';

const TABS = [
  { part: 'skin', name: 'Skin' },
  { part: 'hair', name: 'Hair' },
  { part: 'beard', name: 'Beard' },
  { part: 'extra', name: 'Extras' },
  { part: 'clothes', name: 'Clothes' },
] as const satisfies readonly { part: keyof You; name: string }[];

/** What to expect. */
const DAY: readonly ({ hour: number } & Feeling)[] = [
  { hour: 9, wear: 0, sweat: 0, face: 'fine' },
  { hour: 12, wear: 1, sweat: 1, face: 'fine' },
  { hour: 15, wear: 2, sweat: 2, face: 'tense' },
  { hour: 18, wear: 3, sweat: 1, face: 'fine' },
  { hour: 21, wear: 4, sweat: 3, face: 'panic' },
];

const HELLO: Look = { name: 'Hold still', remark: 'Drivers see this before they say no.' };
const SOMEBODY_ELSE: Look = { name: 'Somebody else', remark: 'Close enough. Nobody checks.' };

const stranger = () => anybody({ rng: Math.floor(Math.random() * 2 ** 31) });

function Options<Part extends keyof You>({ part, you, onChoose }: { part: Part; you: You; onChoose: (part: Part, id: You[Part]) => void }) {
  return (Object.entries(LOOKS[part]) as [You[Part], Look][]).map(([id, look]) => (
    <button key={id} type="button" className="photo" aria-pressed={you[part] === id} aria-label={look.name} onClick={() => onChoose(part, id)}>
      <YourFace you={{ ...you, [part]: id }} crop={part === 'clothes' ? 'chest' : 'face'} />
    </button>
  ));
}

function Colours({ you, onChoose }: { you: You; onChoose: (part: 'colour', id: ColourId) => void }) {
  return (
    <div className="photo-colours">
      {(Object.keys(HAIR_PAINT) as ColourId[]).map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={you.colour === id}
          aria-label={LOOKS.colour[id].name}
          style={{ '--paint': HAIR_PAINT[id].hair } as CSSProperties}
          onClick={() => onChoose('colour', id)}
        />
      ))}
    </div>
  );
}

/** The only part of the day the player has any control over. */
export function Photo({ you, onDone, onBack }: { you: You | null; onDone: (you: You) => void; onBack: () => void }) {
  const [me, setMe] = useState(() => you ?? stranger());
  const [part, setPart] = useState<(typeof TABS)[number]['part']>('hair');
  const [said, setSaid] = useState(HELLO);
  useStatusBar(STRIP);
  const choose = <Part extends keyof You>(which: Part, id: You[Part]) => {
    const look: Look = LOOKS[which][id];
    setMe({ ...me, [which]: id });
    setSaid(look.remark ? look : HELLO);
  };
  return (
    <>
      <header className="top photo-top">
        <button type="button" onClick={onBack} aria-label="Back to the home screen">
          <Icon name="back" size={22} />
        </button>
        <strong>Your photo</strong>
        <button
          type="button"
          className="photo-roll"
          data-sound="clack"
          aria-label="Somebody else"
          onClick={() => {
            setMe(stranger());
            setSaid(SOMEBODY_ELSE);
          }}
        >
          <svg viewBox="-20 -20 40 40" width={34} height={34} aria-hidden="true">
            <Die value={5} color="#FF2E7E" />
          </svg>
        </button>
        <SoundButton />
      </header>
      <Sheet name="photo" className="sheet-page">
        <div className="photo-me">
          <span className="photo">
            <YourFace you={me} />
          </span>
          <p role="status">
            <strong>{said.name}</strong> {said.remark}
          </p>
        </div>
        <ol className="photo-day meter" aria-label="How today’s likely to go">
          {DAY.map(({ hour, ...feeling }) => (
            <li key={hour}>
              <span className={`photo heat-${feeling.sweat}`}>
                <YourFace you={me} crop="face" {...feeling} />
              </span>
              {time(hour * 60)}
            </li>
          ))}
        </ol>
        <div className="photo-tabs">
          {TABS.map((tab) => (
            <button key={tab.part} type="button" className={tab.part === part ? 'picked' : undefined} aria-pressed={tab.part === part} onClick={() => setPart(tab.part)}>
              {tab.name}
            </button>
          ))}
        </div>
        <div className={`scroll photo-options ${Object.keys(LOOKS[part]).length > 6 ? '' : 'photo-few'}`} key={part}>
          {part === 'hair' && <Colours you={me} onChoose={choose} />}
          <Options part={part} you={me} onChoose={choose} />
        </div>
        <footer className="actions">
          <button type="button" className="button" onClick={() => onDone(me)}>
            That’s me
          </button>
        </footer>
      </Sheet>
    </>
  );
}
