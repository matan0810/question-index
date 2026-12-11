import { STRINGS, practisedText } from '../../strings';
import type { ExamProgress } from '../../utils/examPaper';

// How far the student got in the exam: a dot per question and the counts of each mark.
export default function PaperProgress({ progress }: { progress: ExamProgress }) {
  return (
    <div className="paper-progress">
      <span className="paper-dots" aria-hidden="true">
        {progress.marks.map((mark, i) => (
          <i key={i} className={mark ? `is-${mark}` : undefined} />
        ))}
      </span>
      <b>{practisedText(progress.done, progress.total)}</b>
      {progress.hard > 0 && (
        <span className="paper-count is-hard">
          {progress.hard} {STRINGS.studyHard}
        </span>
      )}
      {progress.later > 0 && (
        <span className="paper-count is-later">
          {progress.later} {STRINGS.studyLater}
        </span>
      )}
    </div>
  );
}
