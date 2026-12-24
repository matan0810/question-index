import type { StartHereProps } from '../components/layout/CourseHero/StartHere';
import type { Found } from '../utils/questionSearch';
import type { StudyMarks } from '../components/question/StudyMenu';
import type { CourseData, Exam } from '../courses/types';
import type { HistoryState } from '../hooks/useHistory';
import type { useExamFormat } from '../hooks/useExamFormat';
import type { useExamFilters } from '../hooks/useExamFilters';
import type { SearchFilterState } from '../hooks/useSearchFilters';
import type { useTabNavigation } from '../hooks/useTabNavigation';
import type { PlanCardProps } from '../tabs/Practice/Plan';
import type { SimulationProps } from '../tabs/Practice/Simulation';
import type { PracticeAddress } from '../hooks/usePracticeAddress';
import type { ReservedView } from '../utils/reserved';

/** What a course page hands its open tab. */
export interface CourseTabsProps {
  course: CourseData;
  /** The exams in view: the header's filters applied. */
  exams: readonly Exam[];
  tab: string;
  navigation: ReturnType<typeof useTabNavigation>;
  examFilters: ReturnType<typeof useExamFilters>;
  searchFilters: SearchFilterState;
  activeLecturer: string;
  /** The exams kept for a simulation. */
  reserved: ReadonlySet<string>;
  /** The same, when the student chose to leave them out of the lists; else null. */
  hidden: ReadonlySet<string> | null;
  /** How the settings show them, the default of every tab. */
  reservedView: ReservedView;
  /** The exam's format, and the student's choice of it, for Overview. */
  examFormat: ReturnType<typeof useExamFormat>;
  study: StudyMarks;
  /** The student has marked a question of the course. */
  marked: boolean;
  /** Where to start, when the header has no room for it (a phone). */
  start: StartHereProps | null;
  /** For Insights: shows every year, when the years chosen are too few to compare. */
  widenYears: (() => void) | null;
  /** The study plan, on top of Practice. */
  plan: PlanCardProps;
  /** The questions marked hard, for Practice. */
  hard: readonly Found[];
  /** What Practice has open. */
  practice: PracticeAddress;
  /** The past simulations and plans, in Practice. */
  history: HistoryState;
  /** The simulation, in Practice. */
  simulation: SimulationProps;
}
