import { describe, expect, it } from 'vitest';
import { LADDER_SIZE } from '../ladder';
import { COURSE_LIST } from '../../test/courses';
import { questionKeysByTopic, topTopics } from '../insights';
import { reservedCodes } from '../reserved';
import { addDays, dayOf, daysBetween, isDay, weekday } from '../days';
import {
  addQuestion,
  addTopic,
  examDayValid,
  givenBefore,
  MAX_LIST,
  parsePlan,
  parseTuning,
  planFor,
  topicsUpTo,
  topicsInScope,
  scopeOf,
  REVIEW_DAYS,
  reviewedBefore,
  toggleFinished,
  walkAt,
  tunePlan,
  NO_TUNING,
  moveTopic,
  dropTopic,
  restoreTopic,
  type SavedPlan,
} from '../planSaved';
import { buildPlan, planLadders, practiceTopics, type Plan } from '../studyPlan';

const TODAY = '2026-12-06';
const TOPICS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
const NOTHING_DONE = {
  given: [],
  finished: [],
  review: '',
  reviewed: [],
  more: {},
  at: '',
  hard: {},
  hardToday: [],
  dropped: [],
  pinned: {},
  off: [],
  offDates: [],
  goal: 'full' as const,
  scope: [],
  upTo: '',
  reviewDays: REVIEW_DAYS,
  spread: {},
  size: LADDER_SIZE,
};
const fresh = (exam: string): SavedPlan => ({ exam, day: '', today: [], ...NOTHING_DONE });
/** A plan last opened on `day`, with today's topics and the topics given before it. */
const savedOn = (day: string, today: string[], given: string[] = []): SavedPlan => ({
  ...fresh('2026-12-18'),
  day,
  today,
  given,
});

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
    expect(
      parsePlan({
        exam: '2026-12-18',
        day: TODAY,
        today: ['a', 3, 'b'],
        given: ['c', 'c', {}],
        finished: ['a', '', 'x'.repeat(101)],
        review: 'e__1',
        reviewed: ['e__0'],
        more: { a: 2, b: 0, c: 1.5, d: 'x', e: 101 },
        at: 'e__1',
        hard: {
          e__2: { since: TODAY, times: 1 },
          e__3: { since: 'x', times: 1 },
          e__4: { since: TODAY, times: 9 },
        },
        hardToday: ['e__2'],
        dropped: ['f', 3],
        pinned: { g: '2026-12-09', h: 'x' },
        off: [6, 6, 7, 1.5, 0],
        offDates: ['2026-12-10', 'x'],
        goal: 'pass',
      }),
    ).toEqual({
      exam: '2026-12-18',
      day: TODAY,
      today: ['a', 'b'],
      given: ['c'],
      finished: ['a'],
      review: 'e__1',
      reviewed: ['e__0'],
      more: { a: 2 },
      at: 'e__1',
      hard: { e__2: { since: TODAY, times: 1 } },
      hardToday: ['e__2'],
      dropped: ['f'],
      pinned: { g: '2026-12-09' },
      off: [6, 0],
      offDates: ['2026-12-10'],
      goal: 'pass',
      scope: [],
      upTo: '',
      reviewDays: REVIEW_DAYS,
      spread: {},
      size: LADDER_SIZE,
    });
    expect(
      parsePlan({ exam: '2026-12-18', day: 'x', today: 'a', given: 'c', review: 3, at: 4 }),
    ).toEqual(fresh('2026-12-18'));
  });

  it('reads a plan saved by an older version with nothing given, finished or reviewed', () => {
    expect(parsePlan({ exam: '2026-12-18', day: TODAY, today: ['a'] })).toEqual(
      savedOn(TODAY, ['a']),
    );
  });

  it('keeps every topic of a full day: a late plan gives more than 20', () => {
    const day = Array.from({ length: 46 }, (_, i) => `t${i}`);
    expect(parsePlan({ exam: '2026-12-18', day: TODAY, today: day })?.today).toEqual(day);
  });

  it('rejects anything without a real exam day', () => {
    for (const bad of [null, 'x', [], { exam: '18.12.2026' }, { day: TODAY }])
      expect(parsePlan(bad)).toBeUndefined();
  });

  it('caps every list', () => {
    const many = Array.from({ length: 500 }, (_, i) => `t${i}`);
    const plan = parsePlan({
      exam: '2026-12-18',
      today: many,
      given: many,
      finished: many,
      reviewed: many,
    });
    for (const list of [plan?.today, plan?.given, plan?.finished, plan?.reviewed])
      expect(list?.length).toBe(MAX_LIST);
  });
});

