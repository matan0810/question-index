import type { Course, Exam } from '../../../courses/types';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';
import { FILTERS_ID } from '../ids';
import HeroStats from './HeroStats';
import LecturerFilter from './LecturerFilter';
import PlanCountdown, { type PlanCountdownProps } from './PlanCountdown';
import StartHere, { type StartHereProps } from './StartHere';
import StudyProgress, { type StudyProgressProps } from './StudyProgress';
import YearRangeFilter from './YearRangeFilter';

export interface HeroFilters {
  years: readonly number[];
  activeYearFrom: string;
  activeYearTo: string;
  setActiveYearFrom: (year: string) => void;
  setActiveYearTo: (year: string) => void;
  clearYearFilter: () => void;
  lecturers: readonly string[];
  activeLecturer: string;
  setActiveLecturer: (lecturer: string) => void;
}

interface Props {
  course: Course;
  /** The exams in view: the filters below already applied. */
  exams: readonly Exam[];
  filters: HeroFilters;
  /** Once something is marked: the student's progress. Before: where to start. */
  progress: StudyProgressProps | null;
  /** Null on a phone, where Overview shows it, and once there is a study plan. */
  start: StartHereProps | null;
  /** With a study plan: the days left and today's topics. */
  plan: PlanCountdownProps | null;
  /**
   * Whether the years and the lecturer narrow the tab open. Practice draws on every exam, so
   * there they are left out rather than tapped by mistake to no effect.
   */
  narrows: boolean;
}

// The course, its numbers, and the two filters that narrow every tab at once.
export default function CourseHero(props: Props) {
  const { course, exams, filters, progress, start, plan, narrows } = props;
  return (
    <section className="course-hero">
      <div className="course-hero-row">
        <div>
          <p className="course-hero-kicker">
            <Icon name="book" size={15} />
            {STRINGS.courseKicker} {course.number}
          </p>
          <h1>{course.name}</h1>
        </div>
        <HeroStats exams={exams} />
      </div>
      <div
        id={FILTERS_ID}
        className="course-hero-filters"
        tabIndex={-1}
        role="group"
        aria-label={STRINGS.filtersLabel}
      >
        {narrows && (
          <>
            <YearRangeFilter
              years={filters.years}
              from={filters.activeYearFrom}
              to={filters.activeYearTo}
              setFrom={filters.setActiveYearFrom}
              setTo={filters.setActiveYearTo}
              clear={filters.clearYearFilter}
            />
            <LecturerFilter
              lecturers={filters.lecturers}
              value={filters.activeLecturer}
              setValue={filters.setActiveLecturer}
            />
          </>
        )}
        {plan && <PlanCountdown {...plan} />}
        {progress ? <StudyProgress {...progress} /> : start && <StartHere {...start} />}
      </div>
    </section>
  );
}
