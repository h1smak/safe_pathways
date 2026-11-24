import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import ArrowIcon from '../components/ArrowIcon';
import { CONTACT_CONFIG } from '../config/contact';

const sections = [
  { id: 'privacy-data', title: 'policy.dataTitle' },
  { id: 'privacy-children', title: 'policy.childrenTitle' },
  { id: 'privacy-rights', title: 'policy.rightsTitle' },
  { id: 'privacy-contact', title: 'nav.contact' },
];

export default function Privacy() {
  const { t } = useTranslation();
  const goToSection = (id: string) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ block: 'start' });
    section?.focus({ preventScroll: true });
  };

  return (
    <div className="privacy-page">
      <SEO
        title={t('footer.privacy')}
        description={t('policy.privacyDescription')}
      />
      <header className="privacy-hero">
        <div className="privacy-container">
          <Link to="/" className="privacy-home"><ArrowIcon direction="left" />{t('ui.backHome')}</Link>
          <h1>{t('footer.privacy')}</h1>
          <p>{t('policy.privacyIntro')}</p>
        </div>
      </header>

      <div className="privacy-container privacy-layout">
        <aside className="privacy-sidebar">
          <nav aria-labelledby="privacy-navigation-title">
            <h2 id="privacy-navigation-title">{t('cities.onThisPage')}</h2>
            <ul>
              {sections.map(({ id, title }) => (
                <li key={id}>
                  <button type="button" onClick={() => goToSection(id)}>{t(title)}<ArrowIcon /></button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="privacy-sidebar-help">
            <p>{t('ui.cookieDetails')}</p>
            <Link to="/cookies">{t('ui.readCookies')}<ArrowIcon /></Link>
          </div>
        </aside>

        <article className="privacy-content" aria-label={t('ui.details', { title: t('footer.privacy') })}>
          <section id="privacy-data" tabIndex={-1} aria-labelledby="privacy-data-title">
            <h2 id="privacy-data-title">{t('policy.dataTitle')}</h2>
            <p>{t('policy.dataText')}</p>
          </section>
          <section id="privacy-children" tabIndex={-1} aria-labelledby="privacy-children-title">
            <h2 id="privacy-children-title">{t('policy.childrenTitle')}</h2>
            <p>{t('policy.childrenText')}</p>
          </section>
          <section id="privacy-rights" tabIndex={-1} aria-labelledby="privacy-rights-title">
            <h2 id="privacy-rights-title">{t('policy.rightsTitle')}</h2>
            <p>
              {t('policy.rightsText')}{' '}
              <a href={`mailto:${CONTACT_CONFIG.projectLeaderEmail}`}>{CONTACT_CONFIG.projectLeaderEmail}</a>.
            </p>
          </section>
          <section id="privacy-contact" tabIndex={-1} className="privacy-contact" aria-labelledby="privacy-contact-title">
            <h2 id="privacy-contact-title">{t('nav.contact')}</h2>
            <p>
              {t('policy.privacyContact')}{' '}
              <a href={`mailto:${CONTACT_CONFIG.dpoEmail}`}>{CONTACT_CONFIG.dpoEmail}</a>.
            </p>
            <a className="privacy-contact-action" href={`mailto:${CONTACT_CONFIG.dpoEmail}?subject=Privacy%20enquiry`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></svg>{t('policy.privacyEmail')}</a>
          </section>
          <footer className="privacy-related" aria-label={t('ui.related')}>
            <Link to="/cookies">{t('footer.cookies')}<ArrowIcon /></Link>
            <Link to="/accessibility">{t('footer.accessibility')}<ArrowIcon /></Link>
          </footer>
        </article>
      </div>
    </div>
  );
}
