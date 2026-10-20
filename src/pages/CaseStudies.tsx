import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import CityCard from '../components/CityCard';
import CaseStudiesMap from '../components/CaseStudiesMap';
import { cities } from '../content/cities';

export default function CaseStudies() {
  const { t } = useTranslation();

  return (
    <>
      <SEO
        title="Case Studies"
        description="Explore four neighbourhoods across Europe and Asia where SafePathways studies children's active mobility: Riga, Rotterdam, Barcelona, and Taipei."
      />

      {/* Hero */}
      <section className="bg-primary py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <svg className="absolute left-0 bottom-0 w-96 h-96" viewBox="0 0 400 400">
            <circle cx="50" cy="350" r="200" fill="white" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-white"
          >
            {t('cities.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-xl text-white/80 max-w-2xl"
          >
            {t('cities.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Map */}
      <Section bg="white">
        <SectionHeader title={t('cities.mapPrompt')} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-2xl overflow-hidden shadow-lg border-2 border-secondary"
        >
          <CaseStudiesMap />
        </motion.div>
      </Section>

      {/* City cards */}
      <Section bg="cream">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cities.map((city, i) => (
            <CityCard key={city.slug} city={city} delay={i * 0.1} />
          ))}
        </div>
      </Section>
    </>
  );
}
