import { describe, expect, it } from 'vitest';
import { COURSE_DOCS } from '../../test/courses';
import type { ExamEntry } from '../../courses/types';
import { chaptersOfTopics, examsWithChapters } from '../examChapters';

const TOPIC_CHAPTER = { a1: 'א', a2: 'א', b1: 'ב', c1: 'ג' };
const exam = (questions: ExamEntry['questions']): ExamEntry => ({
  code: '2020s_א_I',
  year: 2020,
  moed: 'א',
  questions,
});

describe('chaptersOfTopics', () => {
  it("gives the main topic's chapter first, then its parts', each once", () => {
    const q = {
      topic: 'b1',
      subparts: [
        { id: 'א', topic: 'a1' },
        { id: 'ב', topic: 'a2' },
      ],
    };
    expect(chaptersOfTopics(q, TOPIC_CHAPTER)).toEqual(['ב', 'א']);
  });

  it('leaves out an unknown topic', () => {
    expect(chaptersOfTopics({ topic: 'nope' }, TOPIC_CHAPTER)).toEqual([]);
  });
});

describe('examsWithChapters', () => {
  it('takes the chapters from the topics, not from the secondary topics', () => {
    const [out] = examsWithChapters(
      [
        exam([
          { id: 'Q1', type: 'compute', topic: 'c1', topics: ['a1'], summary: 'x' },
          {
            id: 'Q2',
            summary: 'y',
            subparts: [
              { id: 'א', type: 'compute', topic: 'a1' },
              { id: 'ב', type: 'proof_short', topic: 'c1' },
            ],
          },
          { id: 'Q3', missing: true, topic: 'b1' },
        ]),
      ],
      TOPIC_CHAPTER,
    );
    const [q1, q2, q3] = out?.questions ?? [];
    expect([q1?.chapter, q1?.chapters]).toEqual(['ג', undefined]);
    expect([q2?.chapter, q2?.chapters]).toEqual(['א', ['א', 'ג']]);
    // A question with parts is tagged on its parts only, and takes its first part's tags.
    expect(q2?.missing ? null : [q2?.type, q2?.topic]).toEqual(['compute', 'a1']);
    expect(q3?.chapter).toBe('ב');
  });

  it('keeps the chapter a question names, in a course without topic chapters', () => {
    const [out] = examsWithChapters([
      exam([{ id: 'Q1', type: 'compute', topic: 'c1', chapter: 'ב', summary: 'x' }]),
    ]);
    expect(out?.questions[0]?.chapter).toBe('ב');
  });

  it('leaves the chapters to the topics, in a course whose topics name them', () => {
    for (const doc of COURSE_DOCS.filter((d) => d.topicChapter))
      for (const e of doc.exams)
        for (const q of e.questions)
          expect([e.code, q.id, q.chapter, q.missing ? undefined : q.chapters]).toEqual([
            e.code,
            q.id,
            undefined,
            undefined,
          ]);
  });
});
