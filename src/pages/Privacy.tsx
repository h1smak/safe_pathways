import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import ArrowIcon from '../components/ArrowIcon';
import { CONTACT_CONFIG } from '../config/contact';

const sections = [
  { id: 'privacy-data', title: 'Data We Collect' },
  { id: 'privacy-children', title: "Children's Privacy" },
  { id: 'privacy-rights', title: 'Your Rights' },
  { id: 'privacy-contact', title: 'Contact' },
];

export default function Privacy() {
  const goToSection = (id: string) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ block: 'start' });
    section?.focus({ preventScroll: true });
  };

  return (
    <div className="privacy-page">
      <SEO
        title="Privacy Policy"
        description="SafePathways Privacy Policy – How we handle your data and protect children's privacy."
      />
      <header className="privacy-hero">
        <div className="privacy-container">
          <Link to="/" className="privacy-home"><ArrowIcon direction="left" />Back to home</Link>
          <h1>Privacy Policy</h1>
          <p>
            SafePathways is committed to protecting the privacy of all website visitors and project participants, with particular attention to the privacy and safety of children.
          </p>
        </div>
      </header>

      <div className="privacy-container privacy-layout">
        <aside className="privacy-sidebar">
          <nav aria-labelledby="privacy-navigation-title">
            <h2 id="privacy-navigation-title">On this page</h2>
            <ul>
              {sections.map(({ id, title }) => (
                <li key={id}>
                  <button type="button" onClick={() => goToSection(id)}>{title}<ArrowIcon /></button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="privacy-sidebar-help">
            <p>Looking for cookie details?</p>
            <Link to="/cookies">Read our Cookie Policy<ArrowIcon /></Link>
          </div>
        </aside>

        <article className="privacy-content" aria-label="Privacy policy details">
          <section id="privacy-data" tabIndex={-1} aria-labelledby="privacy-data-title">
            <h2 id="privacy-data-title">Data We Collect</h2>
            <p>
              This website uses only essential cookies required for basic functionality. We do not use tracking cookies, analytics, or advertising technologies. When you submit a contact form, we collect only the information you provide (name, email, message) and use it solely to respond to your enquiry.
            </p>
          </section>
          <section id="privacy-children" tabIndex={-1} aria-labelledby="privacy-children-title">
            <h2 id="privacy-children-title">Children's Privacy</h2>
            <p>
              No personal data, photographs, or identifying information about children who participate in SafePathways research activities is published on this website. All research involving children follows strict ethical guidelines approved by the relevant ethics committees in each partner country.
            </p>
          </section>
          <section id="privacy-rights" tabIndex={-1} aria-labelledby="privacy-rights-title">
            <h2 id="privacy-rights-title">Your Rights</h2>
            <p>
              Under the General Data Protection Regulation (GDPR), you have the right to access, correct, or delete any personal data we hold about you. To exercise these rights, please contact us at{' '}
              <a href={`mailto:${CONTACT_CONFIG.projectLeaderEmail}`}>{CONTACT_CONFIG.projectLeaderEmail}</a>.
            </p>
          </section>
          <section id="privacy-contact" tabIndex={-1} className="privacy-contact" aria-labelledby="privacy-contact-title">
            <h2 id="privacy-contact-title">Contact</h2>
            <p>
              For questions about this privacy policy, please contact the SafePathways Data Protection Officer at{' '}
              <a href={`mailto:${CONTACT_CONFIG.dpoEmail}`}>{CONTACT_CONFIG.dpoEmail}</a>.
            </p>
            <a className="privacy-contact-action" href={`mailto:${CONTACT_CONFIG.dpoEmail}?subject=Privacy%20enquiry`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></svg>
              Email about privacy
            </a>
          </section>
          <footer className="privacy-related" aria-label="Related information">
            <Link to="/cookies">Cookie Policy<ArrowIcon /></Link>
            <Link to="/accessibility">Accessibility<ArrowIcon /></Link>
          </footer>
        </article>
      </div>
    </div>
  );
}
