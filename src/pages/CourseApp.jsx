import { useCallback, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import {
  useStats,
  useProgress,
  useLabels,
  useTabNavigation,
  useExamFilters,
  useSearchFilters,
  useGlobalFilters,
  useExamFormat,
  useFamilyIndex,
} from '../hooks';
import { FamiliesContext } from '../context/families';
import { TopBar, CourseHero, ExamFormat, TabBar, Footer, ScrollProgress } from '../components';
import { Overview, Heatmap, ExamsTab, SearchTab, Insights } from '../tabs';
import { useCourse } from '../context/CourseContext';
import { examTotals } from '../utils';

export default function CourseApp() {
  const {
    COURSE,
    CHAPTERS,
    EXCLUDED_TOPICS,
    TREND_FROM_YEAR,
    TRAPS,
    EXAM_FORMAT,
    TOPIC_HE,
    QUESTION_TYPES,
    COLORS,
    isExcluded,
    EXAMS,
    colorsUI,
  } = useCourse();

  const courseId = COURSE.number;

  const { isDone, toggleDone, resetProgress, doneCount, doneVersion, studyMode, toggleStudyMode } =
    useProgress(courseId);

  const { hasLabel, toggleLabel, labelsVersion, resetLabels, labelCount } = useLabels(courseId);

  const resetAll = useCallback(() => {
    resetProgress();
    resetLabels();
  }, [resetProgress, resetLabels]);

  const [searchParams, setSearchParams] = useSearchParams();

  const { activeTab, setActiveTab, goToTopic, goToChapter, goToType, goToFamily } =
    useTabNavigation(searchParams, setSearchParams, isExcluded);

  // Global header filters (lecturer ∩ year range) — narrow every tab and the
  // format banner at once. `displayExams` is the filtered list every tab sees.
  const {
    activeLecturer,
    setActiveLecturer,
    activeYearFrom,
    setActiveYearFrom,
    activeYearTo,
    setActiveYearTo,
    clearYearFilter,
    displayExams,
    lecturers,
    years,
  } = useGlobalFilters(searchParams, setSearchParams, EXAMS, courseId);

  // Per-tab filter/sort state, spread straight onto each tab.
  const examFilters = useExamFilters(searchParams, setSearchParams);
  const searchFilters = useSearchFilters(searchParams, setSearchParams);

  const stats = useStats(displayExams);
  const families = useFamilyIndex(TRAPS, displayExams, goToFamily);
  const { globalLatestYear, derivedExamFormat } = useExamFormat(EXAMS, EXAM_FORMAT);

  const { totalQuestions } = useMemo(() => examTotals(displayExams), [displayExams]);

  useEffect(() => {
    document.title = `מדד שאלות - ${COURSE.name} · ${COURSE.number}`;
  }, [COURSE]);

  const studyMarks = useMemo(
    () => ({ isDone, toggleDone, hasLabel, toggleLabel }),
    [isDone, toggleDone, hasLabel, toggleLabel],
  );

  // Progress + label callbacks — only wired through when study mode is on.
  const studyProps = studyMode ? { isDone, toggleDone, hasLabel, toggleLabel } : {};

  return (
    <FamiliesContext.Provider value={families}>
      <div className="course-page" style={{ '--course': colorsUI.primary }}>
        <ScrollProgress color={colorsUI.primary} />
        <TopBar course={COURSE} studyMode={studyMode} toggleStudyMode={toggleStudyMode} />
        <CourseHero
          course={COURSE}
          exams={displayExams}
          filters={{
            years,
            activeYearFrom,
            activeYearTo,
            setActiveYearFrom,
            setActiveYearTo,
            clearYearFilter,
            lecturers,
            activeLecturer,
            setActiveLecturer,
          }}
          progress={
            studyMode
              ? { done: doneCount, labels: labelCount, total: totalQuestions, reset: resetAll }
              : null
          }
        />
        <ExamFormat chapters={CHAPTERS} format={derivedExamFormat} />
        <TabBar tab={activeTab} setTab={setActiveTab} />

        {activeTab === 'overview' && (
          <Overview
            stats={stats}
            setSearchTopic={goToTopic}
            setSearchChapter={goToChapter}
            setSearchType={goToType}
            exams={displayExams}
            topicHe={TOPIC_HE}
            colors={COLORS}
            isExcluded={isExcluded}
            chapters={CHAPTERS}
          />
        )}
        {activeTab === 'heatmap' && (
          <Heatmap
            stats={stats}
            setSearchTopic={goToTopic}
            exams={displayExams}
            topicHe={TOPIC_HE}
            isExcluded={isExcluded}
            colorsUI={colorsUI}
            trendFromYear={TREND_FROM_YEAR}
            colors={COLORS}
          />
        )}
        {activeTab === 'exams' && (
          <ExamsTab
            {...examFilters}
            exams={displayExams}
            globalLatestYear={globalLatestYear}
            topicHe={TOPIC_HE}
            chapters={CHAPTERS}
            questionTypes={QUESTION_TYPES}
            isExcluded={isExcluded}
            goToTopic={goToTopic}
            goToType={goToType}
            study={studyMode ? studyMarks : null}
          />
        )}
        {activeTab === 'search' && (
          <SearchTab
            {...searchFilters}
            goToTopic={goToTopic}
            goToChapter={goToChapter}
            goToType={goToType}
            exams={displayExams}
            topicHe={TOPIC_HE}
            isExcluded={isExcluded}
            chapters={CHAPTERS}
            colorsUI={colorsUI}
            studyMode={studyMode}
            doneVersion={doneVersion}
            labelsVersion={labelsVersion}
            {...studyProps}
          />
        )}
        {activeTab === 'insights' && (
          <Insights
            exams={displayExams}
            topicHe={TOPIC_HE}
            chapters={CHAPTERS}
            questionTypes={QUESTION_TYPES}
            isExcluded={isExcluded}
            traps={TRAPS}
            activeLecturer={activeLecturer}
            goToTopic={goToTopic}
            goToFamily={goToFamily}
            study={studyMode ? studyMarks : null}
          />
        )}

        <Footer />
      </div>
    </FamiliesContext.Provider>
  );
}
