import type { CSSProperties } from 'react';
import InsightCard from '../../components/ui/InsightCard';
import { STRINGS } from '../../strings';
import type { Ranked } from '../../utils/overview';

interface Props {
  types: readonly Ranked[];
  name: (type: string) => string;
  open: (type: string) => void;
}

// How the questions are asked: a row per type, filled in proportion to its questions.
export default function TypeCard({ types, name, open }: Props) {
  const max = types[0]?.questions ?? 1;
  return (
    <InsightCard
      icon="tag"
      tone="var(--course)"
      title={STRINGS.overviewTypes}
      sub={STRINGS.overviewTypesSub}
    >
      <ul className="type-list">
        {types.map((t) => (
          <li key={t.key} style={{ '--w': `${(t.questions / max) * 100}%` } as CSSProperties}>
            <button type="button" className="reset-button" onClick={() => open(t.key)}>
              <span>{name(t.key)}</span>
              <b>{t.questions}</b>
            </button>
          </li>
        ))}
      </ul>
    </InsightCard>
  );
}
