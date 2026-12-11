import { useMemo } from 'react';
import type { CourseData } from '../courses/types';
import { examTitle, sessionName } from '../strings';
import type { SimulationProps } from '../tabs/Practice/Simulation';
import { chapterShortName } from '../utils/chapters';
import { examSemesterLabel } from '../utils/sessions';
import { HARD_FOCUS, shortPool } from '../utils/shortExam';
import { chapterSupply } from '../utils/simulation';
import { topicsUpTo } from '../utils/studyPlan';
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
  // A short exam may be on any topic of the syllabus with a question to draw, or the hard ones.
  const topics = useMemo(
    () =>
      syllabus.flatMap((key) => {
        const n = shortPool(EXAMS, reserved, key, new Set()).length;
        return n ? [{ key, name: TOPIC_HE[key] ?? key, supply: n }] : [];
      }),
    [EXAMS, reserved, syllabus, TOPIC_HE],
  );
  const hard = useMemo(
    () => shortPool(EXAMS, reserved, HARD_FOCUS, new Set(hardKeys)).length,
    [EXAMS, reserved, hardKeys],
  );
  return {
    state,
    courseName: course.COURSE.name,
    topics,
    hard,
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
