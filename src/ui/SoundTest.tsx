import { type CSSProperties, useState, useSyncExternalStore } from 'react';
import { Emblem, Icon } from '../art/icons.tsx';
import { CITIES, OPEN } from '../content/cities.ts';
import type { CityId, Driver } from '../game/types.ts';
import { request, requested, send, whenRequested } from '../sound/desk.ts';

/**
 * Their music, for anybody who's heard it in the car (issue 39). There's a button for each city they drive in, and one
 * that isn't open yet says how to open it. There's always something on the panel underneath, so nothing moves.
 */
export function SoundTest({ d, heard }: { d: Driver; heard: readonly CityId[] }) {
  const on = useSyncExternalStore(whenRequested, requested);
  const [asked, setAsked] = useState<CityId | null>(null);
  const cities = d.city ? [d.city] : OPEN;
  const press = (id: CityId) => {
    setAsked(heard.includes(id) ? null : id);
    if (on?.city === id || !heard.includes(id)) send();
    else request(d.id, id);
  };
  return (
    <section>
      <h2>Sound test</h2>
      <div className="tunes">
        {cities.map((id) => {
          const open = heard.includes(id);
          const going = on?.city === id;
          return (
            <button key={id} type="button" className={going ? 'tune picked' : 'tune'} aria-disabled={!open} aria-label={`${going ? 'Stop' : 'Play'} the one from ${CITIES[id].name}`} onClick={() => press(id)}>
              <Emblem id={id} size={26} />
              <Icon name={!open ? 'lock' : going ? 'stop' : 'play'} size={18} />
            </button>
          );
        })}
      </div>
      <p className="tune-says meter" aria-live="polite">
        {asked ? (
          `You’ll hear the one in ${CITIES[asked].name} once ${d.short} has driven you there.`
        ) : !on ? (
          d.city ? `This is what you hear in ${d.short}’s car.` : `There’s a different band in every city, and they all play ${d.short}’s tune.`
        ) : on.is === 'tuning' ? (
          'They’re tuning up.'
        ) : on.is === 'missing' ? (
          'This one won’t load right now. Try again in a minute.'
        ) : (
          <>
            <strong>{CITIES[on.city].name}.</strong> {on.how}
            <i className="tune-left" style={{ '--long': `${on.long}s` } as CSSProperties} />
          </>
        )}
      </p>
    </section>
  );
}
