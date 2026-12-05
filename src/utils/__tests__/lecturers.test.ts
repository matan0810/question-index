import { describe, it, expect } from 'vitest';
import {
  UNKNOWN_LECTURER,
  examMatchesLecturer,
  examLecturerLabel,
  buildLecturersList,
  lecturersInYears,
} from '../lecturers';
import { exam } from '../../test/fixtures';

describe('examMatchesLecturer', () => {
  it("matches when the lecturer is in the exam's list", () => {
    const subject = exam({ lecturers: ['דנה', 'יוסי'] });
    expect(examMatchesLecturer(subject, 'דנה')).toBe(true);
    expect(examMatchesLecturer(subject, 'יוסי')).toBe(true);
  });

  it('does not match a lecturer absent from the list', () => {
    const subject = exam({ lecturers: ['דנה'] });
    expect(examMatchesLecturer(subject, 'יוסי')).toBeFalsy();
  });

  it('treats an exam with no lecturers as matching UNKNOWN_LECTURER', () => {
    expect(examMatchesLecturer(exam({ lecturers: [] }), UNKNOWN_LECTURER)).toBe(true);
    expect(examMatchesLecturer(exam({}), UNKNOWN_LECTURER)).toBe(true);
    expect(examMatchesLecturer(exam({ lecturers: undefined }), UNKNOWN_LECTURER)).toBe(true);
  });

  it('does not match UNKNOWN_LECTURER when the exam has named lecturers', () => {
    expect(examMatchesLecturer(exam({ lecturers: ['דנה'] }), UNKNOWN_LECTURER)).toBe(false);
  });
});

describe('examLecturerLabel', () => {
  it('joins multiple lecturers with a comma', () => {
    expect(examLecturerLabel(exam({ lecturers: ['דנה', 'יוסי'] }))).toBe('דנה, יוסי');
  });

  it('returns the single lecturer', () => {
    expect(examLecturerLabel(exam({ lecturers: ['דנה'] }))).toBe('דנה');
  });

  it('falls back to UNKNOWN_LECTURER when lecturers is missing', () => {
    expect(examLecturerLabel(exam({}))).toBe(UNKNOWN_LECTURER);
  });

  it('returns an empty string for an empty lecturers array', () => {
    // [].join(", ") === "" which is not nullish, so the fallback does not apply
    expect(examLecturerLabel(exam({ lecturers: [] }))).toBe('');
  });
});

describe('buildLecturersList', () => {
  it('returns a de-duplicated, sorted list of lecturers', () => {
    const exams = [
      exam({ lecturers: ['יוסי'] }),
      exam({ lecturers: ['דנה', 'יוסי'] }),
      exam({ lecturers: ['אבי'] }),
    ];
    expect(buildLecturersList(exams)).toEqual(
      ['אבי', 'דנה', 'יוסי'].sort((a, b) => a.localeCompare(b)),
    );
  });

  it('substitutes UNKNOWN_LECTURER for exams without lecturers', () => {
    const exams = [exam({ lecturers: ['דנה'] }), exam({}), exam({ lecturers: [] })];
    const list = buildLecturersList(exams);
    expect(list).toContain('דנה');
    expect(list).toContain(UNKNOWN_LECTURER);
  });

  it('always sorts UNKNOWN_LECTURER last', () => {
    const exams = [exam({}), exam({ lecturers: ['דנה'] }), exam({ lecturers: ['אבי'] })];
    const list = buildLecturersList(exams);
    expect(list[list.length - 1]).toBe(UNKNOWN_LECTURER);
  });

  it('returns only UNKNOWN_LECTURER when no exam has lecturers', () => {
    expect(buildLecturersList([exam({}), exam({ lecturers: [] })])).toEqual([UNKNOWN_LECTURER]);
  });

  it('returns an empty list for no exams', () => {
    expect(buildLecturersList([])).toEqual([]);
  });
});

describe('lecturersInYears', () => {
  const list = [
    exam({ code: 'a', year: 2012, lecturers: ['old'] }),
    exam({ code: 'b', year: 2024, lecturers: ['new'] }),
  ];
  it('leaves out a lecturer with no exam in the years', () => {
    expect(lecturersInYears(list, 2016, null, '')).toEqual(['new']);
    expect(lecturersInYears(list, null, null, '')).toEqual(['new', 'old']);
  });
  it('keeps the one chosen, so it can be undone', () => {
    expect(lecturersInYears(list, 2016, 2026, 'old')).toEqual(['new', 'old']);
  });
});
