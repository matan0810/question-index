import { describe, expect, it } from 'vitest';
import type { Exam, ExamFormat } from '../../courses/types';
import { latestExam, otherFormats, pickExamFormat } from '../examFormat';

const exam = (code: string, extra: Partial<Exam>): Exam => ({
  code,
  year: 2025,
  moed: 'א',
  questions: [],
  ...extra,
});

const shape = { hours: 3, parts: [{ points: 100, chapters: [{ chapter: 'א', questions: 5 }] }] };
const fallback: ExamFormat = { chapters: [], badges: [], shape };
const last2018: ExamFormat = { ...fallback, lecturerMatch: 'לסט', fromYear: 2018, summary: 'L18' };
const last2022: ExamFormat = { ...fallback, lecturerMatch: 'לסט', fromYear: 2022, summary: 'L22' };
const godin: ExamFormat = {
  ...fallback,
  lecturerMatch: 'גודין',
  lecturer: 'ד"ר גודין',
  fromYear: 2022,
  summary: '5 open',
};
const formats = [last2018, last2022, godin];

describe('latestExam', () => {
  it('orders by year, then semester, then moed', () => {
    const exams = [
      exam('a', { year: 2025, semester: 'spring', moed: 'א' }),
      exam('b', { year: 2025, semester: 'winter', moed: 'ב' }),
      exam('c', { year: 2024, semester: 'spring', moed: 'ב' }),
    ];
    expect(latestExam(exams)?.code).toBe('a');
    expect(latestExam([...exams, exam('d', { semester: 'spring', moed: 'ב' })])?.code).toBe('d');
    expect(latestExam([])).toBeNull();
  });
});

describe('pickExamFormat', () => {
  it("takes the latest exam's lecturer's format from the latest year that fits", () => {
    const byLast = (year: number) => exam('x', { year, lecturers: ["פרופ' י. לסט"] });
    expect(pickExamFormat(fallback, formats, byLast(2023))).toBe(last2022);
    expect(pickExamFormat(fallback, formats, byLast(2019))).toBe(last2018);
    expect(pickExamFormat(fallback, formats, exam('y', { lecturers: ['ד"ר איב גודין'] }))).toBe(
      godin,
    );
  });

  it('falls back when no format fits, or there are none', () => {
    expect(pickExamFormat(fallback, formats, exam('x', { lecturers: ['מישהו'] }))).toBe(fallback);
    expect(pickExamFormat(fallback, formats, exam('x', { year: 2017, lecturers: ['לסט'] }))).toBe(
      fallback,
    );
    expect(pickExamFormat(fallback, undefined, exam('x', { lecturers: ['לסט'] }))).toBe(fallback);
    expect(pickExamFormat(fallback, formats, null)).toBe(fallback);
  });
});

describe('otherFormats', () => {
  it("names each other lecturer's newest format once", () => {
    expect(otherFormats(formats, last2022)).toEqual(['ד"ר גודין: 5 open']);
    expect(otherFormats(formats, godin)).toEqual(['לסט: L22']);
    expect(otherFormats(undefined, fallback)).toEqual([]);
  });
});
