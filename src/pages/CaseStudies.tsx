import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import CityCard from '../components/CityCard';
import CaseStudiesMap from '../components/CaseStudiesMap';
import HeroBanner from '../components/HeroBanner';
import { resolveAssetUrl } from '../utils/assets';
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
      <HeroBanner
        title={t('cities.title')}
        subtitle={t('cities.subtitle')}
        bannerSrc={resolveAssetUrl('banners/case_studies.png')}
      />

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
