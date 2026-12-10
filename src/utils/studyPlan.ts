import type { Exam, Trap } from '../courses/types';
import { questionKey } from './keys';
import { examsNewestFirst } from './examTime';
import { questionKeysByTopic } from './insights';
import { laddersOf, topicQuestions, type Candidate, type Rung } from './ladder';
import { examOfKey } from './reserved';
import { addDays, daysBetween, isDay, type Day } from './days';
import { parseHard, type HardRecords } from './planHard';

export { addDays, dayOf, daysBetween, isDay, weekday, type Day } from './days';

/**
 * The study plan: the course's topics spread over the days left before the exam, the most
 * asked first. It asks for nothing but the date. A topic is given once, on a day the student
 * opened the plan, and the topics not given yet are spread again from today on every visit, so
 * a missed day is spread over the days left instead of piling up. Only the student marks a
 * topic finished: that never moves the plan, but from its middle on it gives the day's review
 * question (`planReview.ts`).
 */

/** The last days before the exam go to review: what was marked hard, and one full exam. */
export const REVIEW_DAYS = 2;
/** How far ahead an exam date may be. */
export const MAX_DAYS_AHEAD = 365;
/**
 * At most this many topics or questions are remembered in a list, today's topics included: a
 * late plan may give a whole syllabus in a day, and no course has nearly as many.
 */
export const MAX_LIST = 300;
/** A topic name or a question key is never longer than this. */
const MAX_NAME = 100;
/** At most this many questions are added to one topic's ladder; none has nearly as many. */
export const MAX_MORE = 100;

/** What is saved on the device: the exam's day, the topics given and what the student did. */
export interface SavedPlan {
  exam: Day;
  /** The day `today` and `review` were given on: they stay the same through that day. */
  day: Day;
  today: string[];
  /** The topics given on earlier days, which are not given again. */
  given: string[];
  /** The topics the student marked finished, in the order marked. */
  finished: string[];
  /** The day's review question, or none. */
  review: string;
  /** The review questions of earlier days, which are not given again. */
  reviewed: string[];
  /** Questions the student added to a topic's ladder, by topic. */
  more: Record<string, number>;
  /** Where the walk through today's questions stopped: a question's key, for this day only. */
  at: string;
  /** The questions marked hard that the plan follows, to bring them back spaced out. */
  hard: HardRecords;
  /** The hard questions that came back on `day`. */
  hardToday: string[];
  /** Topics the student took out of the plan, in the order taken out. */
  dropped: string[];
  /** Topics the student put on a day of their choosing, by topic. */
  pinned: Record<string, Day>;
}

/** Whether `exam` is a date the plan can be built for, seen from `today`. */
export function examDayValid(exam: Day, today: Day): boolean {
  const left = daysBetween(today, exam);
  return isDay(exam) && left >= 1 && left <= MAX_DAYS_AHEAD;
}

const isName = (value: unknown): value is string =>
  typeof value === 'string' && value.length > 0 && value.length <= MAX_NAME;

const topicList = (value: unknown, cap: number): string[] =>
  Array.isArray(value) ? [...new Set(value.filter(isName))].slice(0, cap) : [];

const pinnedDays = (value: unknown): Record<string, Day> => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {};
  const days = Object.entries(value)
    .filter((e): e is [string, Day] => isName(e[0]) && isDay(e[1]))
    .slice(0, MAX_LIST);
  return Object.fromEntries(days);
};

const moreCounts = (value: unknown): Record<string, number> => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {};
  const counts = Object.entries(value)
    .filter(
      (e): e is [string, number] =>
        isName(e[0]) && Number.isInteger(e[1]) && e[1] >= 1 && e[1] <= MAX_MORE,
    )
    .slice(0, MAX_LIST);
  return Object.fromEntries(counts);
};

