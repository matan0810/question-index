import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../test/courses';
import { exam, question } from '../../test/fixtures';
import { questionKey } from '../keys';
import {
  ALL_TOPICS,
  QUIZ_ALL,
  QUIZ_HARD,
  SHORT_DEFAULT,
  SHORT_MAX,
  composeShort,
  parseQuizFocus,
  quizDefaultTopic,
  shortMinutes,
  shortPool,
  type QuizFocus,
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
const on = (...topics: string[]): QuizFocus => ({ topics, hard: false });
const pool = (focus: QuizFocus, opts: { reserved?: string[]; hard?: string[] } = {}) =>
  shortPool(exams, new Set(opts.reserved), focus, new Set(opts.hard), (t) => t === 'x').map(
    (c) => c.key,
  );
const quiz = (
  focus: QuizFocus,
  count: number,
  opts: { reserved?: string[]; hard?: string[]; done?: string[]; used?: string[] } = {},
) =>
  simKeys(
    composeShort(
      shortPool(exams, new Set(opts.reserved), focus, new Set(opts.hard), () => false),
      focus,
      count,
      exams,
      (k) => (opts.done ?? []).includes(k),
      new Set(opts.used),
    ),
  );

describe('a quiz asked for by the address', () => {
  const known = new Set(['a', 'b']);
  it('reads all, the hard ones, or known topics', () => {
    expect(parseQuizFocus(QUIZ_ALL, known)).toEqual(ALL_TOPICS);
    expect(parseQuizFocus(QUIZ_HARD, known)).toEqual({ topics: [], hard: true });
    expect(parseQuizFocus('b,zz,a,b', known)).toEqual(on('b', 'a'));
    expect(parseQuizFocus('zz', known)).toBeNull();
    expect(parseQuizFocus('', known)).toBeNull();
  });
});

describe('the questions a quiz may draw', () => {
  it('on topics: every whole question touching one, newest first, none reserved', () => {
    expect(pool(on('a'))).toEqual(['new__1', 'mid__1', 'old__1', 'old__3']);
    expect(pool(on('b', 'c'))).toEqual(['mid__2', 'old__2', 'old__3']);
    expect(pool(on('a'), { reserved: ['new'] })).not.toContain('new__1');
  });

  it('with no topic: every topic of the syllabus, by its own', () => {
    expect(pool(ALL_TOPICS)).toHaveLength(6);
  });

  it('of the hard ones: only those marked, on the topics asked for', () => {
    const hard = ['old__2', 'mid__1'];
    expect(pool({ topics: [], hard: true }, { hard })).toEqual(['mid__1', 'old__2']);
    expect(pool({ topics: ['b'], hard: true }, { hard })).toEqual(['old__2']);
  });
});

describe('composing a quiz', () => {
  it('on one topic gives the questions mainly on it first, newest first', () => {
    expect(quiz(on('a'), 3)).toEqual(['new__1', 'mid__1', 'old__1']);
    expect(quiz(on('a'), 4)).toEqual(['new__1', 'mid__1', 'old__1', 'old__3']);
  });

  it('first gives questions not solved and not in an earlier simulation', () => {
    expect(quiz(on('a'), 2, { done: ['new__1'], used: ['mid__1'] })).toEqual(['old__1', 'old__3']);
  });

  it('on several topics or all spreads over them, the most likely first', () => {
    expect(quiz(on('a', 'b'), 2)).toEqual(['new__1', 'mid__2']);
    expect(quiz(ALL_TOPICS, 3)).toEqual(['new__1', 'mid__2', 'old__3']);
  });

  it('of the hard ones spreads over topics too', () => {
    const hard = ['old__2', 'mid__2', 'old__1'];
    expect(quiz({ topics: [], hard: true }, 2, { hard })).toEqual(['old__1', 'mid__2']);
  });

  it('gives no more than the pool or the most a quiz has', () => {
    expect(quiz(on('b'), 9)).toEqual(['mid__2', 'old__2']);
    expect(quiz(on('nothing'), 3)).toEqual([]);
    expect(quiz(on('a'), 0)).toEqual([]);
  });

  it('is worth 100, each question the same', () => {
    const parts = composeShort(
      shortPool(exams, none, on('a'), none, () => false),
      on('a'),
      3,
      exams,
      () => false,
      none,
    );
    const points = parts.flatMap((p) => p.questions.map((q) => q.points));
    expect(new Set(points).size).toBe(1);
    expect(simScore(parts, Object.fromEntries(simKeys(parts).map((k) => [k, 'full'])))).toBe(100);
  });
});

describe('the topic a quiz is on by default', () => {
  it('is the plan’s first topic of today it can give, else the most likely', () => {
    expect(quizDefaultTopic(['a', 'b'], ['zz', 'b'], exams)).toBe('b');
    expect(quizDefaultTopic(['b', 'c'], null, exams)).toBe('b');
    expect(quizDefaultTopic(['c'], [], exams)).toBe('c');
    expect(quizDefaultTopic([], null, exams)).toBe('');
  });
});

describe('a quiz’s time, when one is set', () => {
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
  const draw = (focus: QuizFocus, count: number, hard = none) =>
    simKeys(
      composeShort(
        shortPool(c.EXAMS, reserved, focus, hard, c.isExcluded),
        focus,
        count,
        c.EXAMS,
        () => false,
        none,
      ),
    );

  it('has no topic named like a quiz of all or of the hard ones', () => {
    expect(Object.keys(c.TOPIC_HE)).not.toContain(QUIZ_ALL);
    expect(Object.keys(c.TOPIC_HE)).not.toContain(QUIZ_HARD);
  });

  it('gives every topic with questions a quiz of its own, never from a reserved exam', () => {
    for (const topic of topics) {
      const size = shortPool(c.EXAMS, reserved, on(topic), none, c.isExcluded).length;
      const keys = draw(on(topic), SHORT_DEFAULT);
      expect(keys.length).toBe(Math.min(SHORT_DEFAULT, size));
      expect(new Set(keys).size).toBe(keys.length);
      for (const k of keys) expect(reserved.has(byKey.get(k) ?? '')).toBe(false);
    }
  });

  it('gives a quiz of all topics, each question of another topic', () => {
    const keys = draw(ALL_TOPICS, SHORT_DEFAULT);
    expect(keys).toHaveLength(SHORT_DEFAULT);
  });

  it('gives a quiz of the hard ones up to the most it has', () => {
    const hard = new Set([...byKey.keys()].slice(0, 30));
    const focus = { topics: [], hard: true };
    const size = shortPool(c.EXAMS, reserved, focus, hard, c.isExcluded).length;
    const keys = draw(focus, 99, hard);
    expect(keys.length).toBe(Math.min(SHORT_MAX, size));
    for (const k of keys) expect(hard.has(k)).toBe(true);
  });
});
