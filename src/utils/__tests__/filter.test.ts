import { describe, it, expect } from 'vitest';
import { filterAndSortExams } from '../filter';
import { exam } from '../../test/fixtures';
import type { Exam } from '../../courses/types';

const q = (summary = '', topics: string[] = []) => ({ summary, topics });

const exams = [
  exam({
    code: '2021a',
    year: 2021,
    moed: 'א',
    semester: 'winter',
    lecturers: ['דנה'],
    questions: [q('דטרמיננטה', ['det']), q('ערכים עצמיים', ['eig'])],
  }),
  exam({
    code: '2021b',
    year: 2021,
    moed: 'ב',
    semester: 'spring',
    lecturers: ['יוסי'],
    questions: [q('אינטגרל', ['integral'])],
  }),
  exam({
    code: '2019a',
    year: 2019,
    moed: 'א',
    semester: 'winter',
    lecturers: ['דנה'],
    questions: [q('רציפות', ['cont'])],
  }),
];

const base = {
  yearFilter: '',
  moedFilter: '',
  semesterFilter: '',
  lecturerFilter: '',
  query: '',
  hidden: null,
  sortBy: 'date',
  sortDir: 'desc',
};

const codes = (result: readonly Exam[]) => result.map((e) => e.code);

describe('filterAndSortExams', () => {
  it('returns all exams sorted newest-first when no filter is active', () => {
    expect(codes(filterAndSortExams(exams, base))).toEqual(['2021b', '2021a', '2019a']);
  });

  it('filters by year (compared as a string)', () => {
    expect(codes(filterAndSortExams(exams, { ...base, yearFilter: '2021' }))).toEqual([
      '2021b',
      '2021a',
    ]);
  });

  it('filters by moed', () => {
    expect(codes(filterAndSortExams(exams, { ...base, moedFilter: 'ב' }))).toEqual(['2021b']);
  });

  it('filters by semester', () => {
    expect(codes(filterAndSortExams(exams, { ...base, semesterFilter: 'winter' }))).toEqual([
      '2021a',
      '2019a',
    ]);
  });

  it('filters by lecturer', () => {
    expect(codes(filterAndSortExams(exams, { ...base, lecturerFilter: 'יוסי' }))).toEqual([
      '2021b',
    ]);
  });

  it('hides the exams kept clean for a practice exam', () => {
    const r = filterAndSortExams(exams, { ...base, hidden: new Set(['2021a', '2021b']) });
    expect(codes(r)).toEqual(['2019a']);
  });

  it('matches the free-text query against question summaries', () => {
    expect(codes(filterAndSortExams(exams, { ...base, query: 'אינטגרל' }))).toEqual(['2021b']);
  });

  it('matches the query against code, year, moed, lecturers and topics', () => {
    expect(codes(filterAndSortExams(exams, { ...base, query: 'det' }))).toEqual(['2021a']);
    expect(codes(filterAndSortExams(exams, { ...base, query: 'יוסי' }))).toEqual(['2021b']);
    expect(codes(filterAndSortExams(exams, { ...base, query: '2019a' }))).toEqual(['2019a']);
  });

  it('matches every word of the query, in any order', () => {
    expect(codes(filterAndSortExams(exams, { ...base, query: 'עצמיים ערכים' }))).toEqual(['2021a']);
    expect(codes(filterAndSortExams(exams, { ...base, query: 'דנה רציפות' }))).toEqual(['2019a']);
  });

  it('matches the text of subparts and the main topic, by the name the student sees', () => {
    const withParts = [
      exam({
        code: 'p',
        questions: [
          {
            ...q('שאלה'),
            topic: 'series',
            subparts: [{ label: 'א', summary: 'מבחן השורש', topic: 'power' }],
          },
        ],
      }),
    ];
    const names: Record<string, string> = { series: 'טורים', power: 'טורי חזקות' };
    const topicName = (t: string) => names[t] ?? t;
    expect(codes(filterAndSortExams(withParts, { ...base, query: 'השורש' }))).toEqual(['p']);
    expect(codes(filterAndSortExams(withParts, { ...base, query: 'טורים', topicName }))).toEqual([
      'p',
    ]);
    expect(codes(filterAndSortExams(withParts, { ...base, query: 'חזקות', topicName }))).toEqual([
      'p',
    ]);
  });

  it('returns an empty list when nothing matches', () => {
    expect(filterAndSortExams(exams, { ...base, query: 'אין-כזה' })).toEqual([]);
  });

  it('combines multiple filters (AND semantics)', () => {
    const r = filterAndSortExams(exams, { ...base, yearFilter: '2021', lecturerFilter: 'דנה' });
    expect(codes(r)).toEqual(['2021a']);
  });

  it('respects the requested sort direction', () => {
    expect(codes(filterAndSortExams(exams, { ...base, sortDir: 'asc' }))).toEqual([
      '2019a',
      '2021a',
      '2021b',
    ]);
  });

  it('does not mutate the input array', () => {
    const input = [...exams];
    filterAndSortExams(input, base);
    expect(input).toEqual(exams);
  });
});
