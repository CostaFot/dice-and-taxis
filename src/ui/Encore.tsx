import { type CSSProperties, useRef, useState, useSyncExternalStore } from 'react';
import { Icon } from '../art/icons.tsx';
import { still } from '../fx/Burst.tsx';
import type { SongId } from '../game/types.ts';
import { singing, whenSinging } from '../sound/desk.ts';
import { BAR } from '../sound/singing.ts';
import { game, useStore } from './store.ts';

/** Whose colour it is. They get half the screen each for a duet. */
const LIME = '#b7e532';
const VIOLET = '#9b63e6';
const COLOURS: Record<SongId, readonly [left: string, right: string]> = {
  lyraAlone: [LIME, LIME],
  violaAlone: [VIOLET, VIOLET],
  lyraDuet: [LIME, VIOLET],
  violaDuet: [VIOLET, LIME],
};

/** Whether there's a glow at all. Anybody who's asked their phone for less movement never gets one. */
const glows = (choice: boolean | undefined): boolean => choice !== false && !still();

/**
 * A thin glow round the edge of the screen while somebody's singing. It takes its time from the music, one slow pulse
 * to a bar, so without the music there isn't one. Nothing flashes: it's narrow, it never goes out in between, and it's
 * about one every two seconds, where the guidance on flashing starts at three a second. The whole song's the same, for
 * longer, and the button for the sound is on that screen and stops it.
 */
export function Encore() {
  const { glow } = useStore().sound;
  const now = useSyncExternalStore(whenSinging, singing);
  const last = useRef(now);
  if (now) last.current = now;
  const on = last.current;
  if (!on || !glows(glow)) return null;
  const [left, right] = COLOURS[on.song];
  const style = { '--left': left, '--right': right, '--bar': `${BAR}s`, '--bars': Math.ceil((on.ends - on.starts) / 1000 / BAR), '--late': `${Math.round(on.starts - performance.now())}ms` } as CSSProperties;
  return <Edge key={on.starts} on={now !== null} style={style} />;
}

/** Keeps the time it was given to begin with, or it'd start again every time something else on the screen changed. */
function Edge({ on, style }: { on: boolean; style: CSSProperties }) {
  const [timing] = useState(style);
  return (
    <div className={`encore ${on ? '' : 'encore-over'}`} style={timing} aria-hidden="true">
      <i />
    </div>
  );
}

const ABOUT = 'about-glow';

/** Next to the button for the music, and like that one it's only there with the sound on. It opens a card that says what it is, because a picture can't. */
export function GlowButton() {
  const { sound } = useStore();
  if (!sound.on) return null;
  const on = glows(sound.glow);
  return (
    <button type="button" className="mute" popoverTarget={ABOUT} aria-label={`Music Border Effect: ${on ? 'on' : 'off'}`}>
      <Icon name={on ? 'glow' : 'noGlow'} size={24} />
    </button>
  );
}

/** What it is, and the switch. */
export function GlowCard() {
  const on = glows(useStore().sound.glow);
  const less = still();
  return (
    <div id={ABOUT} className="about" popover="auto" role="dialog" aria-label="Music Border Effect">
      <article className="rules-card glow-card">
        <h3>Music Border Effect</h3>
        <p>A gentle glow round the edge of the screen while a driver’s singing. Turn it off for less movement and flashing.</p>
        {less && <p>Your phone’s asking for less movement, so it’s off.</p>}
        <footer>
          <button type="button" className="switch" role="switch" aria-checked={on} aria-label="Music Border Effect" disabled={less} onClick={() => game.sound({ glow: !on })}>
            <i />
            {on ? 'On' : 'Off'}
          </button>
          <button type="button" className="button button-quiet" popoverTarget={ABOUT} popoverTargetAction="hide">
            Close
          </button>
        </footer>
      </article>
    </div>
  );
}
