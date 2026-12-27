import { describe, expect, it } from 'vitest';
import { bandText, drawbacksOf, judge, judgeJourneys, judgePack, judgeStage, type Member, sentences, starsFor } from '../scripts/balance/checks.ts';
import type { Stars } from '../src/game/types.ts';

const kev = { id: 'kev' as const, name: 'Kev', stars: 3 as Stars };
const queen = { id: 'queen' as const, name: 'Queen of Glades', stars: 2 as Stars };

describe('the balance check', () => {
  it('reads a score as stars, the way the decisions do', () => {
    expect([1.74, 1.75, 2.25, 2.75, 3.49, 3.5].map(starsFor)).toEqual([1, 2, 3, 4, 4, 5]);
  });

  it('judges a driver against the target and not their own stars', () => {
    expect(judge(kev, 3.7, 5, false)).toEqual({});
    expect(judge(kev, 3.7, 3, false).deviation).toMatchObject({ expected: bandText(3), measured: '3.70 (+0.95)' });
    expect(judge(kev, 2.5, 1, false).deviation?.comment).toContain('Has 3★ today.');
  });

  it('counts the ceiling itself as over it', () => {
    expect(judge(kev, 2.75, 3, false).deviation).toBeDefined();
    expect(judge(kev, 2.25, 3, false)).toEqual({});
  });

  it('leaves an agreed exception alone, until it’s judged as something else', () => {
    expect(judge(queen, 2.5, 2, false).accepted).toBeDefined();
    expect(judge(queen, 2.5, 1, false).deviation).toBeDefined();
  });

  it('scales a city by what a plain taxi does there', () => {
    expect(judgeStage('Kev', 'fantasy', 2.2, 1.6, 2, 3)).toBeNull();
    expect(judgeStage('Kev', 'fantasy', 3, 1.6, 2, 3)?.comment).toContain('Plays like 5★');
  });

  it('holds good drivers above a plain taxi on every journey, and the worst ones near it', () => {
    expect(judgeJourneys('Kev', [0.9, 0.5], [0.7, 0.6], 3)?.measured).toBe('journey 2: 50% against 60%');
    expect(judgeJourneys('Kev', [0.9, 0.5], [0.7, 0.6], 2)).toBeNull();
    expect(judgeJourneys('Kev', [0.9, 0.5], [0.7, 0.6], 1)?.measured).toBe('journey 1: 90% against 70%');
  });

  it('finds drawbacks in the numbers', () => {
    expect(drawbacksOf({ minutes: { lost: 1.25 } })).toEqual(['longer delays']);
    expect(drawbacksOf({ mods: { police: -1, animal: 2 } })).toEqual(['rolls lower on police']);
    expect(drawbacksOf({ drive: 0.8 })).toEqual([]);
  });

  it('checks a full pack’s shape, slow drivers, shared drawbacks and total', () => {
    const member = (id: string, stars: Stars, drive = 1): Member => ({ id, name: id, stars, kept: 2.5, traits: [{ id: 'normal', name: id, blurb: 'One. Two.', drive }] });
    const good = [1, 1, 2, 2, 3, 3, 4, 5].map((stars, i) => member(`d${i}`, stars as Stars));
    const pack = { id: 'x', name: 'X', places: 8 };
    expect(judgePack(pack, good)).toEqual([]);
    const bad = good.map((each, i) => (i < 4 ? member(each.id, 3, 1.1) : each));
    expect(judgePack(pack, bad).map(({ expected }) => expected)).toEqual(['stars 1, 1, 2, 2, 3, 3, 4, 5', '3 slow drivers at most', '21 stars, like the Movie pack']);
  });

  it('counts sentences', () => {
    expect(sentences('Adds 2. Takes 3 off.')).toBe(2);
    expect(sentences('Drives 1.5 times. Says “Now.” Then stops.')).toBe(3);
  });
});
