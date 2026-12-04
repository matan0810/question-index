import { useFamilies } from '../../context/families';
import { STRINGS, examCountText } from '../../strings';

// Shown on a question that belongs to a family of recurring questions: opens all its variants.
export default function FamilyLink({ questionKey }: { questionKey: string }) {
  const { familyOf, goToFamily } = useFamilies();
  const family = familyOf(questionKey);
  if (!family) return null;
  return (
    <button
      type="button"
      className="reset-button family-link"
      title={STRINGS.familyLinkTitle}
      onClick={() => goToFamily(family.trap.id)}
    >
      ↻ {STRINGS.familyLinkLabel} {examCountText(family.examCount)}
    </button>
  );
}
