import type { CSSProperties } from 'react';
import Icon from '../../components/ui/Icon';
import type { TopicTrend } from '../../utils/insights';
import { STRINGS, changesSub, changesVersus, ofText } from '../../strings';
import InsightCard from '../../components/ui/InsightCard';

interface Props {
  ups: readonly TopicTrend[];
  downs: readonly TopicTrend[];
  rare: readonly string[];
  recentExams: number;
  earlierExams: number;
  name: (topic: string) => string;
  color: (topic: string) => string;
  onOpen: (topic: string) => void;
}

function Column(props: Props & { kind: 'up' | 'down'; rows: readonly TopicTrend[] }) {
  const { kind, rows, recentExams, earlierExams, name, color, onOpen } = props;
  return (
    <div>
      <h3 className={`changes-head is-${kind}`}>
        <Icon name={kind === 'up' ? 'trendUp' : 'trendDown'} size={15} />
        {kind === 'up' ? STRINGS.changesUp : STRINGS.changesDown}
      </h3>
      {rows.length ? (
        <ul className="changes-list">
          {rows.map((t) => (
            <li key={t.topic} style={{ '--c': color(t.topic) } as CSSProperties}>
              <button type="button" className="change-row" onClick={() => onOpen(t.topic)}>
                <span className="ink-c">{name(t.topic)}</span>
                <span className="change-values">
                  <b>{ofText(t.recent, recentExams)}</b>{' '}
                  <span>{changesVersus(t.earlier, earlierExams)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="changes-none">{STRINGS.changesNone}</p>
      )}
    </div>
  );
}

// What rose and fell in the most recent exams, and the topics hardly ever asked.
export default function ChangesCard(props: Props) {
  const { rare, recentExams, earlierExams, name, onOpen } = props;
  return (
    <InsightCard
      icon="trendUp"
      tone="var(--later)"
      title={STRINGS.changesTitle}
      info={STRINGS.infoChanges}
      sub={changesSub(recentExams, earlierExams)}
    >
      <div className="changes">
        <div>
          <Column {...props} kind="up" rows={props.ups} />
          {rare.length > 0 && (
            <div className="changes-rare">
              <h3 className="changes-head">
                {STRINGS.rareTitle} <small>{STRINGS.rareSub}</small>
              </h3>
              <ul className="rare-chips">
                {rare.map((t) => (
                  <li key={t}>
                    <button type="button" onClick={() => onOpen(t)}>
                      {name(t)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <Column {...props} kind="down" rows={props.downs} />
      </div>
    </InsightCard>
  );
}
