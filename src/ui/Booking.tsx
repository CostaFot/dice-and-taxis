import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import { Icon, Picture, Star } from '../art/icons.tsx';
import { Portrait } from '../art/portraits.tsx';
import { ABILITIES } from '../content/abilities.ts';
import { appointment } from '../content/appointments.ts';
import { CITIES } from '../content/cities.ts';
import { driver } from '../content/drivers.ts';
import { acceptChance, highestBid, inUse, offerBy, priceOf, refreshCost } from '../game/booking.ts';
import { COIN } from '../game/money.ts';
import { outlookFor } from '../game/outlook.ts';
import { formsAtFirst, leftAs } from '../game/powers.ts';
import { cityFor } from '../game/run.ts';
import { hurryFor } from '../game/time.ts';
import type { Offer, Run } from '../game/types.ts';
import { CityEmblem } from './CityEmblem.tsx';
import { Countdown } from './Countdown.tsx';
import { Opens } from './Dossier.tsx';
import { arriving, margin, mins, money, time } from './format.ts';
import { useHold } from './hooks.ts';
import { Pursuit, UnusualBadge } from './Inspector.tsx';
import { MapStage } from './MapStage.tsx';
import { Chance, Change, Conditions, Ring, Sheet, Speech, Tip, Toast, TopBar, TraitLine, Words } from './parts.tsx';
import { DebtBadges } from './Power.tsx';
import { game, useStore } from './store.ts';
import { Traits } from './Traits.tsx';
import { WorksForMark } from './WorksFor.tsx';

/** How many letters a city's emblem takes up, next to a name. */
const MARK = 3;

function DriverRow({ run, offer, selected }: { run: Run; offer: Offer; selected: boolean }) {
  const d = driver(offer.driver);
  const known = run.known.includes(d.id);
  const pending = run.market.bid?.key === offer.key;
  const price = priceOf(offer);
  const { arrival, spare, roughly } = outlookFor(run, offer, price);
  const { feel, next: after } = useStore();
  // Somebody else is thinking about it. They can be next, if that's being tried out.
  const waits = run.market.bid !== null && !pending;
  const next = waits && after?.key === offer.key;
  return (
    <div className={`row ${selected ? 'picked' : ''} ${offer.says ? 'row-says' : ''} ${next ? 'row-after' : waits ? 'row-waits' : ''}`}>
      {/* Over everything but the badges, which have something of their own to say. */}
      <button
        type="button"
        className="row-pick"
        aria-label={`${d.name}, ${money(price)}, ${margin(spare)}, ${roughly ? 'about' : 'arriving'} ${arriving(arrival)}${next ? ', next if it’s a no' : ''}`}
        aria-pressed={selected}
        disabled={waits && !feel.taps}
        onClick={() => (waits ? game.after(offer.key) : game.act({ type: 'select', key: offer.key }))}
      />
      <Ring id={d.id} share={pending ? 1 : Math.max(0, offer.left / offer.stay)} mood={offer.says ? 'bad' : 'calm'} forms={formsAtFirst(run, d.id).map(({ id }) => id)}>
        {selected && (
          <span className="face-picked">
            <Icon name="check" size={15} />
          </span>
        )}
        {next && <span className="face-picked face-after">Next</span>}
        <WorksForMark id={d.id} loadout={run.loadout} />
      </Ring>
      <span className="row-who">
        <span className={d.name.length + (d.city ? MARK : 0) > 18 ? 'row-name row-name-long' : 'row-name'}>
          {d.name}
          {d.city && <CityEmblem id={d.city} says={`Only in ${CITIES[d.city].name}`} />}
          <span className="row-stars" role="img" aria-label={`${d.stars} ${d.stars === 1 ? 'star' : 'stars'}`}>
            {Array.from({ length: d.stars }, (_, i) => (
              <Star key={i} size={13} />
            ))}
          </span>
        </span>
        {offer.says ? (
          <span className="row-line row-line-says">
            <Words by={d.id} says={offer.says} />
          </span>
        ) : (
          <Traits run={run} driver={d} known={known} />
        )}
      </span>
      <span className="row-price">
        <span className="row-ask">
          {offer.voucher && <s aria-label="Was">{money(offer.ask)}</s>}
          <strong className={price > run.money ? 'price price-over' : offer.voucher ? 'price price-cut' : 'price'}>{money(price)}</strong>
        </span>
        <span className={`margin margin-${hurryFor(spare)}`}>{margin(spare)}</span>
      </span>
    </div>
  );
}

