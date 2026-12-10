import type { CSSProperties } from 'react';
import { STRINGS, planKnownCount } from '../../../strings';
import type { ChapterGroup } from '../../../utils/planTuning';

interface Props {
  groups: readonly ChapterGroup[];
  /** A topic's name. */
  name: (topic: string) => string;
  known: readonly string[];
  change: (known: string[]) => void;
}

// The topics the student already knows, by chapter: one open at a time is enough to scan.
export default function PlanKnown({ groups, name, known, change }: Props) {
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
            open={i === 0}
          >
            <summary>
              <span>{g.label || STRINGS.planKnownOther}</span>
              <span className="plan-chapter-count">{planKnownCount(marked, g.topics.length)}</span>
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
              {STRINGS.planKnownChapter}
            </button>
          </details>
        );
      })}
    </>
  );
}
