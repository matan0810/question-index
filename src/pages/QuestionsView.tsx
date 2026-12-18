import type { ComponentProps } from 'react';
import { CoveringContext, ReservedViewContext } from '../context/covering';
import QuestionsTab from '../tabs/Questions';
import type { ReservedView } from '../utils/reserved';

type TabProps = ComponentProps<typeof QuestionsTab>;

interface Props extends Omit<TabProps, 'hidden'> {
  /** How the settings show the reserved exams. */
  setting: ReservedView;
}

// Questions, with the reserved exams shown as the settings say, unless this view chose its
// own way for the moment: covered, left out or open.
export default function QuestionsView({ setting, ...props }: Props) {
  const { reservedView, setReservedView } = props.filters;
  const view = reservedView || setting;
  const control = { view, setting, setView: setReservedView };
  const { reserved } = props;
  return (
    <ReservedViewContext.Provider value={reserved.size ? control : null}>
      <CoveringContext.Provider value={view !== 'open'}>
        <QuestionsTab {...props} hidden={view === 'hidden' && reserved.size ? reserved : null} />
      </CoveringContext.Provider>
    </ReservedViewContext.Provider>
  );
}
