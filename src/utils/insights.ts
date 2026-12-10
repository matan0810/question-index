import type { Exam } from '../courses/types';
import { questionKey } from './keys';
import { questionTopics } from './questions';

// The numbers behind the Insights tab and the heat map's trend marks. Rules and thresholds:
// DESIGN.md, "Insights". Every function takes the exams in view (the header's filters
// already applied) and skips the topics that left the syllabus.

type IsExcluded = (topic: string) => boolean;

/** How many topics "what matters most" and the study standing take as the top ones. */
export const TOP_TOPICS = 8;

/**
 * The most recent years, compared with the years before them for trends and formats, in a
 * course that does not say from which year it took its present form (RECENT_FROM_YEAR).
 */
export const RECENT_YEARS = 3;
/** A topic rises when its share of exams grew by this much, and falls when it shrank by FALL. */
export const RISE = 0.25;
export const FALL = 0.3;
/** Below this many exams on either side, a comparison says nothing and none is made. */
export const MIN_EXAMS_PER_PERIOD = 4;
/** A topic seen in this many exams or fewer is rare. */
export const RARE_MAX_EXAMS = 2;

export interface Periods {
  recent: readonly Exam[];
  earlier: readonly Exam[];
  /** The first recent year, or null when the exams are too few to compare. */
  from: number | null;
}

/**
 * The recent exams and those before them: recent from the course's own year when it has one,
 * else the last RECENT_YEARS years in view.
 */
export function splitPeriods(exams: readonly Exam[], recentFrom?: number): Periods {
  if (!exams.length) return { recent: [], earlier: [], from: null };
  const from = recentFrom ?? Math.max(...exams.map((e) => e.year)) - RECENT_YEARS + 1;
  const recent = exams.filter((e) => e.year >= from);
  const earlier = exams.filter((e) => e.year < from);
  const enough = recent.length >= MIN_EXAMS_PER_PERIOD && earlier.length >= MIN_EXAMS_PER_PERIOD;
  return { recent, earlier, from: enough ? from : null };
}

/** For each topic, the codes of the exams it appears in. */
function examsByTopic(exams: readonly Exam[], isExcluded: IsExcluded): Map<string, Set<string>> {
  const byTopic = new Map<string, Set<string>>();
  for (const exam of exams)
    for (const q of exam.questions)
      for (const t of questionTopics(q)) {
        if (isExcluded(t)) continue;
        let codes = byTopic.get(t);
        if (!codes) byTopic.set(t, (codes = new Set()));
        codes.add(exam.code);
      }
  return byTopic;
}

/**
 * Points per topic. A subpart with its own topic and points gives them to that topic; the
 * rest of the question's points go to its main topic. Missing questions count nothing.
 */
export function pointsByTopic(exams: readonly Exam[], isExcluded: IsExcluded): Map<string, number> {
  const points = new Map<string, number>();
  const add = (topic: string | undefined, value: number) => {
    if (!topic || value <= 0 || isExcluded(topic)) return;
    points.set(topic, (points.get(topic) ?? 0) + value);
  };
  for (const exam of exams)
    for (const q of exam.questions) {
      let rest = q.points ?? 0;
      for (const sp of q.subparts ?? [])
        if (sp.topic && sp.topic !== q.topic && sp.points) {
          add(sp.topic, sp.points);
          rest -= sp.points;
        }
      add(q.topic, rest);
    }
  return points;
}

export type Trend = 'up' | 'down' | null;

export interface TopicTrend {
  topic: string;
  recent: number;
  earlier: number;
  trend: Trend;
}

/** Each topic's appearances in recent and earlier exams, and whether it rose or fell. */
export function topicTrends(
  exams: readonly Exam[],
  isExcluded: IsExcluded,
  recentFrom?: number,
): Map<string, TopicTrend> {
  const { recent, earlier, from } = splitPeriods(exams, recentFrom);
  const result = new Map<string, TopicTrend>();
  for (const [topic, codes] of examsByTopic(exams, isExcluded)) {
    const r = recent.filter((e) => codes.has(e.code)).length;
    const p = earlier.filter((e) => codes.has(e.code)).length;
    let trend: Trend = null;
    if (from !== null) {
      const change = r / recent.length - p / earlier.length;
      if (change >= RISE) trend = 'up';
      else if (-change >= FALL) trend = 'down';
    }
    result.set(topic, { topic, recent: r, earlier: p, trend });
  }
  return result;
}

export interface TopicChanges {
  ups: TopicTrend[];
  downs: TopicTrend[];
}

/** The topics that rose and fell, each list by how far its share of exams moved, at most n. */
export function topicChanges(
  exams: readonly Exam[],
  isExcluded: IsExcluded,
  n: number,
  recentFrom?: number,
): TopicChanges {
  const { recent, earlier } = splitPeriods(exams, recentFrom);
  const moved = (t: TopicTrend) =>
    t.recent / Math.max(1, recent.length) - t.earlier / Math.max(1, earlier.length);
  const trends = [...topicTrends(exams, isExcluded, recentFrom).values()];
  const pick = (trend: Trend, sign: number) =>
    trends
      .filter((t) => t.trend === trend)
      .sort((a, b) => sign * (moved(b) - moved(a)))
      .slice(0, n);
  return { ups: pick('up', 1), downs: pick('down', -1) };
}

export interface TopTopic {
  topic: string;
  /** The chapter most of its questions belong to, for its colour. */
  chapter: string | undefined;
  /** Exams it appears in. */
  exams: number;
  /** Average points it is worth in an exam in view. */
  pointsPerExam: number;
  trend: Trend;
}

/**
 * For each topic, the chapter of most of the questions it is the main topic of; a topic that
 * is never a main topic takes the chapter of most of the questions it appears in.
 */
