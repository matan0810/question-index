import { useState } from 'react';
import InsightCard from '../../components/ui/InsightCard';
import { STRINGS, moreTopics } from '../../strings';
import type { Ranked } from '../../utils/overview';
import TopicBar from './TopicBar';

// Topics shown before "more".
const SHOWN = 14;

interface Props {
  topics: readonly Ranked[];
  /** Topics out of the syllabus, folded away below the rest. */
  excluded: readonly Ranked[];
  examCount: number;
  name: (topic: string) => string;
  colorOf: (topic: string) => string | undefined;
  open: (topic: string) => void;
}

// Every topic in syllabus, the most asked first, each opening its questions.
export default function TopicRanking({ topics, excluded, examCount, name, colorOf, open }: Props) {
  const [all, setAll] = useState(false);
  const max = topics[0]?.questions ?? 1;
  const bar = (t: Ranked, i: number) => (
    <TopicBar
      key={t.key}
      rank={i + 1}
      topic={t}
      examCount={examCount}
      max={max}
      name={name(t.key)}
      color={colorOf(t.key)}
      open={() => open(t.key)}
    />
  );
  return (
    <InsightCard
      icon="list"
      tone="var(--course)"
      title={STRINGS.overviewTopics}
      info={STRINGS.infoTopics}
      sub={STRINGS.overviewTopicsSub}
    >
      <ol className="topic-ranking">{(all ? topics : topics.slice(0, SHOWN)).map(bar)}</ol>
      {topics.length > SHOWN && (
        <button type="button" className="overview-more" onClick={() => setAll(!all)}>
          {all ? STRINGS.overviewFewer : moreTopics(topics.length - SHOWN)}
        </button>
      )}
      {excluded.length > 0 && (
        <details className="overview-excluded">
          <summary>
            {STRINGS.overviewExcluded} <small>{excluded.length}</small>
          </summary>
          <ol className="topic-ranking">{excluded.map(bar)}</ol>
        </details>
      )}
    </InsightCard>
  );
}
