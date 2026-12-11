import { useEffect, useId, useRef, useState } from 'react';
import { REPORT_KINDS, REPORT_TEXT_MAX, type ReportKind } from '../../../shared/report';
import { sendReport, type SendResult } from '../../api/server';
import type { Exam } from '../../courses/types';
import {
  REPORT_KIND_NAMES,
  REPORT_TEXT_HINTS,
  STRINGS,
  examTitle,
  reportQuestion,
  sessionName,
} from '../../strings';
import { reportSubject } from '../../utils/reportSubject';
import { examSemesterLabel } from '../../utils/sessions';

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

// One question, "מה לא נכון?", answered in a tap, a few words if the student likes, and one
// button. Escape and the backdrop close it; once sent it closes by itself.
export default function ReportDialog({ course, exams, questionKey, onClose }: Props) {
  const [kind, setKind] = useState<ReportKind | null>(null);
  const [text, setText] = useState('');
  const [stage, setStage] = useState<Stage>('form');
  const titleId = useId();
  const textId = useId();
  const first = useRef<HTMLButtonElement>(null);
  const subject = reportSubject(exams, questionKey);

  useEffect(() => {
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    if (stage !== 'sent') return;
    const timer = window.setTimeout(onClose, CLOSE_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [stage, onClose]);

  const busy = stage === 'sending' || stage === 'sent';
  const ready = kind !== null && (kind !== 'other' || text.trim() !== '') && !busy;
  const send = async () => {
    if (!kind) return;
    setStage('sending');
    setStage(await sendReport({ course, question: questionKey, kind, text }));
  };
  const problem =
    stage === 'limited' ? STRINGS.reportLimited : stage === 'failed' ? STRINGS.reportFailed : '';

  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div
        className="dialog report-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id={titleId}>{STRINGS.reportAsk}</h2>
        {subject && (
          <p className="report-subject">
            {examTitle(
              subject.exam.year,
              sessionName(subject.exam.moed),
              examSemesterLabel(subject.exam),
            )}{' '}
            · {reportQuestion(subject.number)}
          </p>
        )}
        <div className="plan-chips report-kinds">
          {REPORT_KINDS.map((k, i) => (
            <button
              key={k}
              ref={i === 0 ? first : undefined}
              type="button"
              className="plan-chip"
              aria-pressed={kind === k}
              disabled={busy}
              onClick={() => setKind(k)}
            >
              {REPORT_KIND_NAMES[k]}
            </button>
          ))}
        </div>
        {kind && (
          <>
            <label htmlFor={textId} className="visually-hidden">
              {REPORT_TEXT_HINTS[kind]}
            </label>
            <textarea
              id={textId}
              className="report-text"
              rows={2}
              maxLength={REPORT_TEXT_MAX}
              placeholder={REPORT_TEXT_HINTS[kind]}
              value={text}
              readOnly={busy}
              onChange={(e) => setText(e.target.value)}
            />
          </>
        )}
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
      </div>
    </div>
  );
}
