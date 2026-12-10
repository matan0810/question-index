/**
 * What `npm run scaffold:course` writes for a new course: the spec it reads, checked, and
 * the source of the course's three modules and of its lines in the registry. Pure, so the
 * test can build a course from a spec and check it like a real one.
 */
import type {
  Chapter,
  Course,
  ExamFormat,
  FormatBadge,
  ExamShape,
  FormatChapter,
  QuestionKind,
  QuestionType,
  Trap,
} from '../src/courses/types.ts';
import { FAMILY_ID } from '../src/utils/keys.ts';

export interface CourseSpec {
  id: string;
  course: Course;
  chapters: Chapter[];
  /** Topic key → its name, in syllabus order. */
  topics: Record<string, string>;
  excludedTopics: string[];
  /** CourseData.RECENT_FROM_YEAR, when the course says where its present form starts. */
  recentFromYear?: number;
  traps: Trap[];
  questionTypes: Record<string, QuestionType>;
  examFormat: ExamFormat;
}

export class SpecError extends Error {}

type Json = Record<string, unknown>;

const isRecord = (v: unknown): v is Json =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

function record(v: unknown, path: string): Json {
  if (!isRecord(v)) throw new SpecError(`${path} must be an object`);
  return v;
}

function list(v: unknown, path: string): unknown[] {
  if (v === undefined) return [];
  if (!Array.isArray(v)) throw new SpecError(`${path} must be a list`);
  return v;
}

function text(v: unknown, path: string, fallback?: string): string {
  if (v === undefined && fallback !== undefined) return fallback;
  if (typeof v !== 'string' || v.trim() === '') throw new SpecError(`${path} must be a text`);
  return v;
}

function texts(v: unknown, path: string): Record<string, string> {
  if (v === undefined) return {};
  return Object.fromEntries(
    Object.entries(record(v, path)).map(([k, t]) => [k, text(t, `${path}.${k}`)]),
  );
}

const KINDS: readonly QuestionKind[] = ['proof', 'theorem', 'ts', 'calc', 'mixed'];
const isKind = (v: unknown): v is QuestionKind => KINDS.some((k) => k === v);

const DEFAULT_TYPES: Record<string, QuestionType> = {
  proof_theorem: { label: 'הוכחת משפט', kind: 'theorem' },
  proof_short: { label: 'הוכחה', kind: 'proof' },
  compute: { label: 'חישוב', kind: 'calc' },
  true_false: { label: 'אמת/שקר', kind: 'ts' },
  counterexample: { label: 'הוכח/הפרך', kind: 'ts' },
};

function questionTypes(v: unknown): Record<string, QuestionType> {
  if (v === undefined) return DEFAULT_TYPES;
  return Object.fromEntries(
    Object.entries(record(v, 'questionTypes')).map(([k, raw]) => {
      const t = record(raw, `questionTypes.${k}`);
      if (!isKind(t.kind))
        throw new SpecError(`questionTypes.${k}.kind: one of ${KINDS.join(', ')}`);
      return [k, { label: text(t.label, `questionTypes.${k}.label`), kind: t.kind }];
    }),
  );
}

function trap(raw: unknown, i: number): Trap {
  const t = record(raw, `traps[${i}]`);
  const id = text(t.id, `traps[${i}].id`, `trap-${i + 1}`);
  if (!FAMILY_ID.test(id)) throw new SpecError(`traps[${i}].id: lowercase words and hyphens`);
  const questions = list(t.questions, `traps[${i}].questions`).map((q, j) =>
    text(q, `traps[${i}].questions[${j}]`),
  );
  return {
    id,
    t: text(t.t, `traps[${i}].t`),
    n: text(t.n, `traps[${i}].n`),
    ...(questions.length ? { questions } : {}),
  };
}

const count = (v: unknown, path: string): number => {
  if (typeof v !== 'number' || !(v > 0)) throw new SpecError(`${path}: a number above 0`);
  return v;
};

// The exam's shape for a simulation; without one, a question from each chapter for 100 points.
function examShape(v: unknown, chapters: FormatChapter[]): ExamShape {
  if (v === undefined)
    return {
      hours: 3,
      parts: [{ points: 100, chapters: chapters.map((c) => ({ chapter: c.key, questions: 1 })) }],
    };
  const s = record(v, 'examFormat.shape');
  return {
    hours: count(s.hours, 'examFormat.shape.hours'),
    parts: list(s.parts, 'examFormat.shape.parts').map((raw, i) => {
      const p = record(raw, `examFormat.shape.parts[${i}]`);
      const path = `examFormat.shape.parts[${i}]`;
      return {
        ...(p.choose === undefined ? {} : { choose: count(p.choose, `${path}.choose`) }),
        points: count(p.points, `${path}.points`),
        chapters: list(p.chapters, `${path}.chapters`).map((c, j) => {
          const ch = record(c, `${path}.chapters[${j}]`);
          return {
            chapter: text(ch.chapter, `${path}.chapters[${j}].chapter`),
            questions: count(ch.questions, `${path}.chapters[${j}].questions`),
          };
        }),
      };
    }),
  };
}

