/** Holds what was measured, and what's in the content, against `rules.ts`. Nothing here plays anything or changes anything. */
import type { Driver, Effects, Stars, Trait } from '../../src/game/types.ts';
import { ACCEPTED, BANDS, NOISE, PACK_RULES, STAGES } from './rules.ts';

/** One thing that isn't what was expected, and what there is to say about it. Never what to do about it. */
export interface Deviation {
  area: 'drivers' | 'packs' | 'stages' | 'progression' | 'rules';
  subject: string;
  expected: string;
  measured: string;
  comment: string;
}

export const starsFor = (kept: number): Stars => BANDS.floors.filter((floor) => kept >= floor).length as Stars;

export const bandOf = (stars: Stars): readonly [number, number] => [BANDS.floors[stars - 1] ?? 0, BANDS.floors[stars] ?? 5];

export const bandText = (stars: Stars): string =>
  stars === 1 ? `under ${bandOf(1)[1]}` : stars === 5 ? `${bandOf(5)[0]} or more` : `${bandOf(stars)[0]} to under ${bandOf(stars)[1]}`;

/** How far outside their band somebody is. Negative is below it, positive above, and 0 is inside. */
export function outside(kept: number, stars: Stars): number {
  const [floor, ceiling] = bandOf(stars);
  return kept < floor ? kept - floor : kept >= ceiling ? kept - ceiling : 0;
}

const signed = (value: number) => `${value > 0 ? '+' : ''}${value.toFixed(2)}`;

export interface Judged {
  deviation?: Deviation;
  /** Outside the band, and agreed. */
  accepted?: string;
}

/**
 * `target` is the stars they're being judged against, which may not be the ones they've got. `wider` is how much noisier
 * this run is than a full one, on fewer days.
 */
export function judge(d: Pick<Driver, 'id' | 'name' | 'stars' | 'city'>, kept: number, target: Stars, meter: boolean, wider = 1): Judged {
  const off = outside(kept, target);
  if (off === 0 && !(kept === bandOf(target)[1])) return {};
  const agreed = ACCEPTED[d.id];
  if (agreed && agreed.stars === target && target === d.stars && off > 0) return { accepted: `${d.name} measures ${kept.toFixed(2)}. ${agreed.why}` };
  const comment = [
    `${Math.abs(off).toFixed(2)} ${off < 0 ? 'below' : 'above'} the band. Plays like ${starsFor(kept)}★.`,
    Math.abs(off) < NOISE * wider && 'Within the noise of the measurement.',
    d.city && `Only works in the ${d.city} city, so measured there, against bands set in Normal City.`,
    meter && 'Has a meter, moves or debts, which the bot only half uses.',
    target !== d.stars && `Has ${d.stars}★ today.`,
  ];
  return {
    deviation: { area: 'drivers', subject: `${d.name} (${d.id}), as ${target}★`, expected: bandText(target), measured: `${kept.toFixed(2)} (${signed(off)})`, comment: comment.filter(Boolean).join(' ') },
  };
}

/**
 * The same band somewhere harder or easier than Normal City. The score's scaled by what a plain taxi loses or gains
 * there, and only a whole step out counts.
 */
export function judgeStage(subject: string, stage: string, kept: number, plain: number, plainAtHome: number, target: Stars, wider = 1): Deviation | null {
  const scaled = (kept * plainAtHome) / plain;
  const off = outside(scaled, target);
  if (Math.abs(off) < STAGES.noise * wider) return null;
  return {
    area: 'stages',
    subject: `${subject}, ${stage}`,
    expected: `${target}★: ${bandText(target)}`,
    measured: `${kept.toFixed(2)}, which is ${scaled.toFixed(2)} in Normal City terms`,
    comment: `Plays like ${starsFor(scaled)}★ there. A plain taxi scores ${plain.toFixed(2)} there and ${plainAtHome.toFixed(2)} at home.`,
  };
}

/** Three stars and up are never worse than no traits at all on any journey, and one star is never much better. */
export function judgeJourneys(subject: string, journeys: readonly number[], plain: readonly number[], target: Stars, wider = 1): Deviation | null {
  const percent = (value: number) => `${Math.round(value * 100)}%`;
  const bad = journeys.flatMap((rate, i) => {
    const gap = rate - (plain[i] ?? 0);
    return (target >= 3 && gap < -STAGES.journey * wider) || (target === 1 && gap > STAGES.journey * wider) ? [`journey ${i + 1}: ${percent(rate)} against ${percent(plain[i] ?? 0)}`] : [];
  });
  if (bad.length === 0) return null;
  return {
    area: 'stages',
    subject: `${subject}, by journey`,
    expected: target === 1 ? '1★: no journey well above a plain taxi' : `${target}★: no journey well below a plain taxi`,
    measured: bad.join('; '),
    comment: target === 1 ? 'Stronger than one star on these journeys.' : 'Weaker than a plain taxi on these journeys.',
  };
}

