import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import SEO from './SEO';
import ArrowIcon from './ArrowIcon';

interface PolicySection {
  id: string;
  title: string;
  content: ReactNode;
  contact?: boolean;
}

export default function PolicyPage({ title, description, introduction, sections, related }: {
  title: string;
  description: string;
  introduction: string;
  sections: PolicySection[];
  related: { to: string; label: string }[];
}) {
  const goToSection = (id: string) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ block: 'start' });
    section?.focus({ preventScroll: true });
  };
  return (
    <div className="privacy-page">
      <SEO title={title} description={description} />
      <header className="privacy-hero">
        <div className="privacy-container">
          <Link to="/" className="privacy-home"><ArrowIcon direction="left" />Back to home</Link>
          <h1>{title}</h1>
          <p>{introduction}</p>
        </div>
      </header>
      <div className="privacy-container privacy-layout">
        <aside className="privacy-sidebar">
          <nav aria-label={`${title} sections`}>
            <h2>On this page</h2>
            <ul>{sections.map(({ id, title: sectionTitle }) => (
              <li key={id}><button type="button" onClick={() => goToSection(id)}>{sectionTitle}<ArrowIcon /></button></li>
            ))}</ul>
          </nav>
          <div className="privacy-sidebar-help">
            <p>Related information</p>
            <Link to="/privacy">Read our Privacy Policy<ArrowIcon /></Link>
          </div>
        </aside>
        <article className="privacy-content" aria-label={`${title} details`}>
          {sections.map(({ id, title: sectionTitle, content, contact }) => (
            <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className={contact ? 'privacy-contact' : undefined}>
              <h2 id={`${id}-title`}>{sectionTitle}</h2>
              {content}
            </section>
          ))}
          <footer className="privacy-related" aria-label="Related information">
            {related.map(({ to, label }) => <Link key={to} to={to}>{label}<ArrowIcon /></Link>)}
          </footer>
        </article>
      </div>
    </div>
  );
}
