import { useCallback, useMemo } from 'react';
import type { CourseData, ExamFormat } from '../courses/types';
import { STRINGS, sessionName } from '../strings';
import { latestExam } from '../utils/examFormat';
import {
  type CourseVocab,
  type FormatChoice,
  type OwnFormat,
  latestKey as keyOfLatest,
  lecturerOptions,
  liveChoice,
  ownExamFormat,
  parseFormatChoice,
  resolveFormat,
} from '../utils/formatChoice';
import { type CourseNames, ownText } from '../utils/ownFormatText';
import { FORMATS, questionFormat } from '../utils/questionSearch';
import { SAVED } from '../utils/savedKeys';
import { type PartFilter, chapterSupply } from '../utils/simulation';
import { useStored } from './storage';

const NO_RESERVED: ReadonlySet<string> = new Set();
const asSaved = (choice: FormatChoice | undefined) => choice;

/**
 * The exam format to show and simulate. The student may say who sets their exam, or build
 * their exam when it is not listed; until then, and again once a newer exam is on the site,
 * it is the latest exam's lecturer's.
 */
export function useExamFormat(course: CourseData) {
  const { COURSE, CHAPTERS, EXAMS, EXAM_FORMAT, EXAM_FORMATS, QUESTION_TYPES, TOPIC_HE } = course;
  const latest = useMemo(() => latestExam(EXAMS), [EXAMS]);
  const options = useMemo(() => {
    const listed = lecturerOptions(EXAM_FORMATS, EXAM_FORMAT);
    // A course with one format names it by the latest exam's lecturers; a course's default
    // beside its lecturers' is the course's.
    const who = EXAM_FORMATS?.length
      ? STRINGS.formatCourseDefault
      : latest?.lecturers?.join(' · ') || STRINGS.formatLatestTag;
    return listed.map((o) => (o.name ? o : { ...o, name: who }));
  }, [EXAM_FORMATS, EXAM_FORMAT, latest]);
  const vocab: CourseVocab = useMemo(
    () => ({
      chapters: CHAPTERS.map((c) => c.key),
      types: Object.keys(QUESTION_TYPES),
      topics: Object.keys(TOPIC_HE).filter((t) => !course.isExcluded(t)),
    }),
    [CHAPTERS, QUESTION_TYPES, TOPIC_HE, course],
  );
  const names: CourseNames = useMemo(
    () => ({
      type: (k) => QUESTION_TYPES[k]?.label ?? k,
      topic: (k) => TOPIC_HE[k] ?? k,
    }),
    [QUESTION_TYPES, TOPIC_HE],
  );
  // The forms the course's questions come in: a part asks for one only where there are two.
  const forms = useMemo(() => {
    const found = new Set(
      EXAMS.flatMap((e) => e.questions.flatMap((q) => (q.missing ? [] : [questionFormat(q)]))),
    );
    return FORMATS.filter((f) => found.has(f));
  }, [EXAMS]);
  const keys = useMemo(() => options.map((o) => o.key), [options]);
  const parse = useCallback(
    (value: unknown) => parseFormatChoice(value, keys, vocab),
    [keys, vocab],
  );
  const [saved, setSaved] = useStored(SAVED.format(COURSE.number), undefined, parse, asSaved);
  // An exam the student built draws each part's questions from the chapters that ask them.
  const supply = useCallback(
    (filter: PartFilter) => chapterSupply(EXAMS, NO_RESERVED, filter),
    [EXAMS],
  );

  const format = useMemo(() => {
    const own = (o: OwnFormat): ExamFormat =>
      ownExamFormat(o, vocab.chapters, supply, ownText(names));
    const resolved = resolveFormat(EXAM_FORMAT, EXAM_FORMATS, EXAMS, saved, own);
    // Only a format the latest exam set says it follows that exam: not a course's default
    // standing in for a lecturer it lists no format of.
    const fromLatest = !EXAM_FORMATS?.length || resolved.format.lecturerMatch !== undefined;
    if (resolved.source !== 'latest' || !latest || !fromLatest) return resolved.format;
    return {
      ...resolved.format,
      latestSession: `${latest.year} ${sessionName(latest.moed)}`,
      latestDate: latest.date ?? '',
    };
  }, [EXAM_FORMAT, EXAM_FORMATS, EXAMS, saved, supply, latest, vocab, names]);

  const latestKey = useMemo(
    () => keyOfLatest(EXAM_FORMAT, EXAM_FORMATS, EXAMS),
    [EXAM_FORMAT, EXAM_FORMATS, EXAMS],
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
    format,
    choice: {
      options,
      current,
      latestKey,
      own,
      name,
      vocab,
      names,
      forms,
      topicChapter: course.TOPIC_CHAPTER,
      chooseLecturer,
      chooseOwn,
    },
  };
}

export type ExamFormatChoice = ReturnType<typeof useExamFormat>['choice'];
