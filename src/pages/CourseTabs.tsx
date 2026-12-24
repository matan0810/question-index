import { Suspense } from 'react';
import { chapterColorOf } from '../utils/chapters';
import { RESERVED } from '../hooks/useSearchFilters';
import type { CourseTabsProps as Props } from './courseTabsProps';
import LoadState from '../components/layout/LoadState';
import { TAB_FILES } from './tabFiles';

const Overview = TAB_FILES.overview.Component;
const Practice = TAB_FILES.practice.Component;
const ExamsTab = TAB_FILES.exams.Component;
const QuestionsView = TAB_FILES.search.Component;
const Insights = TAB_FILES.insights.Component;

// The open tab; its files are usually here before it is asked for (`tabFiles`).
export default function CourseTabs(props: Props) {
  return (
    <Suspense fallback={<LoadState shape="tab" loaded={{ state: 'loading' }} />}>
      <OpenTab {...props} />
    </Suspense>
  );
}

// The tab, given what it needs of the course and the page's state.
function OpenTab(props: Props) {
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
          history={state.history}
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
    case 'search':
      return (
        <QuestionsView
          {...data}
          filters={state.searchFilters}
          reserved={state.reserved}
          setting={state.reservedView}
          goToTopic={goToTopic}
          goToType={goToType}
          goToExam={navigation.goToExam}
          study={study}
          marked={marked}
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
          format={props.examFormat.format}
          formatChoice={props.examFormat.choice}
          goToTopic={goToTopic}
          goToChapter={navigation.goToChapter}
          goToType={goToType}
        />
      );
  }
}
