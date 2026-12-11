import { useState, type CSSProperties } from 'react';
import { STRINGS, topicsCount } from '../../strings';
import type { ChapterGroup } from '../../utils/planTuning';

interface Props {
  groups: readonly ChapterGroup[];
  /** A topic's name. */
  name: (topic: string) => string;
  /** The topics chosen. */
  known: readonly string[];
  change: (known: string[]) => void;
}

// Topics to choose, by chapter, as chips: in the plan the ones already known, in a quiz the ones
// to ask. A chapter with a topic chosen opens, else the first; "כל הפרק" takes it whole.
export default function TopicChips({ groups, name, known, change }: Props) {
  // Which opens is set once: a choice made later never folds a chapter away under the finger.
  const [opened] = useState(() =>
    Math.max(
      0,
      groups.findIndex((g) => g.topics.some((t) => known.includes(t))),
    ),
  );
  const toggle = (topic: string) =>
    change(known.includes(topic) ? known.filter((t) => t !== topic) : [...known, topic]);
  return (
    <>
      {groups.map((g, i) => {
        const marked = g.topics.filter((t) => known.includes(t)).length;
        const every = marked === g.topics.length;
        return (
          <details
            key={g.key}
            className="plan-chapter"
            style={{ '--c': g.color } as CSSProperties}
            open={i === opened}
          >
            <summary>
              <span>{g.label || STRINGS.topicsOther}</span>
              <span className="plan-chapter-count">{topicsCount(marked, g.topics.length)}</span>
            </summary>
            <div className="plan-chips">
              {g.topics.map((t) => (
                <button
                  key={t}
                  type="button"
                  className="plan-chip"
                  aria-pressed={known.includes(t)}
                  onClick={() => toggle(t)}
                >
                  {name(t)}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="plan-link"
              aria-pressed={every}
              onClick={() =>
                change(
                  every
                    ? known.filter((t) => !g.topics.includes(t))
                    : [...known, ...g.topics.filter((t) => !known.includes(t))],
                )
              }
            >
              {STRINGS.topicsChapter}
            </button>
          </details>
        );
      })}
    </>
  );
}
