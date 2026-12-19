// A course as it is stored in the database and sent to the site: one JSON document, written by
// the exam loader (paperfetch) and read back here, by the same rules on every end.

import {
  DataError,
  bool,
  dict,
  isRecord,
  list,
  num,
  oneOf,
  pair,
  shape,
  str,
  type Read,
} from './check.ts';
import type {
  Chapter,
  Course,
  ExamEntry,
  ExamFormat,
  ExamPart,
  ExamShape,
  Figure,
  FigureMark,
  FormatBadge,
  FormatChapter,
  QuestionEntry,
  QuestionType,
  Renamed,
  ShapePart,
  Subpart,
  Trap,
  Wording,
  WordedPart,
} from './courseTypes.ts';
import type { Lock } from './access.ts';

/** A course's address name, such as `infi2`. */
export const COURSE_ID = /^[a-z][a-z0-9_-]{0,31}$/;

/** The one way a question is named across the site: `<exam code>__<question id>`. */
export const questionKey = (exam: { code: string }, question: { id: string }): string =>
  `${exam.code}__${question.id}`;

/** A family's id is its address (`?family=<id>`): lowercase words joined by hyphens. */
export const FAMILY_ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export interface CourseDoc {
  /** Its address name. */
  id: string;
  /** Its place on the home page, the smallest first. */
  position: number;
  course: Course;
  chapters: Chapter[];
  /** Topic key → Hebrew name, in the syllabus's order. */
  topics: Record<string, string>;
  /** Topic key → chapter key, for a course whose chapters are parts of the syllabus. */
  topicChapter?: Record<string, string>;
  /** Topics outside the syllabus now. */
  excluded: string[];
  recentFromYear?: number;
  traps: Trap[];
  examFormat: ExamFormat;
  examFormats?: ExamFormat[];
  questionTypes: Record<string, QuestionType>;
  renamed?: Renamed;
  exams: ExamEntry[];
}

// ---------- The readers, one per type of `courseTypes.ts` ----------

const key = str({ max: 120, pattern: /^[\w\u0590-\u05FF.-]+$/ });
const text = str({ max: 20_000 });
const short = str({ max: 400 });
const year = num({ min: 1950, max: 2200, int: true });
const points = num({ min: 0, max: 1_000 });
const coord = num({ min: -10_000, max: 10_000 });
const yes: Read<true> = oneOf(true);

