import { useState, type CSSProperties } from 'react';
import type { Chapter } from '../../courses/types';
import { STRINGS, moreTopics } from '../../strings';

// Topics shown per chapter before "more"; a chosen topic is always shown.
const SHOWN = 6;

export interface TopicGroup {
  chapter: Chapter | null;
  /** Its topics with questions to show, the most first. */
  topics: readonly string[];
}

interface Props {
  groups: readonly TopicGroup[];
  chosen: readonly string[];
  counts: ReadonlyMap<string, number>;
  name: (topic: string) => string;
  toggle: (topic: string) => void;
  chosenChapters: readonly string[];
  toggleChapter: (chapter: string) => void;
}

// The topics, under their chapters in the chapters' colours; a chapter's name picks all of it.
export default function TopicFacet(props: Props) {
  const { groups, chosen, counts, name, toggle } = props;
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());
  return (
    <fieldset className="facet">
      <legend>{STRINGS.questionsTopic}</legend>
      {groups.map(({ chapter, topics }) => {
        const id = chapter?.key ?? '';
        const shown = open.has(id)
          ? topics
          : topics.filter((t, i) => i < SHOWN || chosen.includes(t));
        return (
          <div key={id} className="topic-group" style={{ '--c': chapter?.color } as CSSProperties}>
            {chapter ? (
              <button
                type="button"
                className="topic-group-name ink-c"
                aria-pressed={props.chosenChapters.includes(chapter.key)}
                onClick={() => props.toggleChapter(chapter.key)}
              >
                {chapter.label}
              </button>
            ) : (
              <p className="topic-group-name">{STRINGS.questionsOtherTopics}</p>
            )}
            {shown.map((t) => (
              <label key={t} className="facet-check">
                <input type="checkbox" checked={chosen.includes(t)} onChange={() => toggle(t)} />
                <span>{name(t)}</span>
                <small>{counts.get(t) ?? 0}</small>
              </label>
            ))}
            {shown.length < topics.length && (
              <button
                type="button"
                className="text-button facet-more"
                onClick={() => setOpen(new Set([...open, id]))}
              >
                {moreTopics(topics.length - shown.length)}
              </button>
            )}
          </div>
        );
      })}
    </fieldset>
  );
}
