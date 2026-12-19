import type { SendStage } from '../../hooks/useSend';
import { STRINGS } from '../../strings';

interface Props {
  stage: SendStage;
  /** Whether what was written may be sent. */
  ready: boolean;
  send: () => void;
  onClose: () => void;
}

// The foot of a send dialog: a line that says what happened, then one row with a quiet note
// that what is sent names nobody, beside the one button, which sends, shows it is sending, and
// once sent closes (the owner's option D, 2026-12-19: the note adds no height).
export default function SendFooter({ stage, ready, send, onClose }: Props) {
  const problem =
    stage === 'limited' ? STRINGS.reportLimited : stage === 'failed' ? STRINGS.reportFailed : '';
  const sent = stage === 'sent';
  return (
    <>
      <p className={problem ? 'report-note' : 'visually-hidden'} role="status">
        {problem || (sent ? STRINGS.reportThanks : '')}
      </p>
      <div className="dialog-actions send-actions">
        <p className="report-private">{STRINGS.reportPrivate}</p>
        <button
          type="button"
          className="pill-button"
          disabled={!ready && !sent}
          onClick={sent ? onClose : send}
        >
          {sent
            ? STRINGS.reportSent
            : stage === 'sending'
              ? STRINGS.reportSending
              : STRINGS.reportSend}
        </button>
      </div>
    </>
  );
}
