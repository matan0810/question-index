// What a study plan saves on the device, how it is read back, and every change the student
// makes to it. Pure; the plan itself is built in `studyPlan.ts`.
import { daysBetween, isDay, weekday, type Day } from './days';
import { parseHard, type HardRecords } from './planHard';
import { parseSpreads, type Spreads } from './planSpread';
import { LADDER_SIZE } from './ladder';

/** The last days before the exam go to review: what was marked hard, and one full exam. */
export const REVIEW_DAYS = 2;
/** The student may keep from none to this many days of review. */
export const MAX_REVIEW_DAYS = 4;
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
const MAX_MORE = 100;

/** What is saved on the device: the exam's day, the topics given and what the student did. */
export interface SavedPlan {
  exam: Day;
  /** The day the plan was made; a plan of releases up to 1.20 has none. */
  since?: Day;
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
  /** The topics the exam covers, as for a midterm, in the order chosen; none for all. */
  scope: string[];
  /**
   * Before `scope`, the last topic of the syllabus the exam covered; '' for all of it. Read
   * only, to keep a plan saved then (`scopeOf`); a change to the settings clears it.
   */
  upTo: string;
  /** How many of the last days before the exam go to review. */
  reviewDays: number;
  /** Topics over several days, by topic (`planSpread.ts`). */
  spread: Spreads;
  /** How many questions each topic gave on `day`, for its next day to go on from. */
  size: number;
}

/** Whether `exam` is a date the plan can be built for, seen from `today`. */
export function examDayValid(exam: Day, today: Day): boolean {
  const left = daysBetween(today, exam);
  return isDay(exam) && left >= 1 && left <= MAX_DAYS_AHEAD;
}

const isName = (value: unknown): value is string =>
  typeof value === 'string' && value.length > 0 && value.length <= MAX_NAME;

export const topicList = (value: unknown, cap: number): string[] =>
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

const sizeOf = (value: unknown): number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= MAX_MORE
    ? value
    : LADDER_SIZE;

const weekdayList = (value: unknown): number[] =>
  Array.isArray(value)
    ? [...new Set(value.filter((d): d is number => Number.isInteger(d) && d >= 0 && d <= 6))]
    : [];

/** The student's own settings of a plan, read back; anything else means the default. */
export function parseTuning(value: object): Tuning {
  const dates: unknown = Reflect.get(value, 'offDates');
  const goal: unknown = Reflect.get(value, 'goal');
  const reviewDays: unknown = Reflect.get(value, 'reviewDays');
  return {
    off: weekdayList(Reflect.get(value, 'off')),
    offDates: Array.isArray(dates) ? [...new Set(dates.filter(isDay))].slice(0, MAX_LIST) : [],
    goal: goal === 'pass' ? 'pass' : 'full',
    scope: topicList(Reflect.get(value, 'scope'), MAX_LIST),
    reviewDays:
      Number.isInteger(reviewDays) &&
      typeof reviewDays === 'number' &&
      reviewDays >= 0 &&
      reviewDays <= MAX_REVIEW_DAYS
        ? reviewDays
        : REVIEW_DAYS,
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
export type Tuning = Pick<SavedPlan, 'off' | 'offDates' | 'goal' | 'scope' | 'reviewDays'>;
export const NO_TUNING: Tuning = {
  off: [],
  offDates: [],
  goal: 'full',
  scope: [],
  reviewDays: REVIEW_DAYS,
};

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

/**
 * The topics the exam covers, as the settings show them: those chosen, or for a plan saved
 * before they could be chosen, the syllabus up to its last topic; none means all.
 */
export function scopeOf(
  saved: Pick<SavedPlan, 'scope' | 'upTo'>,
  syllabus: readonly string[],
): readonly string[] {
  if (saved.scope.length) return saved.scope;
  return saved.upTo && syllabus.includes(saved.upTo)
    ? topicsUpTo(syllabus, syllabus, saved.upTo)
    : [];
}

/** Of `topics`, in their own order, those the exam covers (`scopeOf`); all when it is all. */
export function topicsInScope(
  topics: readonly string[],
  scope: readonly string[],
): readonly string[] {
  if (!scope.length) return topics;
  const covered = new Set(scope);
  return topics.filter((t) => covered.has(t));
}

/** Reads a saved plan back; anything else means no plan. A plan saved before `given` has none. */
export function parsePlan(value: unknown): SavedPlan | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const exam: unknown = Reflect.get(value, 'exam');
  const day: unknown = Reflect.get(value, 'day');
  const review: unknown = Reflect.get(value, 'review');
  const at: unknown = Reflect.get(value, 'at');
  const upTo: unknown = Reflect.get(value, 'upTo');
  const since: unknown = Reflect.get(value, 'since');
  if (!isDay(exam)) return undefined;
  return {
    exam,
    ...(isDay(since) ? { since } : {}),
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
    spread: parseSpreads(Reflect.get(value, 'spread'), isName),
    size: sizeOf(Reflect.get(value, 'size')),
    upTo: isName(upTo) ? upTo : '',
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
  if (previous === null || daysBetween(today, previous.exam) < 0)
    return {
      ...fresh,
      since: today,
      given: [],
      finished: [],
      reviewed: [],
      more: {},
      hard: {},
      dropped: [],
      pinned: {},
      spread: {},
      size: LADDER_SIZE,
      upTo: '',
      ...NO_TUNING,
    };
  return {
    ...fresh,
    ...(previous.since ? { since: previous.since } : {}),
    given: givenBefore(previous, today),
    finished: previous.finished,
    reviewed: reviewedBefore(previous, today),
    more: previous.more,
    hard: previous.hard,
    dropped: previous.dropped,
    pinned: previous.pinned,
    spread: previous.spread,
    size: previous.size,
    off: previous.off,
    offDates: previous.offDates,
    goal: previous.goal,
    scope: previous.scope,
    upTo: previous.upTo,
    reviewDays: previous.reviewDays,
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
    upTo: '',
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
