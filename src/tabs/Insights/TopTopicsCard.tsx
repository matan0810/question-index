import type { CSSProperties } from 'react';
import type { TopTopic } from '../../utils/insights';
import { STRINGS, aboutPoints, topSub } from '../../strings';
import InsightCard from '../../components/ui/InsightCard';

interface Props {
  topics: readonly TopTopic[];
  exams: number;
  name: (topic: string) => string;
  color: (chapter: string | undefined) => string;
  onOpen: (topic: string) => void;
}

// The topics in the most exams, with what each is worth in an exam.
export default function TopTopicsCard({ topics, exams, name, color, onOpen }: Props) {
  return (
    <InsightCard
      icon="target"
      tone="var(--course)"
      title={STRINGS.topTitle}
      info={STRINGS.infoTop}
      sub={topSub(exams)}
    >
      <ol className="top-topics">
        {topics.map((t) => (
          <li key={t.topic} style={{ '--c': color(t.chapter) } as CSSProperties}>
            <button type="button" className="top-topic" onClick={() => onOpen(t.topic)}>
              <span className="top-topic-name ink-c">{name(t.topic)}</span>
              {t.pointsPerExam > 0 && (
                <span className="top-topic-points">{aboutPoints(t.pointsPerExam)}</span>
              )}
              <b>{t.exams}</b>
              <span className="top-topic-bar" aria-hidden="true">
                <i style={{ inlineSize: `${(t.exams / exams) * 100}%` }} />
              </span>
            </button>
          </li>
        ))}
      </ol>
    </InsightCard>
  );
}
