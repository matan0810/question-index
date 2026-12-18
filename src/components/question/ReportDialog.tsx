import { useId, useRef, useState } from 'react';
import Dialog from '../ui/Dialog';
import SendFooter from '../ui/SendFooter';
import {
  QUESTION_REPORT_KINDS,
  REPORT_TEXT_MAX,
  type QuestionReportKind,
} from '../../../shared/report';
import { sendReport } from '../../api/server';
import type { Exam } from '../../courses/types';
import { useSend } from '../../hooks/useSend';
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

// One question, "מה לא נכון?", answered in a tap, in a few words, or both, and one button.
// Words alone are sent as "other", the one answer that needs them. Escape and the backdrop close it; once sent it closes by itself.
export default function ReportDialog({ course, exams, questionKey, onClose }: Props) {
  const [kind, setKind] = useState<QuestionReportKind | null>(null);
  const [text, setText] = useState('');
  const { stage, busy, send } = useSend(onClose);
  const textId = useId();
  const first = useRef<HTMLButtonElement>(null);
  const subject = reportSubject(exams, questionKey);

  const words = text.trim() !== '';
  const ready = (kind === null || kind === 'other' ? words : true) && !busy;
  const hint = kind ? REPORT_TEXT_HINTS[kind] : REPORT_TEXT_HINT;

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
      <SendFooter
        stage={stage}
        ready={ready}
        send={() =>
          void send(() =>
            sendReport({ course, question: questionKey, kind: kind ?? 'other', text }),
          )
        }
        onClose={onClose}
      />
    </Dialog>
  );
}
