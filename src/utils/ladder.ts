import type { Exam, FullQuestion, Trap } from '../courses/types';
import { examTimes } from './examTime';
import { questionKey } from './keys';
import type { Found } from './questionSearch';

/**
 * A topic's ladder: the few questions the study plan gives for it, solved in order. First the
 * question that keeps coming back, then the newest one asked, then one asked another way.
 * DESIGN.md, "Topic ladder".
 */

/** How many questions a topic's ladder holds, when it has that many to give. */
export const LADDER_SIZE = 3;
/** About how many questions a day of study holds, from which a topic's share is set. */
export const DAY_QUESTIONS = 8;
/** However full or empty the days, a topic gives at least this many questions, at most the other. */
export const LADDER_MIN = 2;
export const LADDER_MAX = 6;
/** A family stands for a topic when at least this many of its questions are mainly about it. */
const FAMILY_MIN = 2;

export type RungRole = 'typical' | 'newest' | 'otherType' | 'more';

export interface Rung extends Found {
  role: RungRole;
}

/** A question the plan may give for a topic, with what puts it in ladder order. */
export interface Candidate extends Found {
  /** The question is mainly about the topic, rather than touching it in a part. */
  own: boolean;
  at: number;
  /** The exam's place in the course's list, then the question's number: a fixed tie-break. */
  place: number;
  number: number;
}

/** Mainly about the topic first, then the newest, so a question touching it in passing comes last. */
const byLadderOrder = (a: Candidate, b: Candidate) =>
  Number(b.own) - Number(a.own) || b.at - a.at || b.place - a.place || a.number - b.number;

/**
 * The family a topic's ladder starts from: of those with enough questions mainly about the
 * topic, the one with the most, then the one seen most often in all.
 */
function typicalFamily(candidates: readonly Candidate[], traps: readonly Trap[]) {
  let best: { trap: Trap; own: Candidate[] } | null = null;
  for (const trap of traps) {
    const members = new Set(trap.questions ?? []);
    const own = candidates.filter((c) => c.own && members.has(c.key));
    if (own.length < FAMILY_MIN) continue;
    const better =
      !best ||
      own.length > best.own.length ||
      (own.length === best.own.length &&
        (trap.questions?.length ?? 0) > (best.trap.questions?.length ?? 0));
    if (better) best = { trap, own };
  }
  return best;
}

/** One topic's ladder, from its questions in ladder order. */
function ladderOf(candidates: readonly Candidate[], traps: readonly Trap[]): Rung[] {
  const rungs: Rung[] = [];
  const add = (c: Candidate, role: RungRole) =>
    rungs.push({ exam: c.exam, question: c.question, key: c.key, role });
  const unused = (c: Candidate) => !rungs.some((r) => r.key === c.key);

  const family = typicalFamily(candidates, traps);
  const typical = family?.own[0];
  if (typical) add(typical, 'typical');
  const newest = candidates.find(unused);
  if (newest) add(newest, 'newest');
  const asked = new Set(rungs.map((r) => r.question.type));
  const other = candidates.find((c) => unused(c) && !asked.has(c.question.type));
  if (other) add(other, 'otherType');
  for (const c of candidates) {
    if (rungs.length >= LADDER_SIZE) break;
    if (unused(c)) add(c, 'more');
  }
  return rungs;
}

/**
 * Every topic's questions the plan may give (`practiceKeys`: the reserved exams already left
 * out), in ladder order. A question known to be missing is never given, since it cannot be
 * solved; a topic left with none is left out.
 */
export function topicQuestions(
  exams: readonly Exam[],
  practiceKeys: ReadonlyMap<string, readonly string[]>,
): Map<string, Candidate[]> {
  const index = new Map<string, Omit<Candidate, 'own'>>();
  const times = examTimes(exams);
  exams.forEach((exam, place) => {
    const at = times.get(exam) ?? exam.year;
    for (const question of exam.questions) {
      if (question.missing) continue;
      const q: FullQuestion = question;
      const key = questionKey(exam, q);
      index.set(key, { exam, question: q, key, at, place, number: q.number ?? 0 });
    }
  });
  const byTopic = new Map<string, Candidate[]>();
  for (const [topic, keys] of practiceKeys) {
    const candidates = [...new Set(keys)]
      .flatMap((key) => {
        const found = index.get(key);
        return found ? [{ ...found, own: found.question.topic === topic }] : [];
      })
      .sort(byLadderOrder);
    if (candidates.length) byTopic.set(topic, candidates);
  }
  return byTopic;
}

/** Every topic's ladder, from its questions in ladder order (`topicQuestions`). */
export function laddersOf(
  byTopic: ReadonlyMap<string, readonly Candidate[]>,
  traps: readonly Trap[],
): Map<string, Rung[]> {
  const ladders = new Map<string, Rung[]>();
  for (const [topic, candidates] of byTopic) {
    const ladder = ladderOf(candidates, traps);
    if (ladder.length) ladders.set(topic, ladder);
  }
  return ladders;
}

/**
 * A ladder with `count` more questions, as the student asked: the next ones in ladder order
 * that are not on it yet.
 */
export function withMore(
  ladder: readonly Rung[],
  questions: readonly Candidate[],
  count: number,
): Rung[] {
  if (count < 1) return [...ladder];
  const on = new Set(ladder.map((r) => r.key));
  const more = questions
    .filter((q) => !on.has(q.key))
    .slice(0, count)
    .map((q): Rung => ({ exam: q.exam, question: q.question, key: q.key, role: 'more' }));
  return [...ladder, ...more];
}

/** Every topic's ladder, from the questions the plan may give for it. */
export function courseLadders(
  exams: readonly Exam[],
  traps: readonly Trap[],
  practiceKeys: ReadonlyMap<string, readonly string[]>,
): Map<string, Rung[]> {
  return laddersOf(topicQuestions(exams, practiceKeys), traps);
}

/**
 * How many questions each topic gives, from how many topics share how many days: more days
 * per topic, more questions. DESIGN.md, "Topic ladder".
 */
export function ladderSize(topics: number, days: number): number {
  if (topics < 1 || days < 1) return LADDER_SIZE;
  const share = Math.round((DAY_QUESTIONS * days) / topics);
  return Math.min(LADDER_MAX, Math.max(LADDER_MIN, share));
}

/**
 * A topic's ladder cut or grown to `size`, then with `more` the student asked for: the
 * ladder's own questions first, then the next ones in ladder order.
 */
export function sizedLadder(
  ladder: readonly Rung[],
  questions: readonly Candidate[],
  size: number,
  more: number,
): Rung[] {
  const base = ladder.slice(0, size);
  return withMore(base, questions, Math.max(0, size - base.length) + more);
}
