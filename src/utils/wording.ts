// A question as the paper words it (`Wording`), laid out like its summary (`questionLayout`):
// its opening, then each part once with the items under it, each with its subpart's topic.
import type { Subpart, Wording } from '../courses/types';
import type { LaidPart, QuestionLayout } from './parts';

type TopicSource = Pick<Subpart, 'id'> & { topic?: string };

export function wordingLayout(wording: Wording, subparts: readonly TopicSource[]): QuestionLayout {
  const topicOf = (id: string) => subparts.find((sp) => sp.id === id)?.topic;
  const parts: LaidPart[] = [];
  for (const { id, text } of wording.parts ?? []) {
    const [label = id, item] = id.split('.');
    let part = parts.find((p) => p.label === label);
    if (!part) {
      const topic = topicOf(label);
      part = { label, text: '', subs: [], ...(topic ? { topic } : {}) };
      parts.push(part);
    }
    if (item === undefined) {
      part.text = text;
      continue;
    }
    const topic = topicOf(id);
    part.subs.push({ label: item, text, ...(topic ? { topic } : {}) });
  }
  return { stem: wording.text ?? '', parts };
}
