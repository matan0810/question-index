import { useEffect, useId, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import { usePopover } from '../../../hooks/usePopover';
import { STRINGS, planDayName, planTopicActions } from '../../../strings';
import type { Day } from '../../../utils/days';
import { MAX_SPREAD_DAYS } from '../../../utils/planSpread';

interface Props {
  name: string;
  /** The day the topic is on now. */
  on: Day;
  today: Day;
  /** The days it may be put on, today first. */
  days: readonly Day[];
  move: (day: Day) => void;
  drop: () => void;
  /** How many days the topic takes, and a day more or less; none on a review day. */
  spread?: { days: number; change: (by: 1 | -1) => void };
}

// What the student may do with a topic of the plan, behind the same ⋯ as a question's marks:
// tomorrow or today in one tap, any other day from a list, a day more or less, or out of the
// plan.
export default function TopicMenu({ name, on, today, days, move, drop, spread }: Props) {
  const { open, setOpen, root, button } = usePopover<HTMLSpanElement>();
  const [picking, setPicking] = useState(false);
  // Toward the middle of the screen, wherever the row puts its button.
  const [toRight, setToRight] = useState(false);
  const menuId = useId();
  const [, tomorrow] = days;
  const quick = on === today ? tomorrow : today;
  const others = days.filter((d) => d !== on && d !== quick);

  useEffect(() => {
    if (open) root.current?.querySelector<HTMLButtonElement>('[role="menuitem"]')?.focus();
  }, [open, picking, root]);

  const act = (run: () => void) => () => {
    run();
    setOpen(false);
    button.current?.focus();
  };
  const item = (key: string, label: string, run: () => void) => (
    <button key={key} type="button" role="menuitem" className="study-menu-item" onClick={act(run)}>
      {label}
    </button>
  );

  return (
    <span className="study-menu topic-menu" ref={root}>
      <button
        ref={button}
        type="button"
        className="study-menu-button"
        aria-label={planTopicActions(name)}
        title={planTopicActions(name)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => {
          // The menu always opens on its first list, never on the days.
          setPicking(false);
          const r = button.current?.getBoundingClientRect();
          if (r) setToRight(r.left + r.width / 2 < window.innerWidth / 2);
          setOpen((o) => !o);
        }}
      >
        <Icon name="more" size={18} />
      </button>
      {open && (
        <span
          className={`study-menu-list${toRight ? ' to-right' : ' to-left'}`}
          role="menu"
          id={menuId}
          aria-label={planTopicActions(name)}
        >
          {picking ? (
            others.map((d) => item(d, planDayName(d, today), () => move(d)))
          ) : (
            <>
              {quick &&
                item(
                  'quick',
                  quick === today ? STRINGS.planMoveToday : STRINGS.planMoveTomorrow,
                  () => move(quick),
                )}
              {others.length > 0 && (
                <button
                  type="button"
                  role="menuitem"
                  className="study-menu-item"
                  aria-haspopup="menu"
                  onClick={() => setPicking(true)}
                >
                  {STRINGS.planMoveDay}
                  <Icon name="chevronEnd" size={14} />
                </button>
              )}
              {spread &&
                spread.days < MAX_SPREAD_DAYS &&
                item('longer', STRINGS.planSpreadMore, () => spread.change(1))}
              {spread &&
                spread.days > 1 &&
                item('shorter', STRINGS.planSpreadLess, () => spread.change(-1))}
              {item('drop', STRINGS.planDrop, drop)}
            </>
          )}
        </span>
      )}
    </span>
  );
}
