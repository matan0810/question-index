import Icon, { type IconName } from '../../../components/ui/Icon';

interface Props {
  icon: IconName;
  title: string;
  hint: string;
  /** What it came to: a grade, or a share. */
  value: string;
  onClick: () => void;
}

// One simulation or plan in the history; the whole row opens it.
export default function HistoryRow({ icon, title, hint, value, onClick }: Props) {
  return (
    <li>
      <button type="button" className="history-row" onClick={onClick}>
        <span className="practice-row-icon" aria-hidden="true">
          <Icon name={icon} size={18} />
        </span>
        <span className="history-row-text">
          <b>{title}</b>
          <span>{hint}</span>
        </span>
        <b className="history-value">{value}</b>
        <Icon name="chevronEnd" size={18} className="practice-way-arrow" />
      </button>
    </li>
  );
}
