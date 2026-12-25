import { Picture } from '../art/icons.tsx';
import { PERK_GROUPS, perkAt } from '../content/perks.ts';
import type { Save } from '../game/progress.ts';
import type { Perk } from '../game/types.ts';

/** What's worth knowing about one of them besides what it does: how much of it there is, or where to find it. */
function rest({ ranks, unlocks }: Perk, rank: number): string | null {
  if (ranks > 1) return rank < ranks ? `You’ve got ${rank} of ${ranks}.` : `You’ve got all ${ranks}.`;
  return unlocks ? 'There’s a button for it during the day.' : null;
}

/** One perk, as a picture and how much of it they've got. Tapping it says what it does. */
function Owned({ perk, rank }: { perk: Perk; rank: number }) {
  const { id, name, ranks } = perk;
  const { title, blurb } = perkAt(perk, rank);
  const card = `perk-${id}`;
  const more = rest(perk, rank);
  return (
    <li>
      <button type="button" className="owned-perk" aria-label={[name, title, ranks > 1 && `${rank} of ${ranks}`].filter(Boolean).join(', ')} popoverTarget={card}>
        <Picture name={id} />
        <span className="owned-ranks" aria-hidden="true">
          {Array.from({ length: ranks }, (_, i) => (
            <i key={i} className={i < rank ? 'rank-got' : undefined} />
          ))}
        </span>
      </button>
      <div id={card} className="about" popover="auto" role="dialog" aria-label={name} tabIndex={-1}>
        <article className="rules-card perk-card">
          <header>
            <Picture name={id} size={40} />
            <div>
              <h3>{name}</h3>
              {title && <em>{title}</em>}
            </div>
          </header>
          <p>{blurb}</p>
          <footer>
            {more && <small>{more}</small>}
            <button type="button" className="button button-quiet" popoverTarget={card} popoverTargetAction="hide">
              Close
            </button>
          </footer>
        </article>
      </div>
    </li>
  );
}

/** Every perk they've got, in three groups. */
export function Perks({ save }: { save: Save }) {
  const groups = PERK_GROUPS.map(({ name, perks }) => ({ name, owned: perks.filter((perk) => save.perks[perk.id]) })).filter(({ owned }) => owned.length > 0);
  if (groups.length === 0) return null;
  return (
    <section>
      <h2>Your perks</h2>
      {groups.map(({ name, owned }) => (
        <section key={name} className="owned">
          <h3>{name}</h3>
          <ul>
            {owned.map((perk) => (
              <Owned key={perk.id} perk={perk} rank={save.perks[perk.id] ?? 0} />
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
