import { useEffect, useId, useState } from 'react';
import { usePopover } from '../../hooks/usePopover';
import type { LabelKey } from '../../hooks/useLabels';
import { STRINGS } from '../../strings';
import type { QuestionWording } from '../../hooks/useQuestionWording';
import Icon, { type IconName } from '../ui/Icon';

export interface StudyMarks {
  isDone: (key: string) => boolean;
  toggleDone: (key: string) => void;
  hasLabel: (key: string, label: LabelKey) => boolean;
  toggleLabel: (key: string, label: LabelKey) => void;
  /** Opens the report of a mistake; absent when the site has no server (SERVER.md). */
  report?: (key: string) => void;
}

interface Props extends StudyMarks {
  questionKey: string;
  /** The question's wording, when it has one: turned from here, away from the text. */
  wording?: QuestionWording | null;
}

// The three marks a student puts on a question (done, hard, for later), behind one small
// button: they take no room, and a mark takes a deliberate choice, never a stray tap.
export default function StudyMenu({
  questionKey,
  isDone,
  toggleDone,
  hasLabel,
  toggleLabel,
  report,
  wording,
}: Props) {
  const { open, setOpen, root, button } = usePopover<HTMLSpanElement>();
  // The menu opens toward the middle of the screen, wherever the row puts its button.
  const [toRight, setToRight] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    root.current?.querySelector<HTMLButtonElement>('[role="menuitemcheckbox"]')?.focus();
  }, [open, root]);

  const items: { kind: string; icon: IconName; label: string; on: boolean; toggle: () => void }[] =
    [
      {
        kind: 'done',
        icon: 'check',
        label: STRINGS.studyDone,
        on: isDone(questionKey),
        toggle: () => toggleDone(questionKey),
      },
      {
        kind: 'hard',
        icon: 'hard',
        label: STRINGS.studyHard,
        on: hasLabel(questionKey, 'hard'),
        toggle: () => toggleLabel(questionKey, 'hard'),
      },
      {
        kind: 'later',
        icon: 'later',
        label: STRINGS.studyLater,
        on: hasLabel(questionKey, 'later'),
        toggle: () => toggleLabel(questionKey, 'later'),
      },
    ];

  return (
    <span className="study-menu" ref={root}>
      <button
        ref={button}
        type="button"
        className="study-menu-button"
        aria-label={STRINGS.studyMarks}
        title={STRINGS.studyMarks}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => {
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
          aria-label={STRINGS.studyMarks}
        >
          {items.map((item) => (
            <button
              key={item.kind}
              type="button"
              role="menuitemcheckbox"
              aria-checked={item.on}
              className={`study-menu-item is-${item.kind}`}
              onClick={() => {
                item.toggle();
                setOpen(false);
                button.current?.focus();
              }}
            >
              <span className="study-menu-mark" aria-hidden="true">
                <Icon name={item.icon} size={15} />
              </span>
              {item.label}
            </button>
          ))}
          {wording && (
            <>
              <span className="study-menu-separator" role="separator" />
              <button
                type="button"
                role="menuitem"
                className="study-menu-item is-wording"
                onClick={() => {
                  setOpen(false);
                  button.current?.focus();
                  wording.toggle();
                }}
              >
                <span className="study-menu-mark" aria-hidden="true">
                  <Icon name="document" size={15} />
                </span>
                {wording.full ? STRINGS.wordingShort : STRINGS.wordingFull}
              </button>
            </>
          )}
          {report && (
            <>
              <span className="study-menu-separator" role="separator" />
              <button
                type="button"
                role="menuitem"
                className="study-menu-item is-report"
                onClick={() => {
                  setOpen(false);
                  // The dialog gives the focus back here when it closes.
                  button.current?.focus();
                  report(questionKey);
                }}
              >
                <span className="study-menu-mark" aria-hidden="true">
                  <Icon name="flag" size={15} />
                </span>
                {STRINGS.report}
              </button>
            </>
          )}
        </span>
      )}
    </span>
  );
}
