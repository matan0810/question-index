// Data-integrity checks for the question banks in src/courses/*.
// These guard the exam data itself (not the UI): every question must point at
// a topic/type/chapter the course actually declares, ids must be unique inside
// an exam, andevery part must reference questions that exist.
import { describe, it, expect } from 'vitest';
import { COURSE_LIST } from '../index';
import { familyMembers, questionKey } from '../../utils/families';

describe.each(COURSE_LIST.map((c) => [c.id, c]))('course %s', (_id, course) => {
  const { EXAMS, TOPIC_HE, QUESTION_TYPES, CHAPTERS, TRAPS } = course;
  const topics = new Set(Object.keys(TOPIC_HE));
  const types = new Set(Object.keys(QUESTION_TYPES));
  const chapters = new Set(CHAPTERS.map((c) => c.key));

  // Questions flagged `missing: true` are placeholders for text that is absent
  // from the source scan — they carry only id/number/points.
  const allQuestions = EXAMS.flatMap((exam) =>
    exam.questions.filter((q) => !q.missing).map((q) => [`${exam.code}/${q.id}`, q] as const),
  );

  it('has a unique code per exam', () => {
    const codes = EXAMS.map((e) => e.code);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it('has unique question ids within each exam', () => {
    for (const exam of EXAMS) {
      const ids = exam.questions.map((q) => q.id);
      expect(new Set(ids).size, `duplicate id in ${exam.code}`).toBe(ids.length);
    }
  });

  it.each(allQuestions)('%s uses a declared topic', (_key, q) => {
    expect(topics).toContain(q.topic);
    for (const t of q.topics ?? []) expect(topics).toContain(t);
    for (const sub of q.subparts ?? []) {
      if (sub.topic) expect(topics).toContain(sub.topic);
    }
  });

  it.each(allQuestions)('%s uses a declared question type', (_key, q) => {
    expect(types).toContain(q.type);
    for (const sub of q.subparts ?? []) {
      if (sub.type) expect(types).toContain(sub.type);
    }
  });

  it.each(allQuestions)('%s uses a declared chapter', (_key, q) => {
    expect(chapters).toContain(q.chapter);
    for (const c of q.chapters ?? []) expect(chapters).toContain(c);
  });

  it('only references existing questions from exam parts', () => {
    for (const exam of EXAMS) {
      const ids = new Set(exam.questions.map((q) => q.id));
      for (const part of exam.parts ?? []) {
        for (const ref of part.from ?? []) {
          expect(ids, `${exam.code} part "${part.name}"`).toContain(ref);
        }
        for (const ref of part.mandatory ?? []) {
          expect(ids, `${exam.code} part "${part.name}"`).toContain(ref);
        }
      }
    }
  });

  // Families of recurring questions are curated by hand (scripts/families.ts only suggests).
  it('gives every trap a unique, address-safe id', () => {
    const ids = TRAPS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  const keys = new Set(
    EXAMS.flatMap((exam) =>
      exam.questions.filter((q) => !q.missing).map((q) => questionKey(exam, q)),
    ),
  );
  it.each(TRAPS.filter((t) => t.questions).map((t) => [t.id, t] as const))(
    'family %s lists real questions, each once, from at least three exams',
    (_id, trap) => {
      const listed = trap.questions ?? [];
      for (const key of listed) expect(keys, `unknown question ${key}`).toContain(key);
      expect(new Set(listed).size).toBe(listed.length);
      expect(
        new Set(familyMembers(trap, EXAMS).map((m) => m.exam.code)).size,
      ).toBeGreaterThanOrEqual(3);
    },
  );
});
