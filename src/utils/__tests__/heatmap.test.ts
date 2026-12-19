import { describe, it, expect } from 'vitest';
import { heatColumns, heatGrid, heatLevel, heatMax } from '../heatmap';
import { allQuestions, byFacet, matches } from '../questionSearch';
import { exam, question } from '../../test/fixtures';
import { COURSE_REGISTRY } from '../../test/courses';

const exams = [
  exam({
    code: 'a',
    year: 2020,
    moed: 'א',
    questions: [
      question({ id: '1', topic: 'sets', chapter: 'x' }),
      question({ id: '2', topic: 'trees', chapter: 'y', topics: ['sets'] }),
      { id: '3', missing: true, topic: 'sets' },
    ],
  }),
  exam({
    code: 'b',
    year: 2020,
    moed: 'ב',
    questions: [question({ id: '1', topic: 'trees', chapter: 'y' })],
  }),
  exam({
    code: 'c',
    year: 2022,
    moed: 'א',
    questions: [question({ id: '1', topic: 'old', chapter: 'x' })],
  }),
];
const chapters = [
  { key: 'x', label: 'X', color: '#000' },
  { key: 'y', label: 'Y', color: '#111' },
];
const source = {
  exams,
  chapters,
  topicHe: { trees: 'עצים', sets: 'קבוצות', old: 'ישן' },
  isExcluded: (t: string) => t === 'old',
};

describe('heatColumns', () => {
  it('gives a column per year, oldest first, and opens a year into its exams', () => {
    expect(heatColumns(exams, new Set()).map((c) => c.key)).toEqual(['2020', '2022']);
    expect(heatColumns(exams, new Set([2020])).map((c) => c.key)).toEqual(['a', 'b', '2022']);
  });
});

describe('heatGrid', () => {
  const blocks = heatGrid(source, heatColumns(exams, new Set()));

  it('puts topics under their chapter, those out of the syllabus last', () => {
    expect(blocks.map((b) => [b.key, b.topics.map((t) => t.key)])).toEqual([
      ['x', ['sets', 'old']],
      ['y', ['trees']],
    ]);
    expect(blocks[0]?.topics[1]?.excluded).toBe(true);
  });

  it('counts each question once under every topic it touches, lost ones not at all', () => {
    expect(blocks[0]?.topics[0]).toMatchObject({ counts: [2, 0], total: 2 });
    expect(blocks[1]?.topics[0]).toMatchObject({ counts: [2, 0], total: 2 });
    expect(blocks[0]).toMatchObject({ counts: [1, 1], total: 2 });
  });
});

describe('heatLevel', () => {
  it('shades in four steps up to the largest cell', () => {
    expect([0, 1, 2, 3, 4, 5].map((n) => heatLevel(n, 5))).toEqual([0, 1, 2, 3, 4, 4]);
    expect(heatLevel(3, 0)).toBe(0);
  });

  it('takes the largest cell of each kind of row', () => {
    const blocks = heatGrid(source, heatColumns(exams, new Set()));
    expect(heatMax(blocks)).toEqual({ chapter: 2, topic: 2 });
  });
});

describe('on the real data', () => {
  for (const [id, course] of Object.entries(COURSE_REGISTRY)) {
    it(`${id}: a cell counts what the Questions tab shows for its topic and year`, () => {
      const columns = heatColumns(course.EXAMS, new Set());
      const blocks = heatGrid(
        {
          exams: course.EXAMS,
          chapters: course.CHAPTERS,
          topicHe: course.TOPIC_HE,
          isExcluded: course.isExcluded,
        },
        columns,
      );
      const found = allQuestions(course.EXAMS, 'date', 'desc');
      const ctx = { topicName: (t: string) => t, isExcluded: course.isExcluded };
      const none = byFacet((): string[] => []);
      for (const block of blocks)
        for (const topic of block.topics.slice(0, 3))
          columns.forEach((col, i) => {
            const query = {
              text: '',
              facets: { ...none, topic: [topic.key], year: [String(col.year)] },
              progress: '' as const,
              family: null,
              hideExcluded: false,
              hiddenExams: null,
            };
            const shown = found.filter((f) => matches(f, query, ctx)).length;
            expect(topic.counts[i], `${topic.key} ${col.year}`).toBe(shown);
          });
    });
  }
});
