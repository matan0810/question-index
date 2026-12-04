import MathText from '../../components/question/MathText';
import { STRINGS, examCountText, yearSpanText } from '../../strings';
import type { FamilySummary } from '../../utils/families';

interface Props {
  family: FamilySummary;
  onClear: () => void;
}

// Above the results when the search shows one family: the pattern and how to solve it.
export default function FamilyBanner({ family, onClear }: Props) {
  const { trap, examCount, firstYear, lastYear } = family;
  return (
    <div className="ui-card family-banner">
      <div className="family-banner-head">
        <span className="family-banner-label">
          ↻ {STRINGS.familyBannerLabel} · {examCountText(examCount)}
          {firstYear !== null && ` · ${yearSpanText(firstYear, lastYear)}`}
        </span>
        <button
          type="button"
          className="reset-button family-banner-clear"
          title={STRINGS.familyBannerClearTitle}
          onClick={onClear}
        >
          ✕ {STRINGS.familyBannerClear}
        </button>
      </div>
      <div className="topic-title">
        <MathText>{trap.t}</MathText>
      </div>
      <div className="topic-sub">
        <MathText>{trap.n}</MathText>
      </div>
    </div>
  );
}
