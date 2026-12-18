import Icon, { type IconName } from '../ui/Icon';

interface Props {
  kind: string;
  icon: IconName;
  label: string;
  /** For a mark: whether it is on. Absent for an action. */
  checked?: boolean;
  onClick: () => void;
}

// One line of the question's menu: a mark, which is on or off, or an action.
export default function StudyMenuItem({ kind, icon, label, checked, onClick }: Props) {
  return (
    <button
      type="button"
      role={checked === undefined ? 'menuitem' : 'menuitemcheckbox'}
      aria-checked={checked}
      className={`study-menu-item is-${kind}`}
      onClick={onClick}
    >
      <span className="study-menu-mark" aria-hidden="true">
        <Icon name={icon} size={15} />
      </span>
      {label}
    </button>
  );
}
