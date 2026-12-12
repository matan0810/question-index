import { useCallback, useMemo } from 'react';
import type { PlanCountdownProps } from '../components/layout/CourseHero/PlanCountdown';
import type { PlanCardProps } from '../tabs/Practice/Plan';
import type { StudyPlanState } from './useStudyPlan';
import type { useTabNavigation } from './useTabNavigation';
import { HARD, LADDER, REVIEW, WALK } from './usePracticeAddress';

/** What the course page shows of the study plan: the header's countdown and Overview's card. */
export function usePlanViews(
  state: StudyPlanState,
  navigation: ReturnType<typeof useTabNavigation>,
  hard: number,
  /** How many exams are kept clean for a practice exam, and whether the student chose them. */
  reserved: PlanCardProps['reserved'],
  /** A simulation is under way. */
  simRunning: boolean,
) {
  const { goToPractice, goToSim } = navigation;
  const openTopic = useCallback(
    // A topic's ladder, which never holds a question of an exam kept for a simulation.
    (topic: string) => goToPractice({ [LADDER]: topic }),
    [goToPractice],
  );
  const openReview = useCallback(
    (topic: string, key: string) => goToPractice({ [LADDER]: topic, [REVIEW]: key }),
    [goToPractice],
  );
  const openWalk = useCallback((key: string) => goToPractice({ [WALK]: key }), [goToPractice]);
  const openHard = useCallback(() => goToPractice({ [HARD]: '1' }), [goToPractice]);
  const { plan, topic } = state;

  const countdown = useMemo((): PlanCountdownProps | null => {
    if (!plan || plan.kind === 'over') return null;
    return {
      daysLeft: plan.daysLeft,
      today: plan.kind === 'study' ? plan.today.map(topic) : [],
      open: openTopic,
    };
  }, [plan, topic, openTopic]);

  const card: PlanCardProps = {
    state,
    hard,
    reserved,
    openTopic,
    openReview,
    openWalk,
    openHard,
    simRunning,
    openSim: goToSim,
  };
  return { planned: countdown !== null, countdown, card };
}
