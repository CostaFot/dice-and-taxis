import { CONDITIONS } from '../src/content/conditions.ts';
import { DISTRICTS } from '../src/content/districts.ts';
import { DRIVERS } from '../src/content/drivers.ts';
import { ENCOUNTERS } from '../src/content/encounters.ts';
import { SCENARIOS } from '../src/content/scenarios.ts';
import { TRAITS } from '../src/content/traits.ts';
import { bake } from '../src/game/bake.ts';
import { DAY, DICE, LEVELS } from '../src/game/tuning.ts';
import type { Band, DistrictId, DriverId, Encounter, Level, Outcome, Scenario, Stars, Tag, TraitId } from '../src/game/types.ts';

/** Working on the scenario table: what's wrong with a row, what's missing, and how to ask for more. */

/* What's wrong with a row */

const LEVEL_IDS = [1, 2, 3, 4, 5] as const;
const BANDS: readonly Band[] = ['disaster', 'rough', 'fine', 'brilliant'];
const TAGS = [...new Set(ENCOUNTERS.flatMap((item) => item.tags))].sort();
const held = new Map<TraitId, string>(DRIVERS.flatMap((d) => [...d.traits, d.hidden].map((trait) => [trait, d.short] as const)));

/** As long as the longest one written by hand. Letters, except for sentences, which are in words. */
export const LONGEST = { title: 20, label: 32, setup: 125, result: 100, driver: 115, sentence: 17 } as const;

/** Words that give away that somebody's noticed. */
const NOTICED = /\b(strange(ly)?|weird(ly)?|odd(ly)?|bizarre(ly)?|surreal|mysterious(ly)?|somehow|sudden(ly)?|inexplicabl[ey]|apparently|chaos|absurd(ly)?|unusual(ly)?)\b/i;
const AMOUNT = /ƒ|\bflorins?\b|\b(\d+|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty) minutes?\b/i;
const BLANKS = ['driver', 'they', 'them', 'their', 'They', 'price'];

/** What a result is worth, in minutes lost. Five florins buy about a minute, says the simulator. */
function lost(outcome: Partial<Outcome>, stars: Stars): number {
  const fare = { 1: 15, 2: 20, 3: 27 }[stars];
  return (outcome.minutes ?? 0) - ((outcome.money ?? 0) + (outcome.refund ?? 0) * fare) / 5 + (outcome.stranded ? 10 : 0);
}

type Kind = Pick<Scenario, 'level' | 'lose' | 'win' | 'pass'>;

/** Whether the gamble is right with a good driver and wrong with a bad one. Otherwise there's nothing to decide. */
export function isChoice(kind: Kind): boolean {
  const words = { title: '', setup: '', gamble: '', refuse: '', refused: '', disaster: '', rough: '', fine: '', brilliant: '', normal: '', wrong: '', picture: '' };
  const item = bake({ ...words, ...kind, id: '', status: 'in', tags: [], drivers: [], scene: 'toll' });
  const gamble = (stars: Stars) => {
    let sum = 0;
    for (let a = 1; a <= 6; a++) {
      for (let b = 1; b <= 6; b++) {
        const total = a + b + DICE.stars[stars];
        const band = total >= DICE.brilliant ? 'brilliant' : total >= DICE.fine ? 'fine' : total >= DICE.rough ? 'rough' : 'disaster';
        sum += lost(item.outcomes[band], stars) / 36;
      }
    }
    return sum;
  };
  const refuse = lost(item.choices?.[1].certain ?? {}, 2);
  return gamble(3) < refuse && gamble(1) > refuse;
}

/** Losing the taxi is never a nuisance. */
const tooMuch = ({ level, lose }: Pick<Kind, 'level' | 'lose'>) => lose === 'ride' && level < 3;

