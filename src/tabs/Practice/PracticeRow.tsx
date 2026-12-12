import { useId, type ReactNode } from 'react';
import Icon, { type IconName } from '../../components/ui/Icon';

interface Props {
  icon: IconName;
  title: string;
  hint: ReactNode;
  /** The row's controls: a choice and the way in. */
  children: ReactNode;
}

// One way to practise in Practice's list: its name and a line on it, then its controls, which
// a phone puts on a line of their own.
export default function PracticeRow({ icon, title, hint, children }: Props) {
  const id = useId();
  return (
    <section className="practice-row" aria-labelledby={id}>
      <span className="practice-row-icon" aria-hidden="true">
        <Icon name={icon} size={18} />
      </span>
      <div className="practice-row-text">
        <h3 id={id}>{title}</h3>
        <p>{hint}</p>
      </div>
      <div className="practice-row-actions">{children}</div>
    </section>
  );
}
