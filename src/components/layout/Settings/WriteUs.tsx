import { useId, useRef, useState } from 'react';
import { REPORT_TEXT_MAX } from '../../../../shared/report';
import { sendReport } from '../../../api/server';
import { useAddressedPanel } from '../../../hooks/useAddressedPanel';
import { useSend } from '../../../hooks/useSend';
import { STRINGS } from '../../../strings';
import Dialog from '../../ui/Dialog';
import Icon from '../../ui/Icon';
import SendFooter from '../../ui/SendFooter';

/** The address of "כתבו לנו" (`?write=1`): Back closes it. */
const WRITE_PARAM = 'write';

// Words to the site about the course: a lecturer missing, an exam's format that changed, an
// idea. Only in the settings, where the student goes looking for it, never in their way.
export default function WriteUs({ course }: { course: string }) {
  const { open, show, close } = useAddressedPanel(WRITE_PARAM);
  return (
    <>
      <button type="button" className="settings-action" onClick={show}>
        <Icon name="chat" size={18} />
        {STRINGS.writeUs}
        <Icon name="chevronEnd" size={16} className="settings-action-go" />
      </button>
      {open && <WriteDialog course={course} onClose={close} />}
    </>
  );
}

function WriteDialog({ course, onClose }: { course: string; onClose: () => void }) {
  const [text, setText] = useState('');
  const { stage, busy, send } = useSend(onClose);
  const textId = useId();
  const area = useRef<HTMLTextAreaElement>(null);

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
      <SendFooter
        stage={stage}
        ready={text.trim() !== '' && !busy}
        send={() => void send(() => sendReport({ course, question: '', kind: 'message', text }))}
        onClose={onClose}
      />
    </Dialog>
  );
}
