import type { Exam, Trap } from '../courses/types';
import { questionKeysByTopic } from './insights';
import { ladderSize, laddersOf, topicQuestions, type Candidate, type Rung } from './ladder';
import { examOfKey } from './reserved';
import { addDays, daysBetween, type Day } from './days';
import { PASS_SHARE, type SavedPlan, givenBefore, isOffDay, isReviewOff } from './planSaved';
import { daysOf, doneBefore } from './planSpread';

/**
 * The study plan: the course's topics spread over the days left before the exam, the most
 * asked first. It asks for nothing but the date. A topic is given once, on a day the student
 * opened the plan, and the topics not given yet are spread again from today on every visit, so
 * a missed day is spread over the days left instead of piling up. Only the student marks a
 * topic finished: that never moves the plan, but from its middle on it gives the day's review
 * question (`planReview.ts`).
 */

export interface PlanDay {
  day: Day;
  topics: string[];
  /** Of a topic over several days, which of its days this is, from 1. */
  parts?: Record<string, number>;
}

export type Plan =
  | { kind: 'over' }
  | {
      kind: 'study';
      daysLeft: number;
      /** Today's topics. */
      today: string[];
      /** Of today's topics over several days, which of its days today is, from 1. */
      todayParts: Record<string, number>;
      /** The days after today that still have topics. */
      next: PlanDay[];
      /** The first review day, or null when there is no time for one. */
      reviewFrom: Day | null;
      /** From the middle of the plan: each day also brings a review question. */
      mix: boolean;
      /** Today is a day the student keeps free: no topics, review or hard questions. */
      off: boolean;
      /** How many topics the goal leaves out. */
      outOfGoal: number;
      /** How many questions each topic gives, from the topics left and the days to them. */
      perTopic: number;
      /** The days of study from today on, those kept free left out. */
      openDays: number;
    }
  | {
      kind: 'review';
      daysLeft: number;
      /** Today is a review day the student keeps free. */
      off: boolean;
    };

export interface PlanInput {
  saved: SavedPlan;
  today: Day;
  /** Every topic of the syllabus, the most asked first. */
  topics: readonly string[];
}

/** To pass, the topics asked least stay out: a share of the syllabus, not of the exam. */
const inGoal = (goal: SavedPlan['goal'], topics: number): number =>
  goal === 'pass' ? Math.ceil(topics * PASS_SHARE) : topics;

/** Of the topics the exam covers, the most asked first, those the plan gives. */
export function aimedTopics(
  saved: Pick<SavedPlan, 'goal' | 'dropped'>,
  all: readonly string[],
): string[] {
  const dropped = new Set(saved.dropped);
  return all.slice(0, inGoal(saved.goal, all.length)).filter((t) => !dropped.has(t));
}

/**
 * The plan from today: the topics not given on an earlier day, in order, split evenly over
 * the days before the review days. Today's topics are the saved ones when they were saved
 * today.
 */
