import { chapterColorOf } from '../utils/chapters';
import type { StartHereProps } from '../components/layout/CourseHero/StartHere';
import type { Found } from '../utils/questionSearch';
import type { StudyMarks } from '../components/question/StudyMenu';
import type { CourseData, Exam } from '../courses/types';
import type { useExamFormat } from '../hooks/useExamFormat';
import type { useExamFilters } from '../hooks/useExamFilters';
import type { SearchFilterState } from '../hooks/useSearchFilters';
import type { useTabNavigation } from '../hooks/useTabNavigation';
import ExamsTab from '../tabs/Exams';
import Insights from '../tabs/Insights';
import Overview from '../tabs/Overview';
import type { PlanCardProps } from '../tabs/Practice/Plan';
import QuestionsTab from '../tabs/Questions';
import Practice from '../tabs/Practice';
import type { SimulationProps } from '../tabs/Practice/Simulation';
import type { PracticeAddress } from '../hooks/usePracticeAddress';
import { RESERVED } from '../hooks/useSearchFilters';
import { CoveringContext, ReservedViewContext } from '../context/covering';
import type { ReservedView } from '../utils/reserved';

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
  /** The simulation, in Practice. */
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
    practice,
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
    case 'exams':
      return (
        <ExamsTab
          {...state.examFilters}
          {...data}
          courseName={course.COURSE.name}
          reserved={state.reserved}
          hidden={state.hidden}
          goToTopic={goToTopic}
          goToType={goToType}
          study={study}
        />
      );
    case 'practice':
      return (
        <Practice
          address={practice}
          plan={plan}
          simulation={simulation}
          hard={props.hard}
          start={start}
          study={study}
          chapterColor={chapterColorOf(course.CHAPTERS)}
          goToExam={navigation.goToExam}
          goToPractice={navigation.goToPractice}
          // From a ladder to all the topic's questions, the reserved left out as the plan does.
          showTopic={(topic) => navigation.goToQuestions({ topic, [RESERVED]: 'hidden' })}
          topicName={(t) => course.TOPIC_HE[t] ?? t}
          typeName={(t) => course.QUESTION_TYPES[t]?.label ?? t}
          isExcluded={course.isExcluded}
          goToTopic={goToTopic}
          goToType={goToType}
        />
      );
    case 'search': {
      // The settings' view, unless this view chose its own for the moment.
      const { reservedView, setReservedView } = state.searchFilters;
      const view = reservedView || state.reservedView;
      const control = { view, setting: state.reservedView, setView: setReservedView };
      return (
        <ReservedViewContext.Provider value={state.reserved.size ? control : null}>
          <CoveringContext.Provider value={view !== 'open'}>
            <QuestionsTab
              {...data}
              filters={state.searchFilters}
              reserved={state.reserved}
              hidden={view === 'hidden' && state.reserved.size ? state.reserved : null}
              goToTopic={goToTopic}
              goToType={goToType}
              goToExam={navigation.goToExam}
              study={study}
              marked={marked}
            />
          </CoveringContext.Provider>
        </ReservedViewContext.Provider>
      );
    }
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
          format={props.examFormat.format}
          formatChoice={props.examFormat.choice}
          courseId={course.id}
          goToTopic={goToTopic}
          goToChapter={navigation.goToChapter}
          goToType={goToType}
        />
      );
  }
}
