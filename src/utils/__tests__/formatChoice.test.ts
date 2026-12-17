import { describe, expect, it } from 'vitest';
import type { Exam, ExamFormat } from '../../courses/types';
import { COURSE_REGISTRY } from '../../courses';
import {
  type OwnFormat,
  cleanName,
  lecturerOptions,
  liveChoice,
  ownExamFormat,
  parseFormatChoice,
  parseOwnFormat,
  resolveFormat,
  spread,
  unknownLecturer,
} from '../formatChoice';
import { chapterSupply } from '../simulation';

const infi2 = COURSE_REGISTRY.infi2;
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
const own: OwnFormat = { name: 'ד"ר כהן', questions: 6, answer: 5, hours: 3 };
const text = { row: 'row', rowLabel: 'המבחן', perQuestion: '20' };
const ownFormat = (o: OwnFormat) => ownExamFormat(o, new Map([['א', 1]]), text);

describe('parseOwnFormat', () => {
  it('keeps an exam within the limits', () => {
    expect(parseOwnFormat(own)).toEqual(own);
    expect(parseOwnFormat({ ...own, hours: 2.5 })).toEqual({ ...own, hours: 2.5 });
  });

  it('refuses a number out of bounds, a fraction or a wrong type', () => {
    for (const bad of [
      { ...own, questions: 0 },
      { ...own, questions: 21 },
      { ...own, questions: 5.5 },
      { ...own, answer: 7 },
      { ...own, answer: 0 },
      { ...own, hours: 0.5 },
      { ...own, hours: 6.5 },
      { ...own, hours: 2.25 },
      { ...own, name: 3 },
      { ...own, questions: '6' },
      null,
      [],
      'x',
    ]) {
      expect(parseOwnFormat(bad)).toBeUndefined();
    }
  });

  it('cleans and caps the name', () => {
    expect(parseOwnFormat({ ...own, name: ' a\u202e\n b ' })?.name).toBe('a b');
    expect(cleanName('א'.repeat(60))).toHaveLength(40);
  });
});

describe('parseFormatChoice', () => {
  it('keeps a lecturer the course knows, or an own exam', () => {
    expect(parseFormatChoice({ asOf: 'new', lecturer: 'לסט' }, ['לסט'])).toEqual({
      asOf: 'new',
      lecturer: 'לסט',
    });
    expect(parseFormatChoice({ asOf: 'new', own }, ['לסט'])).toEqual({ asOf: 'new', own });
  });

  it('drops an unknown lecturer, a missing date of the choice or a bad own exam', () => {
    expect(parseFormatChoice({ asOf: 'new', lecturer: 'מישהו' }, ['לסט'])).toBeUndefined();
    expect(parseFormatChoice({ lecturer: 'לסט' }, ['לסט'])).toBeUndefined();
    expect(parseFormatChoice({ asOf: 'x'.repeat(41), lecturer: 'לסט' }, ['לסט'])).toBeUndefined();
    expect(parseFormatChoice({ asOf: 'new', own: { ...own, answer: 9 } }, [])).toBeUndefined();
    expect(parseFormatChoice('לסט', ['לסט'])).toBeUndefined();
  });
});

describe('lecturerOptions', () => {
  it('lists each lecturer once, by their newest format, the newest first', () => {
    expect(lecturerOptions(formats).map((o) => [o.key, o.name, o.summary])).toEqual([
      ['גודין', 'ד"ר גודין', '5 open'],
      ['לסט', 'פרופ׳ לסט', 'L22'],
    ]);
    expect(lecturerOptions(undefined)).toEqual([]);
  });

  it('names every lecturer of Calculus 2, with their exam in a line', () => {
    const options = lecturerOptions(infi2?.EXAM_FORMATS);
    expect(options.length).toBeGreaterThan(1);
    for (const o of options) {
      expect(o.name).not.toBe(o.key);
      expect(o.summary).not.toBe('');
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
  it('asks as many questions as the student said, over the chapters the exams ask', () => {
    const format = ownExamFormat(
      own,
      new Map([
        ['א', 3],
        ['ב', 0],
        ['ג', 2],
      ]),
      text,
    );
    const [part] = format.shape.parts;
    expect(format.shape.hours).toBe(3);
    expect(part?.choose).toBe(5);
    expect(part?.points).toBe(100);
    expect(part?.chapters).toEqual([
      { chapter: 'א', questions: 4 },
      { chapter: 'ג', questions: 2 },
    ]);
    expect(format.chapters).toEqual([
      { key: 'own', label: 'המבחן', points: 100, description: 'row' },
    ]);
  });

  it('answers every question when the student answers all of them', () => {
    const format = ownExamFormat({ ...own, answer: 6 }, new Map([['א', 1]]), text);
    expect(format.shape.parts[0]?.choose).toBeUndefined();
  });

  it('fits the real chapters of Calculus 2', () => {
    const format = ownExamFormat(own, chapterSupply(infi2?.EXAMS ?? [], new Set()), text);
    const asked = format.shape.parts[0]?.chapters.reduce((n, c) => n + c.questions, 0);
    expect(asked).toBe(6);
  });
});

describe('resolveFormat', () => {
  it("takes the latest exam's lecturer's format until the student chooses", () => {
    expect(resolveFormat(fallback, formats, exams, undefined, ownFormat)).toEqual({
      format: last2022,
      source: 'latest',
    });
  });

  it('takes the lecturer the student chose, or their own exam', () => {
    const chose = resolveFormat(
      fallback,
      formats,
      exams,
      { asOf: 'new', lecturer: 'גודין' },
      ownFormat,
    );
    expect(chose).toEqual({ format: godin, source: 'lecturer' });
    const mine = resolveFormat(fallback, formats, exams, { asOf: 'new', own }, ownFormat);
    expect(mine.source).toBe('own');
    expect(mine.format.shape.parts[0]?.choose).toBe(5);
  });

  it('forgets a choice made before the latest exam was added', () => {
    const before = { asOf: 'old', lecturer: 'גודין' };
    expect(liveChoice(before, exams)).toBeUndefined();
    expect(resolveFormat(fallback, formats, exams, before, ownFormat).source).toBe('latest');
  });
});

describe('unknownLecturer', () => {
  it("names the latest exam's lecturer when the course has no format of theirs", () => {
    expect(unknownLecturer(formats, exams)).toBe('');
    expect(unknownLecturer(formats, [exam('x', { lecturers: ['ד"ר כהן'] })])).toBe('ד"ר כהן');
    expect(unknownLecturer(undefined, [exam('x', { lecturers: ['ד"ר כהן'] })])).toBe('');
  });
});
