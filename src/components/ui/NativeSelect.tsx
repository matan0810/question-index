import type { SelectHTMLAttributes } from 'react';
import Icon from './Icon';

// The device's own list (a phone shows its picker, good for a long list), drawn with the site's
// arrow in place of the browser's, at the end of the line whichever way the text runs.
export default function NativeSelect(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span className="native-select">
      <select {...props} />
      <Icon name="chevronDown" size={16} />
    </span>
  );
}
