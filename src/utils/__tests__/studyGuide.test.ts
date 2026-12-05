import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../../courses';
import { questionKeysByTopic, topTopics } from '../insights';
import { START_TOPICS, studyGuide } from '../studyGuide';

const never = () => false;

describe('studyGuide, on every course', () => {
  for (const course of COURSE_LIST.filter((c) => c.EXAMS.length)) {
    const { EXAMS, isExcluded, RECENT_FROM_YEAR } = course;

    it(`${course.id}: starts a new student on its most asked topics, all in the syllabus`, () => {
      const guide = studyGuide(EXAMS, isExcluded, never, never, RECENT_FROM_YEAR);
      expect(guide.start).toHaveLength(START_TOPICS);
      expect(guide.start).toEqual(
        topTopics(EXAMS, isExcluded, START_TOPICS, RECENT_FROM_YEAR).map((t) => t.topic),
      );
      expect(guide.start.some(isExcluded)).toBe(false);
      expect(guide.next).toBe(guide.start[0]);
    });

    it(`${course.id}: moves on once the first topic is practised or found hard`, () => {
      const [first] = studyGuide(EXAMS, isExcluded, never, never, RECENT_FROM_YEAR).start;
      const keys = new Set(questionKeysByTopic(EXAMS).get(first ?? '') ?? []);
      const marked = (key: string) => keys.has(key);
      expect(studyGuide(EXAMS, isExcluded, marked, never, RECENT_FROM_YEAR).next).not.toBe(first);
      expect(studyGuide(EXAMS, isExcluded, never, marked, RECENT_FROM_YEAR).next).not.toBe(first);
    });
  }
});
