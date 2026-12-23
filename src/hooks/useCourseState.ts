import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { USE_PARTS, type UsePart } from '../../shared/usage';
import type { CourseData } from '../courses/types';
import { courseTitle } from '../strings';
import { countDone, countQuestions } from '../utils/aggregate';
import { useExamFilters } from './useExamFilters';
import { useExamFormat } from './useExamFormat';
import { useFamilyIndex } from './useFamilyIndex';
import { useGlobalFilters } from './useGlobalFilters';
import { useGuide } from './useGuide';
import { useHistory } from './useHistory';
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
  const examFormat = useExamFormat(course);
  // Practice draws on every exam, whatever the filters, so its card counts them all.
  const tab = navigation.activeTab;
  const counted = tab === 'practice' ? EXAMS : exams;
  const total = useMemo(() => countQuestions(counted), [counted]);
  const guideState = useGuide(params, setParams);
  useRememberCourse(course.id);

  useEffect(() => {
    document.title = courseTitle(COURSE.shortName);
  }, [COURSE]);

  const { isDone, toggleDone, markDone, doneCount } = progress;
  const { hasLabel, toggleLabel, markHard, hardKeys, countOf } = labels;
  // The question being reported, if any.
  const [reporting, setReporting] = useState<string | null>(null);
  const closeReport = useCallback(() => setReporting(null), []);
  const study = useMemo(
    () => ({
      isDone,
      toggleDone,
      hasLabel,
      toggleLabel,
      report: setReporting,
    }),
    [isDone, toggleDone, hasLabel, toggleLabel],
  );
  // What only means something once the student has marked a question: their progress, the
  // filter by marks and how they stand in Insights.
  const doneHere = useMemo(() => countDone(counted, isDone), [counted, isDone]);
  const marked = doneCount + labels.labelCount > 0;
  const isHard = useCallback((key: string) => hasLabel(key, 'hard'), [hasLabel]);
  const guide = useStudyGuide(course, exams, isDone, isHard);
  const history = useHistory(id);
  // A plan for part of the course, as for a midterm, keeps no exam aside by default: a practice
  // exam of the whole course would not be its exam.
  const plan = useStudyPlan(course, reserved.set, hardKeys, reserved.fitScope, history.addPlan);
  const marks = useMemo(() => ({ markDone, markHard }), [markDone, markHard]);
  const sim = useSimulation(course, reserved.set, isDone, marks, hardKeys, history.addSim);
  const simulation = useSimulationView(
    course,
    examFormat.format.shape,
    sim,
    reserved.set,
    plan,
    navigation.goToTopic,
    hardKeys,
  );
  const reservedKept = useMemo(
    () => ({ count: reserved.codes.length, forScope: reserved.forScope }),
    [reserved.codes.length, reserved.forScope],
  );
  const views = usePlanViews(plan, navigation, countOf('hard'), reservedKept, sim.current !== null);

  // A topic to start or go on with opens its ladder in Practice.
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

  // The course's card tops every tab; on a phone only Overview, and the other tabs keep to the
  // filters, so what the tab shows starts at once.
  const card = !phone || tab === 'overview';
  // What the header shows of the student's progress, once there is any.
  const headerProgress = marked
    ? {
        ...counts,
        done: doneHere,
        total,
        next: views.planned ? null : guide.next,
        openMarked: (label: LabelKey) => goToQuestions({ progress: label }),
        openTopic: openLadder,
      }
    : null;

  // What is counted of this visit (DESIGN.md, "Counting use").
  const uses = USE_PARTS.filter(
    (part: UsePart) =>
      part === 'open' ||
      part === tab ||
      (part === 'plan' && views.planned) ||
      (part === 'sim' && sim.current !== null),
  );

  return {
    navigation,
    uses,
    global,
    examFilters,
    searchFilters,
    practice,
    exams,
    families,
    examFormat,
    guideState,
    study,
    marked,
    reserved,
    plan: views,
    simulation,
    history,
    hard,
    widenYears,
    report: { key: reporting, close: closeReport },
    /** Whether the course's card shows on the tab open. */
    card,
    /** The course's filters and, beside them, where the student stands. */
    header: {
      exams: counted,
      filters: tab === 'practice' ? null : global,
      progress: card ? headerProgress : null,
      // Practice says both on its own home.
      start: !phone && tab !== 'practice' ? start : null,
      plan: card && tab !== 'practice' ? views.countdown : null,
    },
    /** Where to start, above Practice's choice of topics: until something is marked. */
    tabStart: marked ? null : start,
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
