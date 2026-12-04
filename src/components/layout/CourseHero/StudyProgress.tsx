import { useState } from 'react';
import { STRINGS, progressText } from '../../../strings';
import ConfirmDialog from '../../ui/ConfirmDialog';
import Icon from '../../ui/Icon';

interface Props {
  done: number;
  labels: number;
  total: number;
  reset: () => void;
}

// In study mode: how many questions are marked, and a reset that asks before it erases.
export default function StudyProgress({ done, labels, total, reset }: Props) {
  const [confirming, setConfirming] = useState(false);
  const share = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <div className="study-progress">
      <span>{progressText(done, total)}</span>
      <span className="study-progress-bar" aria-hidden="true">
        <i style={{ inlineSize: `${share}%` }} />
      </span>
      {(done > 0 || labels > 0) && (
        <button type="button" className="text-button" onClick={() => setConfirming(true)}>
          <Icon name="reset" size={14} />
          {STRINGS.progressReset}
        </button>
      )}
      {confirming && (
        <ConfirmDialog
          title={STRINGS.progressResetTitle}
          body={STRINGS.progressResetBody}
          confirmLabel={STRINGS.progressResetConfirm}
          onConfirm={() => {
            setConfirming(false);
            reset();
          }}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}