/** Everything a machine can tell is wrong with a row. Whether it's funny is up to you. */
export function problems(row: Scenario, table: readonly Scenario[] = SCENARIOS): string[] {
  const found: string[] = [];
  const say = (wrong: unknown, what: string) => {
    if (wrong) found.push(what);
  };

  say(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(row.id), 'the id should be a few words with hyphens');
  say(table.some((other) => other !== row && other.id === row.id), `there’s already a ${row.id}`);
  say(!LEVEL_IDS.includes(row.level), `there’s no level ${row.level}`);
  say(!row.tags.length || row.tags.some((tag) => !TAGS.includes(tag)), `the tags should be out of ${TAGS.join(', ')}`);
  say(row.districts?.some((id) => !DISTRICTS[id]), 'one of the districts doesn’t exist');
  say(row.needs?.some((id) => !CONDITIONS[id]), 'one of the conditions doesn’t exist');
  say(row.status === 'in' && !row.scene, 'it’s in without a drawing');
  say(tooMuch(row), `losing the taxi is worse than level ${row.level}`);
  if (LEVEL_IDS.includes(row.level)) say(!isChoice(row), 'one of the buttons is always the right one');

  const lines: [name: string, text: string, longest: number][] = [
    ['title', row.title, LONGEST.title],
    ['gamble', row.gamble, LONGEST.label],
    ['refuse', row.refuse, LONGEST.label],
    ['setup', row.setup, LONGEST.setup],
    ['refused', row.refused, LONGEST.result],
    ...BANDS.map((band): [string, string, number] => [band, row[band], LONGEST.result]),
    ...row.drivers.map(({ trait, text }): [string, string, number] => [trait, text, LONGEST.driver]),
  ];
  for (const [name, text, longest] of lines) {
    say(!text, `${name} is empty`);
    say(text.length > longest, `${name} is ${text.length} letters, and ${longest} is the most`);
    const wordy = text.split(/(?<=[.?!][”’]?)\s+/).map((sentence) => sentence.split(/\s+/).length);
    say(Math.max(...wordy) > LONGEST.sentence, `${name} has a sentence of ${Math.max(...wordy)} words`);
    say(AMOUNT.test(text), `${name} has an amount in it, and that’s up to the level`);
    say(NOTICED.test(text), `${name} has noticed (“${text.match(NOTICED)?.[0]}”)`);
    say(/['"]/.test(text), `${name} has straight quotes`);
    say(/[—–]/.test(text), `${name} has a dash`);
    say(/!/.test(text.replace(/“[^”]*”/g, '')), `${name} is shouting`);
    for (const [, blank = ''] of text.matchAll(/\{(\w*)\}/g)) say(!BLANKS.includes(blank), `${name} has a {${blank}}, which nothing fills in`);
    say(text.includes('{price}') && row.pass !== 'money', `${name} mentions a price, but saying no doesn’t cost money`);
  }

  say(row.drivers.length < 1 || row.drivers.length > 3, 'it needs one to three drivers who change it');
  say(new Set(row.drivers.map(({ trait }) => trait)).size < row.drivers.length, 'the same driver turns up twice');
  for (const { trait, band } of row.drivers) {
    say(!held.has(trait), `nobody has ${trait}`);
    say(!BANDS.includes(band), `there’s no ${band}`);
  }
  say([row.lose, row.win, row.pass].includes('money') && !row.receipt, 'money changes hands and there’s nothing for the receipt');
  return found;
}

/* What the table is short of */

export interface Slot extends Kind {
  tag: Tag;
  district?: DistrictId;
  /** Two who don't get much to do. */
  drivers: readonly DriverId[];
}

const KINDS: readonly Omit<Kind, 'level'>[] = [
  { lose: 'time', win: 'time', pass: 'time' },
  { lose: 'time', win: 'money', pass: 'nothing' },
  { lose: 'money', win: 'time', pass: 'money' },
  { lose: 'time', win: 'time', pass: 'money' },
  { lose: 'money', win: 'money', pass: 'nothing' },
  { lose: 'time', win: 'fare', pass: 'nothing' },
  { lose: 'ride', win: 'time', pass: 'time' },
  { lose: 'ride', win: 'money', pass: 'nothing' },
];

/** The share of the table each level should have, going by how often the day asks for it. */
export const WANTED: Record<Level, number> = (() => {
  const all = DAY.flat().reduce((sum, share) => sum + share, 0);
  return Object.fromEntries(LEVEL_IDS.map((level) => [level, DAY.reduce((sum, day) => sum + (day[level - 1] ?? 0), 0) / all])) as Record<Level, number>;
})();

const CAST = DRIVERS.map((d) => d.id);
const ordinary = (item: Encounter) => !item.needs && !item.onlyTrait;

/** The next rows to write: whatever the table has least of, one after the other. */
export function slots(count: number): Slot[] {
  // What's been asked for already counts, or the next brief would ask for it again.
  const drafts = SCENARIOS.filter((row) => row.status === 'draft');
  const levels = [...ENCOUNTERS.filter(ordinary), ...drafts].map((item) => item.level);
  const kinds: Kind[] = SCENARIOS.filter((row) => row.status !== 'out');
  const tags = [...ENCOUNTERS, ...drafts].flatMap((item) => item.tags);
  const districts = [...ENCOUNTERS, ...drafts].flatMap((item) => item.districts ?? []);
  const traits = [...ENCOUNTERS.flatMap((item) => item.specials ?? []), ...drafts.flatMap((row) => row.drivers)].map(({ trait }) => trait);
  const drivers = traits.flatMap((trait) => DRIVERS.find((d) => d.hidden === trait || d.traits.includes(trait))?.id ?? []);

  /** The one that turns up least so far. The earliest wins a tie, so the same table gives the same brief. */
  const rarest = <T,>(options: readonly T[], times: (option: T) => number): T =>
    options.reduce((best, option) => (times(option) < times(best) ? option : best));
  const times = <T,>(list: readonly T[], item: T) => list.filter((other) => other === item).length;
  /** Same, but nothing comes up twice in one brief until everything has come up once. */
  const next = <T,>(options: readonly T[], list: T[], asked: T[]): T => {
    const left = options.filter((option) => !asked.includes(option));
    const found = rarest(left.length ? left : options, (option) => times(list, option));
    list.push(found);
    asked.push(found);
    return found;
  };
  const asked = { tags: [] as Tag[], districts: [] as DistrictId[], drivers: [] as DriverId[] };

  return Array.from({ length: count }, (_, i) => {
    const level = rarest(LEVEL_IDS, (id) => times(levels, id) - WANTED[id] * (levels.length + 1));
    const kind = rarest(
      KINDS.map((option) => ({ ...option, level })).filter((option) => isChoice(option) && !tooMuch(option)),
      (option) => kinds.filter((other) => other.level === level && other.lose === option.lose && other.win === option.win && other.pass === option.pass).length * 100 +
        kinds.filter((other) => other.lose === option.lose && other.win === option.win && other.pass === option.pass).length,
    );
    levels.push(level);
    kinds.push(kind);
    return {
      ...kind,
      tag: next(TAGS, tags, asked.tags),
      // Most things could happen anywhere, so only one in three is tied to a place.
      ...(i % 3 === 2 ? { district: next(Object.keys(DISTRICTS) as DistrictId[], districts, asked.districts) } : {}),
      drivers: [next(CAST, drivers, asked.drivers), next(CAST, drivers, asked.drivers)],
    };
  });
}

/* How to ask for more */

/** What each line of a row is for. */
export const JOBS = {
  normal: 'Something that really happens to taxis. There’s nothing funny in it.',
  wrong: 'The one thing that’s wrong with it. Everybody in it thinks that’s fine.',
  picture: 'What you’d see through the windscreen. One thing to look at, simple enough to draw.',
  title: 'What the app files it under. Two or three words, and never the joke.',
  setup: 'Says what’s normal, then what’s wrong, then stops.',
  gamble: 'A button. The thing you’d want to try.',
  refuse: 'A button. The sensible way out.',
  refused: 'It minds being told no.',
  disaster: 'You end up part of it.',
  rough: 'It takes its time with you.',
  fine: 'You play along and it lets you go.',
  brilliant: 'It turns out to be on your side.',
  drivers: 'A driver’s own oddness meets this one, for better or worse. Nobody else could have done it.',
} as const;

const LOSES = { time: 'you lose time', money: 'you lose money and a bit of time', ride: 'the taxi’s gone and you’re on foot' } as const;
const WINS = { time: 'you get there sooner', money: 'you come away with money', fare: 'you get some or all of the fare back' } as const;
const PASSES = { time: 'costs time', money: 'costs a set price', nothing: 'costs nothing' } as const;

const nameOf = (id: DriverId) => DRIVERS.find((d) => d.id === id)?.name ?? id;

const describe = (slot: Slot) =>
  [
    `Level ${slot.level}, ${LEVELS[slot.level].name}: “${LEVELS[slot.level].like}”`,
    `If it goes badly, ${LOSES[slot.lose]}. If it goes well, ${WINS[slot.win]}. Saying no ${PASSES[slot.pass]}.`,
    `It’s about: ${slot.tag}.${slot.district ? ` It happens in ${DISTRICTS[slot.district].name} (${DISTRICTS[slot.district].plain.toLowerCase()}).` : ''}`,
    `Use at least one of ${slot.drivers.map(nameOf).join(' and ')}, who don’t get much to do.`,
    `"level": ${slot.level}, "lose": "${slot.lose}", "win": "${slot.win}", "pass": "${slot.pass}"${slot.district ? `, "districts": ["${slot.district}"]` : ''}`,
  ].join('\n   ');

/** Everything somebody needs to write these rows without having seen the game. */
export function brief(wanted: readonly Slot[]): string {
  const rows = SCENARIOS.filter((row) => row.status === 'in');
  const model = rows.find((row) => row.level === 3) ?? rows[0];
  if (!model) throw new Error('There has to be one good row before anybody can write another');
  const { drivers } = model;
  const jobs = Object.entries(JOBS).map(([line, job]) =>
    `- **${line}**: ${job}\n  > ${line === 'drivers' ? drivers.map(({ trait, band, text }) => `${trait}, ${band}: ${text}`).join('\n  > ') : model[line as Exclude<keyof typeof JOBS, 'drivers'>]}`);
  const used = [
    ...SCENARIOS.map((row) => `${row.normal} ${row.wrong}${row.status === 'out' ? ' (Turned down.)' : ''}`),
    ...ENCOUNTERS.filter((item) => !SCENARIOS.some((row) => row.id === item.id)).map((item) => item.setup.replaceAll('{driver}', 'the driver').replaceAll('{their}', 'their')),
  ];

  return `# Write ${wanted.length} scenarios for Dice & Taxis

Dice & Taxis is a comedy game played inside a taxi app. You've got five appointments, a bit of cash and no car. On the way there, something happens to the taxi. You see a picture, two or three short sentences and two buttons. One button is a gamble: dice decide which of four results you get, and a good driver gets better dice. The other is the way out, and you can see what it costs.

The app is telling you all this. It's polite, competent, and unaware that any of it is odd.

## The idea comes first

An idea is two lines, \`normal\` and \`wrong\`. Here are the ones we've kept.

${rows.map((row) => `- **normal**: ${row.normal}\n  **wrong**: ${row.wrong}`).join('\n')}

What they have in common:

1. Only one thing is wrong. A house on a lorry is an idea. A house on a lorry with a bear at the wheel is two, and they get in each other's way.
2. It wants something ordinary. The troll wants the toll. The street wants to see your passport. Nobody's being odd on purpose.
3. It has consequences. Ask "if that were true, what would happen next?" and you get four different answers without inventing anything else.

For each slot below, think of five ideas and test them against those three. Leave out the ones anybody would come up with first. Then write only the best one.

## Then the lines, and each has one job

This is what each line is for, and how “${model.title}” does it.

${jobs.join('\n')}

- Every line follows from \`wrong\`. If a line would still make sense in a different scenario, it isn't doing anything. Write another.
- The four results are four different things that happen. They aren't the same thing going better or worse.
- The result has to explain what it costs. If you lose time, we can see where it went.

## How it sounds

- Short. Most sentences are about six words. None is over ${LONGEST.sentence}.
- It reports what happened. It never says what that was like, how anybody felt, or that it was funny.
- Nobody notices. No “suddenly”, “somehow”, “strange” or “chaos”.
- The odd part goes at the end of the line, and the line stops there.
- No puns, no rhymes, no funny names, no lists of three, no dashes, no exclamation marks.
- Plain words, British spelling, contractions, curly quotes.
- No real people, no brands, and nothing that punches down.
- No minutes and no money. The game works those out from the level and shows them next to your words. If saying no costs a set price, write {price} on the button.
- {driver}, {they}, {them} and {their} are filled in with whoever's driving. {They} starts a sentence.
- In letters, at most: title ${LONGEST.title}, buttons ${LONGEST.label}, setup ${LONGEST.setup}, results ${LONGEST.result}, drivers ${LONGEST.driver}.

## The drivers

One to three of them change the scenario, by being who they are. The first thing about each is known, and the last is a secret the player finds out.

${DRIVERS.map((d) => `- **${d.name}** (${d.stars} star${d.stars === 1 ? '' : 's'}): ${[...d.traits, d.hidden].map((id) => `\`${id}\`, ${TRAITS[id].blurb.charAt(0).toLowerCase()}${TRAITS[id].blurb.slice(1).replace(/\.$/, '')}`).join('; ')}. ${d.quote.startsWith('“') ? d.quote : `“${d.quote}”`}`).join('\n')}

## Rows to learn from

\`\`\`json
${JSON.stringify(rows.map(({ scene: _, ...row }) => ({ ...row, status: 'draft' })), null, 1)}
\`\`\`

## Already used

Don't write any of these again, or anything close to them.

${used.map((idea) => `- ${idea}`).join('\n')}

## The slots

These are what the table is short of.

${wanted.map((slot, i) => `${i + 1}. ${describe(slot)}`).join('\n')}

## Answer with

A JSON array with one row for each slot, in the same order, with the same keys as the rows above. Tags are out of ${TAGS.join(', ')}. Add \`receipt\`, a word or two, when money changes hands. Nothing before or after the JSON.
`;
}
