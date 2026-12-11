import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { useSearchParams } from 'react-router';
import { API_ORIGIN } from '../api/server';
import CourseHero from '../components/layout/CourseHero';
import Footer from '../components/layout/Footer';
import Guide from '../components/layout/Guide';
import ScrollProgress from '../components/layout/ScrollProgress';
import TabBar from '../components/layout/TabBar';
import TopBar from '../components/layout/TopBar';
import ReportDialog from '../components/question/ReportDialog';
import { CoveringContext } from '../context/covering';
import { FamiliesContext } from '../context/families';
import { courseColor } from '../courses';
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
import { LADDER, usePracticeAddress } from '../hooks/usePracticeAddress';
import { useSearchFilters } from '../hooks/useSearchFilters';
import { useStudyGuide } from '../hooks/useStudyGuide';
import { usePlanViews } from '../hooks/usePlanViews';
import { useReserved } from '../hooks/useReserved';
import { useSimulation } from '../hooks/useSimulation';
import { useSimulationView } from '../hooks/useSimulationView';
import { useStudyPlan } from '../hooks/useStudyPlan';
import { useTabNavigation } from '../hooks/useTabNavigation';
import { useWidenYears } from '../hooks/useWidenYears';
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
  const practice = usePracticeAddress(params, setParams);
  const exams = global.displayExams;
  const families = useFamilyIndex(course.TRAPS, exams, navigation.goToFamily);
  const { derivedExamFormat } = useExamFormat(EXAMS, course.EXAM_FORMAT);
  const total = useMemo(() => countQuestions(exams), [exams]);
  const guideState = useGuide(params, setParams);
  useRememberCourse(course.id);

  useEffect(() => {
    document.title = courseTitle(COURSE.name);
  }, [COURSE]);

  const { isDone, toggleDone, markDone } = progress;
  const { hasLabel, toggleLabel, markHard } = labels;
  // The question being reported, if any; reporting exists only with a server (SERVER.md).
  const [reporting, setReporting] = useState<string | null>(null);
  const study = useMemo(
    () => ({
      isDone,
      toggleDone,
      hasLabel,
      toggleLabel,
      report: API_ORIGIN ? setReporting : undefined,
    }),
    [isDone, toggleDone, hasLabel, toggleLabel],
  );
  // What only means something once the student has marked a question: their progress, the
  // filter by marks and how they stand in Insights.
  const marked = progress.doneCount + labels.labelCount > 0;
  const isHard = useCallback((key: string) => hasLabel(key, 'hard'), [hasLabel]);
  const guide = useStudyGuide(course, exams, isDone, isHard);
  const reserved = useReserved(id, EXAMS);
  const plan = useStudyPlan(course, reserved.set, labels.hardKeys);
  const marks = useMemo(() => ({ markDone, markHard }), [markDone, markHard]);
  const sim = useSimulation(course, reserved.set, isDone, marks, labels.hardKeys);
  const simulation = useSimulationView(
    course,
    sim,
    reserved.set,
    plan,
    navigation.goToTopic,
    labels.hardKeys,
  );
  const { planned, countdown, card } = usePlanViews(
    plan,
    navigation,
    labels.countOf('hard'),
    reserved.codes.length,
    sim.current !== null,
  );

  // A topic to start or go on with opens its ladder in Practice. On a phone the header stays
  // short: where to start sits on Practice's home instead.
  const phone = useMediaQuery(PHONE_QUERY);
  const { goToPractice } = navigation;
  const openLadder = useCallback(
    (topic: string) => goToPractice({ [LADDER]: topic }),
    [goToPractice],
  );
  const start = planned ? null : { topics: guide.start, open: openLadder };
  const { hardKeys } = labels;
  const { found } = sim;
  const hard = useMemo(() => hardKeys.flatMap((k) => found(k) ?? []), [hardKeys, found]);
  const widenYears = useWidenYears(course, global);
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
      <CoveringContext.Provider value={!reserved.open}>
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
            exams={navigation.activeTab === 'practice' ? course.EXAMS : exams}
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
                    openTopic: openLadder,
                  }
                : null
            }
            start={phone ? null : start}
            plan={countdown}
            narrows={navigation.activeTab !== 'practice'}
          />
          <TabBar tab={navigation.activeTab} setTab={navigation.setActiveTab} />
          <CourseTabs
            course={course}
            exams={exams}
            tab={navigation.activeTab}
            navigation={navigation}
            examFilters={examFilters}
            searchFilters={searchFilters}
            practice={practice}
            hard={hard}
            activeLecturer={global.activeLecturer}
            reserved={reserved.set}
            hidden={reserved.hidden}
            reservedView={reserved.settings.view}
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
          {reporting && (
            <ReportDialog
              course={course.id}
              exams={EXAMS}
              questionKey={reporting}
              onClose={() => setReporting(null)}
            />
          )}
        </div>
      </CoveringContext.Provider>
    </FamiliesContext.Provider>
  );
}
