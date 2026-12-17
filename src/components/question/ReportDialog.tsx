import { useEffect, useId, useRef, useState } from 'react';
import Dialog from '../ui/Dialog';
import {
  QUESTION_REPORT_KINDS,
  REPORT_TEXT_MAX,
  type QuestionReportKind,
} from '../../../shared/report';
import { sendReport, type SendResult } from '../../api/server';
import type { Exam } from '../../courses/types';
import {
  REPORT_KIND_NAMES,
  REPORT_TEXT_HINT,
  REPORT_TEXT_HINTS,
  STRINGS,
  reportQuestion,
} from '../../strings';
import { reportSubject } from '../../utils/reportSubject';
import { examName } from '../../utils/sessions';

interface Props {
  /** The course's id, as in its address. */
  course: string;
  exams: readonly Exam[];
  questionKey: string;
  onClose: () => void;
}

type Stage = 'form' | 'sending' | SendResult;

/** How long "נשלח" stays before the dialog closes by itself. */
const CLOSE_AFTER_MS = 1200;

// One question, "מה לא נכון?", answered in a tap, in a few words, or both, and one button.
// Words alone are sent as "other", the one answer that needs them. Escape and the backdrop close it; once sent it closes by itself.
export default function ReportDialog({ course, exams, questionKey, onClose }: Props) {
  const [kind, setKind] = useState<QuestionReportKind | null>(null);
  const [text, setText] = useState('');
  const [stage, setStage] = useState<Stage>('form');
  const textId = useId();
  const first = useRef<HTMLButtonElement>(null);
  const subject = reportSubject(exams, questionKey);

  useEffect(() => {
    if (stage !== 'sent') return;
    const timer = window.setTimeout(onClose, CLOSE_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [stage, onClose]);

  const busy = stage === 'sending' || stage === 'sent';
  const words = text.trim() !== '';
  const ready = (kind === null || kind === 'other' ? words : true) && !busy;
  const send = async () => {
    setStage('sending');
    setStage(await sendReport({ course, question: questionKey, kind: kind ?? 'other', text }));
  };
  const hint = kind ? REPORT_TEXT_HINTS[kind] : REPORT_TEXT_HINT;
  const problem =
    stage === 'limited' ? STRINGS.reportLimited : stage === 'failed' ? STRINGS.reportFailed : '';

  return (
    <Dialog title={STRINGS.reportAsk} className="report-dialog" focus={first} onClose={onClose}>
      {subject && (
        <p className="report-subject">
          {examName(subject.exam)} · {reportQuestion(subject.number)}
        </p>
      )}
      <div className="plan-chips report-kinds">
        {QUESTION_REPORT_KINDS.map((k, i) => (
          <button
            key={k}
            ref={i === 0 ? first : undefined}
            type="button"
            className="plan-chip"
            aria-pressed={kind === k}
            disabled={busy}
            onClick={() => setKind(kind === k ? null : k)}
          >
            {REPORT_KIND_NAMES[k]}
          </button>
        ))}
      </div>
      <label htmlFor={textId} className="visually-hidden">
        {hint}
      </label>
      <textarea
        id={textId}
        className="report-text"
        rows={2}
        maxLength={REPORT_TEXT_MAX}
        placeholder={hint}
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
          disabled={!ready && stage !== 'sent'}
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
