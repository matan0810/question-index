import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../test/courses';
import type { ExamShape } from '../../courses/types';
import { exam, question } from '../../test/fixtures';
import { questionKey } from '../keys';
import {
  chapterSupply,
  fitsPart,
  composeExam,
  examSim,
  parseSim,
  pointsEach,
  presentParts,
  simClock,
  simKeys,
  simScore,
  withCounts,
  withUsed,
  withoutUsed,
} from '../simulation';

// Topic "a" is asked in every exam, "b" in two, "c" in one: the order to draw them in.
const exams = [
  exam({
    code: 'old',
    year: 2020,
    questions: [
      question({ id: '1', topic: 'a' }),
      question({ id: '2', topic: 'b' }),
      question({ id: '3', topic: 'c' }),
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
      question({ id: '2', topic: 'x', chapter: 'ב' }),
      question({ id: '3', topic: 'y', missing: true }),
    ],
  }),
];
const one = (questions: number, choose?: number): ExamShape => ({
  hours: 3,
  parts: [{ ...(choose ? { choose } : {}), points: 100, chapters: [{ chapter: 'א', questions }] }],
});
const none = new Set<string>();
const compose = (
  shape: ExamShape,
  opts: { reserved?: string[]; done?: string[]; used?: string[] } = {},
) =>
  simKeys(
    composeExam(
      shape,
      exams,
      new Set(opts.reserved),
      () => false,
      (k) => (opts.done ?? []).includes(k),
      new Set(opts.used),
    ),
  );

describe('composing an exam', () => {
  it('asks to answer no more questions than the chapters could give', () => {
    const [part] = composeExam(
      one(10, 8),
      exams,
      none,
      () => false,
      () => false,
      none,
    );
    expect(part?.questions).toHaveLength(6);
    expect(part?.choose).toBe(6);
  });

  it('asks the most likely topics first, each once, the newest question of each', () => {
    expect(compose(one(3))).toEqual(['new__1', 'mid__2', 'old__3']);
  });

  it('keeps to the chapter, and never gives a missing question', () => {
    const shape: ExamShape = {
      hours: 3,
      parts: [{ points: 100, chapters: [{ chapter: 'ב', questions: 3 }] }],
    };
    expect(compose(shape)).toEqual(['new__2']);
  });

  it('keeps a part to its types and to multiple choice or open questions', () => {
    const mixed = [
      exam({
        code: 'mix',
        year: 2024,
        questions: [
          question({ id: '1', topic: 'a', type: 'proof_theorem' }),
          question({ id: '2', topic: 'b', type: 'compute', closed: 'american' }),
          question({ id: '3', topic: 'c', type: 'compute' }),
          question({ id: '4', topic: 'c', type: 'compute', closed: 'multi' }),
        ],
      }),
    ];
    const part = (extra: Partial<ExamShape['parts'][number]>): ExamShape => ({
      hours: 3,
      parts: [{ points: 100, chapters: [{ chapter: 'א', questions: 4 }], ...extra }],
    });
    const keys = (shape: ExamShape) =>
      composeExam(
        shape,
        mixed,
        none,
        () => false,
        () => false,
        none,
      ).flatMap((p) => p.questions.map((q) => q.key));
    expect(keys(part({ form: 'american' }))).toEqual(['mix__2']);
    expect(keys(part({ form: 'multi' }))).toEqual(['mix__4']);
    expect(keys(part({ form: 'open' })).sort()).toEqual(['mix__1', 'mix__3']);
    expect(keys(part({ types: ['proof_theorem'] }))).toEqual(['mix__1']);
    expect(keys(part({})).sort()).toEqual(['mix__1', 'mix__2', 'mix__3', 'mix__4']);
  });

  it('leaves out the reserved exams', () => {
    expect(compose(one(1), { reserved: ['new'] })).toEqual(['mid__1']);
  });

  it('gives a question not solved first, then one not in an earlier simulation', () => {
    expect(compose(one(1), { done: ['new__1'] })).toEqual(['mid__1']);
    expect(compose(one(1), { used: ['new__1'] })).toEqual(['mid__1']);
    expect(compose(one(1), { done: ['new__1', 'mid__1', 'old__1'] })).toEqual(['mid__2']);
  });

  it('asks a topic again only when the chapter has no other, and never a question twice', () => {
    const keys = compose(one(6));
    expect(keys.slice(0, 3)).toEqual(['new__1', 'mid__2', 'old__3']);
    expect(new Set(keys).size).toBe(keys.length);
    expect(keys).toHaveLength(6);
  });

  it('a second simulation gives other questions', () => {
    const first = compose(one(2));
    const second = compose(one(2), { used: first });
    expect(second.some((k) => first.includes(k))).toBe(false);
  });

  it('asks a topic again rather than a question of an earlier simulation', () => {
    // Topic "b" has one question; once a simulation has used it, the next asks "a" twice.
    const bank = [
      exam({ code: 'x', year: 2024, questions: [question({ id: '1', topic: 'a' })] }),
      exam({
        code: 'y',
        year: 2023,
        questions: [question({ id: '1', topic: 'b' }), question({ id: '2', topic: 'a' })],
      }),
      exam({ code: 'z', year: 2022, questions: [question({ id: '1', topic: 'a' })] }),
    ];
    const run = (used: string[]) =>
      simKeys(
        composeExam(
          one(2),
          bank,
          none,
          () => false,
          () => false,
          new Set(used),
        ),
      );
    const first = run([]);
    expect(first).toEqual(['x__1', 'y__1']);
    expect(run(first)).toEqual(['y__2', 'z__1']);
  });

  it('counts what each chapter can give', () => {
    expect(chapterSupply(exams, none)).toEqual(
      new Map([
        ['א', 6],
        ['ב', 1],
      ]),
    );
  });
});

