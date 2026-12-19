import { useState } from 'react';
import { STRINGS } from '../../strings';
import Icon from './Icon';

// A code to send someone (the account code), shown whole and copied with one press. Where
// the clipboard is blocked the code stays on screen, selectable, so nothing is lost. `quiet`:
// small, with a copy icon in place of the word (the settings).
export default function CopyCode({
  code,
  label,
  quiet = false,
}: {
  code: string;
  label: string;
  quiet?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard?.writeText(code).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  const word = copied ? STRINGS.copied : STRINGS.copy;
  return (
    <span className={quiet ? 'copy-code is-quiet' : 'copy-code'}>
      <code aria-label={label} dir="ltr">
        {code}
      </code>
      <button
        type="button"
        className="copy-code-button"
        onClick={() => void copy()}
        {...(quiet ? { 'aria-label': word, title: word } : {})}
      >
        {quiet ? <Icon name={copied ? 'check' : 'copy'} size={15} /> : word}
      </button>
    </span>
  );
}
