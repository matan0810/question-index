import { describe, expect, it } from 'vitest';
import { COURSE_REGISTRY } from '../../courses';
import type { Exam, ExamFormat } from '../../courses/types';
import {
  COURSE_FORMAT,
  type CourseVocab,
  type OwnFormat,
  type OwnText,
  cleanName,
  formatKey,
  latestKey,
  lecturerOptions,
  liveChoice,
  newPart,
  ownExamFormat,
  parseFormatChoice,
  parseOwnFormat,
  partFilter,
  resolveFormat,
  spread,
} from '../formatChoice';
import { examsOf } from '../examFormat';
import { chapterSupply } from '../simulation';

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
const last2022: ExamFormat = {
  ...fallback,
  lecturerMatch: 'לסט',
  lecturer: 'פרופ׳ לסט',
  fromYear: 2022,
  summary: 'L22',
};
const godin: ExamFormat = {
  ...fallback,
  lecturerMatch: 'גודין',
  lecturer: 'ד"ר גודין',
  fromYear: 2023,
  summary: '5 open',
};
const formats = [last2018, last2022, godin];
const exams = [
  exam('old', { year: 2024, lecturers: ['ד"ר איב גודין'] }),
  exam('new', { year: 2025, lecturers: ["פרופ' י. לסט"] }),
];
const vocab: CourseVocab = {
  chapters: ['א', 'ב', 'ג'],
  types: ['proof', 'calc'],
  topics: ['t1', 't2'],
};
const own: OwnFormat = {
  name: 'ד"ר כהן',
  hours: 3,
  parts: [newPart(100, 6)],
  material: 'unknown',
};
const text: OwnText = {
  row: (_, i, only) => ({ label: only ? 'המבחן' : `חלק ${i + 1}`, description: 'd' }),
  badges: () => [],
};
const even = () => new Map([['א', 1]]);
const ownFormat = (o: OwnFormat) => ownExamFormat(o, ['א'], even, text);

describe('parseOwnFormat', () => {
  it('keeps an exam within the limits, with what each part asks', () => {
    expect(parseOwnFormat(own, vocab)).toEqual(own);
    const exact: OwnFormat = {
      name: '',
      hours: 2.5,
      material: 'none',
      parts: [
        { ...newPart(26, 2), answer: 1, chapters: ['ג'], types: ['proof'], topics: ['t1'] },
        { ...newPart(50, 10), form: 'choice' },
      ],
    };
    expect(parseOwnFormat(exact, vocab)).toEqual(exact);
  });

  it('refuses a number out of bounds, a name not of the course, or too many questions', () => {
    const part = newPart(100, 5);
    for (const bad of [
      { ...own, hours: 0.5 },
      { ...own, hours: 2.25 },
      { ...own, parts: [] },
      { ...own, parts: Array.from({ length: 6 }, () => part) },
      { ...own, parts: [{ ...part, questions: 0 }] },
      { ...own, parts: [{ ...part, questions: 21 }] },
      { ...own, parts: [{ ...part, answer: 6 }] },
      { ...own, parts: [{ ...part, points: 0 }] },
      { ...own, parts: [{ ...part, points: 201 }] },
      { ...own, parts: [{ ...part, chapters: ['ד'] }] },
      { ...own, parts: [{ ...part, types: ['x'] }] },
      { ...own, parts: [{ ...part, topics: [3] }] },
      { ...own, parts: [{ ...part, form: 'both' }] },
      { ...own, parts: [newPart(50, 20), newPart(50, 20), newPart(1, 1)] },
      { ...own, name: 3 },
      null,
      'x',
    ]) {
      expect(parseOwnFormat(bad, vocab)).toBeUndefined();
    }
  });

  it('reads the material from a closed list; one saved before it was asked is not said', () => {
    expect(parseOwnFormat({ ...own, material: 'allowed' }, vocab)?.material).toBe('allowed');
    const older: Record<string, unknown> = { ...own };
    delete older.material;
    expect(parseOwnFormat(older, vocab)?.material).toBe('unknown');
    expect(parseOwnFormat({ ...own, material: 'books' }, vocab)?.material).toBe('unknown');
  });

  it('cleans and caps the name, and keeps each chosen name once', () => {
    expect(parseOwnFormat({ ...own, name: ' a\u202e\n b ' }, vocab)?.name).toBe('a b');
    expect(cleanName('א'.repeat(60))).toHaveLength(40);
    const twice = { ...own, parts: [{ ...newPart(100, 5), chapters: ['א', 'א'] }] };
    expect(parseOwnFormat(twice, vocab)?.parts[0]?.chapters).toEqual(['א']);
  });
});

