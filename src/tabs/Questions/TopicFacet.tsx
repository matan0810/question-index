import { useState, type CSSProperties } from 'react';
import type { Chapter } from '../../courses/types';
import { STRINGS, moreTopics } from '../../strings';
import { shownValues } from '../../utils/facetList';
import { chapterShortName } from '../../utils/chapters';

// Topics shown per chapter before "more"; a chosen topic is always shown.
const SHOWN = 5;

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

// The topics, under their chapters' names; a chapter's first box picks all of it.
export default function TopicFacet(props: Props) {
  const { groups, chosen, counts, name, toggle } = props;
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());
  return (
    <fieldset className="facet">
      <legend>{STRINGS.questionsTopic}</legend>
      {groups.map(({ chapter, topics }) => {
        const id = chapter?.key ?? '';
        const isOpen = open.has(id);
        const shown = shownValues(topics, chosen, SHOWN, isOpen);
        const flip = () => {
          const next = new Set(open);
          if (!next.delete(id)) next.add(id);
          setOpen(next);
        };
        return (
          <div key={id} className="topic-group" style={{ '--c': chapter?.color } as CSSProperties}>
            <p className="topic-group-name" title={chapter?.label}>
              {chapter ? chapterShortName(chapter.label) : STRINGS.questionsOtherTopics}
            </p>
            {chapter && (
              <label className="facet-check is-whole">
                <input
                  type="checkbox"
                  checked={props.chosenChapters.includes(chapter.key)}
                  onChange={() => props.toggleChapter(chapter.key)}
                />
                <span>{STRINGS.heatWholeChapter}</span>
              </label>
            )}
            {shown.map((t) => (
              <label key={t} className="facet-check">
                <input
                  type="checkbox"
                  checked={chosen.includes(t)}
                  disabled={!counts.get(t) && !chosen.includes(t)}
                  onChange={() => toggle(t)}
                />
                <span>{name(t)}</span>
                <small>{counts.get(t) ?? 0}</small>
              </label>
            ))}
            {(isOpen || shown.length < topics.length) && (
              <button type="button" className="text-button facet-more" onClick={flip}>
                {isOpen ? STRINGS.showLess : moreTopics(topics.length - shown.length)}
              </button>
            )}
          </div>
        );
      })}
    </fieldset>
  );
}
