import { useMemo } from 'react';
import type { CourseData } from '../courses/types';
import { examTitle, sessionName } from '../strings';
import type { SimulationProps } from '../tabs/Exams/Simulation';
import { chapterShortName } from '../utils/chapters';
import { examSemesterLabel } from '../utils/sessions';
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
  return {
    state,
    shape: course.EXAM_FORMAT.shape,
    reserved: kept,
    supply,
    chapterName: (key) => {
      const label = CHAPTERS.find((c) => c.key === key)?.label;
      return label ? chapterShortName(label) : key;
    },
    topicName: (t) => TOPIC_HE[t] ?? t,
    goToTopic,
    plan: {
      today: plan.plan?.kind === 'study' ? plan.plan.today : null,
      add: plan.addTopic,
    },
  };
}
