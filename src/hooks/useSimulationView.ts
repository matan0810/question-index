import { useCallback, useMemo } from 'react';
import type { CourseData } from '../courses/types';
import { examTitle, planScopeSome, sessionName } from '../strings';
import type { SimulationProps } from '../tabs/Practice/Simulation';
import { chapterShortName } from '../utils/chapters';
import { examSemesterLabel } from '../utils/sessions';
import { quizDefaultTopic, shortPool, type QuizFocus } from '../utils/shortExam';
import { latestExam, pickExamFormat } from '../utils/examFormat';
import { chapterSupply } from '../utils/simulation';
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
  // The simulation is set like the next exam: the format of the latest exam's lecturer.
  const shape = useMemo(
    () => pickExamFormat(course.EXAM_FORMAT, course.EXAM_FORMATS, latestExam(EXAMS)).shape,
    [course.EXAM_FORMAT, course.EXAM_FORMATS, EXAMS],
  );
  const kept = useMemo(
    () =>
      EXAMS.filter((e) => reserved.has(e.code)).map((e) => ({
        code: e.code,
        title: examTitle(e.year, sessionName(e.moed), examSemesterLabel(e)),
      })),
    [EXAMS, reserved],
  );
  const chosen = plan.tuning.scope;
  const scope = useMemo(
    () => (chosen.length ? { name: planScopeSome(chosen.length), covered: new Set(chosen) } : null),
    [chosen],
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
    shape,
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
