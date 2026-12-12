import { useState, type CSSProperties } from 'react';
import InsightCard from '../../components/ui/InsightCard';
import { STRINGS, percent } from '../../strings';
import type { ChapterShare } from '../../utils/overview';

interface Props {
  shares: readonly ChapterShare[];
  open: (chapter: string) => void;
}

// The questions split between the chapters: one bar of shares, then a row per chapter. A piece
// of the bar and its row light together and open the same chapter.
export default function ChapterCard({ shares, open }: Props) {
  const [hot, setHot] = useState<string | null>(null);
  const tone = (s: ChapterShare) => ({ '--c': s.chapter.color }) as CSSProperties;
  const hover = (key: string) => ({
    onMouseEnter: () => setHot(key),
    onMouseLeave: () => setHot(null),
    onFocus: () => setHot(key),
    onBlur: () => setHot(null),
  });
  const state = (key: string) => (hot === null ? '' : hot === key ? 'is-hot' : 'is-dim');
  return (
    <InsightCard
      icon="pie"
      tone="var(--course)"
      title={STRINGS.overviewChapters}
      sub={STRINGS.overviewChaptersSub}
    >
      {/* The list below says the same to a screen reader and a keyboard; the bar is for the eye
          and the pointer. */}
      <div className="chapter-split" aria-hidden="true">
        {shares
          .filter((s) => s.questions > 0)
          .map((s) => (
            <button
              key={s.chapter.key}
              type="button"
              tabIndex={-1}
              className={state(s.chapter.key)}
              style={{ ...tone(s), flexGrow: s.questions }}
              title={`${s.chapter.label} · ${percent(s.share)}`}
              onClick={() => open(s.chapter.key)}
              {...hover(s.chapter.key)}
            >
              {s.share >= 0.08 && percent(s.share)}
            </button>
          ))}
      </div>
      <ul className="chapter-list">
        {shares.map((s) => (
          <li key={s.chapter.key} style={tone(s)}>
            <button
              type="button"
              className={`reset-button ${state(s.chapter.key)}`}
              onClick={() => open(s.chapter.key)}
              {...hover(s.chapter.key)}
            >
              <i />
              <span>{s.chapter.label}</span>
              <b>{s.questions}</b>
            </button>
          </li>
        ))}
      </ul>
    </InsightCard>
  );
}
