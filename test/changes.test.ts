import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { RELEASES, VERSION } from '../src/content/changes.ts';

const numbers = (version: string) => version.split('.').map(Number) as [number, number, number];

describe('the change log', () => {
  it('has the newest version at the top, and never the same number twice', () => {
    for (const [i, { version, date }] of RELEASES.entries()) {
      expect(version).toMatch(/^\d+\.\d+\.\d+$/);
      const older = RELEASES[i + 1];
      if (!older) continue;
      const [now, before] = [numbers(version), numbers(older.version)];
      const first = now.findIndex((part, at) => part !== before[at]);
      expect(now[first], `${version} is above ${older.version}`).toBeGreaterThan(before[first] ?? Infinity);
      expect(date >= older.date, `${version} went out before ${older.version}`).toBe(true);
    }
  });

  it('dates everything and says something about it', () => {
    for (const { version, date, changes } of RELEASES) {
      expect(new Date(date).toISOString().slice(0, 10), version).toBe(date);
      expect(changes.length, version).toBeGreaterThan(0);
      for (const { says } of changes) {
        expect(says, version).toMatch(/[.!?]$/);
        expect(says.length, says).toBeLessThanOrEqual(130);
        // Those are for `ticket` and `issue`, and GitHub does things of its own when it reads some of them.
        expect(says).not.toMatch(/COS-\d|#\d/);
      }
    }
  });

  it('is the only place with the number in it', () => {
    expect(JSON.parse(readFileSync('package.json', 'utf8'))).not.toHaveProperty('version');
    expect(VERSION).toBe(RELEASES[0].version);
  });
});
