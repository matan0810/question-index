import type { Exam, Trap } from '../courses/types';
import { questionKeysByTopic } from './insights';
import { laddersOf, topicQuestions, type Candidate, type Rung } from './ladder';
import { examOfKey } from './reserved';
import { addDays, daysBetween, isDay, weekday, type Day } from './days';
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
/** To pass, the plan keeps this share of the syllabus, the topics asked most. */
export const PASS_SHARE = 0.7;
/** What the student aims for; the whole syllabus by default. */
export type Goal = 'full' | 'pass';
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
  /** The weekdays the student keeps free, 0 for Sunday. */
  off: number[];
  /** Days that break the weekly rule: free on a study weekday, or study on a free one. */
  offDates: Day[];
  goal: Goal;
  /** The last topic of the syllabus the exam covers, as for a midterm; '' for all of it. */
  upTo: string;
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

const weekdayList = (value: unknown): number[] =>
  Array.isArray(value)
    ? [...new Set(value.filter((d): d is number => Number.isInteger(d) && d >= 0 && d <= 6))]
    : [];

/** The student's own settings of a plan, read back; anything else means the default. */
export function parseTuning(value: object): Tuning {
  const dates: unknown = Reflect.get(value, 'offDates');
  const goal: unknown = Reflect.get(value, 'goal');
  const upTo: unknown = Reflect.get(value, 'upTo');
  return {
    off: weekdayList(Reflect.get(value, 'off')),
    offDates: Array.isArray(dates) ? [...new Set(dates.filter(isDay))].slice(0, MAX_LIST) : [],
    goal: goal === 'pass' ? 'pass' : 'full',
    upTo: isName(upTo) ? upTo : '',
  };
}

/**
 * A day the student keeps free: its weekday is off, unless the day itself was flipped back to
 * study; or the day itself was flipped off. One list of flipped days serves both ways.
 */
export const isOffDay = (tuning: Pick<Tuning, 'off' | 'offDates'>, day: Day): boolean =>
  tuning.off.includes(weekday(day)) !== tuning.offDates.includes(day);
/** A review day is freed only on its own, never by its weekday. */
export const isReviewOff = (tuning: Pick<Tuning, 'offDates'>, day: Day): boolean =>
  tuning.offDates.includes(day);

/** What the student may set beyond the date, all optional. */
export type Tuning = Pick<SavedPlan, 'off' | 'offDates' | 'goal' | 'upTo'>;
export const NO_TUNING: Tuning = { off: [], offDates: [], goal: 'full', upTo: '' };

/**
 * The topics an exam up to `upTo` covers: those up to it in the syllabus, in their own order.
 * All of them when `upTo` is '' or a topic the syllabus no longer has.
 */
export function topicsUpTo(
  topics: readonly string[],
  syllabus: readonly string[],
  upTo: string,
): readonly string[] {
  const last = syllabus.indexOf(upTo);
  if (last < 0) return topics;
  const covered = new Set(syllabus.slice(0, last + 1));
  return topics.filter((t) => covered.has(t));
}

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
    ...parseTuning(value),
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
      ...NO_TUNING,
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
    off: previous.off,
    offDates: previous.offDates,
    goal: previous.goal,
    upTo: previous.upTo,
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

/**
 * The student's settings: the days kept free, the goal, and the topics they already know or
 * leave out, which leave the plan. A topic newly known counts as finished, so the plan's
 * review may come back to it.
 */
export function tunePlan(saved: SavedPlan, tuning: Tuning, known: readonly string[]): SavedPlan {
  const out = [...new Set(known.filter(isName))].slice(0, MAX_LIST);
  const fresh = out.filter((t) => !saved.dropped.includes(t) && !saved.finished.includes(t));
  return {
    ...saved,
    ...parseTuning(tuning),
    dropped: out,
    today: saved.today.filter((t) => !out.includes(t)),
    finished: [...saved.finished, ...fresh].slice(0, MAX_LIST),
    pinned: Object.fromEntries(Object.entries(saved.pinned).filter(([t]) => !out.includes(t))),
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
      /** Today is a day the student keeps free: no topics, review or hard questions. */
      off: boolean;
      /** How many topics the goal leaves out. */
      outOfGoal: number;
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

/**
 * The plan from today: the topics not given on an earlier day, in order, split evenly over
 * the days before the review days. Today's topics are the saved ones when they were saved
 * today.
 */
export function buildPlan({ saved, today, topics: all }: PlanInput): Plan {
  const daysLeft = daysBetween(today, saved.exam);
  if (daysLeft < 1) return { kind: 'over' };
  const dropped = new Set(saved.dropped);
  // To pass, the topics asked least stay out: a share of the syllabus, not of the exam.
  const aimed = saved.goal === 'pass' ? all.slice(0, Math.ceil(all.length * PASS_SHARE)) : all;
  const topics = aimed.filter((t) => !dropped.has(t));
  const given = new Set(givenBefore(saved, today));
  const left = topics.filter((t) => !given.has(t));
  // The last days are review, unless the plan was made in them: then they go to topics.
  const inReview = daysLeft <= REVIEW_DAYS && topics.some((t) => given.has(t));
  if (inReview || !left.length) return { kind: 'review', daysLeft, off: isReviewOff(saved, today) };
  const studyDays = Math.max(1, daysLeft - REVIEW_DAYS);
  const review = daysLeft > REVIEW_DAYS;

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
  const next: PlanDay[] = [];
  for (let i = 1; i < studyDays; i++) {
    const j = later.indexOf(i);
    const spread = j < 0 ? [] : rest.slice(j * perDay, (j + 1) * perDay);
    const day = [...spread, ...pinnedOn(i)];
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
    off: kept.length > 0 && isOff(0),
    outOfGoal: all.length - aimed.length,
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
