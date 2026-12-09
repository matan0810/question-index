import { describe, expect, it } from 'vitest';
import { COURSE_REGISTRY } from '../../courses';
import type { Exam } from '../../courses/types';
import {
  examOfKey,
  examsNewestFirst,
  MAX_RESERVED,
  parseReservedSetting,
  RESERVED_DEFAULT,
  reservedCodes,
} from '../reserved';

const exam = (code: string, year: number, date?: string): Exam => ({
  code,
  year,
  moed: 'א',
  ...(date === undefined ? {} : { date }),
  questions: [],
});

describe('examsNewestFirst', () => {
  it('orders by date, then by year, then the later in the list', () => {
    const exams = [
      exam('a', 2024, '21.08.24'),
      exam('b', 2025, '13.03.25'),
      exam('c', 2025, '29.07.25'),
      exam('d', 2023),
      exam('e', 2023),
      exam('f', 2025, '2.9.25'),
    ];
    expect(examsNewestFirst(exams).map((e) => e.code)).toEqual(['f', 'c', 'b', 'a', 'e', 'd']);
  });
});

describe('reservedCodes, on the real courses', () => {
  // The newest two of each course, read off its source PDFs' dates.
  const expected: Record<string, string[]> = {
    discrete: ['2025_קיץ_ב_I', '2025_קיץ_א_I'],
    algebra2: ['2026_ב_I', '2026_א_I'],
    infi2: ['2026_א_I', '2023_ב_II'],
  };
  for (const [id, codes] of Object.entries(expected)) {
    it(`${id}: the newest ${RESERVED_DEFAULT} by default`, () => {
      const course = COURSE_REGISTRY[id];
      expect(course).toBeDefined();
      expect(reservedCodes(course?.EXAMS ?? [], null)).toEqual(codes);
    });
  }

  it('takes a count, a hand-picked list, or none', () => {
    const exams = COURSE_REGISTRY.discrete?.EXAMS ?? [];
    expect(reservedCodes(exams, { count: 0 })).toEqual([]);
    expect(reservedCodes(exams, { count: 3 })).toHaveLength(3);
    expect(reservedCodes(exams, { codes: ['2024_א_I', 'gone'] })).toEqual(['2024_א_I']);
  });
});

describe('parseReservedSetting', () => {
  it('reads a count from the offered ones, or a list of codes', () => {
    expect(parseReservedSetting({ count: 3 })).toEqual({ count: 3 });
    expect(parseReservedSetting({ codes: ['a', 4, 'b', 'a'] })).toEqual({ codes: ['a', 'b'] });
    expect(parseReservedSetting({ codes: [] })).toEqual({ codes: [] });
  });

  it('refuses what it does not know', () => {
    expect(parseReservedSetting({ count: 7 })).toBeUndefined();
    expect(parseReservedSetting({ count: '2' })).toBeUndefined();
    expect(parseReservedSetting('2')).toBeUndefined();
    expect(parseReservedSetting(null)).toBeUndefined();
  });

  it('caps a list and the length of each code', () => {
    const many = Array.from({ length: 80 }, (_, i) => `c${i}`);
    expect(parseReservedSetting({ codes: many })).toEqual({ codes: many.slice(0, MAX_RESERVED) });
    expect(parseReservedSetting({ codes: ['x'.repeat(65)] })).toEqual({ codes: [] });
  });
});

describe('examOfKey', () => {
  it('reads the exam out of a question key', () => {
    expect(examOfKey('2025_קיץ_ב_I__q3')).toBe('2025_קיץ_ב_I');
    expect(examOfKey('no-key')).toBe('no-key');
  });
});
