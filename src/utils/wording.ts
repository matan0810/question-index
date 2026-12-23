// A question as the paper words it (`Wording`), laid out like its summary (`questionLayout`):
// its opening, then each part once with the items under it, each with its subpart's topic.
import type { FullQuestion, Subpart, Wording } from '../courses/types';
import { questionLayout, type LaidPart, type QuestionLayout } from './parts';

type TopicSource = Pick<Subpart, 'id' | 'cancelled'> & { topic?: string };

/** The line of a wording's opening where its figure stands. */
export const FIGURE_LINE = '@figure';

/** An opening around its figure's line: the text before it and after it. */
export function splitAtFigure(stem: string): { before: string; after: string } {
  const lines = stem.split('\n');
  const at = lines.indexOf(FIGURE_LINE);
  if (at < 0) return { before: stem, after: '' };
  return { before: lines.slice(0, at).join('\n'), after: lines.slice(at + 1).join('\n') };
}

export function wordingLayout(wording: Wording, subparts: readonly TopicSource[]): QuestionLayout {
  const topicOf = (id: string) => subparts.find((sp) => sp.id === id)?.topic;
  const cancelled = (id: string) =>
    subparts.some((sp) => sp.id === id && sp.cancelled) ? { cancelled: true as const } : {};
  const parts: LaidPart[] = [];
  for (const { id, text } of wording.parts ?? []) {
    const [label = id, item] = id.split('.');
    let part = parts.find((p) => p.label === label);
    if (!part) {
      const topic = topicOf(label);
      part = { label, text: '', subs: [], ...(topic ? { topic } : {}), ...cancelled(label) };
      parts.push(part);
    }
    if (item === undefined) {
      part.text = text;
      continue;
    }
    const topic = topicOf(id);
    part.subs.push({ label: item, text, ...(topic ? { topic } : {}), ...cancelled(id) });
  }
  const layout: QuestionLayout = { stem: wording.text ?? '', parts };
  return wording.figure ? { ...layout, figure: wording.figure } : layout;
}

/** A question as an exam asks it: the paper's own wording where it was copied, else the summary. */
export const askedLayout = ({ wording, summary, subparts = [] }: FullQuestion): QuestionLayout =>
  wording ? wordingLayout(wording, subparts) : questionLayout(summary, subparts);