describe('givenBefore, reviewedBefore and planFor', () => {
  const saved: SavedPlan = {
    ...savedOn('2026-12-05', ['b', 'c'], ['a']),
    finished: ['a'],
    review: 'e__2',
    reviewed: ['e__1'],
    more: { a: 1 },
    at: 'b__3',
    hard: { e__5: { since: '2026-12-04', times: 1 } },
    hardToday: ['e__5'],
    dropped: ['j'],
    pinned: { d: '2026-12-09' },
    off: [6],
    offDates: [],
    goal: 'pass',
  };

  it("adds the last day's topics and review question on a new day, nothing the same day", () => {
    expect(givenBefore(saved, TODAY)).toEqual(['a', 'b', 'c']);
    expect(givenBefore({ ...saved, day: TODAY }, TODAY)).toEqual(['a']);
    expect(reviewedBefore(saved, TODAY)).toEqual(['e__1', 'e__2']);
    expect(reviewedBefore({ ...saved, day: TODAY }, TODAY)).toEqual(['e__1']);
    expect(reviewedBefore({ ...saved, review: '' }, TODAY)).toEqual(['e__1']);
  });

  it('keeps what was given and finished when the day of the same exam changes', () => {
    expect(planFor('2026-12-20', saved, TODAY)).toEqual({
      exam: '2026-12-20',
      day: '',
      today: [],
      given: ['a', 'b', 'c'],
      finished: ['a'],
      review: '',
      reviewed: ['e__1', 'e__2'],
      more: { a: 1 },
      at: '',
      hard: { e__5: { since: '2026-12-04', times: 1 } },
      hardToday: [],
      dropped: ['j'],
      pinned: { d: '2026-12-09' },
      off: [6],
      offDates: [],
      goal: 'pass',
      scope: [],
      upTo: '',
      reviewDays: REVIEW_DAYS,
      spread: {},
      size: LADDER_SIZE,
    });
  });

  it('remembers the day it was made when the exam moves', () => {
    const since = '2026-11-30';
    expect(planFor('2026-12-20', { ...saved, since }, TODAY).since).toBe(since);
    expect(parsePlan({ exam: '2026-12-18', since })?.since).toBe(since);
    expect(parsePlan({ exam: '2026-12-18', since: 'x' })?.since).toBeUndefined();
  });

  it('keeps the plan when the exam is moved on its own day', () => {
    const today = { ...saved, exam: TODAY };
    expect(planFor('2027-02-01', today, TODAY).given).toEqual(givenBefore(today, TODAY));
  });

  it('starts a new exam over, after the last one passed', () => {
    const over = { ...saved, exam: '2026-12-01' };
    expect(planFor('2027-02-01', over, TODAY)).toEqual({ ...fresh('2027-02-01'), since: TODAY });
    expect(planFor('2027-02-01', null, TODAY).since, 'the day it was made').toBe(TODAY);
  });
});

describe('walkAt', () => {
  it('keeps where the walk stopped, for the day the plan was saved on only', () => {
    const saved = savedOn(TODAY, ['a']);
    expect(walkAt(saved, 'a__2', TODAY).at).toBe('a__2');
    expect(walkAt(saved, 'a__2', '2026-12-07')).toBe(saved);
    expect(walkAt(saved, '', TODAY)).toBe(saved);
    const there = walkAt(saved, 'a__2', TODAY);
    expect(walkAt(there, 'a__2', TODAY)).toBe(there);
  });
});

describe('more, as the student asks', () => {
  it('adds questions to a topic, one at a time, kept in the plan', () => {
    const once = addQuestion(fresh('2026-12-18'), 'a');
    expect(addQuestion(once, 'a').more).toEqual({ a: 2 });
  });

  it("brings a topic of a later day into today's, and the later days get lighter", () => {
    const saved = savedOn(TODAY, ['a']);
    const more = addTopic(saved, 'e', TODAY);
    const plan = study(buildPlan({ saved: more, today: TODAY, topics: TOPICS }));
    expect(plan.today).toEqual(['a', 'e']);
    expect(plan.next.flatMap((d) => d.topics)).not.toContain('e');
    expect(plan.next.flatMap((d) => d.topics)).toHaveLength(TOPICS.length - 2);
  });

  it("adds nothing before today's topics were saved, or a topic already today's", () => {
    const saved = savedOn('2026-12-05', ['a']);
    expect(addTopic(saved, 'e', TODAY)).toBe(saved);
    const todays = savedOn(TODAY, ['a']);
    expect(addTopic(todays, 'a', TODAY)).toBe(todays);
  });
});

