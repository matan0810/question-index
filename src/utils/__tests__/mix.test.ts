import { describe, expect, it } from 'vitest';
import { hasMark, markCounts, mixQuestions } from '../mix';
import type { Found } from '../questionSearch';

const f = (key: string): Found => ({ key }) as unknown as Found;
const pools: Record<string, Found[]> = {
  a: [f('1'), f('2'), f('3')],
  b: [f('3'), f('4')],
};
const ctx = {
  isDone: (k: string) => k === '1',
  hasLabel: (k: string, l: 'hard' | 'later') => (l === 'hard' ? k === '2' : k === '4'),
};
const keys = (q: Found[]) => q.map((x) => x.key);

describe('mixQuestions', () => {
  it('takes every question of the topics, once, in order', () => {
    expect(keys(mixQuestions(['a', 'b'], (t) => pools[t] ?? [], [], ctx))).toEqual([
      '1',
      '2',
      '3',
      '4',
    ]);
  });
  it('takes the questions with any of the marks asked', () => {
    const q = (marks: Parameters<typeof mixQuestions>[2]) =>
      keys(mixQuestions(['a', 'b'], (t) => pools[t] ?? [], marks, ctx));
    expect(q(['undone'])).toEqual(['2', '3', '4']);
    expect(q(['done'])).toEqual(['1']);
    expect(q(['hard', 'later'])).toEqual(['2', '4']);
    expect(q(['undone', 'hard'])).toEqual(['2', '3', '4']);
  });
  it('is empty for no topics, and for a topic with no pool', () => {
    expect(mixQuestions([], () => [], [], ctx)).toEqual([]);
    expect(mixQuestions(['zzz'], () => [], ['undone'], ctx)).toEqual([]);
  });
});

describe('markCounts and hasMark', () => {
  it('counts each mark among the questions', () => {
    expect(markCounts([...(pools.a ?? []), ...(pools.b ?? [])], ctx)).toEqual({
      undone: 4,
      done: 1,
      hard: 1,
      later: 1,
    });
  });
  it('treats no marks as every question', () => {
    expect(hasMark('1', [], ctx)).toBe(true);
  });
});
