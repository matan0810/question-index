import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../test/courses';
import { DEFAULT_LOOKBACK } from '../../hooks/useGlobalFilters';
import { questionKeysByTopic } from '../insights';
import { topicPriority } from '../priority';
import { START_TOPICS, studyGuide } from '../studyGuide';

const never = () => false;

describe('studyGuide, on every course', () => {
  for (const course of COURSE_LIST.filter((c) => c.EXAMS.length)) {
    const { EXAMS, isExcluded } = course;

    it(`${course.id}: starts a new student on the plan's first topics, all in the syllabus`, () => {
      const guide = studyGuide(EXAMS, isExcluded, never, never);
      expect(guide.start).toHaveLength(START_TOPICS);
      expect(guide.start).toEqual(
        topicPriority(EXAMS, isExcluded)
          .slice(0, START_TOPICS)
          .map((t) => t.topic),
      );
      expect(guide.start.some(isExcluded)).toBe(false);
      expect(guide.next).toBe(guide.start[0]);
    });

    it(`${course.id}: starts where the plan starts, over the header's default years`, () => {
      // The header shows the last DEFAULT_LOOKBACK years by default; the plan reads them all.
      const newest = Math.max(...EXAMS.map((e) => e.year));
      const inView = EXAMS.filter((e) => e.year >= newest - DEFAULT_LOOKBACK);
      const [planFirst] = topicPriority(EXAMS, isExcluded);
      expect(studyGuide(inView, isExcluded, never, never).start[0]).toBe(planFirst?.topic);
    });

    it(`${course.id}: moves on once the first topic is practised or found hard`, () => {
      const [first] = studyGuide(EXAMS, isExcluded, never, never).start;
      const keys = new Set(questionKeysByTopic(EXAMS).get(first ?? '') ?? []);
      const marked = (key: string) => keys.has(key);
      expect(studyGuide(EXAMS, isExcluded, marked, never).next).not.toBe(first);
      expect(studyGuide(EXAMS, isExcluded, never, marked).next).not.toBe(first);
    });
  }
});
