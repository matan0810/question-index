import { useEffect } from 'react';
import Footer from '../components/layout/Footer';
import TopBar from '../components/layout/TopBar';
import { PRIVACY, STRINGS } from '../strings';

// What the site keeps and where, in plain words: Google's sign-in links here, and so does
// the footer. The facts are those of SECURITY.md.
export default function Privacy() {
  useEffect(() => {
    document.title = `${PRIVACY.title} · ${STRINGS.brandName}`;
  }, []);
  return (
    <div className="home-page">
      <TopBar />
      <main className="privacy">
        <h1>{PRIVACY.title}</h1>
        <p className="privacy-intro">{PRIVACY.intro}</p>
        {PRIVACY.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </section>
        ))}
        <p>
          {PRIVACY.contactLabel}{' '}
          <a href={`mailto:${PRIVACY.contact}`} dir="ltr">
            {PRIVACY.contact}
          </a>
        </p>
        <p className="privacy-updated">{PRIVACY.updated}</p>
      </main>
      <Footer />
    </div>
  );
}
