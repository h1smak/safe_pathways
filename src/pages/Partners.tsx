import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import PartnerCard from '../components/PartnerCard';
import { partners } from '../content/partners';

export default function Partners() {
  const { t } = useTranslation();

  return (
    <>
      <SEO
        title="Our Partners"
        description="Meet the SafePathways consortium: universities, municipalities, and organisations working together for children's safe active mobility."
      />

      {/* Hero */}
      <section className="bg-primary py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <svg className="absolute right-0 top-0 w-80 h-80" viewBox="0 0 400 400">
            <circle cx="350" cy="50" r="200" fill="white" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-white"
          >
            {t('partners.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-xl text-white/80 max-w-2xl"
          >
            {t('partners.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Partner cards */}
      <Section bg="cream">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((partner, i) => (
            <PartnerCard key={partner.name} partner={partner} delay={i * 0.08} />
          ))}
        </div>
      </Section>

      {/* EU acknowledgement */}
      <Section bg="white">
        <SectionHeader title="Funding" />
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-4 p-6 rounded-2xl bg-secondary-light">
            <span className="text-5xl" aria-hidden="true">🇪🇺</span>
            <p className="text-sm text-navy-light text-left">
              {t('footer.fundingText')}
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
