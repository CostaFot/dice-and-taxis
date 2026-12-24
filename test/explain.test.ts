import { describe, expect, it } from 'vitest';
import { OPEN } from '../src/content/cities.ts';
import { CONDITION_LIST } from '../src/content/conditions.ts';
import { DRIVERS, driver } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { FORMS, MOVES, OWING, POWERS } from '../src/content/powers.ts';
import { TRAITS } from '../src/content/traits.ts';
import { perform } from '../src/game/engine.ts';
import { owedFor, owingSays, repay } from '../src/game/powers.ts';
import { bank, newSave } from '../src/game/progress.ts';
import type { DriverId, Meter, TraitId } from '../src/game/types.ts';
import { explain, formSays, meterFor, meterSays, owedSays, owedTable, unsaid } from '../src/ui/explain.ts';
import { called, meet, newRun, riding, until } from './helpers.ts';

const clementine = driver('madoria');
const wishes = OWING.madoria as NonNullable<(typeof OWING)['madoria']>;
/** Everything on somebody's card, in one piece. */
const card = (id: TraitId, run = newRun(), d = DRIVERS.find((each) => [...each.traits, each.hidden].includes(id)) ?? clementine): string => {
  const { blurb, lines, moves } = explain(run, d, id);
  return [blurb, ...lines.map(({ text }) => text), ...moves.map(({ label, says }) => `${label}. ${says}`)].join(' ');
};

describe('Clementine’s wishes', () => {
  it('cost what the card says, one, two and three times over', () => {
    expect(owedTable(wishes)).toEqual([
      { count: 1, pay: 20, theirs: 2, others: 1 },
      { count: 2, pay: 50, theirs: 4, others: 2 },
      { count: 3, pay: 90, theirs: 5, others: 3 },
    ]);
    expect(owedSays(wishes, clementine)[0]).toBe('Those are totals: the first is ƒ20, the second ƒ30 and the third ƒ40. At 3 she grants no more.');
  });

  it('take off a roll what the table says, in her cab and in somebody else’s', () => {
    for (const { count, pay, theirs, others } of owedTable(wishes)) {
      for (const [id, off] of [['madoria', theirs], ['steve', others]] as [DriverId, number][]) {
        const sum = (owed: number): number => {
          const run = riding(id);
          if (owed > 0) run.debts = [{ to: 'madoria', amount: pay, count: owed, since: 0 }];
          meet(run, 'roadworks');
          perform(run, { type: 'choose', choice: 0 });
          until(run, () => run.encounter?.roll !== null);
          return (run.encounter?.roll?.steps ?? []).reduce((all, { value }) => all + value, 0);
        };
        expect(sum(0) - sum(count), `${count} owed, with ${id}`).toBe(off);
      }
    }
  });

  it('are all cleared by paying once', () => {
    const run = newRun();
    run.money = 90;
    run.debts = [{ to: 'madoria', amount: 90, count: 3, since: 0 }];
    repay(run, 'madoria');
    expect([run.debts, run.money]).toEqual([[], 0]);
  });

  it('say the same thing on the button, on the debt and in the car', () => {
    expect(owingSays(wishes, 2)).toBe('Takes 2 off every roll until it’s paid, or 4 in her cab.');
    expect(owedFor(wishes, 0)).toEqual({ count: 0, pay: 0, theirs: 0, others: 0 });
  });
});

describe('a badge', () => {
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
      for (const id of POWERS[d.id]?.moves ?? []) if (MOVES[id].trait === d.hidden) expect(meterSays(newRun(), d, meter).join(' '), d.name).not.toContain(MOVES[id].label);
      for (const id of d.traits) if (meterFor(newRun(), d, id)) expect(meter.forms.map(({ form }) => FORMS[form].trait), d.name).not.toContain(d.hidden);
    }
  });

  it('doesn’t keep quiet about something there’s a button for', () => {
    const run = riding('hexa');
    const { meter } = POWERS.hexa ?? {};
    if (!run.ride || !meter) throw new Error('Hexa hasn’t got a gauge');
    const says = () => meterSays(run, driver('hexa'), meter).join(' ');
    expect(says()).not.toContain('Rub its ears');
    run.ride.gauge = 2;
    expect(says()).toContain('−2, for any of these: Lucky paw, Nine lives, Rub its ears and Tiny rewind.');
  });
});

describe('a gauge', () => {
  const meters = Object.entries(POWERS).flatMap(([id, power]) => (power?.meter ? [[id as DriverId, power.meter] as [DriverId, Meter]] : []));

  it('has an id of its own', () => {
    expect(new Set(meters.map(([, { id }]) => id)).size).toBe(meters.length);
  });

  it('says what moves it and where it starts', () => {
    for (const [id, meter] of meters) {
      const says = [meter.about ?? '', ...meterSays(newRun(), driver(id), meter)].join(' ');
      const { good, bad, stop } = meter.adds ?? {};
      for (const by of [good, bad, stop]) if (by) expect(says, id).toContain(`${by > 0 ? '+' : '−'}${Math.abs(by)}`);
      if (!meter.owed) expect(says, id).toMatch(meter.keeps ? /where you left it/ : new RegExp(`starts at ${meter.start} every ride`));
      expect(says.length, id).toBeGreaterThan(20);
      for (const { form } of meter.forms) expect(formSays(form), form).not.toBe('');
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
    expect(bank({ ...newSave(), explained: ['rage'] }, run).explained).toEqual(['rage']);
  });
});
