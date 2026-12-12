// The plan's settings as the student sees them: a calendar of the days to the exam, and the
// topics grouped by chapter. Pure, so the screen only displays.
import { addDays, daysBetween, weekday, type Day } from './days';
import { REVIEW_DAYS, isOffDay, isReviewOff, type Tuning } from './planSaved';

type Days = Pick<Tuning, 'off' | 'offDates'>;

/** A weekday on or off for every week; the days of it set one by one follow it again. */
export function toggleWeekday(tuning: Days, day: number): Days {
  const off = tuning.off.includes(day)
    ? tuning.off.filter((d) => d !== day)
    : [...tuning.off, day].sort();
  return { off, offDates: tuning.offDates.filter((d) => weekday(d) !== day) };
}

/** One day on or off, whatever its weekday says. */
export function toggleDay(tuning: Days, day: Day): Days {
  const offDates = tuning.offDates.includes(day)
    ? tuning.offDates.filter((d) => d !== day)
    : [...tuning.offDates, day].sort();
  return { off: tuning.off, offDates };
}

/** From this hour a plan built today starts tomorrow, unless the student says today. */
export const LATE_HOUR = 18;

/** Whether the plan's first day is today: today is not kept free. */
export const startsToday = (tuning: Days, today: Day): boolean => !isOffDay(tuning, today);

/** The plan starting today or tomorrow: today kept free or not, the rest as it was. */
export function startOn(tuning: Days, today: Day, todayToo: boolean): Days {
  return startsToday(tuning, today) === todayToo ? tuning : toggleDay(tuning, today);
}

export type CalendarDay =
  | { kind: 'blank' }
  | {
      kind: 'study' | 'off' | 'review' | 'exam';
      day: Day;
      today: boolean;
      /** One of the last days of review, studied or freed. */
      review?: true;
    };

/** Weeks shown before the rest of a long calendar is asked for. */
export const CALENDAR_WEEKS = 6;
/** Days shown when no exam day is chosen yet. */
const CALENDAR_NO_EXAM = 14;

/**
 * The days from today to the exam as weeks from Sunday: the days of study, those kept free,
 * the last days of review and the exam. With no exam day, the next two weeks.
 */
export function calendar(
  tuning: Days & { reviewDays?: number },
  today: Day,
  exam: Day | null,
): CalendarDay[][] {
  const last = exam ?? addDays(today, CALENDAR_NO_EXAM - 1);
  const review = exam ? addDays(exam, -(tuning.reviewDays ?? REVIEW_DAYS)) : null;
  const cells: CalendarDay[] = Array.from({ length: weekday(today) }, () => ({ kind: 'blank' }));
  for (let day = today; daysBetween(day, last) >= 0; day = addDays(day, 1)) {
    const isToday = day === today;
    if (day === exam) cells.push({ kind: 'exam', day, today: isToday });
    else if (review !== null && day >= review)
      cells.push({
        kind: isReviewOff(tuning, day) ? 'off' : 'review',
        day,
        today: isToday,
        review: true,
      });
    else cells.push({ kind: isOffDay(tuning, day) ? 'off' : 'study', day, today: isToday });
  }
  const weeks: CalendarDay[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

/** How many days of study the student keeps and how many of review, as the plan counts. */
export function dayCount(weeks: readonly CalendarDay[][]): { study: number; review: number } {
  const cells = weeks.flat();
  const study = cells.filter((c) => c.kind === 'study').length;
  const off = cells.filter((c) => c.kind === 'off' && !c.review).length;
  // Every day kept free means none is: the topics still need a day.
  return {
    study: study || off,
    review: cells.filter((c) => c.kind === 'review').length,
  };
}

export interface ChapterGroup {
  /** The chapter's key, or '' (and no label) for topics no exam places in a chapter. */
  key: string;
  label: string;
  color: string;
  topics: string[];
}

/** The topics by chapter, each in the syllabus order; topics with no chapter come last. */
export function chapterGroups(
  topics: readonly string[],
  syllabus: readonly string[],
  chapterOf: ReadonlyMap<string, string>,
  chapters: readonly { key: string; label: string; color: string }[],
): ChapterGroup[] {
  const rank = (t: string) => {
    const i = syllabus.indexOf(t);
    return i < 0 ? syllabus.length : i;
  };
  const ordered = [...topics].sort((a, b) => rank(a) - rank(b));
  const known = new Set(chapters.map((c) => c.key));
  const groups = chapters.map((c) => ({
    ...c,
    topics: ordered.filter((t) => chapterOf.get(t) === c.key),
  }));
  const rest = ordered.filter((t) => !known.has(chapterOf.get(t) ?? ''));
  return [...groups, { key: '', label: '', color: 'var(--subdued)', topics: rest }].filter(
    (g) => g.topics.length > 0,
  );
}
