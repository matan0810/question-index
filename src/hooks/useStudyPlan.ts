import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CourseData, Exam } from '../courses/types';
import { topicChapters } from '../utils/insights';
import { withMore, type Rung } from '../utils/ladder';
import { pickReview } from '../utils/planReview';
import { walkSteps, type WalkStep } from '../utils/planWalk';
import type { Found } from '../utils/questionSearch';
import { topicPriority } from '../utils/priority';
import {
  addQuestion,
  addTopic,
  buildPlan,
  dayOf,
  examForReview,
  examDayValid,
  givenBefore,
  parsePlan,
  planFor,
  planLadders,
  reviewedBefore,
  toggleFinished,
  walkAt,
  type Day,
  type Plan,
  type SavedPlan,
} from '../utils/studyPlan';
import { readStored } from './storage';
import type { TopicLink } from './useStudyGuide';

const storageKey = (courseId: string) => `plan_${courseId}`;

/** A topic of the plan, ready to show, with how often it is asked. */
export interface PlanTopic extends TopicLink {
  /** The student marked it finished. */
  finished: boolean;
  /** The share of the course's exams that asked it, the recent ones counting more. */
  examShare: number;
}

export interface StudyPlanState {
  plan: Plan | null;
  exam: Day | null;
  today: Day;
  topic: (key: string) => PlanTopic;
  /** The questions a topic gives, in order, with those the student added; none outside the plan. */
  ladder: (key: string) => readonly Rung[];
  /** One more question on a topic's ladder, while it has more to give; null when it has not. */
  moreQuestion: (topic: string) => (() => void) | null;
  /** The topics of the days after today, which the student may bring into today. */
  upcoming: readonly string[];
  addTopic: (topic: string) => void;
  /** The day's review question and its topic, from the middle of the plan on. */
  review: { topic: string; key: string } | null;
  /** One question the plan may give for a topic, or null for one it may not. */
  reviewQuestion: (topic: string, key: string) => Found | null;
  /** A plan is running, so a topic can be marked finished. */
  canFinish: boolean;
  toggleFinished: (topic: string) => void;
  /** Today's questions one at a time: today's topics, then the review question. */
  walk: readonly WalkStep<Found>[];
  /** Where the walk stopped today: a question's key, or none. */
  walkAt: string;
  setWalkAt: (key: string) => void;
  /** For the last days: the newest exam with nothing solved in it, else the newest. */
  fullExam: Exam | null;
  setExam: (day: Day) => void;
  clearPlan: () => void;
}

const save = (courseId: string, plan: SavedPlan | null) => {
  if (plan) localStorage.setItem(storageKey(courseId), JSON.stringify(plan));
  else localStorage.removeItem(storageKey(courseId));
};

/**
 * The course's study plan, over all its exams rather than the header's filters, so it stays
 * put while the student looks around. It never gives a question of an exam kept clean for a
 * practice exam (`reserved`). Only the exam's day and the topics given are saved.
 */
