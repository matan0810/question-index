import type { Exam } from '../../courses/types';
import { nextExam } from '../../utils/examPaper';
import ExamPaper from './ExamPaper';
import type { ExamsProps } from './index';

// The open exam, with the tab's props turned into what the paper needs.
export default function OpenExam(
  props: ExamsProps & {
    exam: Exam;
    listed: readonly Exam[];
    chapterColor: (c: string) => string;
    phone: boolean;
  },
) {
  const { exam, listed, openExam, phone } = props;
  return (
    <ExamPaper
      exam={exam}
      next={nextExam(listed, exam.code)}
      onOpen={(code) => openExam(code, false)}
      onBack={phone ? () => openExam('', false) : null}
      topicName={(t) => props.topicHe[t] ?? t}
      typeName={(t) => props.questionTypes[t]?.label ?? t}
      chapterColor={props.chapterColor}
      isExcluded={props.isExcluded}
      goToTopic={props.goToTopic}
      goToType={props.goToType}
      study={props.study}
    />
  );
}
