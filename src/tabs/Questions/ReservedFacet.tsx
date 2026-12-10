import { useContext } from 'react';
import { ReservedViewContext } from '../../context/covering';
import { STRINGS } from '../../strings';
import type { ReservedView } from '../../utils/reserved';
import ChipFacet from './ChipFacet';

const VIEWS: [ReservedView, string][] = [
  ['covered', STRINGS.reservedFacetCovered],
  ['open', STRINGS.reservedFacetOpen],
  ['hidden', STRINGS.reservedFacetHidden],
];

// The questions of the exams kept for a simulation: blurred, open or left out. The same choice
// as in the settings, so it lasts and both places agree.
export default function ReservedFacet() {
  const reserved = useContext(ReservedViewContext);
  if (!reserved) return null;
  return (
    <ChipFacet
      title={STRINGS.reservedFacet}
      values={VIEWS.map(([v]) => v)}
      chosen={[reserved.view]}
      label={(v) => VIEWS.find(([w]) => w === v)?.[1] ?? v}
      toggle={(v) => {
        const view = VIEWS.find(([w]) => w === v)?.[0];
        if (view) reserved.setView(view);
      }}
    />
  );
}
