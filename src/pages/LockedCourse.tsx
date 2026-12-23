import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import type { Lock } from '../../shared/access';
import { signInPath } from '../account/sync';
import Footer from '../components/layout/Footer';
import TopBar from '../components/layout/TopBar';
import CopyCode from '../components/ui/CopyCode';
import Icon from '../components/ui/Icon';
import { useAccount } from '../hooks/useAccount';
import { lockedMailBody, lockedMailSubject, STRINGS, SUPPORT_EMAIL } from '../strings';

// A course the student may not open yet (issue #26): a guest is sent to sign in; a signed-in
// student is shown their account code, to send the operator for access. Short on purpose
// (the owner, 2026-12-19): the lock, the course, what is needed, the one action, the way back.
// Nothing of the course is here but its name, which the list already showed.
export default function LockedCourse({ lock, name }: { lock: Lock; name: string }) {
  const { pathname, search } = useLocation();
  const account = useAccount();
  useEffect(() => {
    document.title = `${name} · ${STRINGS.brandName}`;
  }, [name]);
  const grant = lock === 'grant';
  const code = account?.code;
  const mail = code
    ? `mailto:${SUPPORT_EMAIL}?${new URLSearchParams({
        subject: lockedMailSubject(name),
        body: lockedMailBody(code),
      })
        .toString()
        .replaceAll('+', '%20')}`
    : undefined;
  return (
    <div className="home-page">
      <TopBar />
      <main className="locked">
        <span className="locked-icon">
          <Icon name="lock" size={26} />
        </span>
        <p className="locked-course">{name}</p>
        <h1>{grant ? STRINGS.lockedGrantTitle : STRINGS.lockedSignInTitle}</h1>
        {!grant && (
          <Link className="locked-action" to={signInPath(pathname + search)}>
            {STRINGS.lockedSignIn}
          </Link>
        )}
        {grant && code && (
          <div className="locked-code">
            <CopyCode code={code} label={STRINGS.accountCode} />
            {mail && (
              <a className="locked-action" href={mail}>
                {STRINGS.lockedMail}
              </a>
            )}
          </div>
        )}
        <Link to="/" className="locked-back">
          <Icon name="chevronStart" size={16} />
          {STRINGS.lockedBack}
        </Link>
      </main>
      <Footer />
    </div>
  );
}
