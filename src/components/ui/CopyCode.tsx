import { useState } from 'react';
import { STRINGS } from '../../strings';

// A code to send someone (the account code), shown whole and copied with one press. Where
// the clipboard is blocked the code stays on screen, selectable, so nothing is lost.
export default function CopyCode({ code, label }: { code: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard?.writeText(code).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  return (
    <span className="copy-code">
      <code aria-label={label} dir="ltr">
        {code}
      </code>
      <button type="button" className="copy-code-button" onClick={() => void copy()}>
        {copied ? STRINGS.copied : STRINGS.copy}
      </button>
    </span>
  );
}
