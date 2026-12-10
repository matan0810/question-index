import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CourseData, Exam } from '../courses/types';
import { topicChapters } from '../utils/insights';
import type { Rung } from '../utils/ladder';
import { topicPriority } from '../utils/priority';
import {
  buildPlan,
  dayOf,
  examForReview,
  examDayValid,
  givenBefore,
  parsePlan,
  planFor,
  planLadders,
  type Day,
  type Plan,
  type SavedPlan,
} from '../utils/studyPlan';
import { readStored } from './storage';
import type { TopicLink } from './useStudyGuide';

const storageKey = (courseId: string) => `plan_${courseId}`;

/** A topic of the plan, ready to show, with how often it is asked. */
export interface PlanTopic extends TopicLink {
  /** The share of the course's exams that asked it, the recent ones counting more. */
  examShare: number;
}

export interface StudyPlanState {
  plan: Plan | null;
  exam: Day | null;
  today: Day;
  topic: (key: string) => PlanTopic;
  /** The questions a topic gives, in order; none for a topic outside the plan. */
  ladder: (key: string) => readonly Rung[];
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

  const ladder = useCallback((key: string) => data.ladders.get(key) ?? [], [data]);

  const plan = useMemo(
    () => saved && buildPlan({ saved, today, topics: data.topics }),
    [saved, today, data],
  );

  // Today's topics are kept for the rest of the day; on a new day they count as given.
  // Set while rendering, as React advises for state that follows other state.
  if (
    saved &&
    plan?.kind === 'study' &&
    !(saved.day === today && saved.today.join() === plan.today.join())
  )
    setSaved({ ...saved, day: today, today: plan.today, given: givenBefore(saved, today) });
  useEffect(() => save(id, saved), [id, saved]);

  const topic = useCallback(
    (key: string): PlanTopic => ({
      key,
      name: TOPIC_HE[key] ?? key,
      color: CHAPTERS.find((c) => c.key === data.chapterOf.get(key))?.color ?? 'var(--dark)',
      examShare: data.shares.get(key) ?? 0,
    }),
    [TOPIC_HE, CHAPTERS, data],
  );

  const fullExam = useMemo(() => examForReview(EXAMS, isDone, reserved), [EXAMS, isDone, reserved]);

  const setExam = useCallback((day: Day) => {
    const now = dayOf(new Date());
    if (!examDayValid(day, now)) return;
    setSaved((previous) => planFor(day, previous, now));
  }, []);
  const clearPlan = useCallback(() => setSaved(null), []);

  return {
    plan,
    exam: saved?.exam ?? null,
    today,
    topic,
    ladder,
    fullExam,
    setExam,
    clearPlan,
  } satisfies StudyPlanState;
}
