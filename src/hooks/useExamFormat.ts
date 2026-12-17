import { useCallback, useMemo } from 'react';
import type { CourseData, ExamFormat } from '../courses/types';
import { STRINGS, sessionName } from '../strings';
import { chaptersNotAsked, latestExam } from '../utils/examFormat';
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
    // A course with one format names it by the latest exam's lecturers.
    const who = latest?.lecturers?.join(' · ') || STRINGS.formatLatestTag;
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
  // The form asks open or multiple choice only of a course that has both.
  const hasChoice = useMemo(
    () => EXAMS.some((e) => e.questions.some((q) => !q.missing && q.multipleChoice)),
    [EXAMS],
  );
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

  const { format, notAsked } = useMemo(() => {
    const own = (o: OwnFormat): ExamFormat =>
      ownExamFormat(o, vocab.chapters, supply, ownText(names));
    const resolved = resolveFormat(EXAM_FORMAT, EXAM_FORMATS, EXAMS, saved, own);
    // A chapter the format's latest exam left out stays on the card, marked.
    const gap =
      resolved.source === 'own' ? null : chaptersNotAsked(resolved.format, EXAM_FORMATS, EXAMS);
    const notAsked = gap ? { keys: gap.keys, date: gap.exam.date ?? '' } : undefined;
    if (resolved.source !== 'latest' || !latest) return { format: resolved.format, notAsked };
    return {
      format: {
        ...resolved.format,
        latestSession: `${latest.year} ${sessionName(latest.moed)}`,
        latestDate: latest.date ?? '',
      },
      notAsked,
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
      hasChoice,
      notAsked,
      topicChapter: course.TOPIC_CHAPTER,
      chooseLecturer,
      chooseOwn,
    },
  };
}

export type ExamFormatChoice = ReturnType<typeof useExamFormat>['choice'];
