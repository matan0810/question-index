import { useCallback, useMemo } from 'react';
import type { CourseData } from '../courses/types';
import { examTitle, sessionName } from '../strings';
import type { SimulationProps } from '../tabs/Practice/Simulation';
import { chapterShortName } from '../utils/chapters';
import { examSemesterLabel } from '../utils/sessions';
import { quizDefaultTopic, shortPool, type QuizFocus } from '../utils/shortExam';
import { chapterSupply } from '../utils/simulation';
import { topicsUpTo } from '../utils/planSaved';
import type { SimulationState } from './useSimulation';
import type { StudyPlanState } from './useStudyPlan';

/** What the simulation's screens need of the course, its reserved exams and the plan. */
export function useSimulationView(
  course: CourseData,
  state: SimulationState,
  reserved: ReadonlySet<string>,
  plan: StudyPlanState,
  goToTopic: (topic: string) => void,
  hardKeys: readonly string[],
): SimulationProps {
  const { EXAMS, CHAPTERS, TOPIC_HE } = course;
  const supply = useMemo(() => chapterSupply(EXAMS, reserved), [EXAMS, reserved]);
  const kept = useMemo(
    () =>
      EXAMS.filter((e) => reserved.has(e.code)).map((e) => ({
        code: e.code,
        title: examTitle(e.year, sessionName(e.moed), examSemesterLabel(e)),
      })),
    [EXAMS, reserved],
  );
  const { upTo } = plan.tuning;
  const { syllabus } = plan;
  const scope = useMemo(
    () =>
      upTo && syllabus.includes(upTo)
        ? { name: TOPIC_HE[upTo] ?? upTo, covered: new Set(topicsUpTo(syllabus, syllabus, upTo)) }
        : null,
    [upTo, syllabus, TOPIC_HE],
  );
  // A quiz may be on any topic with a question to draw, by chapter, or on the hard ones.
  const quizSupply = useCallback(
    (focus: QuizFocus) =>
      shortPool(EXAMS, reserved, focus, new Set(hardKeys), course.isExcluded).length,
    [EXAMS, reserved, hardKeys, course.isExcluded],
  );
  const { groups } = plan;
  const quizGroups = useMemo(
    () =>
      groups
        .map((g) => ({
          ...g,
          topics: g.topics.filter((t) => quizSupply({ topics: [t], hard: false }) > 0),
        }))
        .filter((g) => g.topics.length > 0),
    [groups, quizSupply],
  );
  const hard = useMemo(() => quizSupply({ topics: [], hard: true }), [quizSupply]);
  const today = plan.plan?.kind === 'study' ? plan.plan.today : null;
  const quizTopic = useMemo(
    () =>
      quizDefaultTopic(
        quizGroups.flatMap((g) => g.topics),
        today,
        EXAMS,
      ),
    [quizGroups, today, EXAMS],
  );
  return {
    state,
    courseName: course.COURSE.name,
    quizGroups,
    quizSupply,
    hard,
    quizTopic,
    shape: course.EXAM_FORMAT.shape,
    reserved: kept,
    supply,
    chapterName: (key) => {
      const label = CHAPTERS.find((c) => c.key === key)?.label;
      return label ? chapterShortName(label) : key;
    },
    topicName: (t) => TOPIC_HE[t] ?? t,
    goToTopic,
    scope,
    plan: {
      today: plan.plan?.kind === 'study' ? plan.plan.today : null,
      add: plan.addTopic,
    },
  };
}
