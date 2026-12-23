import { type CSSProperties, type ReactNode, useEffect, useState } from 'react';
import { Icon, Picture, Star } from '../art/icons.tsx';
import { ABILITIES } from '../content/abilities.ts';
import { appointment } from '../content/appointments.ts';
import { driver } from '../content/drivers.ts';
import { acceptChance, arrivalWith, highestBid, offerBy, priceOf, refreshCost, rideMinutes } from '../game/booking.ts';
import { wayOf } from '../game/run.ts';
import type { Offer, Run } from '../game/types.ts';
import { mins, money, time } from './format.ts';
import { useHold } from './hooks.ts';
import { MapStage } from './MapStage.tsx';
import { Conditions, Ring, Sheet, TimeBar, Tip, Toast, TopBar, TraitLine, Traits } from './parts.tsx';
import { game } from './store.ts';

/** How comfortable an arrival time is. */
const comfort = (spare: number) => (spare < 0 ? 'late' : spare < 5 ? 'tight' : 'fine');

function DriverRow({ run, offer, selected }: { run: Run; offer: Offer; selected: boolean }) {
  const d = driver(offer.driver);
  const known = run.known.includes(d.id);
  const arrival = arrivalWith(run, offer);
  const pending = run.market.bid?.key === offer.key;
  const price = priceOf(offer);
  return (
    <button
      type="button"
      className={`row ${selected ? 'picked' : ''} ${offer.says ? 'row-says' : ''}`}
      aria-pressed={selected}
      disabled={run.market.bid !== null && !pending}
      onClick={() => game.act({ type: 'select', key: offer.key })}
    >
      <Ring id={d.id} share={pending ? 1 : offer.left / offer.stay} mood={offer.says ? 'bad' : 'calm'} />
      <span className="row-who">
        <span className="row-name">
          {d.name}
          <span className="row-stars" role="img" aria-label={`${d.stars} ${d.stars === 1 ? 'star' : 'stars'}`}>
            {Array.from({ length: d.stars }, (_, i) => (
              <Star key={i} size={13} />
            ))}
          </span>
        </span>
        {offer.says ? (
          <span className="row-line row-line-says">{offer.says}</span>
        ) : (
          <>
            <Traits driver={d} known={known} />
            {/* Once you know them you've heard it, and there's more to show. */}
            {!known && <span className="row-line">{d.quote}</span>}
          </>
        )}
      </span>
      <span className="row-price">
        <strong className={offer.voucher ? 'price price-cut' : price > run.money ? 'price price-over' : 'price'}>{money(price)}</strong>
        <span className={`row-there there-${comfort(run.journey.deadline - arrival)}`}>there {time(arrival)}</span>
      </span>
    </button>
  );
}

const EmptyRow = ({ i }: { i: number }) => (
  <div className="row row-empty" aria-hidden="true">
    <span className="face face-empty" />
    <span className="row-who">
      <span className="blank" style={{ width: `${58 - i * 9}%` }} />
      <span className="blank blank-thin" style={{ width: `${72 - i * 6}%` }} />
    </span>
  </div>
);

interface AbilityProps {
  icon: ReactNode;
  label: string;
  /** What it costs. */
  badge?: string;
  /** How long until it's back. */
  wait?: string;
  on?: boolean;
  disabled: boolean;
  title: string;
  onClick: () => void;
}

function Ability({ icon, label, badge, wait, on, ...button }: AbilityProps) {
  return (
    <button type="button" className={on ? 'ability picked' : 'ability'} {...button}>
      <span className="ability-icon">
        {icon}
        {badge && <small>{badge}</small>}
        {wait && <small className="ability-wait">{wait}</small>}
      </span>
      {label}
    </button>
  );
}

