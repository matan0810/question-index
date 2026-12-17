import type { Exam, ExamFormat, Semester } from '../courses/types';

// Which exam format to show and simulate. A course whose format depends on who sets the exam
// lists its formats by lecturer and year (`EXAM_FORMATS`); the one set by the latest exam's
// lecturer, from the latest year that fits, is the format of the next exam as far as the data
// knows, until the student says who sets theirs (`formatChoice.ts`).

const SEMESTER_ORDER: Record<Semester, number> = { winter: 0, spring: 1, summer: 2, annual: 1 };

const order = (exam: Exam): [number, number, string] => [
  exam.year,
  exam.semester ? SEMESTER_ORDER[exam.semester] : 0,
  exam.moed,
];

/** The latest exam: by year, then semester (winter, spring, summer), then moed. */
export function latestExam(exams: readonly Exam[]): Exam | null {
  let latest: Exam | null = null;
  for (const exam of exams) {
    if (!latest) {
      latest = exam;
      continue;
    }
    const [y, s, m] = order(exam);
    const [ly, ls, lm] = order(latest);
    if (y !== ly ? y > ly : s !== ls ? s > ls : m > lm) latest = exam;
  }
  return latest;
}

const setBy = (format: ExamFormat, exam: Exam): boolean => {
  const match = format.lecturerMatch;
  return match !== undefined && (exam.lecturers ?? []).some((name) => name.includes(match));
};

const newestFirst = (a: ExamFormat, b: ExamFormat) => (b.fromYear ?? 0) - (a.fromYear ?? 0);

/** The format of the latest exam's lecturer from the latest year that fits, else `fallback`. */
export function pickExamFormat(
  fallback: ExamFormat,
  formats: readonly ExamFormat[] | undefined,
  exam: Exam | null,
): ExamFormat {
  if (!exam || !formats?.length) return fallback;
  const fits = formats.filter((f) => setBy(f, exam) && (f.fromYear ?? 0) <= exam.year);
  return [...fits].sort(newestFirst)[0] ?? fallback;
}

/**
 * The latest exam a format describes: of the exams whose format it is (their lecturer's, from
 * the latest year that fits), else, for a course's one format, the latest.
 */
export function latestExamOf(
  format: ExamFormat,
  formats: readonly ExamFormat[] | undefined,
  exams: readonly Exam[],
): Exam | null {
  if (format.lecturerMatch === undefined) return latestExam(exams);
  return latestExam(exams.filter((e) => pickExamFormat(format, formats, e) === format));
}

/**
 * The chapters a format shows that its latest exam did not ask, with that exam: a lecturer may
 * leave a chapter out of one paper and ask it in the next, so the card keeps the chapter and
 * says so rather than drop it. Rows of a paper's own parts (with a label) are not chapters.
 */
export function chaptersNotAsked(
  format: ExamFormat,
  formats: readonly ExamFormat[] | undefined,
  exams: readonly Exam[],
): { keys: string[]; exam: Exam } | null {
  const exam = latestExamOf(format, formats, exams);
  if (!exam) return null;
  const asked = new Set(
    exam.questions.flatMap((q) => q.chapters ?? (q.chapter ? [q.chapter] : [])),
  );
  const keys = format.chapters
    .filter((row) => row.label === undefined && !asked.has(row.key))
    .map((row) => row.key);
  return keys.length ? { keys, exam } : null;
}
