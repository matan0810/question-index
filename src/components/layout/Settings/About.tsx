import { STRINGS, versionText } from '../../../strings';
import { APP_VERSION } from '../../../version';
import Icon from '../../ui/Icon';
import WriteUs from './WriteUs';

const MARK = `${import.meta.env.BASE_URL}favicon.svg`;

interface Props {
  showGuide?: () => void;
  /** In a course, with a server: where to write to the site about it. */
  course?: string;
}

// What the site is, what it keeps, which version is open, and where to write to it.
export default function About({ showGuide, course }: Props) {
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
      {(showGuide || course) && (
        <div className="settings-actions">
          {showGuide && (
            <button type="button" className="settings-action" onClick={showGuide}>
              <Icon name="book" size={18} />
              {STRINGS.settingsGuide}
              <Icon name="chevronEnd" size={16} className="settings-action-go" />
            </button>
          )}
          {course && <WriteUs course={course} />}
        </div>
      )}
      <p className="settings-note">{versionText(APP_VERSION)}</p>
    </section>
  );
}