export function topicChapters(exams: readonly Exam[]): Map<string, string> {
  const main = new Map<string, Map<string, number>>();
  const any = new Map<string, Map<string, number>>();
  const add = (tally: typeof main, topic: string, chapter: string) => {
    let byChapter = tally.get(topic);
    if (!byChapter) tally.set(topic, (byChapter = new Map()));
    byChapter.set(chapter, (byChapter.get(chapter) ?? 0) + 1);
  };
  for (const exam of exams)
    for (const q of exam.questions) {
      if (q.missing) continue;
      if (q.topic) add(main, q.topic, q.chapter);
      for (const t of questionTopics(q)) add(any, t, q.chapter);
    }
  const result = new Map<string, string>();
  for (const [topic, byChapter] of any) {
    const [best] = [...(main.get(topic) ?? byChapter)].sort((a, b) => b[1] - a[1]);
    if (best) result.set(topic, best[0]);
  }
  return result;
}

/** The topics in the most exams, ties broken by points. */
export function topTopics(
  exams: readonly Exam[],
  isExcluded: IsExcluded,
  limit: number,
  recentFrom?: number,
): TopTopic[] {
  if (!exams.length) return [];
  const points = pointsByTopic(exams, isExcluded);
  const trends = topicTrends(exams, isExcluded, recentFrom);
  const chapters = topicChapters(exams);
  return [...examsByTopic(exams, isExcluded)]
    .map(([topic, codes]) => ({
      topic,
      chapter: chapters.get(topic),
      exams: codes.size,
      pointsPerExam: (points.get(topic) ?? 0) / exams.length,
      trend: trends.get(topic)?.trend ?? null,
    }))
    .sort((a, b) => b.exams - a.exams || b.pointsPerExam - a.pointsPerExam)
    .slice(0, limit);
}

/**
 * The topics in at most RARE_MAX_EXAMS exams, the rarest first, but those already listed as
 * rising or falling: a topic is said once, and one on the rise is not one to skip.
 */
export function rareTopics(
  exams: readonly Exam[],
  isExcluded: IsExcluded,
  listed: ReadonlySet<string> = new Set(),
) {
  return [...examsByTopic(exams, isExcluded)]
    .map(([topic, codes]) => ({ topic, exams: codes.size }))
    .filter((t) => t.exams <= RARE_MAX_EXAMS && !listed.has(t.topic))
    .sort((a, b) => a.exams - b.exams);
}

/** One step of the coverage curve: a topic, and the share covered with it and those before. */
export interface CoverageStep {
  topic: string;
  share: number;
}

/** The topics, most valuable first, each with the share of all points covered up to it. */
export function pointsCoverage(exams: readonly Exam[], isExcluded: IsExcluded): CoverageStep[] {
  const values = [...pointsByTopic(exams, isExcluded)].sort((a, b) => b[1] - a[1]);
  const total = values.reduce((sum, [, v]) => sum + v, 0);
  if (!total) return [];
  let running = 0;
  return values.map(([topic, v]) => ({ topic, share: (running += v) / total }));
}

/** Share of questions of each main type in a set of exams; missing questions are skipped. */
export function typeShares(exams: readonly Exam[]): Map<string, number> {
  const counts = new Map<string, number>();
  let total = 0;
  for (const exam of exams)
    for (const q of exam.questions) {
      if (q.missing || !q.type) continue;
      counts.set(q.type, (counts.get(q.type) ?? 0) + 1);
      total++;
    }
  return new Map([...counts].map(([type, n]) => [type, n / total]));
}

/** For each topic, the progress keys of its questions in view. */
export function questionKeysByTopic(exams: readonly Exam[]): Map<string, string[]> {
  const keys = new Map<string, string[]>();
  for (const exam of exams)
    for (const q of exam.questions)
      for (const t of questionTopics(q))
        keys.set(t, [...(keys.get(t) ?? []), questionKey(exam, q)]);
  return keys;
}

export interface TypeMix {
  /** Types in order of their share of all questions, the rest folded into "other". */
  types: string[];
  recent: number[];
  earlier: number[];
  /** Shares of the types left out, in recent and earlier exams. */
  otherRecent: number;
  otherEarlier: number;
}

/** How questions are asked, recent exams against earlier ones, in the `limit` main types. */
export function typeMix(
  exams: readonly Exam[],
  limit: number,
  recentFrom?: number,
): TypeMix | null {
  const { recent, earlier, from } = splitPeriods(exams, recentFrom);
  if (from === null) return null;
  const all = typeShares(exams);
  const r = typeShares(recent);
  const e = typeShares(earlier);
  const types = [...all]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([t]) => t);
  const share = (m: Map<string, number>) => types.map((t) => m.get(t) ?? 0);
  const rest = (xs: number[]) => Math.max(0, 1 - xs.reduce((s, x) => s + x, 0));
  const recentShares = share(r);
  const earlierShares = share(e);
  return {
    types,
    recent: recentShares,
    earlier: earlierShares,
    otherRecent: rest(recentShares),
    otherEarlier: rest(earlierShares),
  };
}

export interface StudyStanding {
  /** The top topics with at least one question in view marked done. */
  practised: string[];
  /** The first top topic neither practised nor marked hard, or null. */
  next: string | null;
}

/** Where the student stands on the top topics, from their saved progress and labels. */
export function studyStanding(
  top: readonly string[],
  keysByTopic: ReadonlyMap<string, readonly string[]>,
  isDone: (key: string) => boolean,
  isHard: (key: string) => boolean,
): StudyStanding {
  const keys = (t: string) => keysByTopic.get(t) ?? [];
  const practised = top.filter((t) => keys(t).some(isDone));
  const next = top.find((t) => !practised.includes(t) && !keys(t).some(isHard)) ?? null;
  return { practised, next };
}