export function useStudyPlan(
  course: CourseData,
  isDone: (key: string) => boolean,
  reserved: ReadonlySet<string>,
) {
  const { EXAMS, CHAPTERS, TOPIC_HE, TRAPS, isExcluded } = course;
  const id = course.COURSE.number;
  const [saved, setSaved] = useState(() =>
    readStored<SavedPlan | null>(localStorage.getItem(storageKey(id)), null, parsePlan),
  );
  const today = dayOf(new Date());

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

  const more = saved?.more;
  const ladder = useCallback(
    (key: string) =>
      withMore(data.ladders.get(key) ?? [], data.questions.get(key) ?? [], more?.[key] ?? 0),
    [data, more],
  );
  const reviewQuestion = useCallback(
    (topic: string, key: string): Found | null =>
      data.questions.get(topic)?.find((q) => q.key === key) ?? null,
    [data],
  );

  const plan = useMemo(
    () => saved && buildPlan({ saved, today, topics: data.topics }),
    [saved, today, data],
  );

  // The day's review question: kept through the day once given, else picked afresh.
  const review = useMemo(() => {
    if (!saved || plan?.kind !== 'study' || !plan.mix) return null;
    if (saved.day === today && saved.review) {
      const owners = [...saved.finished, ...data.topics];
      const topic = owners.find((t) => reviewQuestion(t, saved.review));
      if (topic) return { topic, key: saved.review };
    }
    const picked = pickReview(
      saved.finished,
      reviewedBefore(saved, today),
      data.questions,
      new Map(saved.finished.map((t) => [t, ladder(t)])),
    );
    return picked && { topic: picked.topic, key: picked.found.key };
  }, [saved, plan, today, data, reviewQuestion, ladder]);

  // Today's topics and review question are kept for the rest of the day; on a new day they
  // count as given. Set while rendering, as React advises for state that follows other state.
  const reviewKey = review?.key ?? '';
  if (
    saved &&
    plan?.kind === 'study' &&
    !(saved.day === today && saved.today.join() === plan.today.join() && saved.review === reviewKey)
  )
    setSaved({
      ...saved,
      day: today,
      today: plan.today,
      given: givenBefore(saved, today),
      review: reviewKey,
      reviewed: reviewedBefore(saved, today),
      at: saved.day === today ? saved.at : '',
    });
  useEffect(() => save(id, saved), [id, saved]);

  const topic = useCallback(
    (key: string): PlanTopic => ({
      key,
      name: TOPIC_HE[key] ?? key,
      color: CHAPTERS.find((c) => c.key === data.chapterOf.get(key))?.color ?? 'var(--dark)',
      finished: saved?.finished.includes(key) ?? false,
      examShare: data.shares.get(key) ?? 0,
    }),
    [TOPIC_HE, CHAPTERS, data, saved],
  );

  const walk = useMemo(() => {
    if (plan?.kind !== 'study') return [];
    const found = review && reviewQuestion(review.topic, review.key);
    return walkSteps(plan.today, ladder, review && found ? { topic: review.topic, found } : null);
  }, [plan, ladder, review, reviewQuestion]);
  const setWalkAt = useCallback(
    (key: string) => setSaved((s) => s && walkAt(s, key, dayOf(new Date()))),
    [],
  );

  const fullExam = useMemo(() => examForReview(EXAMS, isDone, reserved), [EXAMS, isDone, reserved]);

  const setExam = useCallback((day: Day) => {
    const now = dayOf(new Date());
    if (!examDayValid(day, now)) return;
    setSaved((previous) => planFor(day, previous, now));
  }, []);
  const clearPlan = useCallback(() => setSaved(null), []);
  const moreQuestion = useCallback(
    (topic: string) =>
      plan &&
      plan.kind !== 'over' &&
      ladder(topic).length < (data.questions.get(topic)?.length ?? 0)
        ? () => setSaved((s) => s && addQuestion(s, topic))
        : null,
    [plan, ladder, data],
  );
  const upcoming = useMemo(
    () => (plan?.kind === 'study' ? plan.next.flatMap((d) => d.topics) : []),
    [plan],
  );
  const bringTopic = useCallback(
    (topic: string) => setSaved((s) => s && addTopic(s, topic, dayOf(new Date()))),
    [],
  );
  const toggle = useCallback((topic: string) => setSaved((s) => s && toggleFinished(s, topic)), []);

  return {
    plan,
    exam: saved?.exam ?? null,
    today,
    topic,
    ladder,
    moreQuestion,
    upcoming,
    addTopic: bringTopic,
    review,
    reviewQuestion,
    canFinish: plan !== null && plan.kind !== 'over',
    toggleFinished: toggle,
    walk,
    walkAt: saved?.at ?? '',
    setWalkAt,
    fullExam,
    setExam,
    clearPlan,
  } satisfies StudyPlanState;
}
