import PolicyPage from '../components/PolicyPage';
import { CONTACT_CONFIG } from '../config/contact';

const practices = [
  'Use semantic HTML to ensure proper structure and navigation',
  'Provide text alternatives for all non-text content',
  'Ensure sufficient colour contrast for readability',
  'Support keyboard navigation throughout the site',
  'Provide visible focus indicators for interactive elements',
  <>Respect the <code>prefers-reduced-motion</code> setting</>,
  'Use ARIA attributes where native HTML semantics are insufficient',
];

export default function Accessibility() {
  return (
    <PolicyPage
      title="Accessibility Statement"
      description="SafePathways accessibility statement – Our commitment to making this website usable by everyone."
      introduction="SafePathways is committed to ensuring digital accessibility for all users, including people with disabilities. We continually improve the user experience and apply the relevant accessibility standards."
      sections={[
        {
          id: 'accessibility-standards',
          title: 'Standards',
          content: <p>This website aims to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. These guidelines explain how to make web content more accessible to people with a wide range of disabilities.</p>,
        },
        {
          id: 'accessibility-practices',
          title: 'What We Do',
          content: <ul className="policy-practices">{practices.map((practice, index) => <li key={index}>{practice}</li>)}</ul>,
        },
        {
          id: 'accessibility-feedback',
          title: 'Feedback',
          contact: true,
          content: (
            <>
              <p>
                If you encounter any accessibility barriers on this website, please let us know at{' '}
                <a href={`mailto:${CONTACT_CONFIG.projectLeaderEmail}`}>{CONTACT_CONFIG.projectLeaderEmail}</a>.
                {' '}We will do our best to address the issue promptly.
              </p>
              <a className="privacy-contact-action" href={`mailto:${CONTACT_CONFIG.projectLeaderEmail}?subject=Accessibility%20feedback`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></svg>
                Report an accessibility issue
              </a>
            </>
          ),
        },
      ]}
      related={[{ to: '/privacy', label: 'Privacy Policy' }, { to: '/cookies', label: 'Cookie Policy' }]}
    />
  );
}
