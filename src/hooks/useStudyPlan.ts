import { useCallback, useMemo } from 'react';
import type { CourseData } from '../courses/types';
import { LADDER_MIN } from '../utils/ladder';
import { autoSpreads, daysOf } from '../utils/planSpread';
import { addDays, daysBetween, dayOf, type Day } from '../utils/days';
import {
  scopeOf,
  topicsInScope,
  examDayValid,
  parsePlan,
  planFor,
  tunePlan,
  NO_TUNING,
  type Tuning,
  type SavedPlan,
} from '../utils/planSaved';
import type { PastPlan } from '../utils/history';
import { pastPlan } from '../utils/pastPlan';
import { buildPlan } from '../utils/studyPlan';
import { useStored } from './storage';
import { useToday } from './useToday';
import { usePlanData } from './usePlanData';
import { usePlanEdits } from './usePlanEdits';
import { usePlanLadders } from './usePlanLadders';
import { usePlanToday } from './usePlanToday';
import type { PlanTopic, StudyPlanState } from './studyPlanState';
import { SAVED } from '../utils/savedKeys';

export type { PlanTopic, StudyPlanState } from './studyPlanState';

const storageKey = SAVED.plan;

const toSaved = (plan: SavedPlan | null) => plan ?? undefined;

/**
 * The course's study plan, over all its exams rather than the header's filters, so it stays
 * put while the student looks around. It never gives a question of an exam kept clean for a
 * practice exam (`reserved`). Only the exam's day and the topics given are saved.
 */
export function useStudyPlan(
  course: CourseData,
  reserved: ReadonlySet<string>,
  /** The questions marked hard, which come back spaced out. */
  hardKeys: readonly string[],
  /** Called when a plan is built or changed: for part of the course, as for a midterm, or all. */
  onScope: (part: boolean) => void,
  /** Keeps a plan left behind in the history; returns what takes it out again. */
  keep: (plan: PastPlan) => () => void,
) {
  const { CHAPTERS, TOPIC_HE } = course;
  const id = course.COURSE.number;
  const [saved, setSaved] = useStored<SavedPlan | null>(storageKey(id), null, parsePlan, toSaved);
  const today = useToday();

  const { data, reviewQuestion, syllabus, groups, count, cost } = usePlanData(course, reserved);
  // The topics the exam covers; none for all of them.
  const scope = useMemo(() => (saved ? scopeOf(saved, syllabus) : []), [saved, syllabus]);
  const covered = useMemo(() => new Set(topicsInScope(data.topics, scope)), [data, scope]);
  const plan = useMemo(
    () => saved && buildPlan({ saved, today, topics: topicsInScope(data.topics, scope) }),
    [saved, today, data, scope],
  );

  const { edit, forget, offered } = usePlanEdits(saved, setSaved);
  const { clearPlan: clear } = offered;
  const keepPast = useCallback(() => {
    const past = saved && pastPlan(saved, topicsInScope(data.topics, scope), new Date());
    return past ? keep(past) : () => undefined;
  }, [saved, data, scope, keep]);
  const clearPlan = useCallback(() => {
    const leave = keepPast();
    const back = clear();
    return () => {
      back();
      leave();
    };
  }, [keepPast, clear]);
  const { spreads, shownBefore, ladder, moreQuestion } = usePlanLadders({
    saved,
    plan,
    today,
    ladders: data.ladders,
    questions: data.questions,
    count,
    edit,
  });

  const day = usePlanToday({
    saved,
    setSaved,
    plan,
    today,
    hardKeys,
    questions: data.questions,
    topics: data.topics,
    covered,
    ladder,
    reviewQuestion,
    spreads,
    shownBefore,
  });
  const topic = useCallback(
    (key: string): PlanTopic => ({
      key,
      name: TOPIC_HE[key] ?? key,
      color: CHAPTERS.find((c) => c.key === data.chapterOf.get(key))?.color ?? 'var(--dark)',
      finished: saved?.finished.includes(key) ?? false,
      examShare: data.shares.get(key) ?? 0,
      days: saved ? daysOf(saved.spread, key) : 1,
    }),
    [TOPIC_HE, CHAPTERS, data, saved],
  );
  const setExam = useCallback(
    (day: Day, tuning: Tuning, known: readonly string[]) => {
      const now = dayOf(new Date());
      if (!examDayValid(day, now)) return;
      forget();
      onScope(tuning.scope.length > 0);
      // The last exam passed: this one starts over, and the plan for it is history.
      if (saved && daysBetween(now, saved.exam) < 0) keepPast();
      setSaved((previous) => {
        const tuned = tunePlan(planFor(day, previous, now), tuning, known);
        if (previous && daysBetween(now, previous.exam) >= 0) return tuned;
        // A new plan: days to spare spread the most asked topics over two days.
        const built = buildPlan({
          saved: tuned,
          today: now,
          topics: topicsInScope(data.topics, tuned.scope),
        });
        if (built.kind !== 'study') return tuned;
        const placed = new Set([...built.today, ...built.next.flatMap((d) => d.topics)]);
        const spread = autoSpreads(
          data.topics.filter((t) => placed.has(t)),
          built.openDays,
          (t) => count(t) >= 2 * LADDER_MIN,
        );
        return { ...tuned, spread };
      });
    },
    [saved, setSaved, data, count, forget, onScope, keepPast],
  );
  const upcoming = useMemo(
    () => (plan?.kind === 'study' ? plan.next.flatMap((d) => d.topics) : []),
    [plan],
  );
  const studyDays = useMemo(() => {
    if (!saved || plan?.kind !== 'study') return [];
    const last = plan.reviewFrom ? addDays(plan.reviewFrom, -1) : addDays(saved.exam, -1);
    const days: Day[] = [];
    for (let d = today; d <= last; d = addDays(d, 1)) days.push(d);
    return days;
  }, [saved, plan, today]);

  // The settings now, the same object while they stay, as the simulation's scope follows them.
  const tuning = useMemo(
    () =>
      saved
        ? {
            off: saved.off,
            offDates: saved.offDates,
            goal: saved.goal,
            scope: [...scope],
            reviewDays: saved.reviewDays,
          }
        : NO_TUNING,
    [saved, scope],
  );

  const ladderStart = useCallback(
    (key: string) => (shownBefore(key) ? (ladder(key)[shownBefore(key)]?.key ?? '') : ''),
    [ladder, shownBefore],
  );

  return {
    plan,
    exam: saved?.exam ?? null,
    today,
    topic,
    ladder,
    pool: (key: string) => data.questions.get(key) ?? [],
    ladderStart,
    moreQuestion,
    upcoming,
    studyDays,
    dropped: saved?.dropped ?? [],
    ...day,
    ...offered,
    clearPlan,
    reviewQuestion,
    canFinish: plan !== null && plan.kind !== 'over',
    walkAt: saved?.at ?? '',
    setExam,
    tuning,
    groups,
    syllabus,
    passCost: cost,
  } satisfies StudyPlanState;
}
