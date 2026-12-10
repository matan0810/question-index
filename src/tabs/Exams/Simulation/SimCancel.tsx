import { useState } from 'react';
import { STRINGS } from '../../../strings';

interface Props {
  cancel: () => void;
}

// Cancelling throws the simulation away, so it asks once, in place, before it does.
export default function SimCancel({ cancel }: Props) {
  const [asking, setAsking] = useState(false);
  if (!asking)
    return (
      <button type="button" className="plan-link sim-cancel" onClick={() => setAsking(true)}>
        {STRINGS.simCancel}
      </button>
    );
  return (
    <p className="sim-cancel-ask" role="alert">
      <span>{STRINGS.simCancelAsk}</span>
      <button type="button" className="pill-button is-ghost" onClick={cancel}>
        {STRINGS.simCancelYes}
      </button>
      <button type="button" className="plan-link" onClick={() => setAsking(false)}>
        {STRINGS.simCancelNo}
      </button>
    </p>
  );
}
