import { useCallback, useMemo } from 'react';
import type { CourseData, ExamFormat } from '../courses/types';
import { STRINGS, formatOwnRowText, formatPerQuestion, sessionName } from '../strings';
import { latestExam, pickExamFormat } from '../utils/examFormat';
import {
  type FormatChoice,
  type OwnFormat,
  lecturerOptions,
  liveChoice,
  ownExamFormat,
  parseFormatChoice,
  resolveFormat,
  unknownLecturer,
} from '../utils/formatChoice';
import { SAVED } from '../utils/savedKeys';
import { chapterSupply } from '../utils/simulation';
import { useStored } from './storage';

const NO_RESERVED: ReadonlySet<string> = new Set();
const asSaved = (choice: FormatChoice | undefined) => choice;

/**
 * The exam format to show and simulate. Where the format depends on who sets the exam, the
 * student may say who sets theirs, or describe their exam when the lecturer is not listed;
 * until then, and again once a newer exam is on the site, it is the latest exam's lecturer's.
 */
export function useExamFormat(course: CourseData) {
  const { COURSE, CHAPTERS, EXAMS, EXAM_FORMAT, EXAM_FORMATS } = course;
  const options = useMemo(() => lecturerOptions(EXAM_FORMATS), [EXAM_FORMATS]);
  const keys = useMemo(() => options.map((o) => o.key), [options]);
  const parse = useCallback((value: unknown) => parseFormatChoice(value, keys), [keys]);
  const [saved, setSaved] = useStored(SAVED.format(COURSE.number), undefined, parse, asSaved);
  const latest = useMemo(() => latestExam(EXAMS), [EXAMS]);
  // An exam the student described draws its questions from the chapters as the exams do.
  const supply = useMemo(() => {
    const all = chapterSupply(EXAMS, NO_RESERVED);
    return new Map(CHAPTERS.map((c) => [c.key, all.get(c.key) ?? 0]));
  }, [EXAMS, CHAPTERS]);

  const resolved = useMemo(() => {
    const own = (o: OwnFormat): ExamFormat =>
      ownExamFormat(o, supply, {
        rowLabel: STRINGS.formatOwnRow,
        row: formatOwnRowText(o.questions, o.answer),
        perQuestion: formatPerQuestion(Math.round(100 / o.answer)),
      });
    const { format, source } = resolveFormat(EXAM_FORMAT, EXAM_FORMATS, EXAMS, saved, own);
    if (source !== 'latest' || !latest) return { format, source };
    const stamped: ExamFormat = {
      ...format,
      latestSession: `${latest.year} ${sessionName(latest.moed)}`,
      latestDate: latest.date ?? '',
    };
    return { format: stamped, source };
  }, [EXAM_FORMAT, EXAM_FORMATS, EXAMS, saved, supply, latest]);

  // The lecturer of the latest exam, when the course knows their format: the default.
  const latestKey = useMemo(
    () =>
      unknownLecturer(EXAM_FORMATS, EXAMS)
        ? undefined
        : pickExamFormat(EXAM_FORMAT, EXAM_FORMATS, latest).lecturerMatch,
    [EXAM_FORMAT, EXAM_FORMATS, EXAMS, latest],
  );
  const live = liveChoice(saved, EXAMS);
  const own = live && 'own' in live ? live.own : undefined;
  const current = live && 'lecturer' in live ? live.lecturer : own ? undefined : latestKey;
  const name = own
    ? own.name || STRINGS.formatOwnLabel
    : (options.find((o) => o.key === current)?.name ?? STRINGS.formatPickTitle);

  const asOf = latest?.code;
  const chooseLecturer = useCallback(
    (key: string) => {
      if (asOf === undefined) return;
      setSaved(key === latestKey ? undefined : { asOf, lecturer: key });
    },
    [asOf, latestKey, setSaved],
  );
  const chooseOwn = useCallback(
    (o: OwnFormat) => {
      if (asOf !== undefined) setSaved({ asOf, own: o });
    },
    [asOf, setSaved],
  );

  return {
    format: resolved.format,
    /** Where the student may choose: only a course with formats by lecturer. */
    choice:
      options.length > 0
        ? { options, current, latestKey, own, name, chooseLecturer, chooseOwn }
        : undefined,
  };
}

export type ExamFormatChoice = NonNullable<ReturnType<typeof useExamFormat>['choice']>;