function examFormat(v: unknown, chapters: Chapter[]): ExamFormat {
  const f = v === undefined ? {} : record(v, 'examFormat');
  const formatChapters: FormatChapter[] =
    f.chapters === undefined
      ? chapters.map((ch) => ({ key: ch.key, points: 0, description: '' }))
      : list(f.chapters, 'examFormat.chapters').map((raw, i) => {
          const c = record(raw, `examFormat.chapters[${i}]`);
          return {
            key: text(c.key, `examFormat.chapters[${i}].key`),
            points: typeof c.points === 'number' ? c.points : 0,
            description: text(c.description, `examFormat.chapters[${i}].description`, ''),
          };
        });
  const badges: FormatBadge[] = list(f.badges, 'examFormat.badges').map((raw, i) => {
    const b = record(raw, `examFormat.badges[${i}]`);
    return {
      label: text(b.label, `examFormat.badges[${i}].label`),
      variant: b.variant === 'accent' ? 'accent' : 'neutral',
    };
  });
  return {
    latestSession: text(f.latestSession, 'examFormat.latestSession', ''),
    latestDate: text(f.latestDate, 'examFormat.latestDate', ''),
    chapters: formatChapters,
    badges,
    shape: examShape(f.shape, formatChapters),
  };
}

/** The spec, checked: a bad one throws a SpecError that names the field. */
export function parseSpec(raw: unknown): CourseSpec {
  const s = record(raw, 'the spec');
  const id = text(s.id, 'id');
  if (!/^[a-z][a-z0-9]*$/.test(id)) throw new SpecError('id: lowercase letters and digits');
  const c = record(s.course, 'course');
  const name = text(c.name, 'course.name');
  const course: Course = {
    name,
    shortName: text(c.shortName, 'course.shortName', name),
    number: text(c.number, 'course.number'),
    university: text(c.university, 'course.university', 'האוניברסיטה העברית בירושלים'),
    ...(c.teacher === undefined ? {} : { teacher: text(c.teacher, 'course.teacher') }),
    ...(c.hidden === true ? { hidden: true } : {}),
  };
  const chapters = list(s.chapters, 'chapters').map((raw, i) => {
    const ch = record(raw, `chapters[${i}]`);
    const color = text(ch.color, `chapters[${i}].color`);
    if (!/^#[0-9a-fA-F]{6}$/.test(color)) throw new SpecError(`chapters[${i}].color: #rrggbb`);
    return {
      key: text(ch.key, `chapters[${i}].key`),
      label: text(ch.label, `chapters[${i}].label`),
      color,
    };
  });
  if (!chapters.length) throw new SpecError('chapters: at least one');
  const traps = list(s.traps, 'traps').map(trap);
  const recent = s.recentFromYear;
  if (recent !== undefined && (!Number.isInteger(recent) || typeof recent !== 'number'))
    throw new SpecError('recentFromYear: a year');
  if (new Set(traps.map((t) => t.id)).size !== traps.length)
    throw new SpecError('traps: every id once');
  return {
    id,
    course,
    chapters,
    topics: texts(s.topics, 'topics'),
    excludedTopics: list(s.excludedTopics, 'excludedTopics').map((t, i) =>
      text(t, `excludedTopics[${i}]`),
    ),
    ...(typeof recent === 'number' ? { recentFromYear: recent } : {}),
    traps,
    questionTypes: questionTypes(s.questionTypes),
    examFormat: examFormat(s.examFormat, chapters),
  };
}

// The modules are written as JSON literals, which are valid TypeScript, and then formatted
// by Prettier like the rest of the code.
const json = (v: unknown) => JSON.stringify(v, null, 2);

export function configSource(s: CourseSpec): string {
  return `import type { Chapter, Course, ExamFormat, QuestionType, Trap } from '../types';

export const COURSE: Course = ${json(s.course)};

export const CHAPTERS: Chapter[] = ${json(s.chapters)};

// Topics of old exams that are out of the current syllabus: kept in the data, dimmed,
// and left out of Insights.
export const EXCLUDED_TOPICS: ReadonlySet<string> = new Set(${json(s.excludedTopics)});
${
  s.recentFromYear === undefined
    ? ''
    : `\n// Recent in Insights and the heat map's trends: from this year on (CourseData).\nexport const RECENT_FROM_YEAR = ${s.recentFromYear};\n`
}
// Families of recurring questions and pitfalls (DESIGN.md, "Questions that keep coming back").
export const TRAPS: Trap[] = ${json(s.traps)};

export const QUESTION_TYPES: Record<string, QuestionType> = ${json(s.questionTypes)};

// The format of the latest exam, shown in the header.
export const EXAM_FORMAT: ExamFormat = ${json(s.examFormat)};
`;
}

export function topicsSource(s: CourseSpec): string {
  return `import { EXCLUDED_TOPICS } from './config';
export { EXCLUDED_TOPICS };
export const isExcluded = (topic: string): boolean => EXCLUDED_TOPICS.has(topic);

// Every topic key the exams use, in syllabus order: they are listed in this order everywhere.
export const TOPIC_HE: Record<string, string> = ${json(s.topics)};
`;
}

export function examsSource(): string {
  return `import type { Exam } from '../types';

// Filled from the source PDFs, oldest first; the shape is Exam in ../types.ts.
export const EXAMS: Exam[] = [];
`;
}

export const IMPORTS_MARKER = '// @scaffold:imports';
export const REGISTRY_MARKER = '  // @scaffold:registry';

/** The registry with the course added, or unchanged when it is already there. */
export function registrySource(registry: string, id: string): string {
  if (registry.includes(`'./${id}/config'`)) return registry;
  if (!registry.includes(IMPORTS_MARKER) || !registry.includes(REGISTRY_MARKER))
    throw new SpecError('src/courses/index.ts has lost its @scaffold markers');
  const imports = ['config', 'topics', 'exams']
    .map((m) => `import * as ${id}${m[0]?.toUpperCase()}${m.slice(1)} from './${id}/${m}';\n`)
    .join('');
  const entry = `  ${id}: assemble('${id}', ${id}Config, ${id}Topics, ${id}Exams),\n`;
  return registry
    .replace(IMPORTS_MARKER, `${imports}\n${IMPORTS_MARKER}`)
    .replace(REGISTRY_MARKER, `${entry}${REGISTRY_MARKER}`);
}
