import { useCallback, useEffect, useMemo, type CSSProperties } from 'react';
import { useSearchParams } from 'react-router';
import CourseHero from '../components/layout/CourseHero';
import Footer from '../components/layout/Footer';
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
import { useLabels } from '../hooks/useLabels';
import { PHONE_QUERY, useMediaQuery } from '../hooks/useMediaQuery';
import { useRememberCourse } from '../hooks/useLastCourse';
import { useProgress } from '../hooks/useProgress';
import { useSearchFilters } from '../hooks/useSearchFilters';
import { useStudyGuide } from '../hooks/useStudyGuide';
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
  const { globalLatestYear, derivedExamFormat } = useExamFormat(EXAMS, course.EXAM_FORMAT);
  const total = useMemo(() => countQuestions(exams), [exams]);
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
  const plan = useStudyPlan(course, isDone);
  const planned = plan.plan !== null && plan.plan.kind !== 'over';
  const { goToQuestions } = navigation;
  const openUnsolved = useCallback(
    (topic: string) => goToQuestions({ topic, progress: 'undone' }),
    [goToQuestions],
  );
  // On a phone the header stays short: where to start opens Overview instead.
  const phone = useMediaQuery(PHONE_QUERY);
  const start = planned ? null : { topics: guide.start, open: navigation.goToTopic };
  const today = plan.plan?.kind === 'study' ? plan.plan.today.map(plan.topic) : [];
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
        <TopBar course={COURSE} courseId={course.id} progress={settingsProgress} />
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
          plan={
            plan.plan && plan.plan.kind !== 'over'
              ? {
                  daysLeft: plan.plan.daysLeft,
                  today: today.filter((t) => t.solved < t.needed),
                  open: openUnsolved,
                }
              : null
          }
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
          globalLatestYear={globalLatestYear}
          examFormat={derivedExamFormat}
          study={study}
          marked={marked}
          start={phone && !marked ? start : null}
          plan={{
            state: plan,
            hard: labels.countOf('hard'),
            openTopic: openUnsolved,
            openHard: () => goToQuestions({ progress: 'hard' }),
            openExam: navigation.goToExam,
          }}
          widenYears={widenYears}
        />
        <Footer />
      </div>
    </FamiliesContext.Provider>
  );
}
