import { useEffect, useId, useRef, useState } from 'react';
import { REPORT_KINDS, REPORT_TEXT_MAX, type ReportKind } from '../../../shared/report';
import { sendReport, type SendResult } from '../../api/server';
import type { Exam } from '../../courses/types';
import { REPORT_KIND_NAMES, STRINGS, examTitle, reportQuestion, sessionName } from '../../strings';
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

// A student tells what is wrong in a question: a kind in one tap, a few words if they like,
// and a send. Escape, the backdrop and "ביטול" close it.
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

  const ready = kind !== null && (kind !== 'other' || text.trim() !== '') && stage !== 'sending';
  const send = async () => {
    if (!kind) return;
    setStage('sending');
    setStage(await sendReport({ course, question: questionKey, kind, text }));
  };

  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div
        className="dialog report-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        {stage === 'sent' ? (
          <>
            <h2 id={titleId}>{STRINGS.reportThanks}</h2>
            <p>{STRINGS.reportThanksBody}</p>
            <div className="dialog-actions">
              <button type="button" ref={first} className="pill-button" onClick={onClose}>
                {STRINGS.reportClose}
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 id={titleId}>{STRINGS.report}</h2>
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
                  onClick={() => setKind(k)}
                >
                  {REPORT_KIND_NAMES[k]}
                </button>
              ))}
            </div>
            <label htmlFor={textId} className="visually-hidden">
              {STRINGS.reportText}
            </label>
            <textarea
              id={textId}
              className="report-text"
              rows={3}
              maxLength={REPORT_TEXT_MAX}
              placeholder={kind === 'other' ? STRINGS.reportText : STRINGS.reportTextOptional}
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <p className="report-note" role={stage === 'form' ? undefined : 'status'}>
              {stage === 'limited'
                ? STRINGS.reportLimited
                : stage === 'failed'
                  ? STRINGS.reportFailed
                  : STRINGS.reportNote}
            </p>
            <div className="dialog-actions">
              <button type="button" className="dialog-cancel" onClick={onClose}>
                {STRINGS.cancel}
              </button>
              <button type="button" className="pill-button" disabled={!ready} onClick={send}>
                {stage === 'sending' ? STRINGS.reportSending : STRINGS.reportSend}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
