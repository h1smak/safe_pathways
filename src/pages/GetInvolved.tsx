import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import ContactForm from '../components/ContactForm';

export default function GetInvolved() {
  const { t } = useTranslation();

  const audiences = [
    {
      key: 'children',
      icon: '👨‍👩‍👧‍👦',
      color: 'bg-secondary',
      borderColor: 'border-secondary',
    },
    {
      key: 'schools',
      icon: '🏫',
      color: 'bg-accent-peach',
      borderColor: 'border-accent-peach',
    },
    {
      key: 'community',
      icon: '🏘️',
      color: 'bg-accent-yellow',
      borderColor: 'border-accent-yellow',
    },
    {
      key: 'policy',
      icon: '🏛️',
      color: 'bg-accent-green',
      borderColor: 'border-accent-green',
    },
  ];

  return (
    <>
      <SEO
        title="Get Involved"
        description="Join SafePathways! Whether you're a child, parent, teacher, or policymaker, your voice helps create safer streets for children."
      />

      {/* Hero */}
      <section className="bg-primary py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <svg className="absolute left-1/2 top-0 w-96 h-96 -translate-x-1/2" viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="180" fill="white" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-white"
          >
            {t('getInvolved.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-xl text-white/80 max-w-2xl"
          >
            {t('getInvolved.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Intro */}
      <Section bg="cream">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-navy-light leading-relaxed">
            {t('getInvolved.introText')}
          </p>
        </div>
      </Section>

      {/* Audience blocks */}
      <Section bg="white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {audiences.map((aud, i) => (
            <Card
              key={aud.key}
              delay={i * 0.1}
              className={`border-l-4 ${aud.borderColor}`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl ${aud.color} flex items-center justify-center shrink-0`}>
                  <span className="text-2xl" aria-hidden="true">{aud.icon}</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy">
                    {t(`getInvolved.${aud.key}Title`)}
                  </h3>
                  <p className="mt-2 text-navy-light text-sm leading-relaxed">
                    {t(`getInvolved.${aud.key}Text`)}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Interest form */}
      <Section bg="cream">
        <div className="max-w-2xl mx-auto">
          <SectionHeader title={t('getInvolved.formTitle')} />
          <Card hover={false} className="p-8">
            <ContactForm
              messageLabel={t('getInvolved.formMessage')}
              successMessage={t('getInvolved.formSuccess')}
            />
          </Card>
        </div>
      </Section>
    </>
  );
}
