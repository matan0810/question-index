import { useLocation } from 'react-router';
import { signInUrl } from '../../account/sync';
import Icon from '../../components/ui/Icon';
import { STRINGS } from '../../strings';

// For a guest, beside the top of the page: what signing in gives, and the way in. Optional,
// and says so (DESIGN.md, "Account").
export default function HomeSignIn() {
  const { pathname, search } = useLocation();
  return (
    <section className="home-sign-in" aria-labelledby="home-sign-in-title">
      <h2 id="home-sign-in-title">{STRINGS.homeSignInTitle}</h2>
      <ul>
        {[STRINGS.homeSignInSync, STRINGS.homeSignInCourses].map((text) => (
          <li key={text}>
            <Icon name="check" size={16} />
            {text}
          </li>
        ))}
      </ul>
      <a className="home-sign-in-go" href={signInUrl(pathname + search)}>
        {STRINGS.lockedSignIn}
      </a>
      <p>{STRINGS.homeSignInNote}</p>
    </section>
  );
}