/** Reads a saved plan back; anything else means no plan. A plan saved before `given` has none. */
export function parsePlan(value: unknown): SavedPlan | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const exam: unknown = Reflect.get(value, 'exam');
  const day: unknown = Reflect.get(value, 'day');
  const review: unknown = Reflect.get(value, 'review');
  const at: unknown = Reflect.get(value, 'at');
  if (!isDay(exam)) return undefined;
  return {
    exam,
    day: isDay(day) ? day : '',
    today: topicList(Reflect.get(value, 'today'), MAX_LIST),
    given: topicList(Reflect.get(value, 'given'), MAX_LIST),
    finished: topicList(Reflect.get(value, 'finished'), MAX_LIST),
    review: isName(review) ? review : '',
    reviewed: topicList(Reflect.get(value, 'reviewed'), MAX_LIST),
    more: moreCounts(Reflect.get(value, 'more')),
    at: isName(at) ? at : '',
    hard: parseHard(Reflect.get(value, 'hard')),
    hardToday: topicList(Reflect.get(value, 'hardToday'), MAX_LIST),
    dropped: topicList(Reflect.get(value, 'dropped'), MAX_LIST),
    pinned: pinnedDays(Reflect.get(value, 'pinned')),
  };
}

/** The topics given before `today`: on a new day, the last day's topics join them. */
export function givenBefore(saved: SavedPlan, today: Day): string[] {
  if (saved.day === today) return saved.given;
  return [...new Set([...saved.given, ...saved.today])].slice(0, MAX_LIST);
}

/** The review questions given before `today`: on a new day, the last day's joins them. */
export function reviewedBefore(saved: SavedPlan, today: Day): string[] {
  if (saved.day === today || !saved.review) return saved.reviewed;
  return [...new Set([...saved.reviewed, saved.review])].slice(0, MAX_LIST);
}

/**
 * A plan for a new exam day. Changing the day of the same exam keeps what was given and what
 * the student finished; a new exam, after the last one passed, starts over.
 */
export function planFor(exam: Day, previous: SavedPlan | null, today: Day): SavedPlan {
  const fresh = { exam, day: '', today: [], review: '', at: '', hardToday: [] };
  if (previous === null || daysBetween(today, previous.exam) < 1)
    return {
      ...fresh,
      given: [],
      finished: [],
      reviewed: [],
      more: {},
      hard: {},
      dropped: [],
      pinned: {},
    };
  return {
    ...fresh,
    given: givenBefore(previous, today),
    finished: previous.finished,
    reviewed: reviewedBefore(previous, today),
    more: previous.more,
    hard: previous.hard,
    dropped: previous.dropped,
    pinned: previous.pinned,
  };
}

/** One more question on a topic's ladder, kept for the rest of the plan. */
export function addQuestion(saved: SavedPlan, topic: string): SavedPlan {
  const count = Math.min(MAX_MORE, (saved.more[topic] ?? 0) + 1);
  return { ...saved, more: { ...saved.more, [topic]: count } };
}

/**
 * One more topic for today, as the student asks: it joins today's topics and leaves the days
 * after, which get lighter. Only once today's topics were saved for today.
 */
export function addTopic(saved: SavedPlan, topic: string, today: Day): SavedPlan {
  if (saved.day !== today || saved.today.includes(topic)) return saved;
  return {
    ...saved,
    today: [...saved.today, topic].slice(0, MAX_LIST),
    pinned: withoutKey(saved.pinned, topic),
  };
}

const withoutKey = <T>(record: Record<string, T>, key: string): Record<string, T> =>
  Object.fromEntries(Object.entries(record).filter(([k]) => k !== key));

/**
 * A topic put on a day of the student's choosing: today joins today's topics, any other day
 * takes it out of today's and keeps it there (`buildPlan` brings it within the study days).
 */
export function moveTopic(saved: SavedPlan, topic: string, day: Day, today: Day): SavedPlan {
  if (day === today) return addTopic(saved, topic, today);
  if (!isDay(day) || daysBetween(today, day) < 1) return saved;
  const pinned = { ...withoutKey(saved.pinned, topic), [topic]: day };
  return {
    ...saved,
    today: saved.today.filter((t) => t !== topic),
    pinned: Object.fromEntries(Object.entries(pinned).slice(-MAX_LIST)),
  };
}

/** A topic out of the plan, from every day, until the student brings it back. */
export function dropTopic(saved: SavedPlan, topic: string): SavedPlan {
  if (saved.dropped.includes(topic)) return saved;
  return {
    ...saved,
    today: saved.today.filter((t) => t !== topic),
    dropped: [...saved.dropped, topic].slice(0, MAX_LIST),
    pinned: withoutKey(saved.pinned, topic),
  };
}

/** A dropped topic back in the plan, wherever its order puts it. */
export function restoreTopic(saved: SavedPlan, topic: string): SavedPlan {
  return { ...saved, dropped: saved.dropped.filter((t) => t !== topic) };
}

