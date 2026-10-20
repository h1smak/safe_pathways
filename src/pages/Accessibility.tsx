import SEO from '../components/SEO';
import Section from '../components/Section';
import { CONTACT_CONFIG } from '../config/contact';

export default function Accessibility() {
  return (
    <>
      <SEO
        title="Accessibility Statement"
        description="SafePathways accessibility statement – Our commitment to making this website usable by everyone."
      />
      <section className="bg-primary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-white">Accessibility Statement</h1>
        </div>
      </section>
      <Section bg="cream">
        <div className="max-w-3xl mx-auto prose">
          <p className="text-navy-light">
            SafePathways is committed to ensuring digital accessibility for all users, including people with disabilities. We continually improve the user experience and apply the relevant accessibility standards.
          </p>
          <h2 className="text-xl font-bold text-navy mt-8">Standards</h2>
          <p className="text-navy-light">
            This website aims to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. These guidelines explain how to make web content more accessible to people with a wide range of disabilities.
          </p>
          <h2 className="text-xl font-bold text-navy mt-8">What We Do</h2>
          <ul className="space-y-2 text-navy-light">
            <li>Use semantic HTML to ensure proper structure and navigation</li>
            <li>Provide text alternatives for all non-text content</li>
            <li>Ensure sufficient colour contrast for readability</li>
            <li>Support keyboard navigation throughout the site</li>
            <li>Provide visible focus indicators for interactive elements</li>
            <li>Respect the <code className="text-primary">prefers-reduced-motion</code> setting</li>
            <li>Use ARIA attributes where native HTML semantics are insufficient</li>
          </ul>
          <h2 className="text-xl font-bold text-navy mt-8">Feedback</h2>
          <p className="text-navy-light">
            If you encounter any accessibility barriers on this website, please let us know at{' '}
            <a href={`mailto:${CONTACT_CONFIG.projectLeaderEmail}`} className="text-primary hover:underline">
              {CONTACT_CONFIG.projectLeaderEmail}
            </a>.
            We will do our best to address the issue promptly.
          </p>
        </div>
      </Section>
    </>
  );
}
