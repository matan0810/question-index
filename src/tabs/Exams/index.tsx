import SortSelect from '../../components/ui/SortSelect';
import { useMemo } from 'react';
import type { StudyMarks } from '../../components/question/StudyMenu';
import type { Chapter, Exam, QuestionType } from '../../courses/types';
import { PHONE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import { STRINGS, examCountLine } from '../../strings';
import { examProgress, groupExams } from '../../utils/examPaper';
import { examYears } from '../../utils/aggregate';
import { filterAndSortExams } from '../../utils/filter';
import { buildLecturersList } from '../../utils/lecturers';
import ExamFilters, { type ExamFilterState } from './ExamFilters';
import ExamList from './ExamList';
import OpenExam from './OpenExam';
import Icon from '../../components/ui/Icon';
import Simulation, { type SimulationProps } from './Simulation';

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
  chapters: readonly Chapter[];
  questionTypes: Readonly<Record<string, QuestionType>>;
  isExcluded: (topic: string) => boolean;
  goToTopic: (topic: string) => void;
  goToType: (type: string) => void;
  study: StudyMarks | null;
  simulation: SimulationProps;
  sim: boolean;
  openSim: (on: boolean) => void;
}

// The exams: a list on one side and the open exam as a paper on the other. On a phone the
// list is a page of its own and an exam opens over it.
export default function ExamsTab(props: ExamsProps) {
  const { exams, examCode, openExam, study } = props;
  const phone = useMediaQuery(PHONE_QUERY);
  const sortBy = props.sortBy || 'date';
  const sortDir = props.sortDir || 'desc';
  const query = props.queryFilter.trim().toLowerCase();
  const { hidden } = props;

  const listed = useMemo(
    () =>
      filterAndSortExams(exams, {
        yearFilter: props.yearFilter,
        moedFilter: props.moedFilter,
        semesterFilter: props.semesterFilter,
        lecturerFilter: props.lecturerFilter,
        query,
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
  const active = [
    props.yearFilter,
    props.moedFilter,
    props.semesterFilter,
    props.lecturerFilter,
  ].filter(Boolean).length;

  const chapterColor = (key: string) =>
    props.chapters.find((c) => c.key === key)?.color ?? 'var(--dark)';

  if (props.sim)
    return (
      <div className="exams exams-sim">
        <Simulation {...props.simulation} back={() => props.openSim(false)} />
      </div>
    );

  if (phone && open)
    return (
      <div className="exams">
        <OpenExam
          {...props}
          exam={open}
          listed={listed}
          chapterColor={chapterColor}
          newestFirst={newestFirst}
          phone
        />
      </div>
    );

  return (
    <div className="exams">
      {open && (
        <OpenExam
          {...props}
          exam={open}
          listed={listed}
          chapterColor={chapterColor}
          newestFirst={newestFirst}
          phone={false}
        />
      )}
      <nav className="exams-aside" aria-label={STRINGS.examsListLabel}>
        <button
          type="button"
          className="pill-button exams-sim-open"
          onClick={() => props.openSim(true)}
        >
          <Icon name="play" size={15} />
          {props.simulation.state.current ? STRINGS.simContinue : STRINGS.simOpen}
        </button>
        <label className="exams-search">
          <Icon name="search" size={16} />
          <input
            type="search"
            value={props.queryFilter}
            onChange={(e) => props.setQueryFilter(e.target.value)}
            placeholder={STRINGS.examsSearch}
            aria-label={STRINGS.examsSearch}
          />
        </label>
        <ExamFilters {...props} years={years} lecturers={lecturers} active={active} />
        <div className="exams-order">
          <span>
            {examCountLine(listed.length)}
            {hidden && ` · ${STRINGS.reservedLeftOut}`}
          </span>
          <SortSelect
            by={props.sortBy}
            dir={props.sortDir}
            setSort={props.setSort}
            newest={STRINGS.examsNewestFirst}
            oldest={STRINGS.examsOldestFirst}
          />
        </div>
        {listed.length ? (
          <ExamList
            groups={groups}
            current={open?.code ?? null}
            onOpen={(code) => openExam(code, phone)}
            progress={study && ((e) => examProgress(e, study.isDone, study.hasLabel))}
            roomy={phone}
            byYear={byYear}
            reserved={props.reserved}
          />
        ) : (
          <p className="empty-state">{STRINGS.noData}</p>
        )}
      </nav>
    </div>
  );
}
