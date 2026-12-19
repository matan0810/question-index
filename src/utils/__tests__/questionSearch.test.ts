import { describe, it, expect } from 'vitest';
import {
  allQuestions,
  byFacet,
  facetCounts,
  isProgress,
  matches,
  parseList,
  presentQuestions,
  type QuestionQuery,
  type SearchContext,
} from '../questionSearch';
import { exam, question } from '../../test/fixtures';
import { COURSE_REGISTRY } from '../../test/courses';

const exams = [
  exam({
    code: 'e1',
    year: 2020,
    moed: 'א',
    semester: 'winter',
    questions: [
      question({ id: '1', number: 1, topic: 'trees', type: 'proof', chapter: 'ג', summary: 'עץ' }),
      question({
        id: '2',
        number: 2,
        topic: 'sets',
        type: 'calc',
        closed: 'american',
        chapter: 'א',
        summary: 'קבוצה',
      }),
      { id: '3', missing: true },
    ],
  }),
  exam({
    code: 'e2',
    year: 2021,
    moed: 'ב',
    semester: 'spring',
    questions: [
      question({
        id: '1',
        number: 1,
        topic: 'sets',
        type: 'proof',
        chapter: 'א',
        summary: 'עוד קבוצה',
        subparts: [{ id: 'א', topic: 'trees', type: 'calc', summary: 'מצאו גובה של עץ בינארי' }],
      }),
    ],
  }),
];

const none = byFacet((): string[] => []);
const query = (fields: Partial<QuestionQuery> = {}): QuestionQuery => ({
  text: '',
  facets: none,
  progress: '',
  family: null,
  hideExcluded: false,
  hiddenExams: null,
  ...fields,
});
const ctx: SearchContext = {
  topicName: (t) => ({ trees: 'עצים', sets: 'קבוצות' })[t] ?? t,
  isExcluded: () => false,
};
const all = allQuestions(exams, 'date', 'desc');
const keys = (q: QuestionQuery, c = ctx) => all.filter((f) => matches(f, q, c)).map((f) => f.key);

describe('allQuestions', () => {
  it('lists the questions that are not lost, newest exam first, by number', () => {
    expect(all.map((f) => f.key)).toEqual(['e2__1', 'e1__1', 'e1__2']);
  });
});

describe('matches', () => {
  it('takes any of a facet’s values, counting subpart topics and types', () => {
    expect(keys(query({ facets: { ...none, topic: ['trees'] } }))).toEqual(['e2__1', 'e1__1']);
  });

  it('needs every facet to hold', () => {
    const q = query({ facets: { ...none, topic: ['trees'], moed: ['א'] } });
    expect(keys(q)).toEqual(['e1__1']);
  });

  it('narrows by year and lecturer, an exam without lecturers under "unknown"', () => {
    expect(keys(query({ facets: { ...none, year: ['2020'] } }))).toEqual(['e1__1', 'e1__2']);
    expect(keys(query({ facets: { ...none, lecturer: ['לא ידוע'] } }))).toHaveLength(3);
  });

  it('finds text in the summary and in topic names', () => {
    expect(keys(query({ text: 'עוד' }))).toEqual(['e2__1']);
    expect(keys(query({ text: 'עצים' }))).toEqual(['e2__1', 'e1__1']);
  });

  it('finds text in a subpart, as the question shows it', () => {
    expect(keys(query({ text: 'בינארי' }))).toEqual(['e2__1']);
  });

  it('takes the words of a query in any order, each somewhere in the question', () => {
    expect(keys(query({ text: 'בינארי  קבוצה' }))).toEqual(['e2__1']);
    expect(keys(query({ text: 'קבוצה בינארי' }))).toEqual(['e2__1']);
    expect(keys(query({ text: 'קבוצה ירוק' }))).toEqual([]);
  });

  it('hides reserved exams, a family’s outsiders and questions out of the syllabus', () => {
    expect(keys(query({ hiddenExams: new Set(['e2']) }))).toEqual(['e1__1', 'e1__2']);
    expect(keys(query({ family: new Set(['e1__2']) }))).toEqual(['e1__2']);
    const onlySets = { ...ctx, isExcluded: (t: string) => t === 'sets' };
    expect(keys(query({ hideExcluded: true }), onlySets)).toEqual(['e2__1', 'e1__1']);
  });

  it('filters by the student’s marks', () => {
    const marked = { ...ctx, isDone: (k: string) => k === 'e1__1', hasLabel: () => false };
    expect(keys(query({ progress: 'done' }), marked)).toEqual(['e1__1']);
    expect(keys(query({ progress: 'undone' }), marked)).toEqual(['e2__1', 'e1__2']);
    expect(keys(query({ progress: 'hard' }), marked)).toEqual([]);
  });
});

