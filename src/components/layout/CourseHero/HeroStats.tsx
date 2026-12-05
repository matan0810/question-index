import { useMemo } from 'react';
import type { Exam } from '../../../courses/types';
import { STRINGS } from '../../../strings';
import { countQuestions, countTopics } from '../../../utils/aggregate';

// The three headline numbers of the exams in view.
export default function HeroStats({ exams }: { exams: readonly Exam[] }) {
  const stats = useMemo(
    () =>
      [
        [exams.length, STRINGS.statExams],
        [countQuestions(exams), STRINGS.statQuestions],
        [countTopics(exams), STRINGS.statTopics],
      ] as const,
    [exams],
  );
  return (
    <dl className="hero-stats">
      {stats.map(([value, label]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
