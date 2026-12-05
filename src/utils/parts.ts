// Exam parts: the named sections of an exam (חלק א/ב…) — both the part a given
// question belongs to (from the exam's `parts` metadata) and the parts parsed
// out of a single question's summary text.

// The source data spells exam parts many inconsistent ways — "חלק א'", "חלק (א)",
// "פרק ג'", "חלק III", "חלק 1" — so we normalize them all to one uniform form:
// "חלק <X>" (no apostrophes/brackets, and "פרק" mapped to "חלק" so it never
// collides with the topic chip, which uses "פרק"). Non-part labels such as
// "חובה" are kept as-is.
import type { Exam, Subpart } from '../courses/types';

export const normalizeExamPart = (raw: string): string => {
  const name = raw.trim();
  if (!/^(חלק|פרק)/.test(name)) return name;
  const token = name
    .replace(/^(חלק|פרק)\s*/, '')
    .replace(/['׳"().]/g, '')
    .trim();
  return token ? `חלק ${token}` : name;
};

export const questionExamPartName = (exam: Exam | undefined, questionId: string): string | null => {
  const parts = exam?.parts ?? [];
  if (parts.length <= 1) return null;
  const raw = parts.find((p) => p.from?.includes(questionId))?.name;
  return raw ? normalizeExamPart(raw) : null;
};

// Hebrew ordinals tried first; numeric fallback covers "(1)…(2)…" style.
const PART_ORDINALS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
const PART_NUMBERS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

// Markers inside $…$ math spans are skipped so "(1)" in "$\det(A)=20$" isn't treated as a part.
const mathSpans = (s: string): [number, number][] => {
  const spans: [number, number][] = [];
  const re = /\$[^$]*\$/g;
  let m;
  while ((m = re.exec(s))) spans.push([m.index, m.index + m[0].length]);
  return spans;
};

const findMarker = (
  summary: string,
  label: string,
  from: number,
  spans: readonly [number, number][],
): RegExpExecArray | null => {
  const re = new RegExp(`\\(?${label}[).]`, 'g');
  re.lastIndex = from;
  let m;
  while ((m = re.exec(summary))) {
    const at = m.index;
    if (!spans.some(([a, b]) => at >= a && at < b)) return m;
  }
  return null;
};

interface Marker {
  label: string;
  start: number;
  textStart: number;
}

const collectMarkers = (
  summary: string,
  labels: readonly string[],
  spans: readonly [number, number][],
): Marker[] | null => {
  const markers: Marker[] = [];
  let from = 0;
  for (const label of labels) {
    const m = findMarker(summary, label, from, spans);
    if (!m) break;
    markers.push({ label, start: m.index, textStart: m.index + m[0].length });
    from = m.index + m[0].length;
  }
  return markers.length >= 2 ? markers : null;
};

export interface SummaryParts {
  stem: string;
  parts: { label: string; text: string }[];
}

export const splitSummaryParts = (summary: unknown): SummaryParts | null => {
  if (typeof summary !== 'string' || !summary.trim()) return null;

  const spans = mathSpans(summary);
  const markers =
    collectMarkers(summary, PART_ORDINALS, spans) ?? collectMarkers(summary, PART_NUMBERS, spans);
  if (!markers) return null;

  const [first] = markers;
  if (!first) return null;
  const stem = summary
    .slice(0, first.start)
    .trim()
    .replace(/[:：\-–—]\s*$/, '')
    .trim();

  const parts = markers.map((mk, i) => {
    const end = markers[i + 1]?.start ?? summary.length;
    const text = summary
      .slice(mk.textStart, end)
      .replace(/^[\s):]+/, '')
      .replace(/[\s;·,]+$/, '')
      .trim();
    return { label: mk.label, text };
  });

  return { stem, parts };
};

/** A subpart as shown: its label within its part ("i" under "א") and its own topic. */
export interface LaidSubpart {
  label: string;
  text: string;
  topic?: string;
}

/** One lettered part of a question, with the subparts that belong to it. */
export interface LaidPart extends LaidSubpart {
  subs: LaidSubpart[];
}

export interface QuestionLayout {
  stem: string;
  parts: LaidPart[];
}

const laid = (label: string, sp: Subpart): LaidSubpart => ({
  label,
  text: sp.summary ?? '',
  ...(sp.topic ? { topic: sp.topic } : {}),
});

/**
 * A question's text and subparts as one list, each part once. Many questions spell their
 * parts in the text ("א) … ב) …") and list them again as subparts ("א.i", "ב"): a subpart
 * goes under the part it names, and one that is the part itself lends it only its topic,
 * since the text's wording is the fuller one. Subparts no part names follow at the end.
 */
export function questionLayout(summary: string, subparts: readonly Subpart[]): QuestionLayout {
  const split = subparts.length ? splitSummaryParts(summary) : null;
  const used = new Set<Subpart>();
  const parts: LaidPart[] = (split?.parts ?? []).map(({ label, text }) => {
    const own = subparts.find((sp) => sp.id === label);
    if (own) used.add(own);
    const subs = subparts
      .filter((sp) => sp.id.startsWith(`${label}.`))
      .map((sp) => {
        used.add(sp);
        return laid(sp.id.slice(label.length + 1), sp);
      });
    return {
      label,
      text: text || (own?.summary ?? ''),
      ...(own?.topic ? { topic: own.topic } : {}),
      subs,
    };
  });
  const rest = subparts
    .filter((sp) => !used.has(sp))
    .map((sp) => ({ ...laid(sp.id, sp), subs: [] }));
  if (!split || !parts.length) return { stem: summary, parts: rest };
  return { stem: split.stem, parts: [...parts, ...rest] };
}

export interface QuestionTopics {
  /** Every topic the question touches: its own first, then its parts', in their order. */
  topics: string[];
  /** Its parts are about different topics, so each part names its own. */
  perPart: boolean;
  /** Topics it touches besides (the question's `topics`), none of the above. */
  secondary: string[];
}

/**
 * What a question is about, part by part. A part without a topic of its own is about its
 * question's, and a subpart without one about its part's.
 */
export function questionTopics(
  layout: QuestionLayout,
  topic: string,
  besides: readonly string[] = [],
): QuestionTopics {
  const all = layout.parts.flatMap((p) => {
    const own = p.topic ?? topic;
    return [own, ...p.subs.map((s) => s.topic ?? own)];
  });
  const topics = [...new Set([topic, ...all])];
  return {
    topics,
    perPart: all.some((t) => t !== topic),
    secondary: [...new Set(besides)].filter((t) => !topics.includes(t)),
  };
}
