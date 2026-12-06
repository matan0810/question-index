import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CourseData, Exam } from '../courses/types';
import { questionKeysByTopic, topicChapters, topTopics } from '../utils/insights';
import { questionKey } from '../utils/keys';
import {
  buildPlan,
  dayOf,
  examDayValid,
  parsePlan,
  topicStanding,
  type Day,
  type Plan,
  type SavedPlan,
} from '../utils/studyPlan';
import { readStored } from './storage';
import type { TopicLink } from './useStudyGuide';

const storageKey = (courseId: string) => `plan_${courseId}`;

/** A topic of the plan, ready to show: how far the student got in it and how often it is asked. */
export interface PlanTopic extends TopicLink {
  solved: number;
  needed: number;
  /** The share of the course's exams that asked it. */
  examShare: number;
}

export interface StudyPlanState {
  plan: Plan | null;
  exam: Day | null;
  today: Day;
  topic: (key: string) => PlanTopic;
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
 * put while the student looks around. Only the exam's day and today's topics are saved.
 */
export function useStudyPlan(course: CourseData, isDone: (key: string) => boolean) {
  const { EXAMS, CHAPTERS, TOPIC_HE, isExcluded } = course;
  const id = course.COURSE.number;
  const [saved, setSaved] = useState(() =>
    readStored<SavedPlan | null>(localStorage.getItem(storageKey(id)), null, parsePlan),
  );
  const today = dayOf(new Date());

  const data = useMemo(() => {
    const ranked = topTopics(EXAMS, isExcluded, Infinity);
    return {
      topics: ranked.map((t) => t.topic),
      exams: new Map(ranked.map((t) => [t.topic, t.exams])),
      keys: questionKeysByTopic(EXAMS),
      chapterOf: topicChapters(EXAMS),
    };
  }, [EXAMS, isExcluded]);

  const standing = useCallback(
    (key: string) => topicStanding(data.keys.get(key) ?? [], isDone),
    [data, isDone],
  );
  const isTopicDone = useCallback(
    (key: string) => {
      const s = standing(key);
      return s.needed > 0 && s.solved >= s.needed;
    },
    [standing],
  );

  const plan = useMemo(
    () => saved && buildPlan({ saved, today, topics: data.topics, isTopicDone }),
    [saved, today, data, isTopicDone],
  );

  // Today's topics are kept for the rest of the day, so solving one does not pull in another.
  // Set while rendering, as React advises for state that follows other state.
  if (
    saved &&
    plan?.kind === 'study' &&
    !(saved.day === today && saved.today.join() === plan.today.join())
  )
    setSaved({ ...saved, day: today, today: plan.today });
  useEffect(() => save(id, saved), [id, saved]);

  const topic = useCallback(
    (key: string): PlanTopic => ({
      key,
      name: TOPIC_HE[key] ?? key,
      color: CHAPTERS.find((c) => c.key === data.chapterOf.get(key))?.color ?? 'var(--dark)',
      ...standing(key),
      examShare: EXAMS.length ? (data.exams.get(key) ?? 0) / EXAMS.length : 0,
    }),
    [TOPIC_HE, CHAPTERS, EXAMS, data, standing],
  );

  const fullExam = useMemo(() => {
    const newest = [...EXAMS].sort((a, b) => b.year - a.year);
    const fresh = newest.find((e) => !e.questions.some((q) => isDone(questionKey(e, q))));
    return fresh ?? newest[0] ?? null;
  }, [EXAMS, isDone]);

  const setExam = useCallback((day: Day) => {
    if (!examDayValid(day, dayOf(new Date()))) return;
    setSaved({ exam: day, day: '', today: [] });
  }, []);
  const clearPlan = useCallback(() => setSaved(null), []);

  return {
    plan,
    exam: saved?.exam ?? null,
    today,
    topic,
    fullExam,
    setExam,
    clearPlan,
  } satisfies StudyPlanState;
}
