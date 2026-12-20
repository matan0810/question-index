import { useState } from 'react';
import { buildExport, exportFileName } from '../../../account/exportData';
import { savedForExport } from '../../../account/sync';
import { STRINGS } from '../../../strings';
import Icon from '../../ui/Icon';
import { APP_VERSION } from '../../../version';

// "הורדת הנתונים שלי": a JSON file of everything the site keeps of the student, for a guest
// and a signed-in student alike (DESIGN.md, "My data"). Made in the browser; nothing is sent.
export default function DownloadData() {
  const [busy, setBusy] = useState(false);
  const download = async () => {
    setBusy(true);
    const at = new Date();
    const text = buildExport(await savedForExport(), APP_VERSION, at);
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = exportFileName(at);
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    setBusy(false);
  };
  return (
    <button
      type="button"
      className="settings-action"
      disabled={busy}
      onClick={() => void download()}
    >
      <Icon name="document" size={18} />
      {STRINGS.downloadData}
    </button>
  );
}