const course: Read<Course> = shape<Course>(
  { name: short, shortName: short, number: str({ max: 20, pattern: /^\d+$/ }), university: short },
  { teacher: short },
);
const chapter: Read<Chapter> = shape<Chapter>(
  { key, label: short, color: str({ max: 40, pattern: /^#[0-9a-fA-F]{3,8}$/ }) },
  {},
);
const trap: Read<Trap> = shape<Trap>(
  { id: str({ max: 80, pattern: FAMILY_ID }), t: text, n: text },
  { questions: list(str({ max: 200 }), { max: 500 }) },
);
const questionType: Read<QuestionType> = shape<QuestionType>(
  { label: short, kind: oneOf('proof', 'theorem', 'ts', 'calc', 'mixed') },
  {},
);
const formatChapter: Read<FormatChapter> = shape<FormatChapter>(
  { key, points, description: text },
  { label: short, warning: text },
);
const badge: Read<FormatBadge> = shape<FormatBadge>(
  { label: short, variant: oneOf('accent', 'neutral') },
  {},
);
const shapePart: Read<ShapePart> = shape<ShapePart>(
  {
    points,
    chapters: list(
      shape<{ chapter: string; questions: number }>(
        { chapter: key, questions: num({ min: 1, max: 100, int: true }) },
        {},
      ),
      { max: 50 },
    ),
  },
  {
    choose: num({ min: 1, max: 100, int: true }),
    types: list(key, { max: 50 }),
    form: oneOf('open', 'american', 'multi'),
    topics: list(key, { max: 200 }),
  },
);
const examShape: Read<ExamShape> = shape<ExamShape>(
  { hours: num({ min: 0, max: 24 }), parts: list(shapePart, { min: 1, max: 20 }) },
  {},
);
const semester = oneOf('winter', 'spring', 'summer', 'annual');
const examFormat: Read<ExamFormat> = shape<ExamFormat>(
  {
    chapters: list(formatChapter, { max: 50 }),
    badges: list(badge, { max: 20 }),
    shape: examShape,
  },
  {
    latestSession: short,
    latestDate: short,
    lecturer: short,
    lecturerMatch: short,
    fromYear: year,
    semester,
    summary: text,
  },
);
const renamedMap = dict(str({ max: 200 }), { max: 5_000, key: /^\S(?:.{0,198}\S)?$/u });
const renamed: Read<Renamed> = shape<Renamed>(
  {},
  {
    exams: renamedMap,
    questions: renamedMap,
    topics: renamedMap,
    types: renamedMap,
    typeFormats: renamedMap,
  },
);

const mark: Read<FigureMark> = (value, path) => {
  const kind = isRecord(value) ? value.kind : undefined;
  if (kind === 'node')
    return shape<Extract<FigureMark, { kind: 'node' }>>(
      { kind: oneOf('node'), id: key, at: pair(coord) },
      { label: short, dot: yes },
    )(value, path);
  if (kind === 'edge')
    return shape<Extract<FigureMark, { kind: 'edge' }>>(
      { kind: oneOf('edge'), from: key, to: key },
      { dashed: yes, arrow: yes, bend: coord },
    )(value, path);
  if (kind === 'line')
    return shape<Extract<FigureMark, { kind: 'line' }>>(
      { kind: oneOf('line'), points: list(pair(coord), { min: 2, max: 500 }) },
      { dashed: yes },
    )(value, path);
  if (kind === 'text')
    return shape<Extract<FigureMark, { kind: 'text' }>>(
      { kind: oneOf('text'), at: pair(coord), text: short },
      {},
    )(value, path);
  throw new DataError(path, 'not a figure mark');
};
const figure: Read<Figure> = shape<Figure>(
  {
    width: num({ min: 1, max: 10_000 }),
    height: num({ min: 1, max: 10_000 }),
    label: text,
    marks: list(mark, { max: 2_000 }),
  },
  {},
);
const wordedPart: Read<WordedPart> = shape<WordedPart>({ id: key, text }, {});
const wording: Read<Wording> = shape<Wording>(
  {},
  { text, parts: list(wordedPart, { max: 50 }), figure },
);
const subpart: Read<Subpart> = shape<Subpart>(
  { id: key, type: key, topic: key },
  { points, summary: text, cancelled: yes },
);

type FullEntry = Exclude<QuestionEntry, { missing: true }>;
const fullFields = {
  id: key,
  number: num({ min: 0, max: 1_000, int: true }),
  chapter: key,
  chapters: list(key, { max: 20 }),
  closed: oneOf('american', 'multi'),
  topics: list(key, { max: 50 }),
  points,
  summary: text,
  wording,
  answer: text,
  check: text,
  missing: oneOf(false),
};

const question: Read<QuestionEntry> = (value, path) => {
  if (isRecord(value) && value.missing === true)
    return shape<Extract<QuestionEntry, { missing: true }>>(
      { id: key, missing: oneOf(true) },
      {
        number: fullFields.number,
        points,
        chapter: key,
        type: key,
        topic: key,
      },
    )(value, path);
  const { id, summary, ...rest } = fullFields;
  // A question with parts carries its tags on the parts; one without, on itself.
  if (isRecord(value) && value.subparts !== undefined) {
    const read = shape<Extract<FullEntry, { subparts: [Subpart, ...Subpart[]] }>>(
      {
        id,
        summary,
        subparts: (v, p) => {
          const parts = list(subpart, { min: 1, max: 50 })(v, p);
          const [first, ...more] = parts;
          if (!first) throw new DataError(p, 'no parts');
          return [first, ...more];
        },
      },
      rest,
    );
    return read(value, path);
  }
  return shape<Extract<FullEntry, { type: string }>>({ id, summary, type: key, topic: key }, rest)(
    value,
    path,
  );
};

const examPart: Read<ExamPart> = shape<ExamPart>(
  { name: short },
  {
    points,
    choose: num({ min: 1, max: 100, int: true }),
    from: list(key, { max: 100 }),
    mandatory: list(key, { max: 100 }),
    note: text,
  },
);
const exam: Read<ExamEntry> = shape<ExamEntry>(
  {
    code: str({ max: 60, pattern: /^[\w\u0590-\u05FF]+$/ }),
    year,
    moed: oneOf('א', 'ב', 'ג', 'מיוחד'),
    questions: list(question, { min: 1, max: 100 }),
  },
  {
    semester,
    date: str({ max: 8, pattern: /^(\d{2}\.\d{2}\.\d{2})?$/ }),
    lecturers: list(short, { max: 20 }),
    duration_hours: num({ min: 0, max: 24 }),
    total_points: points,
    source: str({ max: 60, pattern: /^\d+_\d{4}_[1-3]_[1-3]_\d{1,2}$/ }),
    verified: bool,
    chapter_structure: text,
    parts: list(examPart, { max: 20 }),
  },
);

const readDoc: Read<CourseDoc> = shape<CourseDoc>(
  {
    id: str({ max: 32, pattern: COURSE_ID }),
    position: num({ min: 0, max: 10_000, int: true }),
    course,
    chapters: list(chapter, { min: 1, max: 50 }),
    topics: dict(short),
    excluded: list(key, { max: 500 }),
    traps: list(trap, { max: 1_000 }),
    examFormat,
    questionTypes: dict(questionType, { max: 100 }),
    exams: list(exam, { max: 1_000 }),
  },
  {
    topicChapter: dict(key),
    recentFromYear: year,
    examFormats: list(examFormat, { max: 50 }),
    renamed,
  },
);

/**
 * The references inside a course: every topic, type and chapter a question names is declared,
 * codes and ids are unique, parts and families name real questions. Returns what is wrong.
 */
export function courseProblems(doc: CourseDoc): string[] {
  const problems: string[] = [];
  const topics = new Set(Object.keys(doc.topics));
  const types = new Set(Object.keys(doc.questionTypes));
  const chapters = new Set(doc.chapters.map((c) => c.key));
  const need = (ok: boolean, what: string) => {
    if (!ok) problems.push(what);
  };
  const unique = (values: string[], what: string) =>
    need(new Set(values).size === values.length, `${what}: not unique`);

  unique(
    doc.chapters.map((c) => c.key),
    'chapter keys',
  );
  unique(
    doc.exams.map((e) => e.code),
    'exam codes',
  );
  unique(
    doc.traps.map((t) => t.id),
    'trap ids',
  );
  for (const t of doc.excluded) need(topics.has(t), `excluded topic ${t}`);
  if (doc.topicChapter) {
    for (const t of topics) need(t in doc.topicChapter, `topic ${t} has no chapter`);
    for (const [t, c] of Object.entries(doc.topicChapter)) {
      need(topics.has(t), `chapter of unknown topic ${t}`);
      need(chapters.has(c), `topic ${t}: unknown chapter ${c}`);
    }
  }
  for (const format of [doc.examFormat, ...(doc.examFormats ?? [])])
    for (const part of format.shape.parts)
      for (const c of part.chapters) need(chapters.has(c.chapter), `format: chapter ${c.chapter}`);

  const keys = new Set<string>();
  for (const exam of doc.exams) {
    unique(
      exam.questions.map((q) => q.id),
      `${exam.code} question ids`,
    );
    const ids = new Set(exam.questions.map((q) => q.id));
    for (const part of exam.parts ?? [])
      for (const ref of [...(part.from ?? []), ...(part.mandatory ?? [])])
        need(ids.has(ref), `${exam.code} part ${part.name}: no question ${ref}`);
    for (const q of exam.questions) {
      const where = `${exam.code}/${q.id}`;
      if (!q.missing) keys.add(`${exam.code}__${q.id}`);
      const named = [q.topic, ...(q.topics ?? []), ...(q.subparts ?? []).map((s) => s.topic)];
      for (const t of named) if (t !== undefined) need(topics.has(t), `${where}: topic ${t}`);
      const typed = [q.type, ...(q.subparts ?? []).map((s) => s.type)];
      for (const t of typed) if (t !== undefined) need(types.has(t), `${where}: type ${t}`);
      for (const c of [q.chapter, ...(q.chapters ?? [])])
        if (c !== undefined) need(chapters.has(c), `${where}: chapter ${c}`);
      if (doc.topicChapter && !q.missing)
        need(q.chapter === undefined, `${where}: names a chapter`);
    }
  }
  for (const t of doc.traps)
    for (const q of t.questions ?? []) need(keys.has(q), `trap ${t.id}: no question ${q}`);
  return problems;
}

/** Reads a course document: its shape, then its references. Throws a `DataError` on the first fault. */
export function parseCourseDoc(value: unknown): CourseDoc {
  const doc = readDoc(value, '');
  const [problem] = courseProblems(doc);
  if (problem !== undefined) throw new DataError(doc.id, problem);
  return doc;
}

/** The document as students get it: without the answers and the notes for whoever enters exams. */
export function publicDoc(doc: CourseDoc): CourseDoc {
  return {
    ...doc,
    exams: doc.exams.map((e) => ({
      ...e,
      questions: e.questions.map((q) => {
        if (q.missing) return q;
        const shown = { ...q };
        delete shown.answer;
        delete shown.check;
        return shown;
      }),
    })),
  };
}

/** The course without the papers' own wording: what a caller not allowed it gets. */
export function withoutWording(doc: CourseDoc): CourseDoc {
  return {
    ...doc,
    exams: doc.exams.map((e) => ({
      ...e,
      questions: e.questions.map((q) => {
        if (q.missing || q.wording === undefined) return q;
        const shown = { ...q };
        delete shown.wording;
        return shown;
      }),
    })),
  };
}

/** Whether any question of the course has the paper's own wording. */
export const hasWording = (doc: CourseDoc): boolean =>
  doc.exams.some((e) => e.questions.some((q) => !q.missing && q.wording !== undefined));

/** What the home page and the course menu show of a course, without loading all of it. */
export interface CourseSummary {
  id: string;
  course: Course;
  /** Its first chapter's colour, the course's own. */
  color: string;
  exams: number;
  questions: number;
  /** Its first and last exam years; absent with no exams. */
  years?: [number, number];
  lock?: undefined;
}

/**
 * A course the caller may not open, as the list shows it: its name and colour, and why it is
 * locked; nothing of its content, not even its counts (issue #26).
 */
export interface LockedCourse {
  id: string;
  course: Course;
  color: string;
  lock: Lock;
}

/** An entry of the course list: open, or locked. */
export type CourseListing = CourseSummary | LockedCourse;

export function courseSummary(doc: CourseDoc): CourseSummary {
  const years = doc.exams.map((e) => e.year);
  return {
    id: doc.id,
    course: doc.course,
    color: doc.chapters[0]?.color ?? '',
    exams: doc.exams.length,
    questions: doc.exams.reduce((n, e) => n + e.questions.length, 0),
    ...(years.length ? { years: [Math.min(...years), Math.max(...years)] } : {}),
  };
}

/**
 * Every key a report may name in a course: each question's (`<code>__<id>`), and the old key
 * of a question of a renamed exam, which a page opened before the rename still sends.
 */
export function reportableKeys(doc: CourseDoc): string[] {
  const keys = doc.exams.flatMap((e) => e.questions.map((q) => questionKey(e, q)));
  const was = new Map(Object.entries(doc.renamed?.exams ?? {}).map(([old, now]) => [now, old]));
  const old = keys.flatMap((k) => {
    const [code = '', id = ''] = k.split('__');
    const before = was.get(code);
    return before === undefined ? [] : [`${before}__${id}`];
  });
  return [...new Set([...keys, ...old])];
}

const summary: Read<CourseSummary> = shape<CourseSummary>(
  {
    id: str({ max: 32, pattern: COURSE_ID }),
    course,
    color: str({ max: 40, pattern: /^(#[0-9a-fA-F]{3,8})?$/ }),
    exams: num({ min: 0, max: 100_000, int: true }),
    questions: num({ min: 0, max: 1_000_000, int: true }),
  },
  { years: (v, p) => [...pair(year)(v, p)] },
);

const locked: Read<LockedCourse> = shape<LockedCourse>(
  {
    id: str({ max: 32, pattern: COURSE_ID }),
    course,
    color: str({ max: 40, pattern: /^(#[0-9a-fA-F]{3,8})?$/ }),
    lock: oneOf('sign-in', 'grant'),
  },
  {},
);

const listing: Read<CourseListing> = (value, path) =>
  isRecord(value) && 'lock' in value ? locked(value, path) : summary(value, path);

/** Reads the course list the server sends (`GET /courses`). Throws a `DataError` on a fault. */
export const parseCourseList: (value: unknown) => CourseListing[] = (value) =>
  list(listing, { max: 500 })(value, '');