export function buildPlan({ saved, today, topics: all }: PlanInput): Plan {
  const daysLeft = daysBetween(today, saved.exam);
  if (daysLeft < 0) return { kind: 'over' };
  // On the exam day itself, what is left is the review.
  if (daysLeft === 0) return { kind: 'review', daysLeft, off: isReviewOff(saved, today) };
  const topics = aimedTopics(saved, all);
  const given = new Set(givenBefore(saved, today));
  const left = topics.filter((t) => !given.has(t));
  // The last days are review, unless the plan was made in them: then they go to topics.
  const reviewDays = saved.reviewDays;
  const inReview = reviewDays > 0 && daysLeft <= reviewDays && topics.some((t) => given.has(t));
  if (inReview || !left.length) return { kind: 'review', daysLeft, off: isReviewOff(saved, today) };
  const studyDays = Math.max(1, daysLeft - reviewDays);
  const review = reviewDays > 0 && daysLeft > reviewDays;

  // The days of study, by their distance from today, and those the student keeps free. When
  // every one is off, none is: the topics still need a day.
  const isOff = (i: number) => isOffDay(saved, addDays(today, i));
  const indexes = Array.from({ length: studyDays }, (_, i) => i);
  const kept = indexes.filter((i) => !isOff(i));
  const open = kept.length ? kept : indexes;
  const later = open.filter((i) => i > 0);
  // No open day after today: everything left is today's.
  const allToday = !later.length;

  // A topic the student put on a day goes there, off or not: a day passed means today, a day
  // past the study days means the last of them.
  const pinOf = (t: string): number | null => {
    const day = saved.pinned[t];
    return day === undefined ? null : Math.min(studyDays - 1, Math.max(0, daysBetween(today, day)));
  };
  const free = left.filter((t) => pinOf(t) === null);
  const pinnedOn = (i: number) => left.filter((t) => pinOf(t) === i);

  // Today's topics stay through the day, even when the student moved them all away; saved
  // topics the course no longer has are not a day, so today starts afresh.
  const keepSaved =
    saved.day === today && (!saved.today.length || saved.today.some((t) => all.includes(t)));
  const freshToday = allToday
    ? free
    : open[0] === 0
      ? free.slice(0, Math.ceil(free.length / open.length))
      : [];
  const todays = keepSaved
    ? [
        ...saved.today.filter((t) => left.includes(t) && (pinOf(t) ?? 0) === 0),
        ...(allToday ? free : []),
        ...pinnedOn(0),
      ].filter((t, i, list) => list.indexOf(t) === i)
    : [...freshToday, ...pinnedOn(0)];
  const rest = free.filter((t) => !todays.includes(t));
  const perDay = later.length ? Math.ceil(rest.length / later.length) : 0;
  // Each day's own topics, by its distance from today, before the topics over several days
  // come back on the open days after their first.
  const days = new Map<number, string[]>();
  for (let i = 1; i < studyDays; i++) {
    const j = later.indexOf(i);
    const spread = j < 0 ? [] : rest.slice(j * perDay, (j + 1) * perDay);
    days.set(i, [...spread, ...pinnedOn(i)]);
  }
  // A topic over several days goes on, after its first day, on the next open days.
  const parts = new Map<number, Record<string, number>>();
  const goOn = (topic: string, from: number, part: number) => {
    let at = part;
    for (const i of later) {
      if (i <= from || at > daysOf(saved.spread, topic)) continue;
      if (!days.get(i)?.includes(topic)) days.get(i)?.push(topic);
      parts.set(i, { ...parts.get(i), [topic]: at });
      at += 1;
    }
  };
  // Topics already begun on an earlier day come today, when today is a day of study, unless
  // the student moved one to a later day: it goes on there.
  const begun = topics.filter((t) => {
    const done = doneBefore(saved, today, t);
    return given.has(t) && done >= 1 && done < daysOf(saved.spread, t);
  });
  const goingOn = begun.filter((t) => (pinOf(t) ?? 0) === 0);
  for (const t of begun) {
    const i = pinOf(t) ?? 0;
    if (i === 0) continue;
    const part = doneBefore(saved, today, t) + 1;
    days.get(i)?.push(t);
    parts.set(i, { ...parts.get(i), [t]: part });
    goOn(t, i, part + 1);
  }
  const studyToday = allToday || open[0] === 0;
  const todayAll = studyToday ? [...goingOn.filter((t) => !todays.includes(t)), ...todays] : todays;
  const todayParts: Record<string, number> = {};
  for (const t of goingOn) {
    const part = doneBefore(saved, today, t) + 1;
    if (studyToday) todayParts[t] = part;
    goOn(t, 0, studyToday ? part + 1 : part);
  }
  for (const t of todays)
    if (daysOf(saved.spread, t) > 1) {
      todayParts[t] = 1;
      goOn(t, 0, 2);
    }
  for (const [i, list] of days)
    for (const t of [...list])
      if (daysOf(saved.spread, t) > 1 && !parts.get(i)?.[t]) {
        parts.set(i, { ...parts.get(i), [t]: 1 });
        goOn(t, i, 2);
      }
  const next: PlanDay[] = [];
  for (const [i, list] of days)
    if (list.length)
      next.push({
        day: addDays(today, i),
        topics: list,
        ...(parts.has(i) && { parts: parts.get(i) }),
      });
  // The days a topic over several days still takes count as topics, for its share of questions.
  const more = (t: string) =>
    daysOf(saved.spread, t) - (given.has(t) ? doneBefore(saved, today, t) : 0) - 1;
  const units = left.length + begun.length + [...left, ...begun].reduce((n, t) => n + more(t), 0);
  return {
    kind: 'study',
    daysLeft,
    today: todayAll,
    todayParts,
    next,
    reviewFrom: review ? addDays(today, studyDays) : null,
    // The middle: half the topics given on earlier days. By topics rather than by date, so it
    // follows the plan when a missed day spread its topics over the days left.
    mix: topics.filter((t) => given.has(t)).length * 2 >= topics.length,
    off: kept.length > 0 && isOff(0),
    outOfGoal: all.length - inGoal(saved.goal, all.length),
    perTopic: ladderSize(units, open.length),
    openDays: open.length,
  };
}

/**
 * The plan's topics and the questions it may give for each: none from the exams kept clean
 * for a practice exam. A topic left with no question to practise leaves the plan, or it
 * would wait there forever with nothing to open.
 */
export function practiceTopics(
  ranked: readonly string[],
  keys: ReadonlyMap<string, readonly string[]>,
  reserved: ReadonlySet<string>,
): { topics: string[]; keys: Map<string, string[]> } {
  const practice = new Map<string, string[]>();
  for (const topic of ranked) {
    const left = (keys.get(topic) ?? []).filter((k) => !reserved.has(examOfKey(k)));
    if (left.length) practice.set(topic, left);
  }
  return { topics: [...practice.keys()], keys: practice };
}

/**
 * The plan's topics, in order, the ladder each one gives (`src/utils/ladder.ts`) and all the
 * questions it may give, in ladder order, never from a reserved exam. A topic left with no
 * question to give drops out.
 */
export function planLadders(
  ranked: readonly string[],
  exams: readonly Exam[],
  traps: readonly Trap[],
  reserved: ReadonlySet<string>,
): { topics: string[]; ladders: Map<string, Rung[]>; questions: Map<string, Candidate[]> } {
  const { keys } = practiceTopics(ranked, questionKeysByTopic(exams), reserved);
  const questions = topicQuestions(exams, keys);
  const ladders = laddersOf(questions, traps);
  return { topics: ranked.filter((t) => ladders.has(t)), ladders, questions };
}
