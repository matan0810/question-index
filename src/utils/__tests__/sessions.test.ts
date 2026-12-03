import { describe, it, expect } from 'vitest';
import { MOED_ORDER, isExceptionalMoed, examSemesterLabel, examShortLabel } from '../sessions';
import { exam } from '../../test/fixtures';

describe('isExceptionalMoed', () => {
  it('is false for the known sessions', () => {
    Object.keys(MOED_ORDER).forEach((moed) => {
      expect(isExceptionalMoed(moed)).toBe(false);
    });
  });

  it('is true for an unlisted session (sample/unknown)', () => {
    expect(isExceptionalMoed('sample')).toBe(true);
    expect(isExceptionalMoed('ד')).toBe(true);
    expect(isExceptionalMoed('')).toBe(true);
    expect(isExceptionalMoed(undefined as unknown as string)).toBe(true);
  });
});

describe('examSemesterLabel', () => {
  it('maps each known semester to its Hebrew label', () => {
    expect(examSemesterLabel(exam({ semester: 'winter' }))).toBe('חורף');
    expect(examSemesterLabel(exam({ semester: 'spring' }))).toBe('אביב');
    expect(examSemesterLabel(exam({ semester: 'summer' }))).toBe('קיץ');
  });

  it('returns an empty string for a missing/unknown semester', () => {
    expect(examSemesterLabel(exam({}))).toBe('');
    expect(examSemesterLabel(exam({ semester: 'autumn' }))).toBe('');
  });
});

describe('examShortLabel', () => {
  it('formats year/moed for a non-winter exam', () => {
    expect(examShortLabel(exam({ year: 2023, semester: 'spring', moed: 'א' }))).toBe('2023/א');
  });

  it('marks winter exams with a ח before the slash', () => {
    expect(examShortLabel(exam({ year: 2023, semester: 'winter', moed: 'ב' }))).toBe('2023ח/ב');
  });

  it('omits the winter mark when the semester is absent', () => {
    expect(examShortLabel(exam({ year: 2021, moed: 'א' }))).toBe('2021/א');
  });
});
