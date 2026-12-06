import type { Exam } from '../../../courses/types';
import { examTitle, planFullExam, planHard, planReviewBody, sessionName } from '../../../strings';
import { examSemesterLabel } from '../../../utils/sessions';

interface Props {
  done: number;
  total: number;
  hard: number;
  exam: Exam | null;
  openHard: () => void;
  openExam: (code: string) => void;
}

// The last days: what the student marked hard, and one full exam in real time.
export default function PlanReview({ done, total, hard, exam, openHard, openExam }: Props) {
  return (
    <>
      <p className="plan-text">{planReviewBody(done, total)}</p>
      <div className="plan-actions">
        {hard > 0 && (
          <button type="button" className="pill-button" onClick={openHard}>
            {planHard(hard)}
          </button>
        )}
        {exam && (
          <button
            type="button"
            className={hard > 0 ? 'pill-button is-ghost' : 'pill-button'}
            onClick={() => openExam(exam.code)}
          >
            {planFullExam(examTitle(exam.year, sessionName(exam.moed), examSemesterLabel(exam)))}
          </button>
        )}
      </div>
    </>
  );
}
