import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../courses';
import { questionKeysByTopic, topTopics } from '../insights';
import { questionKey } from '../keys';
import { examsNewestFirst } from '../examTime';
import { reservedCodes } from '../reserved';
import {
  addDays,
  buildPlan,
  dayOf,
  daysBetween,
  examForReview,
  examDayValid,
  isDay,
  parsePlan,
  planLadders,
  practiceTopics,
  REVIEW_DAYS,
  topicStanding,
  weekday,
  type Plan,
  type SavedPlan,
} from '../studyPlan';

const TODAY = '2026-12-06';
const TOPICS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
const fresh = (exam: string): SavedPlan => ({ exam, day: '', today: [] });
const none = () => false;

function study(plan: Plan) {
  if (plan.kind !== 'study') throw new Error(`expected a study plan, got ${plan.kind}`);
  return plan;
}

describe('days', () => {
  it('counts, adds and names days across months and years', () => {
    expect(daysBetween('2026-12-30', '2027-01-02')).toBe(3);
    expect(daysBetween('2026-12-06', '2026-12-01')).toBe(-5);
    expect(addDays('2026-02-27', 2)).toBe('2026-03-01');
    expect(weekday('2026-12-06')).toBe(0);
    expect(dayOf(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });

  it('accepts only days that exist', () => {
    expect(isDay('2026-02-28')).toBe(true);
    expect(isDay('2026-02-30')).toBe(false);
    expect(isDay('2026-2-3')).toBe(false);
    expect(isDay(20261206)).toBe(false);
  });

  it('takes an exam from tomorrow to a year ahead', () => {
    expect(examDayValid(TODAY, TODAY)).toBe(false);
    expect(examDayValid('2026-12-07', TODAY)).toBe(true);
    expect(examDayValid('2027-12-06', TODAY)).toBe(true);
    expect(examDayValid('2027-12-07', TODAY)).toBe(false);
  });
});

describe('parsePlan', () => {
  it('reads a saved plan and drops what does not belong', () => {
    expect(parsePlan({ exam: '2026-12-18', day: TODAY, today: ['a', 3, 'b'] })).toEqual({
      exam: '2026-12-18',
      day: TODAY,
      today: ['a', 'b'],
    });
    expect(parsePlan({ exam: '2026-12-18', day: 'x', today: 'a' })).toEqual(fresh('2026-12-18'));
  });

  it('rejects anything without a real exam day', () => {
    for (const bad of [null, 'x', [], { exam: '18.12.2026' }, { day: TODAY }])
      expect(parsePlan(bad)).toBeUndefined();
  });

  it('caps the topics kept for a day', () => {
    const many = Array.from({ length: 500 }, (_, i) => `t${i}`);
    expect(parsePlan({ exam: '2026-12-18', today: many })?.today.length).toBe(20);
  });
});

describe('topicStanding', () => {
  it('needs every question of the ladder solved', () => {
    const done = (k: string) => k !== 'q2';
    expect(topicStanding(['q1', 'q2', 'q3'], done)).toEqual({ solved: 2, needed: 3 });
    expect(topicStanding(['q1', 'q3'], done)).toEqual({ solved: 2, needed: 2 });
    expect(topicStanding([], done)).toEqual({ solved: 0, needed: 0 });
  });
});

describe('buildPlan', () => {
  it('splits the topics evenly over the days before the review, most asked first', () => {
    // 12 days left: 10 study days, 2 for review, one topic a day.
    const plan = study(
      buildPlan({ saved: fresh('2026-12-18'), today: TODAY, topics: TOPICS, isTopicDone: none }),
    );
    expect(plan.daysLeft).toBe(12);
    expect(plan.today).toEqual(['a']);
    expect(plan.next.map((d) => d.topics)).toEqual(TOPICS.slice(1).map((t) => [t]));
    expect(plan.next[0]?.day).toBe('2026-12-07');
    expect(plan.reviewFrom).toBe(addDays('2026-12-18', -REVIEW_DAYS));
  });

  it('puts more on a day when days are few, and every topic somewhere', () => {
    // 6 days left: 4 study days for 10 topics.
    const plan = study(
      buildPlan({ saved: fresh('2026-12-12'), today: TODAY, topics: TOPICS, isTopicDone: none }),
    );
    const placed = [...plan.today, ...plan.next.flatMap((d) => d.topics)];
    expect(placed).toEqual(TOPICS);
    expect(plan.today).toHaveLength(3);
    expect(plan.next.length).toBeLessThanOrEqual(3);
  });

  it('skips the review when days are too few, and gives everything to the last day', () => {
    const plan = study(
      buildPlan({ saved: fresh('2026-12-07'), today: TODAY, topics: TOPICS, isTopicDone: none }),
    );
    expect(plan.reviewFrom).toBeNull();
    expect(plan.today).toEqual(TOPICS);
    expect(plan.next).toEqual([]);
  });

  it("keeps today's topics through the day, done ones included", () => {
    const saved = { exam: '2026-12-18', day: TODAY, today: ['a', 'b'] };
    const plan = study(
      buildPlan({ saved, today: TODAY, topics: TOPICS, isTopicDone: (t) => t === 'a' }),
    );
    expect(plan.today).toEqual(['a', 'b']);
    expect(plan.done).toBe(1);
    expect(plan.next.flatMap((d) => d.topics)).not.toContain('b');
  });

  it('starts a new day from what is left: a missed day is spread over the rest', () => {
    const saved = { exam: '2026-12-18', day: '2026-12-04', today: ['a'] };
    const plan = study(buildPlan({ saved, today: TODAY, topics: TOPICS, isTopicDone: none }));
    expect(plan.today).toEqual(['a']);
    expect(plan.next.flatMap((d) => d.topics)).toEqual(TOPICS.slice(1));
  });

  it('forgets saved topics the course no longer has', () => {
    const saved = { exam: '2026-12-18', day: TODAY, today: ['gone'] };
    expect(
      study(buildPlan({ saved, today: TODAY, topics: TOPICS, isTopicDone: none })).today,
    ).toEqual(['a']);
  });

  it('turns to review in the last 2 days, or when every topic is done; a late start studies', () => {
    const last = buildPlan({
      saved: fresh('2026-12-08'),
      today: '2026-12-06',
      topics: TOPICS,
      isTopicDone: none,
    });
    expect(study(last).today).toEqual(TOPICS);
    const review = buildPlan({
      saved: fresh('2026-12-18'),
      today: '2026-12-17',
      topics: TOPICS,
      isTopicDone: none,
    });
    expect(review.kind).toBe('study');
    const inReview = buildPlan({
      saved: fresh('2026-12-18'),
      today: '2026-12-16',
      topics: TOPICS,
      isTopicDone: (t) => t === 'a',
    });
    expect(inReview).toEqual({ kind: 'review', daysLeft: 2, done: 1, total: 10 });
    const allDone = buildPlan({
      saved: fresh('2026-12-18'),
      today: TODAY,
      topics: TOPICS,
      isTopicDone: () => true,
    });
    expect(allDone.kind).toBe('review');
  });

  it('is over on and after the exam day', () => {
    for (const exam of [TODAY, '2026-12-01'])
      expect(
        buildPlan({ saved: fresh(exam), today: TODAY, topics: TOPICS, isTopicDone: none }),
      ).toEqual({
        kind: 'over',
      });
  });
});

describe('buildPlan, on every course', () => {
  for (const course of COURSE_LIST.filter((c) => c.EXAMS.length)) {
    const { EXAMS, isExcluded } = course;
    const topics = topTopics(EXAMS, isExcluded, Infinity).map((t) => t.topic);
    const keys = questionKeysByTopic(EXAMS);

    it(`${course.id}: places every syllabus topic once, in 3 weeks or in 5 days`, () => {
      for (const exam of ['2026-12-27', '2026-12-11']) {
        const plan = study(
          buildPlan({ saved: fresh(exam), today: TODAY, topics, isTopicDone: none }),
        );
        const placed = [...plan.today, ...plan.next.flatMap((d) => d.topics)];
        expect([...placed].sort()).toEqual([...topics].sort());
        expect(placed.some(isExcluded)).toBe(false);
        expect(plan.today[0]).toBe(topics[0]);
      }
    });

    it(`${course.id}: every topic of the plan has a ladder to solve, none from a reserved exam`, () => {
      const reserved = new Set(reservedCodes(EXAMS, null));
      const plan = planLadders(topics, EXAMS, course.TRAPS, reserved);
      expect(plan.topics.length).toBeGreaterThan(topics.length / 2);
      for (const t of plan.topics) {
        const ladder = (plan.ladders.get(t) ?? []).map((r) => r.key);
        expect(topicStanding(ladder, none).needed).toBeGreaterThan(0);
        expect(ladder.some((k) => reserved.has(k.split('__')[0] ?? ''))).toBe(false);
        expect(keys.get(t)).toEqual(expect.arrayContaining(ladder));
      }
    });
  }
});

describe('examForReview, on every course', () => {
  for (const course of COURSE_LIST.filter((c) => c.EXAMS.length)) {
    const { EXAMS } = course;
    const last = examsNewestFirst(EXAMS)[0];
    const maxYear = Math.max(...EXAMS.map((e) => e.year));

    it(`${course.id}: the newest exam, its later session first, skipping one already started`, () => {
      expect(last?.year).toBe(maxYear);
      expect(examForReview(EXAMS, none)).toBe(last);
      if (!last) return;
      const started = new Set(last.questions.slice(0, 1).map((q) => questionKey(last, q)));
      const next = examForReview(EXAMS, (k) => started.has(k));
      expect(next).not.toBe(last);
      expect(next?.year).toBeLessThanOrEqual(maxYear);
    });
  }

  it('falls back to the newest when every exam was started, and to nothing without exams', () => {
    const exams = COURSE_LIST[0]?.EXAMS ?? [];
    expect(examForReview(exams, () => true)).toBe(examsNewestFirst(exams)[0]);
    expect(examForReview([], none)).toBeNull();
  });

  it('takes an exam kept clean first, while it is untouched', () => {
    const exams = COURSE_LIST[0]?.EXAMS ?? [];
    const [first, second] = reservedCodes(exams, null);
    const kept = new Set([second ?? '']);
    expect(examForReview(exams, none, kept)?.code).toBe(second);
    const touched = exams.find((e) => e.code === second);
    const started = new Set(touched?.questions.slice(0, 1).map((q) => questionKey(touched, q)));
    expect(examForReview(exams, (k) => started.has(k), kept)?.code).toBe(first);
  });
});

describe('practiceTopics', () => {
  const keys = new Map([
    ['a', ['old__1', 'new__1']],
    ['b', ['new__2', 'new__3']],
    ['c', ['old__2']],
  ]);

  it('leaves out the questions of reserved exams, and a topic left with none', () => {
    const { topics, keys: left } = practiceTopics(['a', 'b', 'c'], keys, new Set(['new']));
    expect(topics).toEqual(['a', 'c']);
    expect(left.get('a')).toEqual(['old__1']);
    expect(left.has('b')).toBe(false);
  });

  it('keeps every topic in order when nothing is reserved', () => {
    expect(practiceTopics(['c', 'b', 'a'], keys, new Set()).topics).toEqual(['c', 'b', 'a']);
  });

  for (const course of COURSE_LIST.filter((c) => c.EXAMS.length)) {
    it(`${course.id}: no topic of the plan points at a reserved question`, () => {
      const reserved = new Set(reservedCodes(course.EXAMS, null));
      const ranked = topTopics(course.EXAMS, course.isExcluded, Infinity).map((t) => t.topic);
      const { topics, keys: left } = practiceTopics(
        ranked,
        questionKeysByTopic(course.EXAMS),
        reserved,
      );
      expect(topics.length).toBeGreaterThan(0);
      for (const t of topics) {
        const ks = left.get(t) ?? [];
        expect(ks.length).toBeGreaterThan(0);
        expect(ks.some((k) => reserved.has(k.slice(0, k.indexOf('__'))))).toBe(false);
      }
    });
  }
});