describe('editing the plan', () => {
  const plan = (saved: SavedPlan) => study(buildPlan({ saved, today: TODAY, topics: TOPICS }));
  const dayOfTopic = (p: ReturnType<typeof plan>, t: string) =>
    p.today.includes(t) ? TODAY : p.next.find((d) => d.topics.includes(t))?.day;

  it('moves a topic of today to tomorrow, and today gets lighter', () => {
    const saved = moveTopic(savedOn(TODAY, ['a', 'b']), 'a', '2026-12-07', TODAY);
    expect(plan(saved).today).toEqual(['b']);
    expect(dayOfTopic(plan(saved), 'a')).toBe('2026-12-07');
  });

  it('keeps an emptied day empty, rather than filling it again', () => {
    const saved = moveTopic(savedOn(TODAY, ['a']), 'a', '2026-12-07', TODAY);
    expect(plan(saved).today).toEqual([]);
  });

  it('puts a topic on any day, a passed day meaning today, a day past the study days the last', () => {
    const base = savedOn(TODAY, ['a']);
    expect(dayOfTopic(plan(moveTopic(base, 'h', '2026-12-09', TODAY)), 'h')).toBe('2026-12-09');
    const late = moveTopic(base, 'h', '2026-12-17', TODAY);
    expect(dayOfTopic(plan(late), 'h')).toBe(addDays('2026-12-18', -REVIEW_DAYS - 1));
    // Put on the 5th from the 4th, and the plan not opened on the 5th: it is today's.
    const missed = moveTopic(savedOn('2026-12-04', ['a']), 'h', '2026-12-05', '2026-12-04');
    expect(plan(missed).today).toContain('h');
  });

  it('brings a topic to today, out of the day it was put on', () => {
    const put = moveTopic(savedOn(TODAY, ['a']), 'h', '2026-12-09', TODAY);
    const back = moveTopic(put, 'h', TODAY, TODAY);
    expect(back.pinned).toEqual({});
    expect(plan(back).today).toEqual(['a', 'h']);
  });

  it('drops a topic from every day and brings it back where its order puts it', () => {
    const dropped = dropTopic(savedOn(TODAY, ['a', 'b']), 'a');
    const p = plan(dropped);
    expect(p.today).toEqual(['b']);
    expect(p.next.flatMap((d) => d.topics)).not.toContain('a');
    expect(dropTopic(dropped, 'a')).toBe(dropped);
    // Today's topics stay as they are; it comes back on the next day its order gives.
    expect(dayOfTopic(plan(restoreTopic(dropped, 'a')), 'a')).toBe('2026-12-07');
    expect(dayOfTopic(plan(restoreTopic(dropTopic(savedOn(TODAY, ['a']), 'e'), 'e')), 'e')).toBe(
      '2026-12-10',
    );
  });

  it('turns to review when every topic left was dropped', () => {
    const saved = TOPICS.reduce((s, t) => dropTopic(s, t), fresh('2026-12-18'));
    expect(buildPlan({ saved, today: TODAY, topics: TOPICS }).kind).toBe('review');
  });

  it('refuses a day that is not a day or is before today', () => {
    const saved = savedOn(TODAY, ['a']);
    expect(moveTopic(saved, 'a', 'x', TODAY)).toBe(saved);
    expect(moveTopic(saved, 'a', '2026-12-05', TODAY)).toBe(saved);
  });
});

