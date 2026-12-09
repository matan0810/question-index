import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../courses';
import { exam, question } from '../../test/fixtures';
import { examTime, examsNewestFirst } from '../examTime';
import { RECENCY_HALF_LIFE_YEARS, examWeight, topicPriority } from '../priority';

const none = () => false;
const asks = (topic: string, fields: Record<string, unknown> = {}) =>
  question({ id: topic, topic, ...fields });

describe('examTime', () => {
  it('reads the date, and takes the start of the year without one', () => {
    expect(examTime(exam({ year: 2025, date: '01.01.25' }))).toBe(2025);
    expect(examTime(exam({ year: 2025, date: '20.08.25' }))).toBeCloseTo(2025 + 7 / 12 + 19 / 372);
    expect(examTime(exam({ year: 2023 }))).toBe(2023);
    expect(examTime(exam({ year: 2023, date: '' }))).toBe(2023);
  });

  it('orders exams from the newest: by date, then by year, then the later in the list', () => {
    const exams = [
      exam({ code: 'a', year: 2024, date: '21.08.24' }),
      exam({ code: 'b', year: 2025, date: '13.03.25' }),
      exam({ code: 'c', year: 2025, date: '29.07.25' }),
      exam({ code: 'd', year: 2023 }),
      exam({ code: 'e', year: 2023 }),
      exam({ code: 'f', year: 2025, date: '2.9.25' }),
    ];
    expect(examsNewestFirst(exams).map((e) => e.code)).toEqual(['f', 'c', 'b', 'a', 'e', 'd']);
  });
});

describe('topicPriority', () => {
  it('weighs an exam half as much for each half-life it is older than the newest', () => {
    const old = exam({ year: 2020 - RECENCY_HALF_LIFE_YEARS });
    expect(examWeight(old, 2020)).toBeCloseTo(0.5);
    expect(examWeight(exam({ year: 2020 }), 2020)).toBe(1);
  });

  it('puts a topic of the recent exams before one asked more often long ago', () => {
    const exams = [
      exam({ code: '1', year: 2014, questions: [asks('old')] }),
      exam({ code: '2', year: 2014, questions: [asks('old')] }),
      exam({ code: '3', year: 2023, questions: [asks('new')] }),
    ];
    const ranked = topicPriority(exams, none);
    expect(ranked.map((t) => t.topic)).toEqual(['new', 'old']);
    // Weights 1 and 2 × 0.5³ of a total 1.25.
    expect(ranked[0]?.share).toBeCloseTo(1 / 1.25);
    expect(ranked[1]?.share).toBeCloseTo(0.25 / 1.25);
  });

  it('counts a topic once an exam, under every topic a question touches', () => {
    const exams = [
      exam({
        questions: [
          asks('a', { id: '1', topics: ['b'] }),
          asks('a', { id: '2', subparts: [{ id: 'א', topic: 'c' }] }),
        ],
      }),
    ];
    expect(topicPriority(exams, none)).toEqual([
      { topic: 'a', share: 1 },
      { topic: 'b', share: 1 },
      { topic: 'c', share: 1 },
    ]);
  });

  it('breaks ties by points and leaves out the topics no longer taught', () => {
    const exams = [
      exam({
        questions: [
          asks('few', { points: 10 }),
          asks('many', { points: 30 }),
          asks('gone', { points: 60 }),
        ],
      }),
    ];
    const ranked = topicPriority(exams, (t) => t === 'gone').map((t) => t.topic);
    expect(ranked).toEqual(['many', 'few']);
  });

  it('gives nothing for no exams', () => {
    expect(topicPriority([], none)).toEqual([]);
  });

  for (const course of COURSE_LIST.filter((c) => c.EXAMS.length)) {
    it(`${course.id}: ranks every syllabus topic the exams ask, by a share between 0 and 1`, () => {
      const ranked = topicPriority(course.EXAMS, course.isExcluded);
      expect(ranked.length).toBeGreaterThan(10);
      expect(ranked.some((t) => course.isExcluded(t.topic))).toBe(false);
      for (const [i, t] of ranked.entries()) {
        expect(t.share).toBeGreaterThan(0);
        expect(t.share).toBeLessThanOrEqual(1);
        if (i) expect(t.share).toBeLessThanOrEqual(ranked[i - 1]?.share ?? 1);
      }
    });
  }
});