describe('the student’s own shape', () => {
  const shape: ExamShape = {
    hours: 3,
    parts: [
      {
        choose: 8,
        points: 104,
        chapters: [
          { chapter: 'א', questions: 3 },
          { chapter: 'ב', questions: 5 },
          { chapter: 'ג', questions: 1 },
        ],
      },
    ],
  };

  it('keeps a question’s worth, and answers no more than the part has', () => {
    expect(pointsEach(shape.parts[0] ?? { points: 0, chapters: [] })).toBe(13);
    const less = withCounts(shape, [[1, 2, 0]]);
    expect(less.parts).toEqual([
      {
        choose: 3,
        points: 39,
        chapters: [
          { chapter: 'א', questions: 1 },
          { chapter: 'ב', questions: 2 },
        ],
      },
    ]);
    expect(withCounts(shape, [[0, 0, 0]]).parts).toEqual([]);
    expect(withCounts(shape, [[3, 6, 1]]).parts[0]?.choose).toBe(8);
  });

  it('keeps what a part asks of its questions: their types, form and topics', () => {
    const asked = { types: ['proof_theorem'], form: 'open' as const, topics: ['limsup'] };
    const first = shape.parts[0] ?? { points: 0, chapters: [] };
    const fewer = withCounts({ hours: 3, parts: [{ ...first, ...asked }] }, [[1, 1, 1]]);
    expect(fewer.parts[0]).toMatchObject(asked);
  });
});

describe('a reserved exam as it was set', () => {
  it('keeps its parts, choices and points, without a missing question', () => {
    const e = exam({
      code: 'r',
      parts: [
        { name: 'חלק א', choose: 1, points: 20, from: ['1', '2'] },
        { name: 'חלק ב', points: 80, from: ['3', '4'] },
      ],
      questions: [
        question({ id: '1', points: 20 }),
        question({ id: '2' }),
        question({ id: '3', points: 40 }),
        question({ id: '4', missing: true }),
      ],
    });
    expect(examSim(e)).toEqual([
      {
        choose: 1,
        questions: [
          { key: 'r__1', points: 20 },
          { key: 'r__2', points: 20 },
        ],
      },
      { questions: [{ key: 'r__3', points: 40 }] },
    ]);
  });
});

describe('the grade', () => {
  const parts = [
    {
      choose: 2,
      questions: [
        { key: 'a', points: 30 },
        { key: 'b', points: 30 },
        { key: 'c', points: 30 },
      ],
    },
    { questions: [{ key: 'd', points: 50 }] },
  ];

  it('counts the best answered questions, half for half solved, up to 100', () => {
    expect(simScore(parts, {})).toBe(0);
    expect(simScore(parts, { a: 'full', b: 'none', c: 'part' })).toBe(45);
    expect(simScore(parts, { a: 'full', b: 'full', c: 'full', d: 'full' })).toBe(100);
  });

  it('is out of what a smaller shape can give', () => {
    expect(simScore([{ questions: [{ key: 'a', points: 13 }] }], { a: 'part' })).toBe(50);
  });
});

describe('the clock', () => {
  it('counts on from the start and says when the time is up', () => {
    expect(simClock(1000, 61_000, 1)).toEqual({ elapsed: 60, over: true });
    expect(simClock(1000, 31_000, 1)).toEqual({ elapsed: 30, over: false });
    expect(simClock(5000, 1000, 1).elapsed).toBe(0);
  });

  it('is never up when no time was set', () => {
    expect(simClock(0, 10 * 3600_000, 0)).toEqual({ elapsed: 36_000, over: false });
  });
});