describe('tuning', () => {
  const plan = (saved: SavedPlan) => study(buildPlan({ saved, today: TODAY, topics: TOPICS }));
  const daysOf = (p: ReturnType<typeof plan>) => p.next.map((d) => d.day);

  it('keeps the weekdays and the days the student chose free, and spreads over the rest', () => {
    // TODAY is a Sunday; 12 days left, 10 of study. Saturdays and the 9th are free.
    const p = plan({ ...fresh('2026-12-18'), off: [6], offDates: ['2026-12-09'] });
    expect(daysOf(p)).not.toContain('2026-12-12');
    expect(daysOf(p)).not.toContain('2026-12-09');
    expect([...p.today, ...p.next.flatMap((d) => d.topics)]).toEqual(TOPICS);
    expect(p.off).toBe(false);
  });

  it('gives a free today nothing, and says so', () => {
    const p = plan({ ...fresh('2026-12-18'), off: [0] });
    expect(p.today).toEqual([]);
    expect(p.off).toBe(true);
    expect(p.next.flatMap((d) => d.topics)).toEqual(TOPICS);
  });

  it('still gives the topics a day when every day is free', () => {
    const p = plan({ ...fresh('2026-12-18'), off: [0, 1, 2, 3, 4, 5, 6] });
    expect(p.off).toBe(false);
    expect([...p.today, ...p.next.flatMap((d) => d.topics)]).toEqual(TOPICS);
  });

  it('keeps a topic the student put on a free day there', () => {
    const saved = moveTopic(savedOn(TODAY, ['a']), 'h', '2026-12-12', TODAY);
    expect(plan({ ...saved, off: [6] }).next.find((d) => d.day === '2026-12-12')?.topics).toEqual([
      'h',
    ]);
  });

  it('leaves out the topics asked least, to pass', () => {
    const p = plan({ ...fresh('2026-12-18'), goal: 'pass' });
    expect(p.outOfGoal).toBe(3);
    expect([...p.today, ...p.next.flatMap((d) => d.topics)]).toEqual(TOPICS.slice(0, 7));
  });

  it('takes the topics the student knows out of the plan, as finished, and back', () => {
    const saved = { ...savedOn(TODAY, ['a', 'b']), finished: ['c'] };
    const tuned = tunePlan(saved, { ...NO_TUNING, off: [6], goal: 'pass' }, ['a', 'c', 'a']);
    expect(tuned.dropped).toEqual(['a', 'c']);
    expect(tuned.finished).toEqual(['c', 'a']);
    expect(tuned.today).toEqual(['b']);
    expect(tuned.off).toEqual([6]);
    expect(tunePlan(tuned, NO_TUNING, []).dropped).toEqual([]);
  });
});

describe('toggleFinished', () => {
  it('marks a topic finished in the order marked, and takes the mark back', () => {
    const one = toggleFinished(fresh('2026-12-18'), 'b');
    const two = toggleFinished(one, 'a');
    expect(two.finished).toEqual(['b', 'a']);
    expect(toggleFinished(two, 'b').finished).toEqual(['a']);
  });

  it('never moves the plan: the same topics, today and after', () => {
    const saved = savedOn(TODAY, ['a'], []);
    const marked = toggleFinished(saved, 'a');
    expect(buildPlan({ saved: marked, today: TODAY, topics: TOPICS })).toEqual(
      buildPlan({ saved, today: TODAY, topics: TOPICS }),
    );
  });
});

