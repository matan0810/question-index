import { useEffect } from 'react';
import Footer from '../components/layout/Footer';
import TopBar from '../components/layout/TopBar';
import PrivacyBlock from '../components/privacy/PrivacyBlock';
import RichText from '../components/privacy/RichText';
import { PRIVACY, STRINGS } from '../strings';

// The privacy policy, in the owner's words: Google's sign-in links here, and so does the
// footer. Its facts are those of SECURITY.md and SERVER.md.
export default function Privacy() {
  useEffect(() => {
    document.title = `${PRIVACY.title} · ${STRINGS.brandName}`;
  }, []);
  return (
    <div className="home-page">
      <TopBar />
      <main className="privacy">
        <h1>{PRIVACY.title}</h1>
        <section className="privacy-summary">
          <h2>{PRIVACY.summaryHeading}</h2>
          <p>
            <RichText text={PRIVACY.summary} />
          </p>
        </section>
        {PRIVACY.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.blocks.map((block, i) => (
              <PrivacyBlock key={i} block={block} />
            ))}
          </section>
        ))}
        <p className="privacy-updated">{PRIVACY.updated}</p>
      </main>
      <Footer />
    </div>
  );
}