describe('what is saved', () => {
  const running = {
    source: 'mix',
    parts: [
      {
        choose: 1,
        questions: [
          { key: 'a', points: 50 },
          { key: 'b', points: 50 },
        ],
      },
    ],
    minutes: 180,
    startedAt: 1000,
    endedAt: 0,
    overtime: false,
    results: { a: 'full', b: 'great', c: 'full' },
  };

  it('reads a good simulation back, dropping what it does not know', () => {
    expect(parseSim({ current: running, used: ['a', 'a', 7] })).toEqual({
      current: { ...running, results: { a: 'full' } },
      used: ['a'],
    });
  });

  it('drops a simulation with a bad time, no questions or a bad choice', () => {
    expect(parseSim({ current: { ...running, minutes: 0 } })?.current?.minutes).toBe(0);
    expect(parseSim({ current: { ...running, minutes: -1 } })?.current).toBeNull();
    expect(parseSim({ current: { ...running, minutes: 1e6 } })?.current).toBeNull();
    expect(parseSim({ current: { ...running, startedAt: 'x' } })?.current).toBeNull();
    expect(parseSim({ current: { ...running, parts: [] } })?.current).toBeNull();
    expect(
      parseSim({
        current: { ...running, parts: [{ choose: 9, questions: [{ key: 'a', points: 1 }] }] },
      })?.current?.parts[0]?.choose,
    ).toBe(1);
    expect(parseSim('x')).toBeUndefined();
    expect(parseSim({})).toEqual({ current: null, used: [] });
  });

  it('keeps the questions used, the newest last', () => {
    expect(withUsed(['a', 'b'], ['b', 'c'])).toEqual(['a', 'b', 'c']);
  });

  it('gives back the questions of a simulation cancelled', () => {
    expect(withoutUsed(['a', 'b', 'c'], ['b', 'c', 'd'])).toEqual(['a']);
  });
});

describe.each(COURSE_LIST.map((c) => [c.COURSE.number, c] as const))('course %s', (_, c) => {
  const { shape } = c.EXAM_FORMAT;
  const reserved = new Set(c.EXAMS.slice(-2).map((e) => e.code));
  const byKey = new Map(
    c.EXAMS.flatMap((e) => e.questions.map((q) => [questionKey(e, q), { e, q }] as const)),
  );
  const parts = composeExam(shape, c.EXAMS, reserved, c.isExcluded, () => false, new Set());

  it('fills every place of its shape from the right chapter, never from a reserved exam', () => {
    shape.parts.forEach((part, i) => {
      const chapters = part.chapters.flatMap((ch) => Array<string>(ch.questions).fill(ch.chapter));
      const got = parts[i]?.questions ?? [];
      expect(got.map((q) => byKey.get(q.key)?.q.chapter)).toEqual(chapters);
      for (const q of got) expect(reserved.has(byKey.get(q.key)?.e.code ?? '')).toBe(false);
    });
    const keys = simKeys(parts);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('is worth 100 or more, as its exam is', () => {
    expect(simScore(parts, Object.fromEntries(simKeys(parts).map((k) => [k, 'full'])))).toBe(100);
    const worth = parts.reduce(
      (n, p) =>
        n + p.questions.slice(0, p.choose ?? p.questions.length).reduce((m, q) => m + q.points, 0),
      0,
    );
    expect(worth).toBeGreaterThanOrEqual(100);
  });

  it('a second simulation gives other questions', () => {
    const used = new Set(simKeys(parts));
    const next = simKeys(composeExam(shape, c.EXAMS, reserved, c.isExcluded, () => false, used));
    expect(next.filter((k) => used.has(k))).toEqual([]);
  });
});

describe('a running simulation after the course data changed', () => {
  const parts = [
    {
      choose: 2,
      questions: [
        { key: 'a', points: 10 },
        { key: 'b', points: 10 },
        { key: 'c', points: 10 },
      ],
    },
    { questions: [{ key: 'd', points: 20 }] },
  ];

  it('drops the questions the course no longer has, and the parts left empty', () => {
    expect(presentParts(parts, (key) => key !== 'd')).toEqual([parts[0]]);
  });

  it('asks to choose no more questions than are left', () => {
    expect(presentParts(parts, (key) => key === 'a')).toEqual([
      { choose: 1, questions: [{ key: 'a', points: 10 }] },
    ]);
  });
});

describe('fitsPart', () => {
  // A question with parts asks what each part asks: a proof in its part ב lets it stand in a
  // part of proofs, though its part א is a computation.
  it('takes a question when any of its parts is of a type the part asks', () => {
    const q = question({
      type: 'compute',
      subparts: [
        { id: 'א', type: 'compute', topic: 't' },
        { id: 'ב', type: 'proof_theorem', topic: 't' },
      ],
    });
    if (q.missing) throw new Error('fixture');
    expect(fitsPart({ types: ['proof_theorem'] }, q)).toBe(true);
    expect(fitsPart({ types: ['counterexample'] }, q)).toBe(false);
  });
});
