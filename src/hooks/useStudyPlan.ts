import { useCallback, useMemo } from 'react';
import type { CourseData } from '../courses/types';
import { topicChapters } from '../utils/insights';
import { chapterGroups } from '../utils/planTuning';
import { LADDER_MIN, LADDER_SIZE, sizedLadder } from '../utils/ladder';
import { autoSpreads, daysOf, spreadsBefore } from '../utils/planSpread';
import { addDays, daysBetween, dayOf, type Day } from '../utils/days';
import { passCost } from '../utils/passCost';
import type { Found } from '../utils/questionSearch';
import { topicPriority } from '../utils/priority';
import {
  addQuestion,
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
import { buildPlan, planLadders } from '../utils/studyPlan';
import { useStored } from './storage';
import { useToday } from './useToday';
import { usePlanEdits } from './usePlanEdits';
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
  /** Called when a plan is built or changed for part of the course, as for a midterm. */
  onPartScope: () => void,
) {
  const { EXAMS, CHAPTERS, TOPIC_HE, TRAPS, isExcluded } = course;
  const id = course.COURSE.number;
  const [saved, setSaved] = useStored<SavedPlan | null>(storageKey(id), null, parsePlan, toSaved);
  const today = useToday();

  const data = useMemo(() => {
    // How often a topic is asked counts every exam; what it may give leaves the reserved out.
    const ranked = topicPriority(EXAMS, isExcluded);
    return {
      ...planLadders(
        ranked.map((t) => t.topic),
        EXAMS,
        TRAPS,
        reserved,
      ),
      shares: new Map(ranked.map((t) => [t.topic, t.share])),
      chapterOf: topicChapters(EXAMS),
    };
  }, [EXAMS, TRAPS, isExcluded, reserved]);

  const reviewQuestion = useCallback(
    (topic: string, key: string): Found | null =>
      data.questions.get(topic)?.find((q) => q.key === key) ?? null,
    [data],
  );

  const syllabus = useMemo(() => Object.keys(TOPIC_HE), [TOPIC_HE]);
  // The topics the exam covers; none for all of them.
  const scope = useMemo(() => (saved ? scopeOf(saved, syllabus) : []), [saved, syllabus]);
  const covered = useMemo(() => new Set(topicsInScope(data.topics, scope)), [data, scope]);
  const plan = useMemo(
    () => saved && buildPlan({ saved, today, topics: topicsInScope(data.topics, scope) }),
    [saved, today, data, scope],
  );

  // Each topic's questions, as many as its share of the days, with those the student added. A
  // topic over several days goes on from the questions its earlier days gave (`shown`).
  const more = saved?.more;
  const perTopic = plan?.kind === 'study' ? plan.perTopic : LADDER_SIZE;
  const count = useCallback((t: string) => data.questions.get(t)?.length ?? 0, [data]);
  const spreads = useMemo(
    () => (saved ? spreadsBefore(saved, today, saved.size, count) : {}),
    [saved, today, count],
  );
  const shownBefore = useCallback((t: string) => spreads[t]?.shown ?? 0, [spreads]);
  const ladder = useCallback(
    (key: string) =>
      sizedLadder(
        data.ladders.get(key) ?? [],
        data.questions.get(key) ?? [],
        shownBefore(key) + perTopic + (more?.[key] ?? 0),
        0,
      ),
    [data, more, perTopic, shownBefore],
  );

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
  const { edit, forget, offered } = usePlanEdits(saved, setSaved);

  // The settings list the topics by chapter, as the syllabus does.
  const groups = useMemo(
    () => chapterGroups(data.topics, syllabus, data.chapterOf, CHAPTERS),
    [data, syllabus, CHAPTERS],
  );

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
      if (tuning.scope.length) onPartScope();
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
    [setSaved, data, count, forget, onPartScope],
  );
  // What aiming to pass would have cost on past exams, for the settings to say.
  const cost = useMemo(() => passCost(EXAMS, isExcluded), [EXAMS, isExcluded]);
  const moreQuestion = useCallback(
    (topic: string) =>
      plan &&
      plan.kind !== 'over' &&
      ladder(topic).length < (data.questions.get(topic)?.length ?? 0)
        ? () => {
            const all = data.questions.get(topic) ?? [];
            const next = ladder(topic).length + 1;
            edit((s) => addQuestion(s, topic));
            // The question the longer ladder ends with: the one the student is taken to.
            return sizedLadder(data.ladders.get(topic) ?? [], all, next, 0).at(-1)?.key ?? null;
          }
        : null,
    [plan, ladder, data, edit],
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

  return {
    plan,
    exam: saved?.exam ?? null,
    today,
    topic,
    ladder,
    moreQuestion,
    upcoming,
    studyDays,
    dropped: saved?.dropped ?? [],
    ...day,
    ...offered,
    reviewQuestion,
    canFinish: plan !== null && plan.kind !== 'over',
    walkAt: saved?.at ?? '',
    setExam,
    tuning: saved
      ? {
          off: saved.off,
          offDates: saved.offDates,
          goal: saved.goal,
          scope: [...scope],
          reviewDays: saved.reviewDays,
        }
      : NO_TUNING,
    groups,
    syllabus,
    passCost: cost,
  } satisfies StudyPlanState;
}
