// Per-question helpers: which topics/types a question covers, its syllabus
// membership, its display number, and topic ordering.

// Truthy values in first-seen order, deduped — the shape both aggregators below
// need so a multi-part question surfaces under each distinct topic/type it
// covers, headline value first.
import type { FullQuestion, Question } from '../courses/types';

const distinct = (values: readonly (string | undefined)[]): string[] => [
  ...new Set(values.filter((v): v is string => Boolean(v))),
];

/** A question's parts that count: all but those cancelled on the exam day. */
export const liveSubparts = <S extends { cancelled?: true }>(q: { subparts?: readonly S[] }): S[] =>
  (q.subparts ?? []).filter((sp) => !sp.cancelled);

// Every distinct topic a question touches, primary first: its main `topic`, any
// secondary `topics: []`, and the `topic` of each subpart (dual-topic questions).
// All topic aggregation (stats, trends, heatmap, search) goes through this so a
// question surfaces under each topic it covers, not only its headline topic.
export const questionTopics = (q: Question): string[] =>
  distinct([q.topic, ...(q.topics ?? []), ...liveSubparts(q).map((sp) => sp.topic)]);

/** Whether every word of a free-text query appears somewhere in the given texts, in any order. */
export function hasEveryWord(texts: readonly string[], query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const haystack = texts.join(' ').toLowerCase();
  return words.every((w) => haystack.includes(w));
}

// Every distinct question type a question covers, primary first: its headline
// `type` plus the `type` of each subpart. Mirrors questionTopics so a multi-part
// question (e.g. a computation followed by a proof) surfaces under each of its
// types in the chips, type filter and stats — replacing the old catch-all "mixed".
export const questionTypes = (q: Question): string[] =>
  distinct([q.type, ...liveSubparts(q).map((sp) => sp.type)]);

// True when a question still belongs to the syllabus — i.e. at least one of the
// topics it touches is not excluded. A question is "לא בחומר" only when every
// topic it covers has been dropped from the course.
/** The chapters a question belongs to: its own and any it also draws on. */
export const questionChapters = (q: FullQuestion): string[] =>
  distinct([q.chapter, ...(q.chapters ?? [])]);

export const questionInSyllabus = (q: Question, isExcluded: (topic: string) => boolean): boolean =>
  questionTopics(q).some((t) => !isExcluded(t));

export const questionDisplayNumber = (q: Question): number | string =>
  q.number ?? q.id.replace(/^[^\d]+/, '');

// Comparator that orders topic keys by their position in the course's topic map
// (TOPIC_HE), which is declared in syllabus order. Unknown keys sort to the end.
export const makeTopicOrder = (topicHe: Record<string, string>) => {
  const rank = new Map(Object.keys(topicHe).map((k, i) => [k, i]));
  return (a: string, b: string): number => (rank.get(a) ?? Infinity) - (rank.get(b) ?? Infinity);
};
