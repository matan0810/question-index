import { useId, useState } from 'react';
import Icon from '../ui/Icon';
import { STRINGS } from '../../strings';

// The quiet mark beside a part cancelled on the exam day: an info button that opens one line
// saying so, so the struck text explains itself without a tag shouting over it.
export default function CancelledNote() {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <button
        type="button"
        className="part-cancelled-button"
        aria-label={STRINGS.partCancelledLabel}
        title={STRINGS.partCancelledLabel}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name="info" size={14} />
      </button>
      {open && (
        <span className="part-cancelled-note" id={id}>
          {STRINGS.partCancelled}
        </span>
      )}
    </>
  );
}
