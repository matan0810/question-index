import { useState } from 'react';
import ConfirmDialog from '../../../components/ui/ConfirmDialog';
import { STRINGS } from '../../../strings';

// Takes one entry out of the history, for good, so it asks first.
export default function HistoryDelete({ remove }: { remove: () => void }) {
  const [asking, setAsking] = useState(false);
  return (
    <>
      <button type="button" className="text-button history-delete" onClick={() => setAsking(true)}>
        {STRINGS.historyDelete}
      </button>
      {asking && (
        <ConfirmDialog
          title={STRINGS.historyDeleteAsk}
          body={STRINGS.historyDeleteBody}
          confirmLabel={STRINGS.historyDeleteYes}
          onConfirm={remove}
          onCancel={() => setAsking(false)}
        />
      )}
    </>
  );
}
