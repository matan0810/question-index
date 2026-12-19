import { Link } from 'react-router';
import { STRINGS } from '../../strings';
import { APP_VERSION } from '../../version';

// Two short centred lines at the foot of every page: what the site is, then the privacy
// page and the version.
export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        <span>{STRINGS.footerSource}</span>
        <span>{STRINGS.footerUse}</span>
      </p>
      <p className="site-footer-small">
        <Link to="/privacy">{STRINGS.footerPrivacy}</Link>
        <span>v{APP_VERSION}</span>
      </p>
    </footer>
  );
}
