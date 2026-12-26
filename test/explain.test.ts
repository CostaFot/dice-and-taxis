import { describe, expect, it } from 'vitest';
import { OPEN } from '../src/content/cities.ts';
import { CONDITION_LIST } from '../src/content/conditions.ts';
import { DRIVERS, driver } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { FORMS, MOVES, OWING, POWERS } from '../src/content/powers.ts';
import { TRAITS } from '../src/content/traits.ts';
import { perform } from '../src/game/engine.ts';
import { meterMove, owedFor, owingSays, repay } from '../src/game/powers.ts';
import { bank, newSave } from '../src/game/progress.ts';
import type { Band, DriverId, Effects, Meter, Run, Trait, TraitId } from '../src/game/types.ts';
import { explain, formSays, meterFor, meterMoves, meterStarts, owedSays, unsaid } from '../src/ui/explain.ts';
import { called, meet, newRun, riding, until } from './helpers.ts';

const clementine = driver('madoria');
const wishes = OWING.madoria as NonNullable<(typeof OWING)['madoria']>;
/** Everything on somebody's card, in one piece. */
const card = (id: TraitId, run = newRun(), d = DRIVERS.find((each) => [...each.traits, each.hidden].includes(id)) ?? clementine): string => {
  const { blurb, lines, moves } = explain(run, d, id);
  return [blurb, ...lines.map(({ text }) => text), ...moves.map(({ label, says }) => `${label}. ${says}`)].join(' ');
};

/** Everything on a card that moves a gauge, in one piece. */
const moves = (run: Run, id: DriverId, meter: Meter): string => meterMoves(run, driver(id), meter).map(({ band, what, by }) => [band, what, by].filter(Boolean).join(' ')).join('. ');

describe('Clementine’s wishes', () => {
  it('cost what the card says, one at a time', () => {
    expect(wishes.most).toBe(1);
    expect(owedFor(wishes, 1)).toEqual({ count: 1, pay: 20, theirs: 1, others: 1 });
    expect(owedSays(wishes, clementine)).toEqual(['You owe her ƒ20. Pay before any journey, or at the end of the day.', 'Until you pay, −1 on every roll.']);
  });

  it('take off a roll what the card says, in her cab and in somebody else’s', () => {
    const { count, pay, theirs, others } = owedFor(wishes, 1);
    for (const [id, off] of [['madoria', theirs], ['steve', others]] as [DriverId, number][]) {
      const sum = (owed: number): number => {
        const run = riding(id);
        if (owed > 0) run.debts = [{ to: 'madoria', amount: pay, count: owed, since: 0 }];
        meet(run, 'roadworks');
        perform(run, { type: 'choose', choice: 0 });
        until(run, () => run.encounter?.roll !== null);
        return (run.encounter?.roll?.steps ?? []).reduce((all, { value }) => all + value, 0);
      };
      expect(sum(0) - sum(count), `with ${id}`).toBe(off);
    }
  });

  it('are cleared by paying', () => {
    const run = newRun();
    run.money = 20;
    run.debts = [{ to: 'madoria', amount: 20, count: 1, since: 0 }];
    repay(run, 'madoria');
    expect([run.debts, run.money]).toEqual([[], 0]);
  });

  it('say the same thing on the button, on the debt and in the car', () => {
    expect(owingSays(wishes, 1)).toBe('Takes 1 off every roll until it’s paid.');
    expect(owedFor(wishes, 0)).toEqual({ count: 0, pay: 0, theirs: 0, others: 0 });
  });
});

