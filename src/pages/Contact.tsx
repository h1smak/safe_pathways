import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import Section from '../components/Section';
import Card from '../components/Card';
import ContactForm from '../components/ContactForm';
import HeroBanner from '../components/HeroBanner';
import { resolveAssetUrl } from '../utils/assets';
import { CONTACT_CONFIG } from '../config/contact';

export default function Contact() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.projectLeaderEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard API is not available
      const tempInput = document.createElement('input');
      tempInput.value = CONTACT_CONFIG.projectLeaderEmail;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <>
      <SEO
        title={t('contact.title')}
        description={t('seo.contact')}
      />

      {/* Hero */}
      <HeroBanner
        title={t('contact.title')}
        subtitle={t('contact.subtitle')}
        bannerSrc={resolveAssetUrl('banners/contact.png')}
      />

      <Section bg="cream">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card hover={false} className="p-8">
              <ContactForm />
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card hover={false} className="p-6">
              <h3 className="text-lg font-bold text-navy mb-4">{t('contact.infoTitle')}</h3>

              <div className="space-y-5">
                <div>
                  <h4 className="text-sm font-semibold text-navy mb-1.5">{t('contact.emailLabel')}</h4>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <a
                      href={`mailto:${CONTACT_CONFIG.projectLeaderEmail}`}
                      className="text-primary hover:text-primary-dark font-medium text-sm break-all flex items-center gap-1.5 transition-colors"
                      title={t('ui.sendEmail')}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="shrink-0"
                      >
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      {CONTACT_CONFIG.projectLeaderEmail}
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="self-start sm:self-auto text-xs px-2.5 py-1 rounded-lg bg-secondary/50 text-navy-light hover:bg-primary hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                      aria-label={t('contact.copyEmail')}
                    >
                      {copied ? (
                        <>
                          <span aria-hidden="true">✓</span>
                          <span>{t('contact.emailCopied', 'Copied!')}</span>
                        </>
                      ) : (
                        <>
                          <span aria-hidden="true">📋</span>
                          <span>{t('contact.copyEmail', 'Copy')}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-navy mb-2">{t('contact.socialLabel')}</h4>
                  <div className="flex gap-3">
                    {CONTACT_CONFIG.socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-xl bg-secondary hover:bg-primary hover:text-white flex items-center justify-center text-primary font-bold text-sm transition-all duration-200 hover:-translate-y-0.5"
                        aria-label={t('ui.follow', { platform: social.name })}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card hover={false} className="bg-secondary-light p-6">
              <h3 className="text-lg font-bold text-navy mb-2">🔒 {t('ui.privacyFirst')}</h3>
              <p className="text-sm text-navy-light">
                {t('ui.privacyNote')}{' '}
                <Link to="/privacy" className="text-primary font-semibold hover:underline">
                  {t('footer.privacy')}
                </Link>
              </p>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
