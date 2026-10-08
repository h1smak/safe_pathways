import SEO from '../components/SEO';
import Section from '../components/Section';

export default function Cookies() {
  return (
    <>
      <SEO
        title="Cookie Policy"
        description="SafePathways Cookie Policy – We use only essential cookies. No tracking or advertising cookies."
      />
      <section className="bg-primary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-white">Cookie Policy</h1>
        </div>
      </section>
      <Section bg="cream">
        <div className="max-w-3xl mx-auto prose">
          <p className="text-navy-light">
            This website uses only essential cookies that are strictly necessary for the website to function properly.
          </p>
          <h2 className="text-xl font-bold text-navy mt-8">What Are Cookies?</h2>
          <p className="text-navy-light">
            Cookies are small text files stored on your device when you visit a website. They help the website remember your preferences and provide basic functionality.
          </p>
          <h2 className="text-xl font-bold text-navy mt-8">Cookies We Use</h2>
          <div className="rounded-xl overflow-hidden border border-secondary mt-4">
            <table className="w-full text-sm">
              <thead className="bg-secondary-light">
                <tr>
                  <th className="px-4 py-3 text-left text-navy font-semibold">Cookie</th>
                  <th className="px-4 py-3 text-left text-navy font-semibold">Purpose</th>
                  <th className="px-4 py-3 text-left text-navy font-semibold">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-secondary">
                  <td className="px-4 py-3 text-navy font-mono text-xs">safepathways_cookies_accepted</td>
                  <td className="px-4 py-3 text-navy-light">Remembers your cookie consent preference</td>
                  <td className="px-4 py-3 text-navy-light">Persistent</td>
                </tr>
                <tr className="border-t border-secondary">
                  <td className="px-4 py-3 text-navy font-mono text-xs">i18nextLng</td>
                  <td className="px-4 py-3 text-navy-light">Remembers your language preference</td>
                  <td className="px-4 py-3 text-navy-light">Persistent</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2 className="text-xl font-bold text-navy mt-8">No Tracking</h2>
          <p className="text-navy-light">
            We do not use any analytics, tracking, or advertising cookies. Your browsing behaviour is not monitored or shared with third parties.
          </p>
        </div>
      </Section>
    </>
  );
}