/** Where the walk through today's questions stopped, kept for the rest of today only. */
export function walkAt(saved: SavedPlan, key: string, today: Day): SavedPlan {
  if (saved.day !== today || saved.at === key || !isName(key)) return saved;
  return { ...saved, at: key };
}

/** Marks a topic finished, or not any more. Only the student decides. */
export function toggleFinished(saved: SavedPlan, topic: string): SavedPlan {
  const finished = saved.finished.includes(topic)
    ? saved.finished.filter((t) => t !== topic)
    : [...saved.finished, topic].slice(0, MAX_LIST);
  return { ...saved, finished };
}

export interface PlanDay {
  day: Day;
  topics: string[];
}

export type Plan =
  | { kind: 'over' }
  | {
      kind: 'study';
      daysLeft: number;
      /** Today's topics. */
      today: string[];
      /** The days after today that still have topics. */
      next: PlanDay[];
      /** The first review day, or null when there is no time for one. */
      reviewFrom: Day | null;
      /** From the middle of the plan: each day also brings a review question. */
      mix: boolean;
    }
  | { kind: 'review'; daysLeft: number };

export interface PlanInput {
  saved: SavedPlan;
  today: Day;
  /** Every topic of the syllabus, the most asked first. */
  topics: readonly string[];
}

/**
 * The plan from today: the topics not given on an earlier day, in order, split evenly over
 * the days before the review days. Today's topics are the saved ones when they were saved
 * today.
 */
export function buildPlan({ saved, today, topics: all }: PlanInput): Plan {
  const daysLeft = daysBetween(today, saved.exam);
  if (daysLeft < 1) return { kind: 'over' };
  const dropped = new Set(saved.dropped);
  const topics = all.filter((t) => !dropped.has(t));
  const given = new Set(givenBefore(saved, today));
  const left = topics.filter((t) => !given.has(t));
  // The last days are review, unless the plan was made in them: then they go to topics.
  const inReview = daysLeft <= REVIEW_DAYS && topics.some((t) => given.has(t));
  if (inReview || !left.length) return { kind: 'review', daysLeft };
  const studyDays = Math.max(1, daysLeft - REVIEW_DAYS);
  const review = daysLeft > REVIEW_DAYS;

  // A topic the student put on a day goes there: a day passed means today, a day past the
  // study days means the last of them.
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
  const perDay = Math.ceil(free.length / studyDays);
  // On the last study day everything left is today's.
  const fresh = studyDays === 1 ? left : [...free.slice(0, perDay), ...pinnedOn(0)];
  const todays = keepSaved
    ? [
        ...saved.today.filter(
          (t) => left.includes(t) && (studyDays === 1 || (pinOf(t) ?? 0) === 0),
        ),
        ...(studyDays === 1 ? left : pinnedOn(0)).filter((t) => !saved.today.includes(t)),
      ]
    : fresh;
  const rest = free.filter((t) => !todays.includes(t));
  const restPerDay = studyDays > 1 ? Math.ceil(rest.length / (studyDays - 1)) : 0;
  const next: PlanDay[] = [];
  for (let i = 1; i < studyDays; i++) {
    const day = [...rest.slice((i - 1) * restPerDay, i * restPerDay), ...pinnedOn(i)];
    if (day.length) next.push({ day: addDays(today, i), topics: day });
  }
  return {
    kind: 'study',
    daysLeft,
    today: todays,
    next,
    reviewFrom: review ? addDays(today, studyDays) : null,
    // The middle: half the topics given on earlier days. By topics rather than by date, so it
    // follows the plan when a missed day spread its topics over the days left.
    mix: topics.filter((t) => given.has(t)).length * 2 >= topics.length,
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

/**
 * The full exam for the last days: one kept clean for it if one is still untouched, else the
 * newest with nothing solved in it, else the newest.
 */
export function examForReview(
  exams: readonly Exam[],
  isDone: (key: string) => boolean,
  reserved: ReadonlySet<string> = new Set(),
): Exam | null {
  const newest = examsNewestFirst(exams);
  const untouched = (e: Exam) => !e.questions.some((q) => isDone(questionKey(e, q)));
  return (
    newest.find((e) => reserved.has(e.code) && untouched(e)) ??
    newest.find(untouched) ??
    newest[0] ??
    null
  );
}
