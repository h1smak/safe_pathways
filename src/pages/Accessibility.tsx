import { useTranslation } from 'react-i18next';
import PolicyPage from '../components/PolicyPage';
import { CONTACT_CONFIG } from '../config/contact';

const practices = ['semantic', 'alternatives', 'contrast', 'keyboard', 'focus', 'motion', 'aria'].map((key) => `policy.${key}`);

export default function Accessibility() {
  const { t } = useTranslation();
  return (
    <PolicyPage
      title={t('policy.accessibilityTitle')}
      description={t('policy.accessibilityDescription')}
      introduction={t('policy.accessibilityIntro')}
      sections={[
        {
          id: 'accessibility-standards',
          title: t('policy.standards'),
          content: <p>{t('policy.standardsText')}</p>,
        },
        {
          id: 'accessibility-practices',
          title: t('policy.practices'),
          content: <ul className="policy-practices">{practices.map((practice, index) => <li key={index}>{t(practice)}</li>)}</ul>,
        },
        {
          id: 'accessibility-feedback',
          title: t('policy.feedback'),
          contact: true,
          content: (
            <>
              <p>
                {t('policy.feedbackText')}{' '}
                <a href={`mailto:${CONTACT_CONFIG.projectLeaderEmail}`}>{CONTACT_CONFIG.projectLeaderEmail}</a>.
                {' '}{t('policy.feedbackAfter')}
              </p>
              <a className="privacy-contact-action" href={`mailto:${CONTACT_CONFIG.projectLeaderEmail}?subject=Accessibility%20feedback`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></svg>{t('policy.report')}</a>
            </>
          ),
        },
      ]}
      related={[{ to: '/privacy', label: t('footer.privacy') }, { to: '/cookies', label: t('footer.cookies') }]}
    />
  );
}
