import type { CSSProperties } from 'react';
import InsightCard from '../../components/ui/InsightCard';
import { STRINGS, percent } from '../../strings';
import type { ChapterShare } from '../../utils/overview';

interface Props {
  shares: readonly ChapterShare[];
  open: (chapter: string) => void;
}

// The questions split between the chapters: one bar of shares, then a row per chapter.
export default function ChapterCard({ shares, open }: Props) {
  const tone = (s: ChapterShare) => ({ '--c': s.chapter.color }) as CSSProperties;
  return (
    <InsightCard
      icon="pie"
      tone="var(--course)"
      title={STRINGS.overviewChapters}
      sub={STRINGS.overviewChaptersSub}
    >
      <div className="chapter-split" aria-hidden="true">
        {shares
          .filter((s) => s.questions > 0)
          .map((s) => (
            <span key={s.chapter.key} style={{ ...tone(s), flexGrow: s.questions }}>
              {s.share >= 0.08 && percent(s.share)}
            </span>
          ))}
      </div>
      <ul className="chapter-list">
        {shares.map((s) => (
          <li key={s.chapter.key} style={tone(s)}>
            <button type="button" className="reset-button" onClick={() => open(s.chapter.key)}>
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