function AbilityBar({ run }: { run: Run }) {
  const cost = refreshCost(run);
  const busy = run.market.bid !== null;
  return (
    <div className="abilities">
      <Ability
        icon={<Icon name="refresh" size={22} />}
        label="New faces"
        badge={cost === 0 ? 'free' : money(cost)}
        title="Everyone goes, and somebody else turns up."
        disabled={busy || run.money < cost}
        onClick={() => game.act({ type: 'refresh' })}
      />
      {run.loadout.abilities
        .map((id) => ABILITIES[id])
        .filter((ability) => ability.usedIn === 'booking')
        .map(({ id, name, short, blurb }) => {
          const wait = run.cooldowns[id] ?? 0;
          const on = (id === 'sobStory' && run.sobStory) || (id === 'airplane' && run.paused > 0);
          return (
            <Ability
              key={id}
              icon={<Picture name={id} size={25} />}
              label={short ?? name}
              wait={!on && wait > 0 ? mins(wait) : undefined}
              on={on}
              title={blurb}
              disabled={busy || wait > 0}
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
  const less = useHold(() => game.act({ type: 'bid', amount: amount - 1 }));
  const more = useHold(() => game.act({ type: 'bid', amount: amount + 1 }));
  const chance = Math.round(acceptChance(run, offer, amount) * 100);
  const waiting = bid?.key === offer.key;
  const gone = offer.patience <= 0;
  return (
    <div className="panel">
      <div className="panel-traits">
        {d.traits.map((id) => (
          <TraitLine key={id} id={id} />
        ))}
        {run.known.includes(d.id) ? (
          <TraitLine id={d.hidden} hidden />
        ) : (
          <p className="trait-line">
            <strong className="secret">Hiding something.</strong> Check, or ride with {d.pronouns.them} and see.
          </p>
        )}
      </div>
      <div className="offer">
        <div className="stepper">
          <button type="button" aria-label="Offer less" disabled={waiting || gone || amount <= 1} {...less}>
            <Icon name="minus" size={22} />
          </button>
          <output aria-label="Your offer">{money(amount)}</output>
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
            `${d.short} said no`
          ) : (
            <>
              Offer {money(amount)}
              <small>{chance >= 100 ? 'certain to say yes' : `${chance}% likely`}</small>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function Nobody({ first }: { first: boolean }) {
  const [sure, setSure] = useState(false);
  useEffect(() => {
    if (!sure) return;
    const reset = setTimeout(() => setSure(false), 3500);
    return () => clearTimeout(reset);
  }, [sure]);
  return (
    <div className="panel panel-nobody">
      <p>Tap a driver to make an offer.</p>
      {first && <Tip>Stars cost more, and get into less trouble.</Tip>}
      <button type="button" className="link" onClick={() => (sure ? game.act({ type: 'skip' }) : setSure(true))}>
        {sure ? 'Tap again to miss it on purpose' : 'Don’t go to this one'}
      </button>
    </div>
  );
}

export function Booking({ run, first }: { run: Run; first: boolean }) {
  const { journey, market } = run;
  const selected = offerBy(run, market.selected);
  const left = journey.deadline - run.clock;
  const ride = selected ? rideMinutes(run, selected.driver) : wayOf(journey).minutes;
  const spare = left - ride - (selected?.away ?? 0);

  let note = spare >= 0 ? `Be in a car by ${time(journey.deadline - ride)}` : 'Too late for most of them';
  if (selected) note = spare >= 0 ? `${Math.floor(spare)} to spare, if nothing happens` : `${Math.ceil(-spare)} late, if nothing happens`;

  return (
    <>
      <MapStage run={run} selected={selected}>
        <TopBar run={run} onHome={game.home} urgent={left - ride < 8} paused={run.paused > 0} />
        <Conditions run={run} />
        <Toast notice={run.notice} />
      </MapStage>
      <Sheet name="booking">
        <header className="trip meter">
          <div>
            <h1>{appointment(journey.appointment).title}</h1>
            <p className="trip-by">by {time(journey.deadline)}</p>
          </div>
          <TimeBar left={left} pickup={selected?.away} ride={ride} />
          <div>
            <p className="trip-left">{mins(left)} left</p>
            <p className={`trip-note there-${comfort(spare)}`}>{note}</p>
          </div>
        </header>
        <div className="rows" style={{ '--slots': market.slots.length } as CSSProperties}>
          {market.slots.map((offer, i) =>
            offer ? (
              <DriverRow key={offer.key} run={run} offer={offer} selected={offer.key === market.selected} />
            ) : (
              <EmptyRow key={`empty-${i}`} i={i} />
            ),
          )}
        </div>
        <AbilityBar run={run} />
        {selected ? <OfferPanel key={selected.key} run={run} offer={selected} /> : <Nobody first={first} />}
      </Sheet>
    </>
  );
}
