/**
 * One practice session for every source (a topic's ladder, the questions marked hard, the day's
 * review question, today's walk): its questions one at a time, then an end that sums them up.
 * The steps are the walk's (`planWalk.ts`), so every session reads and moves the same way.
 */
import type { WalkStep } from './planWalk';

/**
 * A list of questions of one topic or of several, as a session's steps, in its order. Only the
 * walk goes topic by topic, so here no step ends a topic.
 */
export function sessionSteps<Q extends { key: string }>(
  questions: readonly Q[],
  topicOf: (q: Q) => string,
): WalkStep<Q>[] {
  const seen = new Set<string>();
  const steps: WalkStep<Q>[] = [];
  for (const found of questions)
    if (!seen.has(found.key)) {
      seen.add(found.key);
      steps.push({ topic: topicOf(found), found, tag: null, lastOfTopic: false });
    }
  return steps;
}

export interface SessionTally {
  done: number;
  hard: number;
  later: number;
}

/** How the session's questions stand by the student's marks, for its end. */
export function sessionTally(
  keys: readonly string[],
  isDone: (key: string) => boolean,
  hasLabel: (key: string, label: 'hard' | 'later') => boolean,
): SessionTally {
  const count = (test: (key: string) => boolean) => keys.filter(test).length;
  return {
    done: count(isDone),
    hard: count((k) => hasLabel(k, 'hard')),
    later: count((k) => hasLabel(k, 'later')),
  };
}

/** The topic after this one among those that can be practised, if any. */
export const nextTopic = (topics: readonly string[], topic: string): string | null => {
  const i = topics.indexOf(topic);
  return i < 0 ? null : (topics[i + 1] ?? null);
};
