import { readFileSync, writeFileSync } from 'node:fs';
import type { Scenario } from '../src/game/types.ts';
import { brief, problems, slots } from './rows.ts';

/**
 * npm run draft                  a brief for the six rows the scenario table needs most
 * npm run draft -- 10            or ten
 * npm run draft -- rows.json     checks the rows that came back, and adds the good ones as drafts
 */
const TABLE = new URL('../src/content/scenarios.ts', import.meta.url);

/** In the order they're written in the table. */
const COLUMNS: readonly (keyof Scenario)[] = [
  'id', 'status', 'level', 'tags', 'lose', 'win', 'pass', 'districts', 'needs', 'not', 'normal', 'wrong', 'picture',
  'title', 'setup', 'gamble', 'refuse', 'refused', 'disaster', 'rough', 'fine', 'brilliant', 'drivers', 'receipt',
];

const quoted = (text: string) => `'${JSON.stringify(text).slice(1, -1).replaceAll('\\"', '"').replaceAll("'", "\\'")}'`;

function written(value: unknown): string {
  if (typeof value === 'string') return quoted(value);
  if (!Array.isArray(value)) return String(value);
  if (value.every((item) => typeof item === 'string')) return `[${value.map(quoted).join(', ')}]`;
  const drivers = value as Scenario['drivers'];
  return `[\n${drivers.map(({ trait, band, text }) => `      { trait: ${quoted(trait)}, band: ${quoted(band)}, text: ${quoted(text)} },\n`).join('')}    ]`;
}

function add(rows: readonly Scenario[]): void {
  const table = readFileSync(TABLE, 'utf8');
  const end = table.lastIndexOf('];');
  const lines = rows.map((row) => {
    const draft: Scenario = { ...row, status: 'draft' };
    return `  {\n${COLUMNS.filter((column) => draft[column] !== undefined).map((column) => `    ${column}: ${written(draft[column])},\n`).join('')}  },\n`;
  });
  writeFileSync(TABLE, table.slice(0, end) + lines.join('') + table.slice(end));
}

const what = process.argv[2] ?? '6';
if (/^\d+$/.test(what)) {
  console.log(brief(slots(Number(what))));
} else {
  const rows = JSON.parse(readFileSync(what, 'utf8')) as Scenario[];
  const good = rows.filter((row) => {
    const found = problems(row);
    console.log(`${found.length ? '✗' : '✓'} ${row.title}: ${row.normal} ${row.wrong}`);
    for (const problem of found) console.log(`    ${problem}`);
    return found.length === 0;
  });
  add(good);
  console.log(`\nAdded ${good.length} of ${rows.length} as drafts.`);
}
