import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { API_ORIGIN } from '../api/server';
import type { CourseData } from '../courses/types';
import { courseTitle } from '../strings';
import { countQuestions } from '../utils/aggregate';
import { useExamFilters } from './useExamFilters';
import { useExamFormat } from './useExamFormat';
import { useFamilyIndex } from './useFamilyIndex';
import { useGlobalFilters } from './useGlobalFilters';
import { useGuide } from './useGuide';
import { useLabels, type LabelKey } from './useLabels';
import { PHONE_QUERY, useMediaQuery } from './useMediaQuery';
import { useRememberCourse } from './useLastCourse';
import { useProgress } from './useProgress';
import { LADDER, usePracticeAddress } from './usePracticeAddress';
import { useSearchFilters } from './useSearchFilters';
import { useStudyGuide } from './useStudyGuide';
import { usePlanViews } from './usePlanViews';
import { useReserved } from './useReserved';
import { useSimulation } from './useSimulation';
import { useSimulationView } from './useSimulationView';
import { useStudyPlan } from './useStudyPlan';
import { useTabNavigation } from './useTabNavigation';
import { useWidenYears } from './useWidenYears';

/**
 * Everything a course's page holds: the address, the saved progress, the plan and the
 * simulation, wired together once so the page only lays them out (`CourseApp`).
 */
export function useCourseState(course: CourseData) {
  const { COURSE, EXAMS, isExcluded } = course;
  const id = COURSE.number;
  const progress = useProgress(id);
  const labels = useLabels(id);
  const [params, setParams] = useSearchParams();
  const reserved = useReserved(id, EXAMS);
  // A count opens as many questions: the reserved ones, left out by default, come covered.
  const navigation = useTabNavigation(params, setParams, isExcluded, reserved.hidden !== null);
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
    document.title = courseTitle(COURSE.shortName);
  }, [COURSE]);

  const { isDone, toggleDone, markDone, doneCount } = progress;
  const { hasLabel, toggleLabel, markHard, hardKeys, countOf } = labels;
  // The question being reported, if any; reporting exists only with a server (SERVER.md).
  const [reporting, setReporting] = useState<string | null>(null);
  const closeReport = useCallback(() => setReporting(null), []);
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
  const marked = doneCount + labels.labelCount > 0;
  const isHard = useCallback((key: string) => hasLabel(key, 'hard'), [hasLabel]);
  const guide = useStudyGuide(course, exams, isDone, isHard);
  // A plan for part of the course, as for a midterm, keeps no exam aside by default: a practice
  // exam of the whole course would not be its exam.
  const { chosen, setCount } = reserved;
  const keepNone = useCallback(() => {
    if (!chosen) setCount(0);
  }, [chosen, setCount]);
  const plan = useStudyPlan(course, reserved.set, hardKeys, keepNone);
  const marks = useMemo(() => ({ markDone, markHard }), [markDone, markHard]);
  const sim = useSimulation(course, reserved.set, isDone, marks, hardKeys);
  const simulation = useSimulationView(
    course,
    sim,
    reserved.set,
    plan,
    navigation.goToTopic,
    hardKeys,
  );
  const reservedKept = useMemo(
    () => ({ count: reserved.codes.length, chosen }),
    [reserved.codes.length, chosen],
  );
  const views = usePlanViews(plan, navigation, countOf('hard'), reservedKept, sim.current !== null);

  // A topic to start or go on with opens its ladder in Practice. On a phone the header stays
  // short: where to start sits on Practice's home instead.
  const phone = useMediaQuery(PHONE_QUERY);
  const { goToPractice, goToQuestions } = navigation;
  const openLadder = useCallback(
    (topic: string) => goToPractice({ [LADDER]: topic }),
    [goToPractice],
  );
  const start = views.planned ? null : { topics: guide.start, open: openLadder };
  const { found } = sim;
  const hard = useMemo(() => hardKeys.flatMap((k) => found(k) ?? []), [hardKeys, found]);
  const widenYears = useWidenYears(course, global);
  const counts = { done: doneCount, hard: countOf('hard'), later: countOf('later') };

  return {
    navigation,
    global,
    examFilters,
    searchFilters,
    practice,
    exams,
    families,
    examFormat: derivedExamFormat,
    guideState,
    study,
    marked,
    reserved,
    plan: views,
    simulation,
    hard,
    widenYears,
    report: { key: reporting, close: closeReport },
    /** The header's start, on a wide screen; Practice's, on a phone before any mark. */
    heroStart: phone ? null : start,
    tabStart: phone && !marked ? start : null,
    /** What the header shows of the student's progress, once there is any. */
    heroProgress: marked
      ? {
          ...counts,
          total,
          next: views.planned ? null : guide.next,
          openMarked: (label: LabelKey) => goToQuestions({ progress: label }),
          openTopic: openLadder,
        }
      : null,
    settingsProgress: {
      ...counts,
      course: COURSE.name,
      resetDone: progress.resetProgress,
      clearMarks: labels.resetLabels,
      exam: plan.exam,
      clearPlan: plan.clearPlan,
    },
  };
}
