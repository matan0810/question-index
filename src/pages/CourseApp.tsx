import { useCallback, useEffect, useMemo, type CSSProperties } from 'react';
import { useSearchParams } from 'react-router';
import CourseHero from '../components/layout/CourseHero';
import ExamFormat from '../components/cards/ExamFormat';
import Footer from '../components/layout/Footer';
import ScrollProgress from '../components/layout/ScrollProgress';
import TabBar from '../components/layout/TabBar';
import TopBar from '../components/layout/TopBar';
import { FamiliesContext } from '../context/families';
import { courseColor } from '../courses';
import type { CourseData } from '../courses/types';
import { useExamFilters } from '../hooks/useExamFilters';
import { useExamFormat } from '../hooks/useExamFormat';
import { useFamilyIndex } from '../hooks/useFamilyIndex';
import { useGlobalFilters } from '../hooks/useGlobalFilters';
import { useLabels } from '../hooks/useLabels';
import { useRememberCourse } from '../hooks/useLastCourse';
import { useProgress } from '../hooks/useProgress';
import { useSearchFilters } from '../hooks/useSearchFilters';
import { useStudyGuide } from '../hooks/useStudyGuide';
import { useTabNavigation } from '../hooks/useTabNavigation';
import { courseTitle } from '../strings';
import { countQuestions } from '../utils/aggregate';
import CourseTabs from './CourseTabs';

// A course's page: the header, its filters and the tab that is open. The state lives here;
// the tabs only show it.
export default function CourseApp({ course }: { course: CourseData }) {
  const { COURSE, CHAPTERS, EXAMS, isExcluded } = course;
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
    document.title = courseTitle(COURSE.name, COURSE.number);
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
  const resetAll = () => {
    progress.resetProgress();
    labels.resetLabels();
  };

  return (
    <FamiliesContext.Provider value={families}>
      <div className="course-page" style={{ '--course': courseColor(course) } as CSSProperties}>
        <ScrollProgress />
        <TopBar course={COURSE} courseId={course.id} />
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
                  next: guide.next,
                  openMarked: (label) => navigation.goToQuestions({ progress: label }),
                  openTopic: navigation.goToTopic,
                  reset: resetAll,
                }
              : null
          }
          start={{ topics: guide.start, open: navigation.goToTopic }}
        />
        <ExamFormat chapters={CHAPTERS} format={derivedExamFormat} />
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
          study={study}
          marked={marked}
        />
        <Footer />
      </div>
    </FamiliesContext.Provider>
  );
}
