import type { SendStage } from '../../hooks/useSend';
import { STRINGS } from '../../strings';

interface Props {
  stage: SendStage;
  /** Whether what was written may be sent. */
  ready: boolean;
  send: () => void;
  onClose: () => void;
}

// The foot of a send dialog: a quiet line that what is sent names nobody, a line that says
// what happened, and the one button, which sends, shows it is sending, and once sent closes.
export default function SendFooter({ stage, ready, send, onClose }: Props) {
  const problem =
    stage === 'limited' ? STRINGS.reportLimited : stage === 'failed' ? STRINGS.reportFailed : '';
  const sent = stage === 'sent';
  return (
    <>
      <p className="report-private">{STRINGS.reportPrivate}</p>
      <p className={problem ? 'report-note' : 'visually-hidden'} role="status">
        {problem || (sent ? STRINGS.reportThanks : '')}
      </p>
      <div className="dialog-actions">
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