describe('a badge', () => {
  it('says how fast somebody is as a percentage, and gets it right', () => {
    const all: (Effects & Partial<Pick<Trait, 'wander'>> & { name: string; words: string })[] = [...Object.values(TRAITS).map((trait) => ({ ...trait, words: trait.blurb })), ...Object.values(FORMS).map((form) => ({ ...form, words: form.does }))];
    for (const { name, words, drive, wander } of all) {
      expect(words, name).not.toMatch(/(tenth|seventh|fifths?|quarter|third|half)( of the time)? (faster|slower|longer|less time)/i);
      for (const by of [...(drive && name !== 'Extremely Vanilla' ? [drive] : []), ...(wander ?? [])]) expect(words, name).toContain(`${Math.round(Math.abs(1 - by) * 100)}% ${by < 1 ? 'faster' : 'slower'}`);
    }
    expect(card('precisionRacing')).toContain('Drives 25% faster in ');
  });

  it('leaves nothing out that the blurb doesn’t say', () => {
    expect(card('getaway')).toContain('You run into crime four times as often.');
    expect(card('speedDemon')).toContain('Takes 2 off rolls about the police.');
    expect(card('impatient')).toContain('Takes 2 off every roll when you’ve got fewer than 5 minutes to spare.');
    expect(card('safetyFirst')).toContain('never a disaster');
    expect(card('adaptable')).toContain('Nothing going on in the city takes anything off a roll.');
  });

  it('doesn’t say it all again when it does', () => {
    expect(explain(newRun(), driver('nyx'), 'backDoors').lines).toEqual([]);
    expect(explain(newRun(), driver('teddy'), 'calmPresence').lines).toEqual([]);
  });

  it('has every number it goes by, for everybody', () => {
    for (const { id, mods = {}, places = {}, laterRolls, tips, stops, overtime, bonus } of Object.values(TRAITS)) {
      const amounts = [...Object.values(mods), ...Object.values(places), laterRolls, tips?.good, tips?.bad, stops?.money, overtime, bonus?.money];
      for (const amount of amounts) if (amount) expect(card(id), id).toMatch(new RegExp(`(?<!\\d)${Math.abs(amount)}(?!\\d)`));
    }
  });

  it('has no blanks left in it, and no numbers that got lost on the way', () => {
    for (const city of OPEN) {
      const run = newRun({ city, known: DRIVERS.map(({ id }) => id) });
      for (const d of DRIVERS) for (const id of [...d.traits, d.hidden]) expect(card(id, run, d), id).not.toMatch(/[{}]|undefined|NaN|\.\.|\+0|−0/);
    }
  });

  it('only says that something goes well by itself when something does', () => {
    for (const { id } of Object.values(TRAITS)) {
      const all = ENCOUNTERS.flatMap(({ specials = [] }) => specials.filter(({ trait, bands }) => trait === id && !bands));
      expect(card(id).includes('without a roll'), id).toBe(all.length > 0);
      if (all.every(({ good }) => good)) expect(card(id), id).not.toContain('badly without a roll');
    }
  });

  it('says what today adds to it, and what for', () => {
    for (const { id: condition, name, city, traitMods = {} } of CONDITION_LIST) {
      for (const [id, by] of Object.entries(traitMods) as [TraitId, number][]) {
        const run = newRun({ city, conditions: [condition] });
        for (const way of run.journey.ways) way.meets = [condition];
        expect(card(id, run), id).toContain(`${name}: ${by > 0 ? `adds ${by} to` : `takes ${-by} off`} every roll while you’re in it.`);
        for (const way of run.journey.ways) way.meets = [];
        expect(card(id, run), id).not.toContain(`${name}:`);
      }
    }
  });

  it('keeps what they’re hiding out of it until somebody’s found out', () => {
    // What she does to the rolls in her own cab is her secret. It's on the gauge once you're in there.
    expect(meterFor(newRun(), clementine, 'contractualObligation')).toBeUndefined();
    expect(meterFor(newRun({ known: ['madoria'] }), clementine, 'contractualObligation')).toBeDefined();
    expect(meterFor(riding('madoria'), clementine, 'contractualObligation')).toBeDefined();
    for (const d of DRIVERS) {
      const meter = POWERS[d.id]?.meter;
      if (!meter) continue;
      for (const id of POWERS[d.id]?.moves ?? []) if (MOVES[id].trait === d.hidden) expect(moves(newRun(), d.id, meter), d.name).not.toContain(MOVES[id].label);
      for (const id of d.traits) if (meterFor(newRun(), d, id)) expect(meter.forms.map(({ form }) => FORMS[form].trait), d.name).not.toContain(d.hidden);
    }
  });

  it('doesn’t keep quiet about something there’s a button for', () => {
    const run = riding('hexa');
    const { meter } = POWERS.hexa ?? {};
    if (!run.ride || !meter) throw new Error('Hexa hasn’t got a gauge');
    const says = () => moves(run, 'hexa', meter);
    expect(says()).not.toContain('Rub its ears');
    run.ride.gauge = 2;
    expect(says()).toContain('Lucky paw, Nine lives, Rub its ears, Tiny rewind −2');
  });
});

