import type { Exam } from '../../courses/types';
import { examNeighbours } from '../../utils/examPaper';
import ExamPaper from './ExamPaper';
import type { ExamsProps } from './index';

// The open exam, with the tab's props turned into what the paper needs.
export default function OpenExam(
  props: ExamsProps & {
    exam: Exam;
    listed: readonly Exam[];
    chapterColor: (c: string) => string;
    phone: boolean;
    /** The list runs by date, newest first: "next" is then above in the list. */
    newestFirst: boolean;
  },
) {
  const { exam, listed, openExam, phone } = props;
  return (
    <ExamPaper
      exam={exam}
      neighbours={examNeighbours(listed, exam.code, props.newestFirst)}
      onOpen={(code) => openExam(code, false)}
      onBack={phone ? () => openExam('', false) : null}
      reserved={props.reserved.has(exam.code)}
      courseName={props.courseName}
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
