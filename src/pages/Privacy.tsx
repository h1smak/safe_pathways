import SEO from '../components/SEO';
import Section from '../components/Section';
import { CONTACT_CONFIG } from '../config/contact';

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="SafePathways Privacy Policy – How we handle your data and protect children's privacy."
      />
      <section className="bg-primary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-white">Privacy Policy</h1>
        </div>
      </section>
      <Section bg="cream">
        <div className="max-w-3xl mx-auto prose">
          <p className="text-navy-light">
            SafePathways is committed to protecting the privacy of all website visitors and project participants, with particular attention to the privacy and safety of children.
          </p>
          <h2 className="text-xl font-bold text-navy mt-8">Data We Collect</h2>
          <p className="text-navy-light">
            This website uses only essential cookies required for basic functionality. We do not use tracking cookies, analytics, or advertising technologies. When you submit a contact form, we collect only the information you provide (name, email, message) and use it solely to respond to your enquiry.
          </p>
          <h2 className="text-xl font-bold text-navy mt-8">Children's Privacy</h2>
          <p className="text-navy-light">
            No personal data, photographs, or identifying information about children who participate in SafePathways research activities is published on this website. All research involving children follows strict ethical guidelines approved by the relevant ethics committees in each partner country.
          </p>
          <h2 className="text-xl font-bold text-navy mt-8">Your Rights</h2>
          <p className="text-navy-light">
            Under the General Data Protection Regulation (GDPR), you have the right to access, correct, or delete any personal data we hold about you. To exercise these rights, please contact us at{' '}
            <a href={`mailto:${CONTACT_CONFIG.projectLeaderEmail}`} className="text-primary hover:underline">
              {CONTACT_CONFIG.projectLeaderEmail}
            </a>.
          </p>
          <h2 className="text-xl font-bold text-navy mt-8">Contact</h2>
          <p className="text-navy-light">
            For questions about this privacy policy, please contact the SafePathways Data Protection Officer at{' '}
            <a href={`mailto:${CONTACT_CONFIG.dpoEmail}`} className="text-primary hover:underline">
              {CONTACT_CONFIG.dpoEmail}
            </a>.
          </p>
        </div>
      </Section>
    </>
  );
}
