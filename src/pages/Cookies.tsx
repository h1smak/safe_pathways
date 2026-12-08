import { useTranslation } from 'react-i18next';
import PolicyPage from '../components/PolicyPage';
import { siteFeatures } from '../config/siteFeatures';

export default function Cookies() {
  const { t } = useTranslation();
  return (
    <PolicyPage
      title={t('footer.cookies')}
      description={t('policy.cookiesDescription')}
      introduction={t('policy.cookiesIntro')}
      sections={[
        {
          id: 'cookies-about',
          title: t('policy.cookiesAbout'),
          content: <p>{t('policy.cookiesText')}</p>,
        },
        {
          id: 'cookies-used',
          title: t('policy.cookiesUsed'),
          content: (
            <div className="policy-cookie-table">
              <table>
                <caption className="sr-only">{t('policy.cookiesCaption')}</caption>
                <colgroup><col className="policy-cookie-name" /><col className="policy-cookie-purpose" /><col className="policy-cookie-duration" /></colgroup>
                <thead><tr><th scope="col">{t('policy.cookie')}</th><th scope="col">{t('policy.purpose')}</th><th scope="col">{t('policy.duration')}</th></tr></thead>
                <tbody>
                  <tr>
                    <th scope="row"><code>safepathways_cookies_accepted</code></th>
                    <td>{t('policy.consentPurpose')}</td>
                    <td>{t('policy.persistent')}</td>
                  </tr>
                  {siteFeatures.multilingual && <tr>
                    <th scope="row"><code>i18nextLng</code></th>
                    <td>{t('policy.languagePurpose')}</td>
                    <td>{t('policy.persistent')}</td>
                  </tr>}
                </tbody>
              </table>
            </div>
          ),
        },
        {
          id: 'cookies-tracking',
          title: t('policy.noTracking'),
          content: <p>{t('policy.noTrackingText')}</p>,
        },
      ]}
      related={[{ to: '/privacy', label: t('footer.privacy') }, { to: '/accessibility', label: t('footer.accessibility') }]}
    />
  );
}
