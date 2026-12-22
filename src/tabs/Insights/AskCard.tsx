import { useState, type CSSProperties } from 'react';
import type { TypeMix } from '../../utils/insights';
import { STRINGS, askOpen, askSub } from '../../strings';
import InsightCard from '../../components/ui/InsightCard';

// A share too thin to hold its number inside the bar shows it only on hover; on a narrow
// screen the style sheet also hides a number its segment cannot hold whole.
const LABEL_MIN = 0.08;

export type Period = 'recent' | 'earlier';

interface Props {
  mix: TypeMix;
  recentYears: string;
  earlierYears: string;
  label: (type: string) => string;
  /** Opens the questions of a type: of one period, or of all when none is given. */
  open: (type: string, period?: Period) => void;
}

const pct = (share: number) => Math.round(share * 100);
// A one-digit number needs less room than a two-digit one before the style sheet hides it.
const Num = ({ value }: { value: number }) => (
  <span className={value < 10 ? 'ask-num is-short' : 'ask-num'}>{value}%</span>
);
const seriesKey = (i: number, types: number) => (i < types ? i + 1 : 'other');
const series = (i: number, types: number) => `var(--series-${seriesKey(i, types)})`;
const inkOn = (i: number, types: number) => `var(--series-ink-${seriesKey(i, types)})`;

interface RowProps {
  years: string;
  shares: readonly number[];
  other: number;
  types: readonly string[];
  names: readonly string[];
  /** The type under the pointer, lit in both rows; the others dim. */
  lit: string | null;
  light: (type: string | null) => void;
  open: (type: string) => void;
}

// One period's mix: a segment per type, each opening that type's questions of the period.
function Row({ years, shares, other, types, names, lit, light, open }: RowProps) {
  const parts = [...shares, other];
  return (
    <div className="ask-row">
      <b>
        <bdi dir="ltr">{years}</bdi>
      </b>
      <span className="ask-bar">
        {parts.map((s, i) => {
          if (s <= 0) return null;
          const type = types[i];
          const text = `${names[i] ?? ''} ${pct(s)}%`;
          const style = {
            inlineSize: `${s * 100}%`,
            '--c': series(i, types.length),
            '--ink-on': inkOn(i, types.length),
          };
          const dim = lit !== null && type !== lit ? ' is-dim' : '';
          if (type === undefined)
            return (
              <i
                key="other"
                className={`ask-part${dim}`}
                style={style as CSSProperties}
                title={text}
              >
                {s >= LABEL_MIN && <Num value={pct(s)} />}
              </i>
            );
          return (
            <button
              key={type}
              type="button"
              className={`ask-part${dim}`}
              style={style as CSSProperties}
              title={askOpen(text, years)}
              aria-label={askOpen(text, years)}
              onPointerEnter={() => light(type)}
              onPointerLeave={() => light(null)}
              onFocus={() => light(type)}
              onBlur={() => light(null)}
              onClick={() => open(type)}
            >
              {s >= LABEL_MIN && <Num value={pct(s)} />}
            </button>
          );
        })}
      </span>
    </div>
  );
}

// How questions are asked: the mix of question types, recent exams against earlier ones. A
// type under the pointer lights up in both rows; a click opens its questions.
export default function AskCard({ mix, recentYears, earlierYears, label, open }: Props) {
  const [lit, light] = useState<string | null>(null);
  const names = [...mix.types.map(label), STRINGS.askOther];
  // The takeaway: the type whose share moved the most.
  const moved = mix.types
    .map((type, i) => ({ type, recent: mix.recent[i] ?? 0, earlier: mix.earlier[i] ?? 0 }))
    .sort((a, b) => Math.abs(b.recent - b.earlier) - Math.abs(a.recent - a.earlier))[0];
  const row = { types: mix.types, names, lit, light };
  return (
    <InsightCard
      icon="chat"
      tone="var(--recurring)"
      title={STRINGS.askTitle}
      info={STRINGS.infoAsk}
      sub={moved && askSub(label(moved.type), pct(moved.recent), pct(moved.earlier))}
    >
      <Row
        {...row}
        years={recentYears}
        shares={mix.recent}
        other={mix.otherRecent}
        open={(t) => open(t, 'recent')}
      />
      <Row
        {...row}
        years={earlierYears}
        shares={mix.earlier}
        other={mix.otherEarlier}
        open={(t) => open(t, 'earlier')}
      />
      <ul className="ask-legend">
        {names.map((name, i) => {
          const type = mix.types[i];
          const style = { '--c': series(i, mix.types.length) } as CSSProperties;
          return (
            <li key={name} style={style}>
              {type === undefined ? (
                <span>{name}</span>
              ) : (
                <button
                  type="button"
                  className={lit !== null && lit !== type ? 'is-dim' : undefined}
                  onPointerEnter={() => light(type)}
                  onPointerLeave={() => light(null)}
                  onFocus={() => light(type)}
                  onBlur={() => light(null)}
                  onClick={() => open(type)}
                >
                  {name}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </InsightCard>
  );
}
