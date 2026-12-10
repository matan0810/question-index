import type { StartHereProps } from '../components/layout/CourseHero/StartHere';
import type { StudyMarks } from '../components/question/StudyMenu';
import type { CourseData, Exam, ExamFormat } from '../courses/types';
import type { useExamFilters } from '../hooks/useExamFilters';
import type { SearchFilterState } from '../hooks/useSearchFilters';
import type { useTabNavigation } from '../hooks/useTabNavigation';
import ExamsTab from '../tabs/Exams';
import Heatmap from '../tabs/Heatmap';
import Insights from '../tabs/Insights';
import Overview from '../tabs/Overview';
import type { PlanCardProps } from '../tabs/Overview/Plan';
import QuestionsTab from '../tabs/Questions';
import type { SimulationProps } from '../tabs/Exams/Simulation';

interface Props {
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
  /** The latest exam's shape, for Overview. */
  examFormat: ExamFormat;
  study: StudyMarks;
  /** The student has marked a question of the course. */
  marked: boolean;
  /** Where to start, when the header has no room for it (a phone). */
  start: StartHereProps | null;
  /** For Insights: shows every year, when the years chosen are too few to compare. */
  widenYears: (() => void) | null;
  /** The study plan, on top of Overview. */
  plan: PlanCardProps;
  /** The simulation, in the exams tab. */
  simulation: SimulationProps;
}

// The open tab, given what it needs of the course and the page's state.
export default function CourseTabs(props: Props) {
  const {
    course,
    exams,
    tab,
    navigation,
    study,
    marked,
    start,
    widenYears,
    plan,
    simulation,
    ...state
  } = props;
  const data = {
    exams,
    topicHe: course.TOPIC_HE,
    chapters: course.CHAPTERS,
    questionTypes: course.QUESTION_TYPES,
    isExcluded: course.isExcluded,
  };
  const { goToTopic, goToType } = navigation;
  switch (tab) {
    case 'heatmap':
      return (
        <Heatmap
          {...data}
          recentFrom={course.RECENT_FROM_YEAR}
          goToQuestions={navigation.goToQuestions}
        />
      );
    case 'exams':
      return (
        <ExamsTab
          {...state.examFilters}
          {...data}
          reserved={state.reserved}
          hidden={state.hidden}
          goToTopic={goToTopic}
          goToType={goToType}
          study={study}
          simulation={simulation}
        />
      );
    case 'search':
      return (
        <QuestionsTab
          {...data}
          filters={state.searchFilters}
          reserved={state.reserved}
          hidden={state.hidden}
          goToTopic={goToTopic}
          goToType={goToType}
          goToExam={navigation.goToExam}
          goToPlan={navigation.goToPlan}
          study={study}
          marked={marked}
          plan={plan.state}
        />
      );
    case 'insights':
      return (
        <Insights
          {...data}
          recentFrom={course.RECENT_FROM_YEAR}
          traps={course.TRAPS}
          widenYears={widenYears}
          activeLecturer={state.activeLecturer}
          goToTopic={goToTopic}
          goToFamily={navigation.goToFamily}
          goToQuestions={navigation.goToQuestions}
          study={marked ? study : null}
        />
      );
    default:
      return (
        <Overview
          {...data}
          format={state.examFormat}
          start={start}
          plan={plan}
          goToTopic={goToTopic}
          goToChapter={navigation.goToChapter}
          goToType={goToType}
        />
      );
  }
}
