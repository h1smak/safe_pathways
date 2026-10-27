import PolicyPage from '../components/PolicyPage';

export default function Cookies() {
  return (
    <PolicyPage
      title="Cookie Policy"
      description="SafePathways Cookie Policy – We use only essential cookies. No tracking or advertising cookies."
      introduction="This website uses only essential cookies that are strictly necessary for the website to function properly."
      sections={[
        {
          id: 'cookies-about',
          title: 'What Are Cookies?',
          content: <p>Cookies are small text files stored on your device when you visit a website. They help the website remember your preferences and provide basic functionality.</p>,
        },
        {
          id: 'cookies-used',
          title: 'Cookies We Use',
          content: (
            <div className="policy-cookie-table">
              <table>
                <caption className="sr-only">Cookies used by this website, their purpose, and duration</caption>
                <colgroup><col className="policy-cookie-name" /><col className="policy-cookie-purpose" /><col className="policy-cookie-duration" /></colgroup>
                <thead><tr><th scope="col">Cookie</th><th scope="col">Purpose</th><th scope="col">Duration</th></tr></thead>
                <tbody>
                  <tr>
                    <th scope="row"><code>safepathways_cookies_accepted</code></th>
                    <td>Remembers your cookie consent preference</td>
                    <td>Persistent</td>
                  </tr>
                  <tr>
                    <th scope="row"><code>i18nextLng</code></th>
                    <td>Remembers your language preference</td>
                    <td>Persistent</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
        },
        {
          id: 'cookies-tracking',
          title: 'No Tracking',
          content: <p>We do not use any analytics, tracking, or advertising cookies. Your browsing behaviour is not monitored or shared with third parties.</p>,
        },
      ]}
      related={[{ to: '/privacy', label: 'Privacy Policy' }, { to: '/accessibility', label: 'Accessibility' }]}
    />
  );
}
