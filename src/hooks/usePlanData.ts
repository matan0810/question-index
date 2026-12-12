import { useCallback, useMemo } from 'react';
import type { CourseData } from '../courses/types';
import { topicChapters } from '../utils/insights';
import { chapterGroups } from '../utils/planTuning';
import { passCost } from '../utils/passCost';
import type { Found } from '../utils/questionSearch';
import { topicPriority } from '../utils/priority';
import { planLadders } from '../utils/studyPlan';

/**
 * What the plan draws on, from the course alone: its topics, most worth studying first, with
 * their questions and ladders (never of a reserved exam), how often each is asked, the
 * syllabus and its chapters, and what aiming to pass would have cost.
 */
export function usePlanData(course: CourseData, reserved: ReadonlySet<string>) {
  const { EXAMS, CHAPTERS, TOPIC_HE, TRAPS, isExcluded } = course;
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
  // The settings list the topics by chapter, as the syllabus does.
  const groups = useMemo(
    () => chapterGroups(data.topics, syllabus, data.chapterOf, CHAPTERS),
    [data, syllabus, CHAPTERS],
  );
  const count = useCallback((t: string) => data.questions.get(t)?.length ?? 0, [data]);
  // What aiming to pass would have cost on past exams, for the settings to say.
  const cost = useMemo(() => passCost(EXAMS, isExcluded), [EXAMS, isExcluded]);
  return { data, reviewQuestion, syllabus, groups, count, cost };
}
