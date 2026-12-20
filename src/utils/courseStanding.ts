import { parsePlan } from './planSaved';
import { daysBetween, type Day } from './days';
import { readStored } from '../hooks/storage';
import { parseDone } from '../hooks/useProgress';
import { SAVED } from './savedKeys';

/** Where the student stands in a course, as the home page shows it. */
export interface Standing {
  /** Questions marked done, never more than the course has. */
  done: number;
  /** Days to the exam of the course's study plan; null with no plan or an exam gone by. */
  examIn: number | null;
}

/**
 * Reads a course's saved progress and plan (saved under its number) to say where the student
 * stands. `read` is the saved text of a key, or null; every value is parsed and checked.
 */
export function courseStanding(
  number: string,
  questions: number,
  today: Day,
  read: (key: string) => string | null,
): Standing {
  const done = readStored(read(SAVED.progress(number)), undefined, parseDone)?.size ?? 0;
  const plan = readStored(read(SAVED.plan(number)), undefined, parsePlan);
  const days = plan ? daysBetween(today, plan.exam) : -1;
  return { done: Math.min(done, questions), examIn: days >= 0 ? days : null };
}

/** A course the student has started: a question done or a plan running. */
export const started = (s: Standing): boolean => s.done > 0 || s.examIn !== null;
