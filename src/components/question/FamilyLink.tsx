import Icon from '../ui/Icon';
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
      title={`${STRINGS.familyLinkLabel} ${examCountText(family.examCount)}. ${STRINGS.familyLinkTitle}`}
      aria-label={`${STRINGS.familyLinkLabel} ${examCountText(family.examCount)}`}
      onClick={() => goToFamily(family.trap.id)}
    >
      <Icon name="repeat" size={13} />
      {family.examCount}
    </button>
  );
}
