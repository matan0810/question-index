import { useId, useState, type CSSProperties, type ReactNode } from 'react';
import { STRINGS } from '../../strings';
import Icon, { type IconName } from './Icon';

interface Props {
  icon: IconName;
  /** The icon tile's colour: a token, such as var(--recurring). */
  tone: string;
  title: string;
  sub?: string;
  /** How to read the card, behind a small "i": for whoever wants it, out of everyone's way. */
  info?: string;
  className?: string;
  children: ReactNode;
}

// One idea per card: an icon tile, a title, the takeaway in a line, then the content.
export default function InsightCard({ icon, tone, title, sub, info, className, children }: Props) {
  const [explained, setExplained] = useState(false);
  const infoId = useId();
  return (
    <section
      className={className ? `insight-card ${className}` : 'insight-card'}
      style={{ '--c': tone } as CSSProperties}
    >
      <header className="insight-head">
        <span className="insight-icon">
          <Icon name={icon} size={18} />
        </span>
        <div>
          <h2>{title}</h2>
          {sub && <p>{sub}</p>}
        </div>
        {info && (
          <button
            type="button"
            className="info-button"
            aria-label={STRINGS.infoLabel}
            title={STRINGS.infoLabel}
            aria-expanded={explained}
            aria-controls={infoId}
            onClick={() => setExplained((e) => !e)}
          >
            <Icon name="info" size={18} />
          </button>
        )}
      </header>
      {info && explained && (
        <p className="insight-info" id={infoId}>
          {info}
        </p>
      )}
      {children}
    </section>
  );
}
