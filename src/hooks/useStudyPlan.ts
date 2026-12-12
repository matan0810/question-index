import { useCallback, useMemo, useState } from 'react';
import type { CourseData } from '../courses/types';
import { topicChapters } from '../utils/insights';
import { chapterGroups, type ChapterGroup } from '../utils/planTuning';
import { LADDER_MIN, LADDER_SIZE, sizedLadder, type Rung } from '../utils/ladder';
import { pickReview } from '../utils/planReview';
import { autoSpreads, changeDays, daysOf, spreadsBefore } from '../utils/planSpread';
import { walkSteps, type WalkStep, type WalkTag } from '../utils/planWalk';
import { hardDue, hardRecords } from '../utils/planHard';
import { addDays, daysBetween } from '../utils/days';
import { passCost } from '../utils/passCost';
import type { Found } from '../utils/questionSearch';
import { topicPriority } from '../utils/priority';
import { dayOf, type Day } from '../utils/days';
import {
  addQuestion,
  addTopic,
  topicsUpTo,
  dropTopic,
  moveTopic,
  restoreTopic,
  examDayValid,
  givenBefore,
  parsePlan,
  planFor,
  reviewedBefore,
  toggleFinished,
  tunePlan,
  walkAt,
  NO_TUNING,
  type Tuning,
  type SavedPlan,
} from '../utils/planSaved';
import { buildPlan, planLadders, type Plan } from '../utils/studyPlan';
import { STRINGS } from '../strings';
import { useStored } from './storage';
import { useToday } from './useToday';
import type { TopicLink } from './useStudyGuide';
import { SAVED } from '../utils/savedKeys';

const storageKey = SAVED.plan;

/** A topic of the plan, ready to show, with how often it is asked. */
export interface PlanTopic extends TopicLink {
  /** The student marked it finished. */
  finished: boolean;
  /** The share of the course's exams that asked it, the recent ones counting more. */
  examShare: number;
  /** How many days it takes: more than 1 for a topic over several days. */
  days: number;
}

