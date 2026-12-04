import type { CSSProperties, ReactNode } from 'react';
import Icon, { type IconName } from '../../components/ui/Icon';

interface Props {
  icon: IconName;
  /** The icon tile's colour: a token, such as var(--recurring). */
  tone: string;
  title: string;
  sub?: string;
  className?: string;
  children: ReactNode;
}

// One idea per card: an icon tile, a title, the takeaway in a line, then the content.
export default function InsightCard({ icon, tone, title, sub, className, children }: Props) {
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
      </header>
      {children}
    </section>
  );
}
