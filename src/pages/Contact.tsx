import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with the SafePathways team. We'd love to hear from you about children's safe active mobility research."
      />

      {/* Hero */}
      <section className="bg-primary py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <svg className="absolute left-0 bottom-0 w-80 h-80" viewBox="0 0 400 400">
            <circle cx="50" cy="350" r="200" fill="white" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-white"
          >
            {t('contact.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-xl text-white/80 max-w-2xl"
          >
            {t('contact.subtitle')}
          </motion.p>
        </div>
      </section>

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
            <Card hover={false}>
              <h3 className="text-lg font-bold text-navy mb-4">{t('contact.infoTitle')}</h3>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-navy">{t('contact.emailLabel')}</h4>
                  {/* TODO: Replace with actual email */}
                  <a
                    href="mailto:info@safepathways.eu"
                    className="text-primary hover:text-primary-dark text-sm"
                  >
                    info@safepathways.eu
                  </a>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-navy">{t('contact.socialLabel')}</h4>
                  <div className="flex gap-3 mt-2">
                    {/* TODO: Replace with actual social links */}
                    {[
                      { name: 'Twitter/X', icon: '𝕏' },
                      { name: 'LinkedIn', icon: 'in' },
                      { name: 'YouTube', icon: '▶' },
                    ].map((social) => (
                      <a
                        key={social.name}
                        href="#"
                        className="w-10 h-10 rounded-xl bg-secondary hover:bg-primary hover:text-white flex items-center justify-center text-primary font-bold text-sm transition-colors"
                        aria-label={`Follow us on ${social.name}`}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card hover={false} className="bg-secondary-light">
              <h3 className="text-lg font-bold text-navy mb-2">🔒 Privacy First</h3>
              <p className="text-sm text-navy-light">
                We take privacy seriously, especially when it comes to children. No personal data of children is published on this website. See our{' '}
                <a href="/privacy" className="text-primary font-semibold">Privacy Policy</a> for details.
              </p>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