/** The ways a trait counts against the player, a word for each. Two drivers with the same word share a drawback. */
export function drawbacksOf(effects: Effects): string[] {
  const out: string[] = [];
  const below = (name: string, record: Partial<Record<string, number>> = {}) => {
    for (const [key, value] of Object.entries(record)) if ((value ?? 0) < 0) out.push(`${name} ${key}`);
  };
  below('rolls lower on', effects.mods);
  below('rolls lower while', effects.when);
  below('rolls lower in', effects.places);
  for (const [district, pace] of Object.entries(effects.pace ?? {})) if ((pace ?? 1) > 1) out.push(`slow in ${district}`);
  if ((effects.laterRolls ?? 0) < 0) out.push('rolls lower after the first');
  if ((effects.minutes?.lost ?? 1) > 1) out.push('longer delays');
  if ((effects.minutes?.stop ?? 0) > 0) out.push('minutes at every stop');
  if ((effects.minutes?.brilliant ?? 0) > 0) out.push('minutes on a brilliant roll');
  if ((effects.stops?.money ?? 0) < 0) out.push('money at every stop');
  if ((effects.tips?.bad ?? 0) < 0) out.push('money on a bad roll');
  if ((effects.charges ?? 1) > 1) out.push('dearer charges');
  if ((effects.overtime ?? 0) > 0) out.push('money for lost time');
  if (effects.refuses) out.push('refuses the second option');
  if (effects.trips !== undefined) out.push('trips on a high roll');
  if (effects.overheats !== undefined) out.push('catches fire');
  if (effects.middling) out.push('never brilliant');
  return out;
}

export interface Member {
  id: string;
  name: string;
  stars: Stars;
  /** Every trait they have, the hidden one too. */
  traits: readonly Trait[];
  /** Appointments on time out of five, on equal terms. */
  kept: number;
}

const isSlow = ({ traits }: Member): boolean => traits.reduce((all, { drive = 1 }) => all * drive, 1) > 1;

export const sentences = (text: string): number => text.split(/[.!?]+(?:[”’"]?)(?=\s|$)/).filter((part) => part.trim()).length;

export function judgePack(pack: { id: string; name: string; places: number }, members: readonly Member[]): Deviation[] {
  const found: Deviation[] = [];
  const say = (expected: string, measured: string, comment: string) => found.push({ area: 'packs', subject: pack.name, expected, measured, comment });
  const full = members.length === PACK_RULES.places;

  if (pack.places !== PACK_RULES.places) say(`${PACK_RULES.places} places`, `${pack.places}`, 'Not the size of a pack.');
  if (!full) say(`${PACK_RULES.places} drivers`, `${members.length}`, 'Not full, so shape, stars and total aren’t checked.');

  const shape = members.map(({ stars }) => stars).toSorted();
  if (full && shape.join() !== PACK_RULES.shape.join()) say(`stars ${PACK_RULES.shape.join(', ')}`, shape.join(', '), 'Not the shape of a pack.');

  const slow = members.filter(isSlow);
  if (slow.length > PACK_RULES.mostSlow) say(`${PACK_RULES.mostSlow} slow drivers at most`, `${slow.length}: ${slow.map(({ name }) => name).join(', ')}`, 'More slow drivers than a pack allows.');

  const shared = new Map<string, string[]>();
  for (const member of members) {
    for (const drawback of new Set(member.traits.flatMap(drawbacksOf))) shared.set(drawback, [...(shared.get(drawback) ?? []), member.name]);
  }
  for (const [drawback, names] of shared) {
    if (names.length > 1) say('no two share a drawback', `${drawback}: ${names.join(', ')}`, 'Read from the numbers. Read their cards to see whether it’s the same drawback to a player.');
  }

  for (const member of members) {
    for (const trait of member.traits) {
      const many = sentences(trait.blurb);
      if (many > PACK_RULES.sentences) say(`an ability reads in ${PACK_RULES.sentences} sentences`, `${member.name}, “${trait.name}”: ${many}`, trait.blurb);
    }
  }

  const stars = shape.reduce<number>((sum, each) => sum + each, 0);
  const kept = members.reduce((sum, member) => sum + member.kept, 0);
  const { baseline } = PACK_RULES;
  if (full && stars !== baseline.stars) say(`${baseline.stars} stars, like the Movie pack`, `${stars}`, 'Stars don’t add up to the baseline.');
  if (full && Math.abs(kept - baseline.kept) > baseline.within) {
    say(`about ${baseline.kept} appointments added up`, kept.toFixed(1), `${kept > baseline.kept ? 'Stronger' : 'Weaker'} than the baseline as a whole.`);
  }
  return found;
}
