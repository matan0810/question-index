import type { Course, Exam } from '../../../courses/types';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';
import { FILTERS_ID } from '../ids';
import HeroStats from './HeroStats';
import LecturerFilter from './LecturerFilter';
import StudyProgress from './StudyProgress';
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
  progress: { done: number; labels: number; total: number; reset: () => void } | null;
}

// The course, its numbers, and the two filters that narrow every tab at once.
export default function CourseHero({ course, exams, filters, progress }: Props) {
  return (
    <section className="course-hero">
      <div className="course-hero-row">
        <div>
          <p className="course-hero-kicker">
            <Icon name="book" size={15} />
            {STRINGS.courseKicker} {course.number}
            {` · ${course.university}`}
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
        {progress && <StudyProgress {...progress} />}
      </div>
    </section>
  );
}
