import type { CSSProperties } from 'react';
import type { TypeMix } from '../../utils/insights';
import { STRINGS, askSub } from '../../strings';
import InsightCard from '../../components/ui/InsightCard';

// A share too thin to hold its number inside the bar shows it only on hover.
const LABEL_MIN = 0.08;

interface Props {
  mix: TypeMix;
  recentYears: string;
  earlierYears: string;
  label: (type: string) => string;
}

const pct = (share: number) => Math.round(share * 100);

function Row({
  years,
  shares,
  other,
  label,
}: {
  years: string;
  shares: number[];
  other: number;
  label: string[];
}) {
  const parts = [...shares, other];
  return (
    <div className="ask-row">
      <b>
        <bdi dir="ltr">{years}</bdi>
      </b>
      <span
        className="ask-bar"
        role="img"
        aria-label={parts.map((s, i) => `${label[i] ?? ''} ${pct(s)}%`).join(', ')}
      >
        {parts.map((s, i) =>
          s > 0 ? (
            <i
              key={i}
              style={
                {
                  inlineSize: `${s * 100}%`,
                  '--c': `var(--series-${i < shares.length ? i + 1 : 'other'})`,
                } as CSSProperties
              }
              title={`${label[i] ?? ''} ${pct(s)}%`}
            >
              {s >= LABEL_MIN && `${pct(s)}%`}
            </i>
          ) : null,
        )}
      </span>
    </div>
  );
}

// How questions are asked: the mix of question types, recent exams against earlier ones.
export default function AskCard({ mix, recentYears, earlierYears, label }: Props) {
  const names = [...mix.types.map(label), STRINGS.askOther];
  // The takeaway: the type whose share moved the most.
  const moved = mix.types
    .map((type, i) => ({ type, recent: mix.recent[i] ?? 0, earlier: mix.earlier[i] ?? 0 }))
    .sort((a, b) => Math.abs(b.recent - b.earlier) - Math.abs(a.recent - a.earlier))[0];
  return (
    <InsightCard
      icon="chat"
      tone="var(--recurring)"
      title={STRINGS.askTitle}
      info={STRINGS.infoAsk}
      sub={moved && askSub(label(moved.type), pct(moved.recent), pct(moved.earlier))}
    >
      <Row years={recentYears} shares={mix.recent} other={mix.otherRecent} label={names} />
      <Row years={earlierYears} shares={mix.earlier} other={mix.otherEarlier} label={names} />
      <ul className="ask-legend">
        {names.map((name, i) => (
          <li
            key={name}
            style={
              { '--c': `var(--series-${i < mix.types.length ? i + 1 : 'other'})` } as CSSProperties
            }
          >
            {name}
          </li>
        ))}
      </ul>
    </InsightCard>
  );
}