describe('facetCounts', () => {
  it('counts a facet over what the other filters let through', () => {
    const q = query({ facets: { ...none, topic: ['trees'], moed: ['א'] } });
    expect(Object.fromEntries(facetCounts(all, q, ctx, 'topic'))).toEqual({ trees: 1, sets: 1 });
    expect(Object.fromEntries(facetCounts(all, q, ctx, 'moed'))).toEqual({ א: 1, ב: 1 });
  });
});

describe('parseList and isProgress', () => {
  it('keeps known values once, from a comma-separated address value', () => {
    expect(parseList('a,b,a,zz,', new Set(['a', 'b']))).toEqual(['a', 'b']);
    expect(parseList('', new Set(['a']))).toEqual([]);
  });
  it('accepts only the four progress filters', () => {
    expect(isProgress('hard')).toBe(true);
    expect(isProgress('nope')).toBe(false);
  });
});

describe('on the real data', () => {
  for (const [id, course] of Object.entries(COURSE_REGISTRY)) {
    it(`${id}: each topic’s count is how many questions the topic alone shows`, () => {
      const found = allQuestions(course.EXAMS, 'date', 'desc');
      const real = {
        topicName: (t: string) => course.TOPIC_HE[t] ?? t,
        isExcluded: course.isExcluded,
      };
      const counts = facetCounts(found, query(), real, 'topic');
      for (const [topic, n] of [...counts].slice(0, 10)) {
        const shown = found.filter((f) =>
          matches(f, query({ facets: { ...none, topic: [topic] } }), real),
        );
        expect(shown.length, topic).toBe(n);
      }
    });

    it(`${id}: the year and lecturer counts add up to every question`, () => {
      const found = allQuestions(course.EXAMS, 'date', 'desc');
      const real = { topicName: (t: string) => t, isExcluded: () => false };
      const sum = (m: Map<string, number>) => [...m.values()].reduce((a, b) => a + b, 0);
      expect(sum(facetCounts(found, query(), real, 'year'))).toBe(found.length);
      const lecturers = facetCounts(found, query(), real, 'lecturer');
      expect(sum(lecturers)).toBeGreaterThanOrEqual(found.length);
    });
  }
});

describe('presentQuestions', () => {
  it('keys every question but the ones lost from the source, exam by exam', () => {
    const a = exam({
      code: 'a',
      questions: [question({ id: '1' }), question({ id: '2', missing: true })],
    });
    const b = exam({ code: 'b', questions: [question({ id: '1' })] });
    expect(presentQuestions([a, b]).map((f) => f.key)).toEqual(['a__1', 'b__1']);
  });
});

describe('the answer format', () => {
  it('tells an American question from an open one', () => {
    const all = presentQuestions(exams);
    const choice = (q: QuestionQuery) => all.filter((f) => matches(f, q, ctx)).map((f) => f.key);
    expect(choice(query({ facets: { ...none, format: ['american'] } }))).toEqual(['e1__2']);
    expect(choice(query({ facets: { ...none, format: ['multi'] } }))).toEqual([]);
    expect(choice(query({ facets: { ...none, format: ['open'] } }))).toEqual(['e1__1', 'e2__1']);
    expect(facetCounts(all, query(), ctx, 'format')).toEqual(
      new Map([
        ['open', 2],
        ['american', 1],
      ]),
    );
  });
});
