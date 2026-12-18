import { chapterColorOf } from '../../utils/chapters';
import { useEffect, useMemo, useRef } from 'react';
import type { StudyMarks } from '../../components/question/StudyMenu';
import type { Chapter, Exam, QuestionType } from '../../courses/types';
import { PHONE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { groupExams } from '../../utils/examPaper';
import { examYears } from '../../utils/aggregate';
import { filterAndSortExams } from '../../utils/filter';
import { buildLecturersList } from '../../utils/lecturers';
import type { ExamFilterState } from './ExamFilters';
import ExamsAside from './ExamsAside';
import OpenExam from './OpenExam';

export interface ExamsProps extends ExamFilterState {
  queryFilter: string;
  setQueryFilter: (v: string) => void;
  examCode: string;
  openExam: (code: string, push: boolean) => void;
  exams: readonly Exam[];
  /** The exams kept for a simulation, whatever the header's filters. */
  reserved: ReadonlySet<string>;
  /** The same, when the student chose to leave them out of the list; else null. */
  hidden: ReadonlySet<string> | null;
  topicHe: Readonly<Record<string, string>>;
  /** The course's name, on top of a printed exam. */
  courseName: string;
  chapters: readonly Chapter[];
  questionTypes: Readonly<Record<string, QuestionType>>;
  isExcluded: (topic: string) => boolean;
  goToTopic: (topic: string) => void;
  goToType: (type: string) => void;
  study: StudyMarks | null;
}

// The exams: a list on one side and the open exam as a paper on the other. On a phone the
// list is a page of its own and an exam opens over it.
export default function ExamsTab(props: ExamsProps) {
  const { exams, examCode, openExam } = props;
  const phone = useMediaQuery(PHONE_QUERY);
  const sortBy = props.sortBy || 'date';
  const sortDir = props.sortDir || 'desc';
  const query = props.queryFilter.trim().toLowerCase();
  const { hidden, topicHe } = props;

  const listed = useMemo(
    () =>
      filterAndSortExams(exams, {
        yearFilter: props.yearFilter,
        moedFilter: props.moedFilter,
        semesterFilter: props.semesterFilter,
        lecturerFilter: props.lecturerFilter,
        query,
        topicName: (topic: string) => topicHe[topic] ?? topic,
        hidden,
        sortBy,
        sortDir,
      }),
    [
      exams,
      props.yearFilter,
      props.moedFilter,
      props.semesterFilter,
      props.lecturerFilter,
      query,
      topicHe,
      hidden,
      sortBy,
      sortDir,
    ],
  );
  const byYear = sortBy !== 'lecturer';
  const newestFirst = byYear && sortDir === 'desc';
  const groups = useMemo(() => groupExams(listed, byYear ? 'year' : 'lecturer'), [listed, byYear]);
  const years = useMemo(() => examYears(exams), [exams]);
  const lecturers = useMemo(() => buildLecturersList(exams), [exams]);

  // A wide screen always shows an exam: the one asked for, else the first listed.
  const asked = exams.find((e) => e.code === examCode) ?? null;
  const open = asked ?? (phone ? null : (listed[0] ?? null));
  const chapterColor = chapterColorOf(props.chapters);

  // A filter that drops the open exam from the list moves a wide screen to the first one left;
  // an exam opened by its address stays, whatever the filters, until a filter changes.
  const filterKey = [
    props.yearFilter,
    props.moedFilter,
    props.semesterFilter,
    props.lecturerFilter,
    query,
  ].join('|');
  const seenFilter = useRef(filterKey);
  useEffect(() => {
    if (seenFilter.current === filterKey) return;
    seenFilter.current = filterKey;
    if (phone || !asked || listed.some((e) => e.code === asked.code)) return;
    openExam(listed[0]?.code ?? '', false);
  }, [filterKey, phone, asked, listed, openExam]);

  return (
    <div className="exams">
      {open && (
        <OpenExam
          {...props}
          exam={open}
          listed={listed}
          chapterColor={chapterColor}
          newestFirst={newestFirst}
          phone={phone}
        />
      )}
      {!(phone && open) && (
        <ExamsAside
          {...props}
          listed={listed}
          groups={groups}
          byYear={byYear}
          years={years}
          lecturers={lecturers}
          open={open}
          onOpen={(code) => openExam(code, phone)}
          phone={phone}
        />
      )}
    </div>
  );
}
