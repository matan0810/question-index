import { describe, it, expect } from 'vitest';
import { chapterShares, topicRanking, typeRanking } from '../overview';
import { allQuestions, byFacet, facetCounts } from '../questionSearch';
import { exam, question } from '../../test/fixtures';
import { COURSE_REGISTRY } from '../../test/courses';

const exams = [
  exam({
    code: 'a',
    questions: [
      question({ id: '1', topic: 'sets', type: 'proof', chapter: 'x' }),
      question({ id: '2', topic: 'trees', topics: ['sets'], type: 'calc', chapter: 'y' }),
      { id: '3', missing: true, topic: 'sets' },
    ],
  }),
  exam({
    code: 'b',
    questions: [question({ id: '1', topic: 'trees', type: 'proof', chapter: 'y' })],
  }),
];
const chapters = [
  { key: 'x', label: 'X', color: '#000' },
  { key: 'y', label: 'Y', color: '#111' },
];

describe('topicRanking and typeRanking', () => {
  it('count every topic a question touches, and the exams it appears in', () => {
    expect(topicRanking(exams)).toEqual([
      { key: 'trees', questions: 2, exams: 2 },
      { key: 'sets', questions: 2, exams: 1 },
    ]);
    expect(typeRanking(exams).map((t) => [t.key, t.questions])).toEqual([
      ['proof', 2],
      ['calc', 1],
    ]);
  });
});

describe('chapterShares', () => {
  it('counts each question under its own chapter, the shares adding up to one', () => {
    expect(chapterShares(exams, chapters).map((c) => [c.chapter.key, c.questions])).toEqual([
      ['x', 1],
      ['y', 2],
    ]);
    expect(chapterShares([], chapters)[0]?.share).toBe(0);
  });
});

describe('on the real data', () => {
  // A course just scaffolded has no exams yet, and nothing to check.
  for (const [id, course] of Object.entries(COURSE_REGISTRY).filter(([, c]) => c.EXAMS.length)) {
    it(`${id}: a topic's and a type's count is what the Questions tab shows for it`, () => {
      const found = allQuestions(course.EXAMS, 'date', 'desc');
      const query = {
        text: '',
        facets: byFacet((): string[] => []),
        progress: '' as const,
        family: null,
        hideExcluded: false,
        hiddenExams: null,
      };
      const ctx = { topicName: (t: string) => t, isExcluded: () => false };
      const topics = facetCounts(found, query, ctx, 'topic');
      for (const t of topicRanking(course.EXAMS))
        expect(t.questions, t.key).toBe(topics.get(t.key));
      const types = facetCounts(found, query, ctx, 'type');
      for (const t of typeRanking(course.EXAMS)) expect(t.questions, t.key).toBe(types.get(t.key));
      const shares = chapterShares(course.EXAMS, course.CHAPTERS);
      expect(shares.reduce((s, c) => s + c.share, 0)).toBeCloseTo(1);
    });
  }
});