/** Somebody's on their way, and this is how long they'll be: the seconds left until they turn up. */
function EmptyRow({ left }: { left: number }) {
  const all = useRef(left).current;
  return (
    <div className="row row-empty">
      <span className="face face-empty" />
      <span className="row-who">
        <span className="row-next">Somebody else is coming</span>
        <span className="coming" aria-hidden="true">
          <span style={{ scale: `${Math.max(0, Math.min(1, 1 - left / all))} 1` }} />
        </span>
      </span>
    </div>
  );
}

interface AbilityProps {
  icon: ReactNode;
  label: string;
  does: string;
  /** What it costs. */
  badge?: string;
  /** How long until it's back, or until it stops. */
  wait?: string;
  on?: boolean;
  /** It can't be used at the moment. It can still be pressed, and says why. */
  off: boolean;
  onClick: () => void;
}

function Ability({ icon, label, does, badge, wait, on, off, onClick }: AbilityProps) {
  return (
    <button type="button" className={on ? 'ability picked' : 'ability'} aria-disabled={off || on} onClick={onClick}>
      <span className="ability-icon">
        {icon}
        {badge && <small>{badge}</small>}
        {wait && <small className="ability-wait">{wait}</small>}
      </span>
      {label}
      <span className="ability-does">{does}</span>
    </button>
  );
}

/** The ones you have that are any use out here. */
const abilitiesOf = (run: Run) => run.loadout.abilities.map((id) => ABILITIES[id]).filter((ability) => ability.usedIn === 'booking');

function AbilityBar({ run }: { run: Run }) {
  const cost = refreshCost(run);
  const busy = run.market.bid !== null;
  return (
    <div className="abilities">
      <Ability
        icon={<Icon name="refresh" size={22} />}
        label="New faces"
        does="Everyone goes"
        badge={cost === 0 ? 'free' : money(cost)}
        off={busy || run.money < cost}
        onClick={() => game.act({ type: 'refresh' })}
      />
      {abilitiesOf(run).map(({ id, name, short, does }) => {
        const left = run.cooldowns[id] ?? 0;
        const on = inUse(run, id);
        return (
          <Ability
            key={id}
            icon={<Picture name={id} size={25} />}
            label={short ?? name}
            does={does}
            wait={on ? (id === 'airplane' ? `${Math.ceil(run.paused)} sec` : undefined) : left > 0 ? mins(left) : undefined}
            on={on}
            off={busy || left > 0}
            onClick={() => game.act({ type: 'ability', ability: id })}
          />
        );
      })}
    </div>
  );
}

