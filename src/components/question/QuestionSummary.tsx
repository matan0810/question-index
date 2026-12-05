import MathText from './MathText';
import { splitSummaryParts } from '../../utils/parts';

// A question's text; one written as "(א) … (ב) …" is shown as its parts, one under another.
export default function QuestionSummary({ summary }: { summary: string }) {
  const parsed = splitSummaryParts(summary);
  if (!parsed) return <MathText>{summary}</MathText>;
  return (
    <div className="question-summary">
      {parsed.stem && (
        <p>
          <MathText>{parsed.stem}</MathText>
        </p>
      )}
      <ol>
        {parsed.parts.map((p) => (
          <li key={p.label}>
            <b>{p.label})</b>
            <span>
              <MathText>{p.text}</MathText>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
