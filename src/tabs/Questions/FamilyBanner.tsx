import Icon from '../../components/ui/Icon';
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
    <section className="family-banner">
      <header>
        <span className="family-banner-label">
          <Icon name="repeat" size={15} />
          {STRINGS.familyBannerLabel} · {examCountText(examCount)}
          {firstYear !== null && ` · ${yearSpanText(firstYear, lastYear)}`}
        </span>
        <button
          type="button"
          className="text-button family-banner-clear"
          title={STRINGS.familyBannerClearTitle}
          onClick={onClear}
        >
          <Icon name="close" size={14} />
          {STRINGS.familyBannerClear}
        </button>
      </header>
      <h2>
        <MathText>{trap.t}</MathText>
      </h2>
      <p>
        <MathText>{trap.n}</MathText>
      </p>
    </section>
  );
}
