import { STRINGS } from '../../strings';
import type { WalkTag } from '../../utils/planWalk';

// Why the plan gives a question beyond today's topics: a review, or a hard one come back.
export default function PlanTag({ tag }: { tag: WalkTag }) {
  return (
    <span className={`plan-review-tag is-${tag}`}>
      {tag === 'hard' ? STRINGS.planHardTag : STRINGS.planReviewTag}
    </span>
  );
}
