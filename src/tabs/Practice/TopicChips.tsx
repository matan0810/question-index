import { useState, type CSSProperties } from 'react';
import Icon from '../../components/ui/Icon';
import { STRINGS, topicsChapterAll, topicsCount } from '../../strings';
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
// to ask. A chapter with a topic chosen opens, else the first. Each chapter's row takes it whole,
// open or folded.
export default function TopicChips({ groups, name, known, change }: Props) {
  // Which opens is set once: a choice made later never folds a chapter away under the finger.
  const [opened, setOpened] = useState<ReadonlySet<string>>(() => {
    const first = groups.find((g) => g.topics.some((t) => known.includes(t))) ?? groups[0];
    return new Set(first ? [first.key] : []);
  });
  const toggle = (topic: string) =>
    change(known.includes(topic) ? known.filter((t) => t !== topic) : [...known, topic]);
  const fold = (key: string) =>
    setOpened((o) => {
      const next = new Set(o);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  return (
    <>
      {groups.map((g) => {
        const marked = g.topics.filter((t) => known.includes(t)).length;
        const every = marked === g.topics.length;
        const open = opened.has(g.key);
        const label = g.label || STRINGS.topicsOther;
        return (
          <div key={g.key} className="plan-chapter" style={{ '--c': g.color } as CSSProperties}>
            <div className="plan-chapter-head">
              <button
                type="button"
                className="plan-chapter-open"
                aria-expanded={open}
                onClick={() => fold(g.key)}
              >
                <span>{label}</span>
                <span className="plan-chapter-count">{topicsCount(marked, g.topics.length)}</span>
                <Icon name="chevronDown" size={14} />
              </button>
              <button
                type="button"
                className="plan-chip plan-chapter-all"
                aria-pressed={every}
                aria-label={topicsChapterAll(label)}
                onClick={() =>
                  change(
                    every
                      ? known.filter((t) => !g.topics.includes(t))
                      : [...known, ...g.topics.filter((t) => !known.includes(t))],
                  )
                }
              >
                <Icon name="check" size={14} />
                {STRINGS.topicsChapter}
              </button>
            </div>
            {open && (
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
            )}
          </div>
        );
      })}
    </>
  );
}