describe('a gauge', () => {
  const meters = Object.entries(POWERS).flatMap(([id, power]) => (power?.meter ? [[id as DriverId, power.meter] as [DriverId, Meter]] : []));

  it('has an id of its own', () => {
    expect(new Set(meters.map(([, { id }]) => id)).size).toBe(meters.length);
  });

  it('says what moves it and where it starts', () => {
    for (const [id, meter] of meters) {
      // A favour has a card of its own, with nothing that moves.
      if (!meter.owed) expect(moves({ ...newRun(), known: [id] }, id, meter), id).not.toBe('');
      if (!meter.owed) expect(meterStarts(meter), id).toMatch(new RegExp(`^Starts at ${meter.start}${meter.keeps ? ', then it’s where you left it' : ' every ride'}`));
      for (const { form } of meter.forms) expect(formSays(form), form).not.toBe('');
    }
  });

  it('moves by what the card says it does, however a roll went', () => {
    const WENT: Band[] = ['disaster', 'rough', 'fine', 'brilliant'];
    for (const [id, meter] of meters) {
      // A fire goes by what's on the dice and not by how it went. `stunt.test.ts` has it.
      if (meter.owed || id === 'val') continue;
      // With room to go either way, and nothing they've turned into that burns any of it.
      const wide = { ...meter, most: 100 };
      const power = POWERS[id];
      if (!power) throw new Error(id);
      power.meter = wide;
      try {
        const run = riding(id);
        const { ride } = run;
        if (!ride) throw new Error(id);
        const from = [...meter.forms].map(({ from }) => from).filter((at) => ![...meter.forms].some((form) => form.from === at && (FORMS[form.form].meter || FORMS[form.form].spends)));
        ride.gauge = from[0] === 0 ? Math.max(0, (from[1] ?? meter.most) - 1) : (from[0] ?? 0);
        const says = meterMoves(run, driver(id), wide, true);
        const other = says.find(({ band }) => band === undefined)?.by ?? '0';
        const least = -ride.gauge;
        const number = (by: string) => Math.max(least, Number(by.replace('−', '-')));
        for (const went of WENT) {
          const good = went === 'fine' || went === 'brilliant';
          const by = says.find(({ band, what }) => band === went && !what)?.by ?? other;
          expect(meterMove(run, ride, { good, went, outcome: null, rolled: true }), `${id}, ${went}`).toBeCloseTo(number(by));
          const without = says.find(({ band, what }) => band === null && what?.endsWith(good ? 'well' : 'badly'))?.by ?? other;
          expect(meterMove(run, ride, { good, went: null, outcome: null, rolled: false }), `${id}, ${went} without a roll`).toBeCloseTo(number(without));
        }
      } finally {
        power.meter = meter;
      }
    }
  });

  it('only promises one roll when it all goes on one', () => {
    const spent = Object.values(FORMS).filter(({ spends }) => spends);
    expect(spent.length).toBeGreaterThan(0);
    for (const { id, does } of spent) expect(formSays(id), id).toBe(does);
    // And it says so by itself, if the words forget to.
    const { does } = FORMS.goalReached;
    try {
      FORMS.goalReached.does = 'Everybody’s chipped in.';
      expect(unsaid(FORMS.goalReached, FORMS.goalReached.does).map(({ text }) => text)).toEqual(['Adds 3 to the next roll.']);
    } finally {
      FORMS.goalReached.does = does;
    }
  });

  it('that’s used up by one roll can get there on the first good stop', () => {
    for (const [id, { start, forms, about }] of meters) {
      const big = forms.find(({ form }) => FORMS[form].spends);
      if (!big) continue;
      expect(big.from - start, id).toBe(1);
      // Somebody's got to have sent them.
      expect(about, id).toBeTruthy();
    }
  });

  it('is explained once, and older saves haven’t had any of them explained', () => {
    expect(newSave().explained).toEqual([]);
    const run = called('grit');
    expect(bank({ ...newSave(), explained: ['rage', 'clock'] }, run).explained).toEqual(['rage', 'clock']);
    // What somebody new is here to do is read once, and finishing the day doesn't forget that they have.
    expect(bank({ ...newSave(), explained: ['welcome'] }, run).explained).toEqual(['welcome']);
  });
});