export interface StudyPlanState {
  plan: Plan | null;
  exam: Day | null;
  today: Day;
  topic: (key: string) => PlanTopic;
  /** The questions a topic gives, in order, with those the student added; none outside the plan. */
  ladder: (key: string) => readonly Rung[];
  /**
   * One more question on a topic's ladder, returning its key, while it has more to give; null
   * when it has not.
   */
  moreQuestion: (topic: string) => (() => string | null) | null;
  /** The topics of the days after today, which the student may bring into today. */
  upcoming: readonly string[];
  addTopic: (topic: string) => void;
  /** The days a topic may be put on: today to the last day of study. */
  studyDays: readonly Day[];
  /** Puts a topic on a day of the student's choosing; today brings it into today's. */
  moveTopic: (topic: string, day: Day) => void;
  /** The topics the student took out of the plan. */
  dropped: readonly string[];
  dropTopic: (topic: string) => void;
  /** A day more or less for a topic. */
  spreadTopic: (topic: string, by: 1 | -1) => void;
  restoreTopic: (topic: string) => void;
  /** The day's review question and its topic, from the middle of the plan on. */
  review: { topic: string; key: string } | null;
  /** The questions marked hard that come back today, each with its topic. */
  hardToday: readonly { topic: string; key: string }[];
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
  /** Builds the plan, or changes it, with the student's settings and the topics they know. */
  setExam: (day: Day, tuning: Tuning, known: readonly string[]) => void;
  /** The settings now, the defaults before a plan. */
  tuning: Tuning;
  /** The plan's topics by chapter, in syllabus order. */
  groups: readonly ChapterGroup[];
  /** Every topic in syllabus order: what "up to a topic" counts in. */
  syllabus: readonly string[];
  /** What aiming to pass would have cost on past exams, or null with too few. */
  passCost: { mean: number; worst: number } | null;
  /** The student's last change to the plan, with what puts it back; null after an undo. */
  lastChange: { message: string; undo: () => void } | null;
  /** Deletes the plan and returns what puts it back as it was: the way to undo. */
  clearPlan: () => () => void;
}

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
  const plan = useMemo(
    () =>
      saved && buildPlan({ saved, today, topics: topicsUpTo(data.topics, syllabus, saved.upTo) }),
    [saved, today, data, syllabus],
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

  // The topic a question comes back under: its own when the plan has it, else the first.
  const topicOf = useMemo(() => {
    const map = new Map<string, string>();
    for (const [topic, questions] of data.questions)
      for (const q of questions)
        if (!map.has(q.key) || q.question.topic === topic) map.set(q.key, topic);
    return map;
  }, [data]);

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
  // Every change to a plan that exists; none is made when there is no plan.
  const edit = useCallback(
    (change: (plan: SavedPlan) => SavedPlan) => setSaved((s) => s && change(s)),
    [setSaved],
  );
  // The student's own changes can be taken back, the last one at a time; where the walk
  // stopped is not a change and stays.
  const [last, setLast] = useState<{ message: string; before: SavedPlan } | null>(null);
  const change = useCallback(
    (message: string, apply: (plan: SavedPlan) => SavedPlan) => {
      if (!saved) return;
      setLast({ message, before: saved });
      edit(apply);
    },
    [saved, edit],
  );
  const lastChange = useMemo(
    () =>
      last && {
        message: last.message,
        undo: () => {
          setSaved((s) => s && { ...last.before, at: s.at });
          setLast(null);
        },
      },
    [last, setSaved],
  );
  const setWalkAt = useCallback(
    (key: string) => edit((s) => walkAt(s, key, dayOf(new Date()))),
    [edit],
  );

  const setExam = useCallback(
    (day: Day, tuning: Tuning, known: readonly string[]) => {
      const now = dayOf(new Date());
      if (!examDayValid(day, now)) return;
      setLast(null);
      setSaved((previous) => {
        const tuned = tunePlan(planFor(day, previous, now), tuning, known);
        if (previous && daysBetween(now, previous.exam) >= 0) return tuned;
        // A new plan: days to spare spread the most asked topics over two days.
        const built = buildPlan({
          saved: tuned,
          today: now,
          topics: topicsUpTo(data.topics, syllabus, tuned.upTo),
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
    [setSaved, data, syllabus, count],
  );
  // What aiming to pass would have cost on past exams, for the settings to say.
  const cost = useMemo(() => passCost(EXAMS, isExcluded), [EXAMS, isExcluded]);
  const clearPlan = useCallback(() => {
    const before = saved;
    setLast(null);
    setSaved(null);
    return () => setSaved(before);
  }, [saved, setSaved]);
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
  const bringTopic = useCallback(
    (topic: string) =>
      change(STRINGS.planChangedAdded, (s) => addTopic(s, topic, dayOf(new Date()))),
    [change],
  );
  const studyDays = useMemo(() => {
    if (!saved || plan?.kind !== 'study') return [];
    const last = plan.reviewFrom ? addDays(plan.reviewFrom, -1) : addDays(saved.exam, -1);
    const days: Day[] = [];
    for (let d = today; d <= last; d = addDays(d, 1)) days.push(d);
    return days;
  }, [saved, plan, today]);
  const move = useCallback(
    (topic: string, day: Day) =>
      change(STRINGS.planChangedMoved, (s) => moveTopic(s, topic, day, dayOf(new Date()))),
    [change],
  );
  const spreadTopic = useCallback(
    (topic: string, by: 1 | -1) =>
      change(by > 0 ? STRINGS.planChangedLonger : STRINGS.planChangedShorter, (s) => ({
        ...s,
        spread: changeDays(s.spread, topic, by),
      })),
    [change],
  );
  const drop = useCallback(
    (topic: string) => change(STRINGS.planChangedDropped, (s) => dropTopic(s, topic)),
    [change],
  );
  const restore = useCallback(
    (topic: string) => change(STRINGS.planChangedRestored, (s) => restoreTopic(s, topic)),
    [change],
  );
  const toggle = useCallback(
    (topic: string) =>
      change(
        saved?.finished.includes(topic)
          ? STRINGS.planChangedUnfinished
          : STRINGS.planChangedFinished,
        (s) => toggleFinished(s, topic),
      ),
    [change, saved],
  );

  return {
    plan,
    exam: saved?.exam ?? null,
    today,
    topic,
    ladder,
    moreQuestion,
    upcoming,
    addTopic: bringTopic,
    studyDays,
    moveTopic: move,
    dropped: saved?.dropped ?? [],
    dropTopic: drop,
    spreadTopic,
    restoreTopic: restore,
    review,
    hardToday,
    reviewQuestion,
    canFinish: plan !== null && plan.kind !== 'over',
    toggleFinished: toggle,
    walk,
    walkAt: saved?.at ?? '',
    setWalkAt,
    setExam,
    tuning: saved
      ? {
          off: saved.off,
          offDates: saved.offDates,
          goal: saved.goal,
          upTo: saved.upTo,
          reviewDays: saved.reviewDays,
        }
      : NO_TUNING,
    groups,
    syllabus,
    passCost: cost,
    lastChange,
    clearPlan,
  } satisfies StudyPlanState;
}