describe('buildPlan', () => {
  it('splits the topics evenly over the days before the review, most asked first', () => {
    // 12 days left: 10 study days, 2 for review, one topic a day.
    const plan = study(buildPlan({ saved: fresh('2026-12-18'), today: TODAY, topics: TOPICS }));
    expect(plan.daysLeft).toBe(12);
    expect(plan.today).toEqual(['a']);
    expect(plan.next.map((d) => d.topics)).toEqual(TOPICS.slice(1).map((t) => [t]));
    expect(plan.next[0]?.day).toBe('2026-12-07');
    expect(plan.reviewFrom).toBe(addDays('2026-12-18', -REVIEW_DAYS));
  });

  it('keeps as many days of review as the student chose, none included', () => {
    const three = study(
      buildPlan({ saved: { ...fresh('2026-12-18'), reviewDays: 3 }, today: TODAY, topics: TOPICS }),
    );
    expect(three.reviewFrom).toBe('2026-12-15');
    const none = study(
      buildPlan({ saved: { ...fresh('2026-12-18'), reviewDays: 0 }, today: TODAY, topics: TOPICS }),
    );
    expect(none.reviewFrom).toBeNull();
    // Every day up to the exam's eve is a day of study: 12 for 10 topics.
    expect([none.today, ...none.next.map((d) => d.topics)].flat()).toEqual(TOPICS);
    expect((none.next.at(-1)?.day ?? '') <= '2026-12-17').toBe(true);
  });

  it('puts more on a day when days are few, and every topic somewhere', () => {
    // 6 days left: 4 study days for 10 topics.
    const plan = study(buildPlan({ saved: fresh('2026-12-12'), today: TODAY, topics: TOPICS }));
    const placed = [...plan.today, ...plan.next.flatMap((d) => d.topics)];
    expect(placed).toEqual(TOPICS);
    expect(plan.today).toHaveLength(3);
    expect(plan.next.length).toBeLessThanOrEqual(3);
  });

  it('skips the review when days are too few, and gives everything to the last day', () => {
    const plan = study(buildPlan({ saved: fresh('2026-12-07'), today: TODAY, topics: TOPICS }));
    expect(plan.reviewFrom).toBeNull();
    expect(plan.today).toEqual(TOPICS);
    expect(plan.next).toEqual([]);
  });

  it("keeps today's topics through the day", () => {
    const saved = savedOn(TODAY, ['a', 'b']);
    const plan = study(buildPlan({ saved, today: TODAY, topics: TOPICS }));
    expect(plan.today).toEqual(['a', 'b']);
    expect(plan.next.flatMap((d) => d.topics)).not.toContain('b');
  });

  it('never gives a topic twice: a new day goes on from the topics not given yet', () => {
    const saved = savedOn('2026-12-05', ['b'], ['a']);
    const plan = study(buildPlan({ saved, today: TODAY, topics: TOPICS }));
    expect(plan.today).toEqual(['c']);
    expect(plan.next.flatMap((d) => d.topics)).toEqual(TOPICS.slice(3));
  });

  it('spreads the topics of a day the plan was not opened over the days left', () => {
    // Given on the 3rd, opened again on the 6th: the 4th and the 5th gave nothing.
    const saved = savedOn('2026-12-03', ['a']);
    const plan = study(buildPlan({ saved, today: TODAY, topics: TOPICS }));
    expect(plan.today).toEqual(['b']);
    expect([...plan.today, ...plan.next.flatMap((d) => d.topics)]).toEqual(TOPICS.slice(1));
  });

  it('forgets saved topics the course no longer has', () => {
    const saved = savedOn(TODAY, ['gone']);
    expect(study(buildPlan({ saved, today: TODAY, topics: TOPICS })).today).toEqual(['a']);
  });

  it('mixes in review from the middle: once half the topics were given on earlier days', () => {
    const on = (given: string[]) =>
      study(buildPlan({ saved: savedOn('2026-12-05', [], given), today: TODAY, topics: TOPICS }));
    expect(study(buildPlan({ saved: fresh('2026-12-18'), today: TODAY, topics: TOPICS })).mix).toBe(
      false,
    );
    expect(on(TOPICS.slice(0, 4)).mix).toBe(false);
    expect(on(TOPICS.slice(0, 5)).mix).toBe(true);
    // Today's own topics do not count: they are not given before today.
    expect(
      study(buildPlan({ saved: savedOn(TODAY, TOPICS.slice(0, 6)), today: TODAY, topics: TOPICS }))
        .mix,
    ).toBe(false);
  });

  it('turns to review in the last 2 days, or when every topic was given; a late start studies', () => {
    const last = buildPlan({
      saved: fresh('2026-12-08'),
      today: '2026-12-06',
      topics: TOPICS,
    });
    expect(study(last).today).toEqual(TOPICS);
    const review = buildPlan({
      saved: fresh('2026-12-18'),
      today: '2026-12-17',
      topics: TOPICS,
    });
    expect(review.kind).toBe('study');
    const inReview = buildPlan({
      saved: { ...fresh('2026-12-18'), given: ['a'] },
      today: '2026-12-16',
      topics: TOPICS,
    });
    expect(inReview).toEqual({ kind: 'review', daysLeft: 2, off: false });
    const allGiven = buildPlan({
      saved: { ...fresh('2026-12-18'), given: TOPICS },
      today: TODAY,
      topics: TOPICS,
    });
    expect(allGiven.kind).toBe('review');
  });

  it('is over after the exam day', () => {
    expect(buildPlan({ saved: fresh('2026-12-01'), today: TODAY, topics: TOPICS })).toEqual({
      kind: 'over',
    });
  });

  it('is the review on the exam day itself', () => {
    expect(buildPlan({ saved: fresh(TODAY), today: TODAY, topics: TOPICS })).toEqual({
      kind: 'review',
      daysLeft: 0,
      off: false,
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
        const plan = study(buildPlan({ saved: fresh(exam), today: TODAY, topics }));
        const placed = [...plan.today, ...plan.next.flatMap((d) => d.topics)];
        expect([...placed].sort()).toEqual([...topics].sort());
        expect(placed.some(isExcluded)).toBe(false);
        expect(plan.today[0]).toBe(topics[0]);
      }
    });

    it(`${course.id}: places every topic left once when topics are dropped and moved`, () => {
      let saved = savedOn(TODAY, []);
      saved = { ...saved, day: '' };
      topics.forEach((t, i) => {
        if (i % 5 === 1) saved = dropTopic(saved, t);
        else if (i % 5 === 2) saved = moveTopic(saved, t, addDays(TODAY, i % 9), TODAY);
      });
      const plan = study(
        buildPlan({ saved: { ...saved, exam: '2026-12-27' }, today: TODAY, topics }),
      );
      const placed = [...plan.today, ...plan.next.flatMap((d) => d.topics)];
      expect([...placed].sort()).toEqual(topics.filter((t) => !saved.dropped.includes(t)).sort());
    });

    it(`${course.id}: every topic of the plan has a ladder to solve, none from a reserved exam`, () => {
      const reserved = new Set(reservedCodes(EXAMS, null));
      const plan = planLadders(topics, EXAMS, course.TRAPS, reserved);
      expect(plan.topics.length).toBeGreaterThan(topics.length / 2);
      for (const t of plan.topics) {
        const ladder = (plan.ladders.get(t) ?? []).map((r) => r.key);
        expect(ladder.length).toBeGreaterThan(0);
        expect(ladder.some((k) => reserved.has(k.split('__')[0] ?? ''))).toBe(false);
        expect(keys.get(t)).toEqual(expect.arrayContaining(ladder));
      }
    });
  }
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

describe('an exam up to a topic', () => {
  const syllabus = ['a', 'b', 'c', 'd'];
  const ranked = ['d', 'b', 'a', 'c', 'x'];

  it('keeps the topics up to it in the syllabus, in their own order', () => {
    expect(topicsUpTo(ranked, syllabus, 'b')).toEqual(['b', 'a']);
  });

  it('keeps every topic with no limit, or one the syllabus no longer has', () => {
    expect(topicsUpTo(ranked, syllabus, '')).toEqual(ranked);
    expect(topicsUpTo(ranked, syllabus, 'gone')).toEqual(ranked);
  });

  it('is read back from the device and checked, and kept when the exam day changes', () => {
    expect(parsePlan({ exam: '2026-12-20', upTo: 'b' })?.upTo).toBe('b');
    expect(parsePlan({ exam: '2026-12-20', upTo: 7 })?.upTo).toBe('');
    expect(parsePlan({ exam: '2026-12-20', upTo: 'x'.repeat(101) })?.upTo).toBe('');
    expect(parseTuning({ reviewDays: 0 }).reviewDays).toBe(0);
    expect(parseTuning({ reviewDays: 4 }).reviewDays).toBe(4);
    expect(parseTuning({ reviewDays: 9 }).reviewDays).toBe(REVIEW_DAYS);
    expect(parseTuning({ reviewDays: 1.5 }).reviewDays).toBe(REVIEW_DAYS);
    expect(parseTuning({}).reviewDays).toBe(REVIEW_DAYS);
    const saved = { ...planFor('2026-12-20', null, '2026-12-10'), upTo: 'b' };
    expect(planFor('2026-12-22', saved, '2026-12-10').upTo).toBe('b');
  });

  it('shows as the topics up to it, until the student picks the topics', () => {
    expect(scopeOf({ scope: [], upTo: 'b' }, syllabus)).toEqual(['a', 'b']);
    expect(scopeOf({ scope: [], upTo: 'gone' }, syllabus)).toEqual([]);
    expect(scopeOf({ scope: ['d', 'a'], upTo: 'b' }, syllabus)).toEqual(['d', 'a']);
  });
});

describe('an exam on the topics picked', () => {
  const ranked = ['d', 'b', 'a', 'c', 'x'];

  it('keeps the topics picked, in their own order, and all with none picked', () => {
    expect(topicsInScope(ranked, ['c', 'd'])).toEqual(['d', 'c']);
    expect(topicsInScope(ranked, [])).toEqual(ranked);
  });

  it('is read back from the device and checked, kept with a new day, cleared of the old limit', () => {
    expect(parseTuning({ scope: ['a', 'a', 7, 'b'] }).scope).toEqual(['a', 'b']);
    expect(parseTuning({ scope: 'a' }).scope).toEqual([]);
    const saved = { ...planFor('2026-12-20', null, '2026-12-10'), scope: ['a'] };
    expect(planFor('2026-12-22', saved, '2026-12-10').scope).toEqual(['a']);
    const old = { ...saved, scope: [], upTo: 'b' };
    const tuned = tunePlan(old, { ...NO_TUNING, scope: ['c'] }, []);
    expect([tuned.scope, tuned.upTo]).toEqual([['c'], '']);
  });
});
