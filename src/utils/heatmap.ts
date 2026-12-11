import { bump } from './aggregate';
import type { Chapter, Exam } from '../courses/types';
import { topicChapters, topicTrends, type TopicTrend } from './insights';
import { makeTopicOrder, questionChapters, questionTopics } from './questions';
import { sortExams } from './sorting';

// The heat map's grid: topics under their chapters down the side, years across, and in each
// cell how many questions touched the topic that year. A cell counts what the Questions tab
// shows for the same topic and year. Rules: DESIGN.md, "Heat map".

/** Shades of a cell besides empty. */
export const HEAT_LEVELS = 4;

export interface HeatColumn {
  key: string;
  year: number;
  /** One year's exams, or one exam of a year opened into its sessions. */
  exams: readonly Exam[];
  /** The exam's session when the column is one exam; null for a whole year. */
  session: Exam | null;
}

/** One column per year, oldest first; an opened year gives one column per exam. */
export function heatColumns(exams: readonly Exam[], openYears: ReadonlySet<number>): HeatColumn[] {
  const years = [...new Set(exams.map((e) => e.year))].sort((a, b) => a - b);
  return years.flatMap((year): HeatColumn[] => {
    const ofYear = sortExams(
      exams.filter((e) => e.year === year),
      'date',
      'asc',
    );
    if (!openYears.has(year)) return [{ key: String(year), year, exams: ofYear, session: null }];
    return ofYear.map((exam) => ({ key: exam.code, year, exams: [exam], session: exam }));
  });
}

export interface HeatRow {
  key: string;
  counts: number[];
  total: number;
}

export interface TopicRow extends HeatRow {
  excluded: boolean;
  /** Its appearances recently and before, and whether it rose or fell. */
  trend: TopicTrend | undefined;
}

export interface ChapterBlock extends HeatRow {
  /** Null for topics that are never a question's main topic. */
  chapter: Chapter | null;
  topics: TopicRow[];
}

type Tally = Map<string, Map<string, number>>;

/** For each exam, how many of its questions touch each key. Lost questions count nothing. */
function tally(exams: readonly Exam[], keysOf: (exam: Exam) => string[][]): Tally {
  const result: Tally = new Map();
  for (const exam of exams) {
    const counts = new Map<string, number>();
    for (const keys of keysOf(exam)) for (const k of keys) bump(counts, k);
    result.set(exam.code, counts);
  }
  return result;
}

function row(key: string, columns: readonly HeatColumn[], byExam: Tally): HeatRow {
  const counts = columns.map((c) =>
    c.exams.reduce((n, e) => n + (byExam.get(e.code)?.get(key) ?? 0), 0),
  );
  return { key, counts, total: counts.reduce((a, b) => a + b, 0) };
}

export interface HeatSource {
  exams: readonly Exam[];
  chapters: readonly Chapter[];
  topicHe: Readonly<Record<string, string>>;
  isExcluded: (topic: string) => boolean;
  /** The course's RECENT_FROM_YEAR, where its trends start. */
  recentFrom?: number;
}

/** The grid's rows: every chapter with its topics in syllabus order, those out of it last. */
export function heatGrid(source: HeatSource, columns: readonly HeatColumn[]): ChapterBlock[] {
  const { exams, chapters, topicHe, isExcluded, recentFrom } = source;
  const full = (e: Exam) => e.questions.flatMap((q) => (q.missing ? [] : [q]));
  const byTopic = tally(exams, (e) => full(e).map(questionTopics));
  const byChapter = tally(exams, (e) => full(e).map(questionChapters));
  const chapterOf = topicChapters(exams);
  const trends = topicTrends(exams, isExcluded, recentFrom);
  const bySyllabus = makeTopicOrder({ ...topicHe });
  const topics = [...new Set([...byTopic.values()].flatMap((m) => [...m.keys()]))];

  return [...chapters, null]
    .map((chapter) => {
      const own = topics
        .filter((t) => (chapterOf.get(t) ?? null) === (chapter?.key ?? null))
        .sort((a, b) => Number(isExcluded(a)) - Number(isExcluded(b)) || bySyllabus(a, b))
        .map((t) => ({
          ...row(t, columns, byTopic),
          excluded: isExcluded(t),
          trend: trends.get(t),
        }));
      const head = chapter
        ? row(chapter.key, columns, byChapter)
        : { key: '', counts: columns.map(() => 0), total: 0 };
      return { ...head, chapter, topics: own };
    })
    .filter((block) => block.topics.length);
}

/** A cell's shade, 0 for empty to HEAT_LEVELS for the most in its kind of row. */
export function heatLevel(count: number, max: number): number {
  if (count <= 0 || max <= 0) return 0;
  return Math.min(HEAT_LEVELS, Math.ceil((HEAT_LEVELS * count) / max));
}

/** The largest cell among the chapters' rows and among the topics' rows. */
export function heatMax(blocks: readonly ChapterBlock[]) {
  const max = (rows: readonly HeatRow[]) => Math.max(0, ...rows.flatMap((r) => r.counts));
  return { chapter: max(blocks), topic: max(blocks.flatMap((b) => b.topics)) };
}

/** The Questions tab's filters, by address key, that show a column's questions. */
export function columnFilters(column: HeatColumn): Record<string, string> {
  const { session, year } = column;
  if (!session) return { year: String(year) };
  return { year: String(year), moed: session.moed, semester: session.semester ?? '' };
}
