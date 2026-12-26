import type { ReactNode } from 'react';
import { CompanyMark, MascotOf } from '../art/companies.tsx';
import { Icon, Picture } from '../art/icons.tsx';
import { COMPANIES, COMPANY_IDS } from '../content/companies.ts';
import { CONDITIONS } from '../content/conditions.ts';
import { isQuick, type Save } from '../game/progress.ts';
import { promisedIn, trackDay, wonAfter } from '../game/track.ts';
import { LOYALTY, TRACK } from '../game/tuning.ts';
import type { CompanyId, Run } from '../game/types.ts';
import { unlockCues } from '../sound/cues.ts';
import { play } from '../sound/desk.ts';
import { signed } from './format.ts';
import { Sheet } from './parts.tsx';
import { game, open } from './store.ts';

/**
 * The four days that go round: which of them it is, on the home screen above the companies, and the choice there is at the
 * end of the last one when it's a tie.
 */

const TRACK_CARD = 'every-four-days';

/** What's on today, once it's settled which city that's in. */
function eventToday(save: Save, run: Run | null): string | null {
  const [only, ...others] = open();
  const id = run ? run.promised : others.length === 0 && only ? promisedIn(save, only) : null;
  return id ? CONDITIONS[id].name : null;
}

/** What's coming, and a bit more about it. */
function sayDay(day: number, save: Save, run: Run | null): [string, string] {
  // Neither of the big two happens on a short day.
  const quick = run ? run.quick === true : isQuick(save);
  if (quick && day === TRACK.event) return ['Something big next full day', 'Short days are quiet.'];
  if (quick && day === TRACK.days) return ['A company is waiting', 'It picks after a full day.'];
  if (day === TRACK.event) return ['Something big today', eventToday(save, run) ?? 'It’s different in every city.'];
  if (day === TRACK.days) return ['A company picks tonight', 'You could be its favourite.'];
  return [day === TRACK.event - 1 ? 'Something big tomorrow' : 'Something big in two days', `Day ${day} of ${TRACK.days}`];
}

/** The four of them, with something else on the two that are different. */
function Days({ day }: { day: number }) {
  return (
    <span className="four-stops" aria-hidden="true">
      {Array.from({ length: TRACK.days }, (_, i) => (
        <span key={i} className={i + 1 < day ? 'stop-gone' : i + 1 === day ? 'stop-now' : undefined}>
          {i + 1 === TRACK.event ? '!' : i + 1 === TRACK.days ? <Icon name="heart" size={15} /> : i + 1}
        </span>
      ))}
    </span>
  );
}

/** Which of the four today is. Tapping it says what they're all for. */
export function Track({ save, run }: { save: Save; run: Run | null }) {
  const day = trackDay(save);
  if (day === null) return null;
  const [what, more] = sayDay(day, save, run);
  const won = wonAfter(save.won, run?.results ?? []);
  return (
    <>
      <button type="button" className="four-days" popoverTarget={TRACK_CARD}>
        <Days day={day} />
        <span>
          <strong>{what}</strong>
          {more}
        </span>
      </button>
      <div id={TRACK_CARD} className="about" popover="auto" role="dialog" aria-label="Every four days" tabIndex={-1}>
        <article className="rules-card four-card">
          <h3>Every four days</h3>
          <dl>
            <dt>
              <span>!</span> The third day
            </dt>
            <dd>Something big is happening, right on the way to your first appointment. “Which city?” says what it is.</dd>
            <dt>
              <span>
                <Icon name="heart" size={16} />
              </span>{' '}
              The fourth day
            </dt>
            <dd>
              The company that gives you the most points in these four days makes you its favourite. Its drivers do twice as much for you until the next time. If
              it’s a tie, you choose.
            </dd>
          </dl>
          <h4>
            These four days so far <small>points past {LOYALTY.most} count too</small>
          </h4>
          <ul className="four-won">
            {COMPANY_IDS.map((id) => (
              <li key={id}>
                <CompanyMark id={id} size={32} />
                <span>
                  <b>{won[id] === 0 ? 0 : signed(won[id])}</b> {COMPANIES[id].short}
                </span>
              </li>
            ))}
          </ul>
          <footer>
            <small>Only days you play count.</small>
            <button type="button" className="button button-quiet" popoverTarget={TRACK_CARD} popoverTargetAction="hide">
              Close
            </button>
          </footer>
        </article>
      </div>
    </>
  );
}

/** What a company does for its favourite, in a few words. */
export const forFavourite = (id: CompanyId): string => COMPANIES[id].does[1].short;

/** The ones that want them, side by side. Tapping one settles it. */
export function Suitors({ wanted, children }: { wanted: readonly CompanyId[]; children?: (id: CompanyId, i: number) => ReactNode }) {
  const choose = (id: CompanyId) => () => {
    play(unlockCues({ favourite: id }, 0));
    game.choose(id);
  };
  return (
    <ul className="suitors">
      {wanted.map((id, i) => (
        <li key={id}>
          <button type="button" className="suitor" onClick={choose(id)}>
            <MascotOf id={id} mood="good" />
            <b>{COMPANIES[id].short}</b>
            <span>{forFavourite(id)}</span>
          </button>
          {children?.(id, i)}
        </li>
      ))}
    </ul>
  );
}

export const wantedBy = (wanted: readonly CompanyId[]): string => (wanted.length > 2 ? 'All three companies want you' : 'Two companies want you');
export const ONLY_ONE = 'You can only be one company’s favourite. Pick one.';

/** The same choice from the home screen, for anybody who left before they'd made it. */
export function Choosing({ wanted }: { wanted: readonly CompanyId[] }) {
  return (
    <Sheet name="choosing" className="sheet-page">
      <h1>{wantedBy(wanted)}</h1>
      <p className="lead">{ONLY_ONE} It’s for four days.</p>
      <Suitors wanted={wanted} />
    </Sheet>
  );
}

/** A company's made up its mind. */
export const Chosen = ({ id }: { id: CompanyId }) => (
  <>
    <MascotOf id={id} mood="good" />
    <span>
      <strong>{COMPANIES[id].short} picked you</strong>
      You’re their favourite. For four days, {COMPANIES[id].does[1].says}.
    </span>
  </>
);

/** None of them has. */
export const Welcome = ({ amount }: { amount: number }) => (
  <>
    <Picture name="coin" size={54} />
    <span>
      <strong>No favourites this time</strong>
      No company gave you any points in these four days. Here’s ƒ{amount} to start the next day with.
    </span>
  </>
);
