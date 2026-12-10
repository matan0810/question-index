import { useCallback, useEffect, useMemo, type CSSProperties } from 'react';
import { useSearchParams } from 'react-router';
import CourseHero from '../components/layout/CourseHero';
import Footer from '../components/layout/Footer';
import Guide from '../components/layout/Guide';
import ScrollProgress from '../components/layout/ScrollProgress';
import TabBar from '../components/layout/TabBar';
import TopBar from '../components/layout/TopBar';
import { FamiliesContext } from '../context/families';
import { courseColor } from '../courses';
import { splitPeriods } from '../utils/insights';
import { examMatchesLecturer } from '../utils/lecturers';
import type { CourseData } from '../courses/types';
import { useExamFilters } from '../hooks/useExamFilters';
import { useExamFormat } from '../hooks/useExamFormat';
import { useFamilyIndex } from '../hooks/useFamilyIndex';
import { useGlobalFilters } from '../hooks/useGlobalFilters';
import { useGuide } from '../hooks/useGuide';
import { useLabels } from '../hooks/useLabels';
import { PHONE_QUERY, useMediaQuery } from '../hooks/useMediaQuery';
import { useRememberCourse } from '../hooks/useLastCourse';
import { useProgress } from '../hooks/useProgress';
import { useSearchFilters } from '../hooks/useSearchFilters';
import { useStudyGuide } from '../hooks/useStudyGuide';
import { usePlanViews } from '../hooks/usePlanViews';
import { useReserved } from '../hooks/useReserved';
import { useSimulation } from '../hooks/useSimulation';
import { useSimulationView } from '../hooks/useSimulationView';
import { useStudyPlan } from '../hooks/useStudyPlan';
import { useTabNavigation } from '../hooks/useTabNavigation';
import { courseTitle } from '../strings';
import { countQuestions } from '../utils/aggregate';
import CourseTabs from './CourseTabs';

// A course's page: the header, its filters and the tab that is open. The state lives here;
// the tabs only show it.
export default function CourseApp({ course }: { course: CourseData }) {
  const { COURSE, EXAMS, isExcluded } = course;
  const id = COURSE.number;
  const progress = useProgress(id);
  const labels = useLabels(id);
  const [params, setParams] = useSearchParams();
  const navigation = useTabNavigation(params, setParams, isExcluded);
  const global = useGlobalFilters(params, setParams, EXAMS, id);
  const examFilters = useExamFilters(params, setParams);
  const searchFilters = useSearchFilters(params, setParams);
  const exams = global.displayExams;
  const families = useFamilyIndex(course.TRAPS, exams, navigation.goToFamily);
  const { derivedExamFormat } = useExamFormat(EXAMS, course.EXAM_FORMAT);
  const total = useMemo(() => countQuestions(exams), [exams]);
  const guideState = useGuide(params, setParams);
  useRememberCourse(course.id);

  useEffect(() => {
    document.title = courseTitle(COURSE.name);
  }, [COURSE]);

  const { isDone, toggleDone } = progress;
  const { hasLabel, toggleLabel } = labels;
  const study = useMemo(
    () => ({ isDone, toggleDone, hasLabel, toggleLabel }),
    [isDone, toggleDone, hasLabel, toggleLabel],
  );
  // What only means something once the student has marked a question: their progress, the
  // filter by marks and how they stand in Insights.
  const marked = progress.doneCount + labels.labelCount > 0;
  const isHard = useCallback((key: string) => hasLabel(key, 'hard'), [hasLabel]);
  const guide = useStudyGuide(course, exams, isDone, isHard);
  const reserved = useReserved(id, EXAMS);
  const plan = useStudyPlan(course, reserved.set, labels.hardKeys);
  const { markDone } = progress;
  const { markHard } = labels;
  const marks = useMemo(() => ({ markDone, markHard }), [markDone, markHard]);
  const sim = useSimulation(course, reserved.set, isDone, marks);
  const simulation = useSimulationView(course, sim, reserved.set, plan, navigation.goToTopic);
  const { planned, countdown, card } = usePlanViews(
    plan,
    navigation,
    labels.countOf('hard'),
    reserved.codes.length,
    sim.current !== null,
  );

  // On a phone the header stays short: where to start opens Overview instead.
  const phone = useMediaQuery(PHONE_QUERY);
  const start = planned ? null : { topics: guide.start, open: navigation.goToTopic };
  // Insights compares recent years with earlier ones; when the years chosen leave too few
  // exams on a side, it offers every year, if every year holds enough.
  const { activeYearFrom, activeYearTo, activeLecturer, clearYearFilter } = global;
  const widenYears = useMemo(() => {
    if (!activeYearFrom && !activeYearTo) return null;
    const ofLecturer = EXAMS.filter(
      (e) => !activeLecturer || examMatchesLecturer(e, activeLecturer),
    );
    return splitPeriods(ofLecturer, course.RECENT_FROM_YEAR).from === null ? null : clearYearFilter;
  }, [
    EXAMS,
    course.RECENT_FROM_YEAR,
    activeYearFrom,
    activeYearTo,
    activeLecturer,
    clearYearFilter,
  ]);
  const settingsProgress = {
    course: COURSE.name,
    done: progress.doneCount,
    hard: labels.countOf('hard'),
    later: labels.countOf('later'),
    resetDone: progress.resetProgress,
    clearMarks: labels.resetLabels,
    exam: plan.exam,
    clearPlan: plan.clearPlan,
  };

  return (
    <FamiliesContext.Provider value={families}>
      <div className="course-page" style={{ '--course': courseColor(course) } as CSSProperties}>
        <ScrollProgress />
        <TopBar
          course={COURSE}
          courseId={course.id}
          progress={settingsProgress}
          showGuide={guideState.show}
          reserved={reserved.settings}
        />
        <CourseHero
          course={COURSE}
          exams={exams}
          filters={global}
          progress={
            marked
              ? {
                  done: progress.doneCount,
                  total,
                  hard: labels.countOf('hard'),
                  later: labels.countOf('later'),
                  next: planned ? null : guide.next,
                  openMarked: (label) => navigation.goToQuestions({ progress: label }),
                  openTopic: navigation.goToTopic,
                }
              : null
          }
          start={phone ? null : start}
          plan={countdown}
        />
        <TabBar tab={navigation.activeTab} setTab={navigation.setActiveTab} />
        <CourseTabs
          course={course}
          exams={exams}
          tab={navigation.activeTab}
          navigation={navigation}
          examFilters={examFilters}
          searchFilters={searchFilters}
          activeLecturer={global.activeLecturer}
          reserved={reserved.set}
          hidden={reserved.hidden}
          examFormat={derivedExamFormat}
          study={study}
          marked={marked}
          start={phone && !marked ? start : null}
          plan={card}
          simulation={simulation}
          widenYears={widenYears}
        />
        <Footer />
        {guideState.open && <Guide onClose={guideState.close} />}
      </div>
    </FamiliesContext.Provider>
  );
}
