import { useEffect, useId } from 'react';
import Icon from '../../../components/ui/Icon';
import { usePopover } from '../../../hooks/usePopover';
import { STRINGS } from '../../../strings';

interface Props {
  changeDate: () => void;
  tune: () => void;
  /** The exams kept for a simulation, in the settings; none when the course keeps none. */
  reserved: (() => void) | null;
  remove: () => void;
}

// Everything done to the plan itself, in one menu at its head: its date, how it fits, the
// exams it keeps for a simulation, and deleting it (undone from the card).
export default function PlanManage({ changeDate, tune, reserved, remove }: Props) {
  const { open, setOpen, root, button } = usePopover<HTMLSpanElement>();
  const menuId = useId();

  useEffect(() => {
    if (open) root.current?.querySelector<HTMLButtonElement>('[role="menuitem"]')?.focus();
  }, [open, root]);

  const item = (label: string, run: () => void, danger = false) => (
    <button
      type="button"
      role="menuitem"
      className={`study-menu-item${danger ? ' is-danger' : ''}`}
      onClick={() => {
        setOpen(false);
        run();
      }}
    >
      {label}
    </button>
  );

  return (
    <span className="study-menu plan-manage" ref={root}>
      <button
        ref={button}
        type="button"
        className="plan-manage-button"
        aria-label={STRINGS.planManageLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        {STRINGS.planManage}
        <Icon name="chevronDown" size={14} />
      </button>
      {open && (
        <span className="study-menu-list to-right" role="menu" id={menuId}>
          {item(STRINGS.planChangeDate, changeDate)}
          {item(STRINGS.planTuning, tune)}
          {reserved && item(STRINGS.planReservedMenu, reserved)}
          <span className="study-menu-separator" role="separator" />
          {item(STRINGS.planDelete, remove, true)}
        </span>
      )}
    </span>
  );
}
