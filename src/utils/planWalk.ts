/**
 * A walk through the day's questions, one at a time: each of today's topics with the questions
 * its ladder gives (those the student added included), then the day's review question. A
 * question two topics share is walked once, under the first.
 */

/** The address of the screen after the last question. */
export const WALK_END = 'end';

export interface WalkStep<Q extends { key: string }> {
  topic: string;
  found: Q;
  /** The day's review question. */
  review: boolean;
  /** The last question of its topic in the walk, where the topic can be marked finished. */
  lastOfTopic: boolean;
}

export function walkSteps<Q extends { key: string }>(
  topics: readonly string[],
  ladder: (topic: string) => readonly Q[],
  review: { topic: string; found: Q } | null,
): WalkStep<Q>[] {
  const seen = new Set<string>();
  const steps: WalkStep<Q>[] = [];
  for (const topic of topics) {
    const own = ladder(topic).filter((found) => !seen.has(found.key));
    own.forEach((found, i) => {
      seen.add(found.key);
      steps.push({ topic, found, review: false, lastOfTopic: i === own.length - 1 });
    });
  }
  if (review && !seen.has(review.found.key))
    steps.push({ topic: review.topic, found: review.found, review: true, lastOfTopic: false });
  return steps;
}

/** The step a question's key stands for; an unknown key means the first. */
export function walkIndex(steps: readonly WalkStep<{ key: string }>[], key: string): number {
  return Math.max(
    0,
    steps.findIndex((s) => s.found.key === key),
  );
}

/** Where "start the day" opens: where the walk stopped today, else its first question. */
export function walkResume(steps: readonly WalkStep<{ key: string }>[], at: string): number | null {
  if (!steps.length) return null;
  const i = steps.findIndex((s) => s.found.key === at);
  return i < 0 ? 0 : i;
}
