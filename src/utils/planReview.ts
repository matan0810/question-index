/**
 * The day's review question, from the middle of the plan on: one question of a topic the
 * student marked finished. DESIGN.md, "Study plan".
 */

interface Keyed {
  key: string;
}

export interface Review<Q extends Keyed> {
  topic: string;
  found: Q;
}

/**
 * Of the finished topics, the one given the fewest review questions so far, then the one
 * finished first; its first question in ladder order that is not on its ladder and was not
 * given for review before. None when no finished topic has such a question left.
 */
export function pickReview<Q extends Keyed>(
  finished: readonly string[],
  reviewed: readonly string[],
  /** Each topic's questions in ladder order (`topicQuestions`). */
  questions: ReadonlyMap<string, readonly Q[]>,
  ladders: ReadonlyMap<string, readonly Keyed[]>,
): Review<Q> | null {
  const given = new Set(reviewed);
  let best: { review: Review<Q>; count: number } | null = null;
  for (const topic of finished) {
    const all = questions.get(topic) ?? [];
    const onLadder = new Set((ladders.get(topic) ?? []).map((r) => r.key));
    const found = all.find((q) => !onLadder.has(q.key) && !given.has(q.key));
    if (!found) continue;
    const count = all.filter((q) => given.has(q.key)).length;
    if (!best || count < best.count) best = { review: { topic, found }, count };
  }
  return best?.review ?? null;
}
