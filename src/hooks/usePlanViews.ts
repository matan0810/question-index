import { useCallback, useMemo } from 'react';
import type { PlanCountdownProps } from '../components/layout/CourseHero/PlanCountdown';
import type { PlanCardProps } from '../tabs/Overview/Plan';
import type { StudyPlanState } from './useStudyPlan';
import type { useTabNavigation } from './useTabNavigation';
import { LADDER } from './useSearchFilters';

/** What the course page shows of the study plan: the header's countdown and Overview's card. */
export function usePlanViews(
  state: StudyPlanState,
  navigation: ReturnType<typeof useTabNavigation>,
  hard: number,
  /** How many exams are kept clean for a practice exam. */
  reserved: number,
) {
  const { goToQuestions, goToExam } = navigation;
  const openTopic = useCallback(
    // A topic's ladder, which never holds a question of an exam kept for a simulation.
    (topic: string) => goToQuestions({ [LADDER]: topic }),
    [goToQuestions],
  );
  const openHard = useCallback(() => goToQuestions({ progress: 'hard' }), [goToQuestions]);
  const { plan, topic } = state;

  const countdown = useMemo((): PlanCountdownProps | null => {
    if (!plan || plan.kind === 'over') return null;
    const today = plan.kind === 'study' ? plan.today.map(topic) : [];
    return {
      daysLeft: plan.daysLeft,
      today: today.filter((t) => t.solved < t.needed),
      open: openTopic,
    };
  }, [plan, topic, openTopic]);

  const card: PlanCardProps = { state, hard, reserved, openTopic, openHard, openExam: goToExam };
  return { planned: countdown !== null, countdown, card };
}
