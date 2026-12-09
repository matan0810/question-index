import type { ReactNode } from 'react';
import { STRINGS } from '../../strings';
import Icon from '../ui/Icon';

export interface Cover {
  /** Its own button to show it; null on the exam paper, whose one button shows them all. */
  onShow: (() => void) | null;
}

interface Props extends Cover {
  children: ReactNode;
}

// A question's text kept for a practice exam: blurred, and out of reach of the keyboard,
// screen readers and text selection, until the student chooses to show it.
export default function CoveredText({ onShow, children }: Props) {
  return (
    <div className="covered">
      <div className="covered-text" inert aria-hidden="true">
        {children}
      </div>
      {onShow && (
        <div className="covered-over">
          <span className="covered-note">
            <Icon name="lock" size={14} />
            {STRINGS.coveredQuestion}
          </span>
          <button type="button" className="covered-show" onClick={onShow}>
            {STRINGS.coveredShow}
          </button>
        </div>
      )}
    </div>
  );
}
