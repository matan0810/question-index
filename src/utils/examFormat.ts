import type { Exam, ExamFormat, Semester } from '../courses/types';

// Which exam format to show and simulate. A course whose format depends on who sets the exam
// lists its formats by lecturer and year (`EXAM_FORMATS`); the one set by the latest exam's
// lecturer, from the latest year that fits, is the format of the next exam as far as the data
// knows. The others are named in a line each, since the next exam may be set by another.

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

/** "<lecturer>: <summary>" for each other lecturer's newest format, newest first. */
export function otherFormats(
  formats: readonly ExamFormat[] | undefined,
  chosen: ExamFormat,
): string[] {
  const seen = new Set(chosen.lecturerMatch === undefined ? [] : [chosen.lecturerMatch]);
  const lines: string[] = [];
  for (const format of [...(formats ?? [])].sort(newestFirst)) {
    const who = format.lecturerMatch;
    if (who === undefined || seen.has(who) || !format.summary) continue;
    seen.add(who);
    lines.push(`${format.lecturer ?? who}: ${format.summary}`);
  }
  return lines;
}
