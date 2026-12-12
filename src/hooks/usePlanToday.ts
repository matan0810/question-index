import { useMemo, type Dispatch, type SetStateAction } from 'react';
import { addDays, type Day } from '../utils/days';
import type { Rung } from '../utils/ladder';
import { pickReview } from '../utils/planReview';
import { hardDue, hardRecords } from '../utils/planHard';
import type { Spreads } from '../utils/planSpread';
import { walkSteps, type WalkTag } from '../utils/planWalk';
import { givenBefore, reviewedBefore, type SavedPlan } from '../utils/planSaved';
import type { Found } from '../utils/questionSearch';
import type { Plan } from '../utils/studyPlan';

interface Inputs {
  saved: SavedPlan | null;
  setSaved: Dispatch<SetStateAction<SavedPlan | null>>;
  plan: Plan | null;
  today: Day;
  /** The questions marked hard, which come back spaced out. */
  hardKeys: readonly string[];
  /** Every topic's questions, and the plan's topics in order. */
  questions: ReadonlyMap<string, readonly Found[]>;
  topics: readonly string[];
  /** The topics the exam covers. */
  covered: ReadonlySet<string>;
  ladder: (topic: string) => readonly Rung[];
  reviewQuestion: (topic: string, key: string) => Found | null;
  /** The topics over several days as they stand today. */
  spreads: Spreads;
  shownBefore: (topic: string) => number;
}

/**
 * What a day of the plan gives beyond its topics (the questions marked hard that come back, the
 * review question) and the walk through all of it; it keeps the day in the saved plan.
 */
export function usePlanToday(inputs: Inputs) {
  const { saved, setSaved, plan, today, hardKeys, questions, topics, covered } = inputs;
  const { ladder, reviewQuestion, spreads, shownBefore } = inputs;

  // The topic a question comes back under: its own when the plan has it, else the first.
  const topicOf = useMemo(() => {
    const map = new Map<string, string>();
    for (const [topic, found] of questions)
      for (const q of found)
        if (!map.has(q.key) || q.question.topic === topic) map.set(q.key, topic);
    return map;
  }, [questions]);

  // The hard questions followed, and those that come back today, kept through the day.
  const hard = useMemo(() => {
    if (!saved || plan?.kind !== 'study') return null;
    const records = hardRecords(saved.hard, hardKeys, saved.hardToday, saved.day, today);
    const marked = new Set(hardKeys);
    const lastDay = plan.reviewFrom ? addDays(plan.reviewFrom, -1) : addDays(saved.exam, -1);
    // A free day brings none back; they wait for the next day of study.
    const todays = plan.off
      ? []
      : saved.day === today
        ? saved.hardToday.filter((k) => marked.has(k))
        : hardDue(records, today, lastDay, (k) => topicOf.has(k));
    return { records, today: todays };
  }, [saved, plan, hardKeys, today, topicOf]);

  // The day's review question: kept through the day once given, else picked afresh.
  const review = useMemo(() => {
    if (!saved || plan?.kind !== 'study' || !plan.mix || plan.off) return null;
    if (saved.day === today && saved.review) {
      const owners = [...saved.finished, ...topics];
      const topic = owners.find((t) => reviewQuestion(t, saved.review));
      if (topic) return { topic, key: saved.review };
    }
    const picked = pickReview(
      saved.finished,
      reviewedBefore(saved, today),
      questions,
      new Map(saved.finished.map((t) => [t, ladder(t)])),
      covered,
    );
    return picked && { topic: picked.topic, key: picked.found.key };
  }, [saved, plan, today, topics, questions, covered, reviewQuestion, ladder]);

  // Today's topics and review question are kept for the rest of the day; on a new day they
  // count as given. Set while rendering, as React advises for state that follows other state.
  const reviewKey = review?.key ?? '';
  if (
    saved &&
    hard &&
    plan?.kind === 'study' &&
    !(
      saved.day === today &&
      saved.today.join() === plan.today.join() &&
      saved.review === reviewKey &&
      saved.hardToday.join() === hard.today.join() &&
      JSON.stringify(saved.hard) === JSON.stringify(hard.records) &&
      saved.size === plan.perTopic
    )
  )
    setSaved({
      ...saved,
      // On a new day, a topic over several days goes on from what its last day gave, the
      // questions added then included.
      spread: spreads,
      more:
        saved.day === today
          ? saved.more
          : Object.fromEntries(
              Object.entries(saved.more).filter(
                ([t]) => !(saved.today.includes(t) && saved.spread[t]),
              ),
            ),
      size: plan.perTopic,
      day: today,
      today: plan.today,
      given: givenBefore(saved, today),
      review: reviewKey,
      reviewed: reviewedBefore(saved, today),
      at: saved.day === today ? saved.at : '',
      hard: hard.records,
      hardToday: hard.today,
    });

  const hardToday = useMemo(
    () =>
      (hard?.today ?? []).flatMap((key) => {
        const topic = topicOf.get(key);
        return topic ? [{ topic, key }] : [];
      }),
    [hard, topicOf],
  );
  const walk = useMemo(() => {
    if (plan?.kind !== 'study') return [];
    const extras = [
      ...(review ? [{ ...review, tag: 'review' as WalkTag }] : []),
      ...hardToday.map((h) => ({ ...h, tag: 'hard' as WalkTag })),
    ].flatMap(({ topic, key, tag }) => {
      const found = reviewQuestion(topic, key);
      return found ? [{ topic, found, tag }] : [];
    });
    // A topic over several days walks only the questions its earlier days did not give.
    return walkSteps(plan.today, (t) => ladder(t).slice(shownBefore(t)), extras);
  }, [plan, ladder, review, hardToday, reviewQuestion, shownBefore]);

  return { review, hardToday, walk };
}
