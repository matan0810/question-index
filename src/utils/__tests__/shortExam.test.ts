import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../courses';
import { exam, question } from '../../test/fixtures';
import { questionKey } from '../keys';
import {
  HARD_FOCUS,
  SHORT_DEFAULT,
  SHORT_MAX,
  composeShort,
  shortMinutes,
  shortPool,
} from '../shortExam';
import { simKeys, simScore } from '../simulation';

// Topic "a" is asked in every exam, "b" in two, "c" in one.
const exams = [
  exam({
    code: 'old',
    year: 2020,
    questions: [
      question({ id: '1', topic: 'a' }),
      question({ id: '2', topic: 'b' }),
      question({ id: '3', topic: 'c', topics: ['a'] }),
    ],
  }),
  exam({
    code: 'mid',
    year: 2022,
    questions: [question({ id: '1', topic: 'a' }), question({ id: '2', topic: 'b' })],
  }),
  exam({
    code: 'new',
    year: 2024,
    questions: [
      question({ id: '1', topic: 'a' }),
      question({ id: '2', topic: 'a', missing: true }),
    ],
  }),
];
const none = new Set<string>();
const short = (
  focus: string,
  count: number,
  opts: { reserved?: string[]; hard?: string[]; done?: string[]; used?: string[] } = {},
) =>
  simKeys(
    composeShort(
      shortPool(exams, new Set(opts.reserved), focus, new Set(opts.hard)),
      focus,
      count,
      exams,
      (k) => (opts.done ?? []).includes(k),
      new Set(opts.used),
    ),
  );

describe('the questions a short exam may draw', () => {
  it('on a topic: every whole question touching it, newest first, none reserved', () => {
    expect(shortPool(exams, none, 'a', none).map((c) => c.key)).toEqual([
      'new__1',
      'mid__1',
      'old__1',
      'old__3',
    ]);
    expect(shortPool(exams, new Set(['new']), 'a', none).map((c) => c.key)).not.toContain('new__1');
  });

  it('of the hard ones: only those marked', () => {
    expect(
      shortPool(exams, none, HARD_FOCUS, new Set(['old__2', 'mid__1'])).map((c) => c.key),
    ).toEqual(['mid__1', 'old__2']);
  });
});

describe('composing a short exam', () => {
  it('on a topic gives the questions mainly on it first, newest first', () => {
    expect(short('a', 3)).toEqual(['new__1', 'mid__1', 'old__1']);
    expect(short('a', 4)).toEqual(['new__1', 'mid__1', 'old__1', 'old__3']);
  });

  it('first gives questions not solved and not in an earlier simulation', () => {
    expect(short('a', 2, { done: ['new__1'], used: ['mid__1'] })).toEqual(['old__1', 'old__3']);
    expect(short('a', 3, { done: ['new__1'], used: ['mid__1'] })).toEqual([
      'old__1',
      'old__3',
      'mid__1',
    ]);
  });

  it('of the hard ones spreads over topics, the most likely first', () => {
    const hard = ['old__2', 'mid__2', 'old__1'];
    expect(short(HARD_FOCUS, 2, { hard })).toEqual(['old__1', 'mid__2']);
  });

  it('gives no more than the pool or the most a short exam has', () => {
    expect(short('b', 9)).toEqual(['mid__2', 'old__2']);
    expect(short('nothing', 3)).toEqual([]);
    expect(short('a', 0)).toEqual([]);
  });

  it('is worth 100, each question the same', () => {
    const parts = composeShort(shortPool(exams, none, 'a', none), 'a', 3, exams, () => false, none);
    const points = parts.flatMap((p) => p.questions.map((q) => q.points));
    expect(new Set(points).size).toBe(1);
    expect(simScore(parts, Object.fromEntries(simKeys(parts).map((k) => [k, 'full'])))).toBe(100);
  });
});

describe('a short exam’s time', () => {
  it('is the exam’s time a question, in fives', () => {
    const shape = {
      hours: 3,
      parts: [{ choose: 4, points: 100, chapters: [{ chapter: 'א', questions: 5 }] }],
    };
    expect(shortMinutes(shape, 4)).toBe(180);
    expect(shortMinutes(shape, 1)).toBe(45);
    expect(shortMinutes({ hours: 3, parts: [] }, 0)).toBe(5);
  });
});

describe.each(COURSE_LIST.map((c) => [c.COURSE.number, c] as const))('course %s', (_, c) => {
  const reserved = new Set(c.EXAMS.slice(-2).map((e) => e.code));
  const byKey = new Map(
    c.EXAMS.flatMap((e) => e.questions.map((q) => [questionKey(e, q), e.code] as const)),
  );
  const topics = Object.keys(c.TOPIC_HE).filter((t) => !c.isExcluded(t));

  it('has no topic named like the hard questions', () => {
    expect(Object.keys(c.TOPIC_HE)).not.toContain(HARD_FOCUS);
  });

  it('gives every topic with questions a short exam of its own, never from a reserved exam', () => {
    for (const topic of topics) {
      const pool = shortPool(c.EXAMS, reserved, topic, none);
      const keys = simKeys(composeShort(pool, topic, SHORT_DEFAULT, c.EXAMS, () => false, none));
      expect(keys.length).toBe(Math.min(SHORT_DEFAULT, pool.length));
      expect(new Set(keys).size).toBe(keys.length);
      for (const k of keys) expect(reserved.has(byKey.get(k) ?? '')).toBe(false);
    }
  });

  it('gives a short exam of the hard ones up to the most it has', () => {
    const hard = new Set([...byKey.keys()].slice(0, 30));
    const pool = shortPool(c.EXAMS, reserved, HARD_FOCUS, hard);
    const keys = simKeys(composeShort(pool, HARD_FOCUS, 99, c.EXAMS, () => false, none));
    expect(keys.length).toBe(Math.min(SHORT_MAX, pool.length));
    for (const k of keys) expect(hard.has(k)).toBe(true);
  });

  it('times a short exam from the course’s exam', () => {
    expect(shortMinutes(c.EXAM_FORMAT.shape, SHORT_DEFAULT)).toBeGreaterThanOrEqual(5);
  });
});
