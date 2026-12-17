import { useEffect, useId, useRef, useState } from 'react';
import { REPORT_TEXT_MAX } from '../../../../shared/report';
import { sendReport, type SendResult } from '../../../api/server';
import { useAddressedPanel } from '../../../hooks/useAddressedPanel';
import { STRINGS } from '../../../strings';
import Dialog from '../../ui/Dialog';

/** The address of "כתבו לנו" (`?write=1`): Back closes it. */
export const WRITE_PARAM = 'write';

/** How long "נשלח" stays before the dialog closes by itself. */
const CLOSE_AFTER_MS = 1200;

type Stage = 'form' | 'sending' | SendResult;

// Words to the site about the course: a lecturer missing, an exam's format that changed, an
// idea. Only in the settings, where the student goes looking for it, never in their way.
export default function WriteUs({ course }: { course: string }) {
  const { open, show, close } = useAddressedPanel(WRITE_PARAM);
  return (
    <>
      <button type="button" className="settings-link" onClick={show}>
        {STRINGS.writeUs}
      </button>
      {open && <WriteDialog course={course} onClose={close} />}
    </>
  );
}

function WriteDialog({ course, onClose }: { course: string; onClose: () => void }) {
  const [text, setText] = useState('');
  const [stage, setStage] = useState<Stage>('form');
  const textId = useId();
  const area = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (stage !== 'sent') return;
    const timer = window.setTimeout(onClose, CLOSE_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [stage, onClose]);

  const busy = stage === 'sending' || stage === 'sent';
  const send = async () => {
    setStage('sending');
    setStage(await sendReport({ course, question: '', kind: 'message', text }));
  };
  const problem =
    stage === 'limited' ? STRINGS.reportLimited : stage === 'failed' ? STRINGS.reportFailed : '';
  return (
    <Dialog title={STRINGS.writeUs} className="report-dialog" focus={area} onClose={onClose}>
      <label htmlFor={textId} className="visually-hidden">
        {STRINGS.writeUsHint}
      </label>
      <textarea
        ref={area}
        id={textId}
        className="report-text"
        rows={4}
        maxLength={REPORT_TEXT_MAX}
        placeholder={STRINGS.writeUsHint}
        value={text}
        readOnly={busy}
        onChange={(e) => setText(e.target.value)}
      />
      <p className={problem ? 'report-note' : 'visually-hidden'} role="status">
        {problem || (stage === 'sent' ? STRINGS.reportThanks : '')}
      </p>
      <div className="dialog-actions">
        <button
          type="button"
          className="pill-button"
          disabled={(text.trim() === '' || busy) && stage !== 'sent'}
          onClick={stage === 'sent' ? onClose : send}
        >
          {stage === 'sent'
            ? STRINGS.reportSent
            : stage === 'sending'
              ? STRINGS.reportSending
              : STRINGS.reportSend}
        </button>
      </div>
    </Dialog>
  );
}