describe('parseFormatChoice', () => {
  it('keeps a format the course knows, or an own exam', () => {
    expect(parseFormatChoice({ asOf: 'new', lecturer: 'לסט@2022' }, ['לסט@2022'], vocab)).toEqual({
      asOf: 'new',
      lecturer: 'לסט@2022',
    });
    expect(parseFormatChoice({ asOf: 'new', own }, [], vocab)).toEqual({ asOf: 'new', own });
  });

  it('drops an unknown format, a missing date of the choice or a bad own exam', () => {
    expect(parseFormatChoice({ asOf: 'new', lecturer: 'x' }, ['לסט@2022'], vocab)).toBeUndefined();
    expect(parseFormatChoice({ lecturer: 'לסט@2022' }, ['לסט@2022'], vocab)).toBeUndefined();
    const long = { asOf: 'x'.repeat(41), lecturer: 'לסט@2022' };
    expect(parseFormatChoice(long, ['לסט@2022'], vocab)).toBeUndefined();
    expect(
      parseFormatChoice({ asOf: 'new', own: { ...own, hours: 9 } }, [], vocab),
    ).toBeUndefined();
  });
});

describe('lecturerOptions', () => {
  it("lists the course's default, then every format, the newest first, one lecturer twice", () => {
    expect(lecturerOptions(formats, fallback).map((o) => [o.key, o.name, o.summary])).toEqual([
      [COURSE_FORMAT, '', fallback.summary ?? ''],
      ['גודין@2023', 'ד"ר גודין', '5 open'],
      ['לסט@2022', 'פרופ׳ לסט', 'L22'],
      ['לסט@2018', '', 'L18'],
    ]);
  });

  it("offers the course's one format when it has no others", () => {
    expect(lecturerOptions(undefined, fallback).map((o) => o.key)).toEqual([COURSE_FORMAT]);
    expect(formatKey(fallback)).toBe(COURSE_FORMAT);
  });

  it('names every format of every course, with its exam in a line, under its own key', () => {
    for (const course of Object.values(COURSE_REGISTRY)) {
      if (!course.EXAM_FORMATS) continue;
      const options = lecturerOptions(course.EXAM_FORMATS, course.EXAM_FORMAT);
      expect(new Set(options.map((o) => o.key)).size).toBe(options.length);
      for (const o of options) {
        // The course's own default is named by the hook ("המבנה הרגיל").
        if (o.key !== COURSE_FORMAT) expect(o.name, course.id).not.toBe('');
        expect(o.summary, `${course.id} ${o.name}`).not.toBe('');
      }
    }
  });

  it('lists a lecturer only where at least two of their papers keep the format', () => {
    for (const [id, course] of Object.entries(COURSE_REGISTRY)) {
      for (const f of course.EXAM_FORMATS ?? []) {
        expect(
          examsOf(f, course.EXAM_FORMATS ?? [], course.EXAMS).length,
          `${id} ${f.lecturer}`,
        ).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("gives Gurevich's 2026 winter exams the course's default, his spring ones his", () => {
    const a2 = COURSE_REGISTRY.algebra2;
    expect(a2).toBeDefined();
    if (!a2) return;
    expect(latestKey(a2.EXAM_FORMAT, a2.EXAM_FORMATS, a2.EXAMS)).toBe(COURSE_FORMAT);
    const spring = a2.EXAM_FORMATS?.find((f) => f.semester === 'spring');
    expect(spring && examsOf(spring, a2.EXAM_FORMATS ?? [], a2.EXAMS).map((e) => e.code)).toEqual([
      '2024s_ב_I',
      '2025s_א_I',
      '2025s_ב_I',
    ]);
  });

  it('finds the lecturer of the latest exam in every course with formats', () => {
    for (const course of Object.values(COURSE_REGISTRY)) {
      if (!course.EXAM_FORMATS) continue;
      expect(
        latestKey(course.EXAM_FORMAT, course.EXAM_FORMATS, course.EXAMS),
        course.id,
      ).toBeTruthy();
    }
  });
});

describe('spread', () => {
  it('splits a whole number by weight, the largest remainders first', () => {
    expect(spread(5, [10, 10, 10, 10])).toEqual([2, 1, 1, 1]);
    expect(spread(6, [1, 0, 2])).toEqual([2, 0, 4]);
    expect(spread(3, [0, 0])).toEqual([0, 0]);
    expect(spread(20, [1, 1, 1]).reduce((a, b) => a + b, 0)).toBe(20);
  });
});

describe('ownExamFormat', () => {
  it('spreads one part over the chapters as the exams ask them', () => {
    const supply = () =>
      new Map([
        ['א', 3],
        ['ב', 0],
        ['ג', 2],
      ]);
    const format = ownExamFormat(
      { ...own, parts: [{ ...newPart(100, 6), answer: 5 }] },
      ['א', 'ב', 'ג'],
      supply,
      text,
    );
    expect(format.shape.parts).toEqual([
      {
        choose: 5,
        points: 100,
        chapters: [
          { chapter: 'א', questions: 4 },
          { chapter: 'ג', questions: 2 },
        ],
      },
    ]);
    expect(format.chapters).toEqual([
      { key: 'own-0', points: 100, label: 'המבחן', description: 'd' },
    ]);
  });

  it('builds a paper of parts, each asking its own chapters, types, form and topics', () => {
    const proofs = { ...newPart(26, 2), answer: 1, chapters: ['ג'], types: ['proof'] };
    const choice = { ...newPart(50, 10), form: 'choice' as const, topics: ['t2'] };
    const format = ownExamFormat({ ...own, parts: [proofs, choice] }, ['א', 'ב', 'ג'], even, text);
    const [first, second] = format.shape.parts;
    expect(first).toEqual({
      choose: 1,
      points: 26,
      types: ['proof'],
      chapters: [{ chapter: 'ג', questions: 2 }],
    });
    // Where no past question fits, the part keeps its size, spread evenly.
    expect(second?.chapters.reduce((n, c) => n + c.questions, 0)).toBe(10);
    expect(second).toMatchObject({ points: 50, multipleChoice: true, topics: ['t2'] });
    expect(format.chapters.map((c) => c.label)).toEqual(['חלק 1', 'חלק 2']);
  });

  it('asks nothing of a part that names nothing', () => {
    expect(partFilter(newPart(10))).toEqual({});
    expect(partFilter({ ...newPart(10), form: 'open' })).toEqual({ multipleChoice: false });
  });

  it('fits the real chapters and questions of Calculus 2', () => {
    const infi2 = COURSE_REGISTRY.infi2;
    if (!infi2) throw new Error('no Calculus 2');
    const keys = infi2.CHAPTERS.map((c) => c.key);
    const supply = (filter: Parameters<typeof chapterSupply>[2]) =>
      chapterSupply(infi2.EXAMS, new Set(), filter);
    const proofs = { ...newPart(26, 2), answer: 1, types: ['proof_theorem'], chapters: ['ג', 'ד'] };
    const format = ownExamFormat({ ...own, parts: [proofs] }, keys, supply, text);
    const chapters = format.shape.parts[0]?.chapters ?? [];
    expect(chapters.map((c) => c.chapter).every((k) => ['ג', 'ד'].includes(k))).toBe(true);
    expect(chapters.reduce((n, c) => n + c.questions, 0)).toBe(2);
    expect(supply({ types: ['proof_theorem'] }).get('ג')).toBeGreaterThan(0);
  });
});

describe('resolveFormat', () => {
  it("takes the latest exam's lecturer's format until the student chooses", () => {
    expect(resolveFormat(fallback, formats, exams, undefined, ownFormat)).toEqual({
      format: last2022,
      source: 'latest',
    });
    expect(latestKey(fallback, formats, exams)).toBe('לסט@2022');
    // A lecturer with no format: the course's default, offered first.
    expect(latestKey(fallback, formats, [exam('x', { lecturers: ['ד"ר כהן'] })])).toBe(
      COURSE_FORMAT,
    );
    expect(latestKey(fallback, undefined, exams)).toBe(COURSE_FORMAT);
  });

  it('takes the format the student chose, or their own exam', () => {
    const chose = { asOf: 'new', lecturer: 'גודין@2023' };
    expect(resolveFormat(fallback, formats, exams, chose, ownFormat)).toEqual({
      format: godin,
      source: 'lecturer',
    });
    const mine = resolveFormat(fallback, formats, exams, { asOf: 'new', own }, ownFormat);
    expect(mine.source).toBe('own');
    expect(mine.format.shape.parts[0]?.chapters).toEqual([{ chapter: 'א', questions: 6 }]);
  });

  it('forgets a choice made before the latest exam was added', () => {
    const before = { asOf: 'old', lecturer: 'גודין@2023' };
    expect(liveChoice(before, exams)).toBeUndefined();
    expect(resolveFormat(fallback, formats, exams, before, ownFormat).source).toBe('latest');
  });
});
