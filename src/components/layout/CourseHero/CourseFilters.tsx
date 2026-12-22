import { STRINGS } from '../../../strings';
import { FILTERS_ID } from '../ids';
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

export interface CourseFiltersProps {
  /**
   * The years and the lecturer that narrow the tab open; null in Practice, which draws on
   * every exam: there they would only be tapped by mistake to no effect.
   */
  filters: HeroFilters | null;
  /** Once something is marked: the student's progress. Before: where to start. */
  progress: StudyProgressProps | null;
  /** Null once there is a study plan. */
  start: StartHereProps | null;
  /** With a study plan: the days left and today's topics. */
  plan: PlanCountdownProps | null;
}

// The two filters that narrow every tab at once, and beside them where the student stands: in
// Overview inside the course's card, in the other tabs a quiet row of its own under the tabs.
export default function CourseFilters({ filters, progress, start, plan }: CourseFiltersProps) {
  if (!filters && !plan && !progress && !start) return null;
  return (
    <div
      id={FILTERS_ID}
      className="course-filters"
      tabIndex={-1}
      role="group"
      aria-label={STRINGS.filtersLabel}
    >
      {filters && (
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
  );
}
