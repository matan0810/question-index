import { STRINGS, versionText } from '../../../strings';
import { APP_VERSION } from '../../../version';

const MARK = `${import.meta.env.BASE_URL}favicon.svg`;

// What the site is, what it keeps, and which version is open.
export default function About({ showGuide }: { showGuide?: () => void }) {
  return (
    <section className="settings-section">
      <h3>{STRINGS.settingsAbout}</h3>
      <div className="settings-brand">
        <img src={MARK} alt="" width={40} height={40} />
        <div>
          <b>{STRINGS.brandName}</b>
          <small>{STRINGS.tagline}</small>
        </div>
      </div>
      <p>{STRINGS.aboutBody}</p>
      {showGuide && (
        <button type="button" className="settings-link" onClick={showGuide}>
          {STRINGS.settingsGuide}
        </button>
      )}
      <p className="settings-note">{versionText(APP_VERSION)}</p>
    </section>
  );
}