function OfferPanel({ run, offer }: { run: Run; offer: Offer }) {
  const d = driver(offer.driver);
  const { bid, amount } = run.market;
  const most = highestBid(run, offer);
  const price = priceOf(offer);
  const less = useHold(() => game.act({ type: 'bid', amount: amount - COIN }));
  const more = useHold(() => game.act({ type: 'bid', amount: amount + COIN }));
  const chance = acceptChance(run, offer, amount);
  const waiting = bid?.key === offer.key;
  const gone = offer.patience <= 0;
  const state = leftAs(run, d.id);
  const { id: city } = cityFor(run);
  return (
    <div className="panel">
      <div className="panel-traits">
        {d.traits.map((id) => (
          <TraitLine key={id} id={id} city={city} now={state?.trait === id ? state : undefined} />
        ))}
        {run.known.includes(d.id) ? (
          <TraitLine id={d.hidden} city={city} hidden />
        ) : (
          <p className="trait-line">
            <strong className="secret">Hiding something.</strong> Check, or ride with {d.pronouns.them} and see.
          </p>
        )}
      </div>
      <Sums run={run} offer={offer} />
      <div className="offer">
        <div className="stepper">
          <button type="button" aria-label="Offer less" disabled={waiting || gone || amount <= COIN} {...less}>
            <Icon name="minus" size={22} />
          </button>
          <p>
            <output aria-label="Your offer">{money(amount)}</output>
            {amount === run.money ? <small>all of it</small> : amount !== price && <small>wants {money(price)}</small>}
          </p>
          <button type="button" aria-label="Offer more" disabled={waiting || gone || amount >= most} {...more}>
            <Icon name="plus" size={22} />
          </button>
        </div>
        <button
          type="button"
          className="button button-offer"
          disabled={waiting || gone || amount > run.money}
          onClick={() => game.act({ type: 'offer' })}
        >
          {waiting ? (
            <span>
              Asking {d.short}
              <span className="dots" aria-hidden="true">
                <i>.</i>
                <i>.</i>
                <i>.</i>
              </span>
            </span>
          ) : gone ? (
            `${d.short} ${d.silent ? 'shook his head' : 'said no'}`
          ) : (
            <>
              Offer {money(amount)}
              <small>
                {chance >= 1 ? (
                  'certain to say yes'
                ) : chance <= 0 ? (
                  'certain to say no'
                ) : (
                  <>
                    <Chance of={chance} /> of a yes
                  </>
                )}
              </small>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

/** What this offer does to your money, starting from what it says you've got at the top of the screen. */
function Sums({ run, offer }: { run: Run; offer: Offer }) {
  const { amount } = run.market;
  const { spare, back, early, bonus, change, money: after } = outlookFor(run, offer, amount);
  const comes = back + (bonus?.money ?? 0);
  return (
    <dl className="facts wallet meter">
      <div>
        <dt>Fare</dt>
        <dd>{money(-amount)}</dd>
      </div>
      <div>
        <dt>
          {early > 0 ? 'If this early' : spare >= 0 ? 'If on time' : back > 0 ? 'Insurance' : bonus ? 'If late' : 'No pay if late'}
          {bonus && ' + bonus'}
        </dt>
        <dd>{comes > 0 ? `+${money(comes)}` : money(comes)}</dd>
      </div>
      <div>
        <dt>You’d have, if nothing happens</dt>
        <dd>
          {money(after)} <Change money={change} />
        </dd>
      </div>
    </dl>
  );
}

function Nobody({ run, first }: { run: Run; first: boolean }) {
  const [sure, setSure] = useState(false);
  useEffect(() => {
    if (!sure) return;
    const reset = setTimeout(() => setSure(false), 3500);
    return () => clearTimeout(reset);
  }, [sure]);
  /** Whoever turned up last. Everybody gets to say something, and only one at a time. */
  const latest = run.market.slots.reduce((a, b) => (b && b.key > (a?.key ?? -1) ? b : a), null);
  return (
    <div className="panel panel-nobody">
      {latest ? (
        <>
          <div className="hello">
            <Portrait id={latest.driver} />
            <Speech key={latest.key} by={latest.driver} says={driver(latest.driver).quote} />
          </div>
          <p>{run.market.held ? 'Tap a driver. The clock starts when you do.' : 'Tap a driver to make an offer.'}</p>
        </>
      ) : (
        <>
          <p>Nobody yet. You can wait.</p>
          <p className="aside">New faces is for when you don’t like who you’ve got.</p>
        </>
      )}
      {first && <Tip>Stars cost more, and get into less trouble.</Tip>}
      <button type="button" className="link" onClick={() => (sure ? game.act({ type: 'skip' }) : setSure(true))}>
        {sure ? 'Tap again to miss it on purpose' : 'Don’t go to this one'}
      </button>
    </div>
  );
}

/** The same guess as on their card, said again where the bar is. */
function notesFor(run: Run, offer: Offer) {
  const { arrival, spare, roughly } = outlookFor(run, offer, run.market.amount);
  const there = `arriving ${roughly ? 'about ' : ''}${arriving(arrival)}`;
  const note = hurryFor(spare) === 'last' ? `on the limit, ${there}` : `${there}, if nothing happens`;
  return { spare: note, late: note, sure: true };
}

export function Booking({ run, first }: { run: Run; first: boolean }) {
  const { journey, market } = run;
  const selected = offerBy(run, market.selected);
  return (
    <>
      <MapStage run={run} selected={selected}>
        <TopBar run={run} onHome={game.home} />
        <Conditions run={run}>
          <UnusualBadge run={run} />
          <DebtBadges run={run} />
        </Conditions>
        <Toast notice={run.notice} />
      </MapStage>
      <Pursuit run={run} id={selected?.driver} />
      <Sheet name="booking">
        <Countdown run={run} {...(selected ? notesFor(run, selected) : { spare: 'to book someone', late: 'late with most of them' })}>
          <h1>{appointment(journey.appointment).title}</h1>
          <p>by {time(journey.deadline)}</p>
        </Countdown>
        <div className="rows" style={{ '--slots': market.slots.length } as CSSProperties}>
          {market.slots.map((offer, i) =>
            offer ? (
              <div key={offer.key} className="row-slot">
                <DriverRow run={run} offer={offer} selected={offer.key === market.selected} />
                <Opens id={offer.driver} choosing first={() => offer.key !== market.selected && game.act({ type: 'select', key: offer.key })} />
              </div>
            ) : (
              <EmptyRow key={`empty-${i}`} left={market.fill[i] ?? 0} />
            ),
          )}
        </div>
        <AbilityBar run={run} />
        {selected ? <OfferPanel key={selected.key} run={run} offer={selected} /> : <Nobody run={run} first={first} />}
      </Sheet>
    </>
  );
}
