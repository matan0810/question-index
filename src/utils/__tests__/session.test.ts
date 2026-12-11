import { describe, expect, it } from 'vitest';
import { nextTopic, sessionSteps, sessionTally } from '../session';

const q = (key: string, topic: string) => ({ key, topic });

describe('sessionSteps', () => {
  it('keeps the order and drops a repeat', () => {
    const steps = sessionSteps(
      [q('a', 't'), q('b', 't'), q('a', 't'), q('c', 'u')],
      (x) => x.topic,
    );
    expect(steps.map((s) => s.found.key)).toEqual(['a', 'b', 'c']);
    expect(steps.map((s) => s.topic)).toEqual(['t', 't', 'u']);
    expect(steps.some((s) => s.lastOfTopic)).toBe(false);
    expect(steps.every((s) => s.tag === null)).toBe(true);
  });

  it('gives nothing for no questions', () => {
    expect(sessionSteps([], () => 't')).toEqual([]);
  });
});

describe('sessionTally', () => {
  it('counts each mark over the session alone', () => {
    const done = new Set(['a', 'b', 'x']);
    const hard = new Set(['b', 'y']);
    const tally = sessionTally(
      ['a', 'b', 'c'],
      (k) => done.has(k),
      (k, label) => label === 'hard' && hard.has(k),
    );
    expect(tally).toEqual({ done: 2, hard: 1, later: 0 });
  });
});

describe('nextTopic', () => {
  it('is the one after, and none after the last or for an unknown one', () => {
    expect(nextTopic(['a', 'b'], 'a')).toBe('b');
    expect(nextTopic(['a', 'b'], 'b')).toBeNull();
    expect(nextTopic(['a', 'b'], 'z')).toBeNull();
  });
});
