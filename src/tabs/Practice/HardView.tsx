import type { QuestionLinks } from '../../components/question/QuestionTags';
import type { StudyMarks } from '../../components/question/StudyMenu';
import { STRINGS, planHard } from '../../strings';
import type { Found } from '../../utils/questionSearch';
import QuestionRow from '../Questions/QuestionRow';

interface Props extends QuestionLinks {
  questions: readonly Found[];
  chapterColor: (chapter: string) => string;
  goToExam: (code: string) => void;
  study: StudyMarks;
}

// The questions the student marked hard, to try again; one taken off "hard" leaves the list.
export default function HardView({ questions, chapterColor, goToExam, study, ...links }: Props) {
  return (
    <section className="questions-main">
      <header className="ladder-head">
        <h2 className="questions-count">{planHard(questions.length)}</h2>
      </header>
      {questions.length ? (
        <ol className="questions-list">
          {questions.map((f) => (
            <QuestionRow
              key={f.key}
              found={f}
              color={chapterColor(f.question.chapter)}
              goToExam={goToExam}
              study={study}
              reserved={false}
              covering={false}
              {...links}
            />
          ))}
        </ol>
      ) : (
        <p className="plan-text">{STRINGS.practiceHardNone}</p>
      )}
    </section>
  );
}
