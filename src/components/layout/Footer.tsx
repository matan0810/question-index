import { STRINGS } from '../../strings';
import { APP_VERSION } from '../../version';

export default function Footer() {
  return (
    <footer className="site-footer">
      <span>{STRINGS.footerSource}</span>
      <span>{STRINGS.footerUse}</span>
      <span>v{APP_VERSION}</span>
    </footer>
  );
}
