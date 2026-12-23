import { LEVELS, STAKES } from './tuning.ts';
import type { Band, Encounter, Level, Outcome, Scenario, SceneId } from './types.ts';

/**
 * Where the scenario table meets the difficulty table. A row says what happens, its level says
 * what that costs, and this puts the two together into something the game can play.
 */

/** Stakes for this level. Nothing that costs something ever rounds down to free. */
function scale(amount: number, level: Level): number {
  return amount === 0 ? 0 : Math.sign(amount) * Math.max(1, Math.round(Math.abs(amount) * LEVELS[level].stakes));
}

/** A free ride is a free ride and a breakdown is a breakdown, so only minutes and money change. */
function outcomeAt(outcome: Outcome, level: Level): Outcome {
  const { minutes, money } = outcome;
  return {
    ...outcome,
    ...(minutes === undefined ? {} : { minutes: scale(minutes, level) }),
    ...(money === undefined ? {} : { money: scale(money, level) }),
  };
}

const bandsAt = <T extends Partial<Record<Band, Outcome>>>(outcomes: T, level: Level): T =>
  Object.fromEntries(Object.entries(outcomes).map(([band, outcome]) => [band, outcomeAt(outcome, level)])) as T;

/** Applies the level to an encounter whose numbers are written as if it were a 3. */
export function atLevel(item: Encounter): Encounter {
  const { level } = item;
  const [first, second] = (item.choices ?? []).map((choice) => ({
    ...choice,
    ...(choice.certain ? { certain: outcomeAt(choice.certain, level) } : {}),
    ...(choice.outcomes ? { outcomes: bandsAt(choice.outcomes, level) } : {}),
  }));
  return {
    ...item,
    outcomes: bandsAt(item.outcomes, level),
    ...(first && second ? { choices: [first, second] as const } : {}),
    ...(item.specials ? { specials: item.specials.map((special) => ({ ...special, outcome: outcomeAt(special.outcome, level) })) } : {}),
    ...(item.variants
      ? { variants: item.variants.map((variant) => ({ ...variant, ...(variant.outcomes ? { outcomes: bandsAt(variant.outcomes, level) } : {}) })) }
      : {}),
  };
}

/** What a result costs or pays in this row, before its level is applied. */
const stakesOf = (row: Scenario, band: Band): Partial<Outcome> =>
  band === 'disaster' || band === 'rough' ? STAKES.lose[row.lose][band] : STAKES.win[row.win][band];

type Drawn = Scenario & { scene: SceneId };

/** Whether a row belongs in the game: somebody's said yes to it, and somebody's drawn it. */
export const playable = (row: Scenario): row is Drawn => row.status === 'in' && row.scene !== undefined;

/** One row of the table, ready to play. */
export function bake(row: Drawn): Encounter {
  const pass: Partial<Outcome> = STAKES.pass[row.pass];
  const price = `ƒ${Math.abs(outcomeAt({ text: '', ...pass }, row.level).money ?? 0)}`;
  const say = (text: string) => text.replaceAll('{price}', price);
  const outcome = (text: string, stakes: Partial<Outcome>): Outcome => ({
    text: say(text),
    ...stakes,
    ...(stakes.money && row.receipt ? { label: row.receipt } : {}),
  });
  const land = (band: Band, text = row[band]) => outcome(text, stakesOf(row, band));
  return atLevel({
    id: row.id,
    title: row.title,
    level: row.level,
    tags: row.tags,
    scene: row.scene,
    setup: say(row.setup),
    choices: [{ label: say(row.gamble) }, { label: say(row.refuse), certain: outcome(row.refused, pass) }],
    outcomes: { disaster: land('disaster'), rough: land('rough'), fine: land('fine'), brilliant: land('brilliant') },
    specials: row.drivers.map(({ trait, band, text }) => ({
      trait,
      choice: 0,
      good: band === 'fine' || band === 'brilliant',
      outcome: land(band, text),
    })),
    ...(row.districts ? { districts: row.districts } : {}),
    ...(row.needs ? { needs: row.needs } : {}),
    ...(row.not ? { not: row.not } : {}),
  });
}
